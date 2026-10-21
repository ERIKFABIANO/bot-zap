# Catálogo — C0401 a C0450

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0401 — !qc

---
**Comando(s):** `!qc`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26119 — `reply`:

````javascript
reply('Falta o texto.')
````

Envio em index.js:26153 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: Buffer.from(res.data.result.image, 'base64'),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })
````

Envio em index.js:26163 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26120:
````javascript
ppimg = ""
````

Linha 26122:
````javascript
ppimg = await nazu.profilePictureUrl(sender, 'image')
````

Linha 26124:
````javascript
ppimg = 'https://telegra.ph/file/b5427ea4b8701bc47e751.jpg'
````

Linha 26126:
````javascript
json = {
            "type": "quote",
            "format": "png",
            "backgroundColor": "#FFFFFF",
            "width": 512,
            "height": 768,
            "scale": 2,
            "messages": [{
              "entities": [],
              "avatar": true,
              "from": {
                "id": 1,
                "name": pushname,
                "photo": {
                  "url": ppimg
                }
              },
              "text": q,
              "replyMessage": {}
            }]
          }
````

Linha 26148:
````javascript
res = await axios.post('https://cognima-quote.onrender.com/generate', json, {
            headers: {
              'Content-Type': 'application/json'
            }
          })
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendSticker(nazu, from, {
            sticker: Buffer.from(res.data.result.image, 'base64'),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })

sticker: Buffer.from(res.data.result.image, 'base64') (linha 26154)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26119: se (!q)
````

**Local:** [index.js:26117](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26117>) até linha 26165.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qc':
        try {
          if (!q) return reply('Falta o texto.');
          let ppimg = "";
          try {
            ppimg = await nazu.profilePictureUrl(sender, 'image');
          } catch {
            ppimg = 'https://telegra.ph/file/b5427ea4b8701bc47e751.jpg';
          }
          const json = {
            "type": "quote",
            "format": "png",
            "backgroundColor": "#FFFFFF",
            "width": 512,
            "height": 768,
            "scale": 2,
            "messages": [{
              "entities": [],
              "avatar": true,
              "from": {
                "id": 1,
                "name": pushname,
                "photo": {
                  "url": ppimg
                }
              },
              "text": q,
              "replyMessage": {}
            }]
          };
          var res;
          res = await axios.post('https://cognima-quote.onrender.com/generate', json, {
            headers: {
              'Content-Type': 'application/json'
            }
          });
          await sendSticker(nazu, from, {
            sticker: Buffer.from(res.data.result.image, 'base64'),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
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

`nazu.profilePictureUrl`, `axios.post`, `Buffer.from`, `console.error`


# C0402 — !emojimix

---
**Comando(s):** `!emojimix`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26172 — `reply`:

````javascript
reply(`Formato errado, utilize:\n${prefix}${command} emoji1/emoji2\nEx: ${prefix}${command} 🤓/🙄`)
````

Envio em index.js:26175 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: {
              url: datzc
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })
````

Envio em index.js:26187 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26169:
````javascript
emoji1 = q.split(`/`)[0]
````

Linha 26171:
````javascript
emoji2 = q.split(`/`)[1]
````

Linha 26174:
````javascript
datzc = await emojiMix(emoji1, emoji2)
````



### Retorno de emojiMix — [start/dados/src/funcs/utils/emojimix.js:91](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/emojimix.js:91>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendSticker(nazu, from, {
            sticker: {
              url: datzc
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })

sticker: {
              url: datzc
            } (linha 26176)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26172: se (!q || !emoji1 || !emoji2)
````

**Local:** [index.js:26166](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26166>) até linha 26189.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'emojimix':
        try {
          var emoji1;
          emoji1 = q.split(`/`)[0];
          var emoji2;
          emoji2 = q.split(`/`)[1];
          if (!q || !emoji1 || !emoji2) return reply(`Formato errado, utilize:\n${prefix}${command} emoji1/emoji2\nEx: ${prefix}${command} 🤓/🙄`);
          var datzc;
          datzc = await emojiMix(emoji1, emoji2);
          await sendSticker(nazu, from, {
            sticker: {
              url: datzc
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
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

- [emojiMix — start/dados/src/funcs/utils/emojimix.js:91](../funcoes/F00886.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split`, `console.error`


# C0403 — !ttp

---
**Comando(s):** `!ttp`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26192 — `reply`:

````javascript
reply('Cadê o texto?')
````

Envio em index.js:26224 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: {
              url: `https://huratera.sirv.com/PicsArt_08-01-10.00.42.png?profile=Example-Text&text.0.text=${encodeURIComponent(processedText)}&text.0.outline.color=000000&text.0.outline.blur=0&text.0.outline.opacity=55&text.0.color=${cores}&text.0.font.family=${fontes}&text.0.font.weight=bold&text.0.background.color=ff0000`
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })
````

Envio em index.js:26236 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26194:
````javascript
cor = ["f702ff", "ff0202", "00ff2e", "efff00", "00ecff", "3100ff", "ffb400", "ff00b0", "00ff95", "efff00"]
````

Linha 26196:
````javascript
fonte = ["Days%20One", "Domine", "Exo", "Fredoka%20One", "Gentium%20Basic", "Gloria%20Hallelujah", "Great%20Vibes", "Orbitron", "PT%20Serif", "Pacifico"]
````

Linha 26198:
````javascript
cores = cor[Math.floor(Math.random() * cor.length)]
````

Linha 26200:
````javascript
fontes = fonte[Math.floor(Math.random() * fonte.length)]
````

Linha 26222:
````javascript
processedText = q.length > 20 ? breakText(q, 20) : q
````



### Retorno de breakText — [index.js:26203](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26203>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendSticker(nazu, from, {
            sticker: {
              url: `https://huratera.sirv.com/PicsArt_08-01-10.00.42.png?profile=Example-Text&text.0.text=${encodeURIComponent(processedText)}&text.0.outline.color=000000&text.0.outline.blur=0&text.0.outline.opacity=55&text.0.color=${cores}&text.0.font.family=${fontes}&text.0.font.weight=bold&text.0.background.color=ff0000`
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
          }, {
            quoted: info
          })

sticker: {
              url: `https://huratera.sirv.com/PicsArt_08-01-10.00.42.png?profile=Example-Text&text.0.text=${encodeURIComponent(processedText)}&text.0.outline.color=000000&text.0.outline.blur=0&text.0.outline.opacity=55&text.0.color=${cores}&text.0.font.family=${fontes}&text.0.font.weight=bold&text.0.background.color=ff0000`
            } (linha 26225)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26192: se (!q)
26209: se ((currentLine + word).length <= maxCharsPerLine)
26212: se (currentLine)
26216: se (currentLine)
````

**Local:** [index.js:26190](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26190>) até linha 26238.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ttp':
        try {
          if (!q) return reply('Cadê o texto?');
          var cor;
          cor = ["f702ff", "ff0202", "00ff2e", "efff00", "00ecff", "3100ff", "ffb400", "ff00b0", "00ff95", "efff00"];
          var fonte;
          fonte = ["Days%20One", "Domine", "Exo", "Fredoka%20One", "Gentium%20Basic", "Gloria%20Hallelujah", "Great%20Vibes", "Orbitron", "PT%20Serif", "Pacifico"];
          var cores;
          cores = cor[Math.floor(Math.random() * cor.length)];
          var fontes;
          fontes = fonte[Math.floor(Math.random() * fonte.length)];
          
          // Função para quebrar texto em linhas
          function breakText(text, maxCharsPerLine = 20) {
            const words = text.split(' ');
            const lines = [];
            let currentLine = '';
            
            for (const word of words) {
              if ((currentLine + word).length <= maxCharsPerLine) {
                currentLine += (currentLine ? ' ' : '') + word;
              } else {
                if (currentLine) lines.push(currentLine);
                currentLine = word;
              }
            }
            if (currentLine) lines.push(currentLine);
            
            return lines.join('%0A'); // %0A = quebra de linha na URL
          }
          
          // Aplicar quebra de linha para textos longos
          let processedText = q.length > 20 ? breakText(q, 20) : q;
          
          await sendSticker(nazu, from, {
            sticker: {
              url: `https://huratera.sirv.com/PicsArt_08-01-10.00.42.png?profile=Example-Text&text.0.text=${encodeURIComponent(processedText)}&text.0.outline.color=000000&text.0.outline.blur=0&text.0.outline.opacity=55&text.0.color=${cores}&text.0.font.family=${fontes}&text.0.font.weight=bold&text.0.background.color=ff0000`
            },
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: 'image'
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

- [breakText — index.js:26203](../funcoes/F00123.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `Math.random`, `text.split`, `lines.push`, `lines.join`, `encodeURIComponent`, `console.error`


# C0404 — !attp

---
**Comando(s):** `!attp`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26241 — `reply`:

````javascript
reply('Cadê o texto?')
````

Envio em index.js:26285 — `reply`:

````javascript
reply('⏳ Gerando sticker animado... aguarde!')
````

Envio em index.js:26323 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: fs.readFileSync(outputWebp),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: `👤 Usuario(a)ᮀ۟❁'￫\n🤖 Botᮀ۟❁'￫\n👑 Donoᮀ۟❁'￫\n🌐 Siteᮀ۟❁'￫`,
            type: 'image'
          }, {
            quoted: info
          })
````

Envio em index.js:26341 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao criar o sticker animado. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26243:
````javascript
fs = await import('fs')
````

Linha 26244:
````javascript
path = await import('path')
````

Linha 26280:
````javascript
tempDir = path.join(__dirname, '../midias/temp_attp_' + Date.now())
````

Linha 26317:
````javascript
outputWebp = path.join(tempDir, 'output.webp')
````



### Retorno de breakText — [index.js:26203](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26203>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendSticker(nazu, from, {
            sticker: fs.readFileSync(outputWebp),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: `👤 Usuario(a)ᮀ۟❁'￫\n🤖 Botᮀ۟❁'￫\n👑 Donoᮀ۟❁'￫\n🌐 Siteᮀ۟❁'￫`,
            type: 'image'
          }, {
            quoted: info
          })

sticker: fs.readFileSync(outputWebp) (linha 26324)

fs.readFileSync(outputWebp)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26241: se (!q)
26257: se ((currentLine + word).length <= maxCharsPerLine)
26260: se (currentLine)
26264: se (currentLine)
26281: se (!fs.existsSync(tempDir))
````

**Local:** [index.js:26239](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26239>) até linha 26343.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'attp':
        try {
          if (!q) return reply('Cadê o texto?');
          
          const fs = await import('fs');
          const path = await import('path');
          const axios = (await import('axios')).default;
          const { exec } = await import('child_process');
          const { promisify } = await import('util');
          const execAsync = promisify(exec);
          
          // Função para quebrar texto em linhas
          function breakText(text, maxCharsPerLine = 20) {
            const words = text.split(' ');
            const lines = [];
            let currentLine = '';
            
            for (const word of words) {
              if ((currentLine + word).length <= maxCharsPerLine) {
                currentLine += (currentLine ? ' ' : '') + word;
              } else {
                if (currentLine) lines.push(currentLine);
                currentLine = word;
              }
            }
            if (currentLine) lines.push(currentLine);
            
            return lines.join('%0A');
          }
          
          // Processar texto
          let processedText = q.length > 20 ? breakText(q, 20) : q;
          
          // Cores disponíveis
          const cores = ["f702ff", "ff0202", "00ff2e", "efff00", "00ecff", "3100ff", "ffb400", "ff00b0", "00ff95", "9d00ff", "ff6b00", "00fff7", "ff00d4", "a8ff00", "ff0062", "00b3ff", "d4ff00", "ff009d"];
          
          // Selecionar uma fonte aleatória
          const fontes = ["Days%20One", "Domine", "Exo", "Fredoka%20One", "Gentium%20Basic", "Gloria%20Hallelujah", "Great%20Vibes", "Orbitron", "PT%20Serif", "Pacifico"];
          const fonteEscolhida = fontes[Math.floor(Math.random() * fontes.length)];
          
          // Diretório temporário
          const tempDir = path.join(__dirname, '../midias/temp_attp_' + Date.now());
          if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
          }
          
          await reply('⏳ Gerando sticker animado... aguarde!');
          
          // Baixar 18 imagens com cores diferentes
          const numFrames = 18;
          const downloadPromises = [];
          
          for (let i = 0; i < numFrames; i++) {
            const cor = cores[i % cores.length];
            const imageUrl = `https://huratera.sirv.com/PicsArt_08-01-10.00.42.png?profile=Example-Text&text.0.text=${encodeURIComponent(processedText)}&text.0.outline.color=000000&text.0.outline.blur=0&text.0.outline.opacity=55&text.0.color=${cor}&text.0.font.family=${fonteEscolhida}&text.0.font.weight=bold&text.0.background.color=ff0000`;
            const imagePath = path.join(tempDir, `frame_${String(i).padStart(3, '0')}.png`);
            
            downloadPromises.push(
              axios({
                url: imageUrl,
                method: 'GET',
                responseType: 'arraybuffer'
              }).then(response => {
                fs.writeFileSync(imagePath, response.data);
              })
            );
          }
          
          // Aguardar download de todas as imagens
          await Promise.all(downloadPromises);
          
          // Criar vídeo com ffmpeg
          const outputVideo = path.join(tempDir, 'output.mp4');
          const ffmpegCmd = `ffmpeg -framerate 10 -i ${path.join(tempDir, 'frame_%03d.png')} -vf "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=white" -c:v libx264 -pix_fmt yuv420p -t 2 ${outputVideo}`;
          
          await execAsync(ffmpegCmd);
          
          // Converter para webp animado
          const outputWebp = path.join(tempDir, 'output.webp');
          const webpCmd = `ffmpeg -i ${outputVideo} -vcodec libwebp -filter:v fps=fps=15 -lossless 0 -compression_level 6 -q:v 50 -loop 0 -preset picture -an -vsync 0 ${outputWebp}`;
          
          await execAsync(webpCmd);
          
          // Enviar sticker
          await sendSticker(nazu, from, {
            sticker: fs.readFileSync(outputWebp),
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: `👤 Usuario(a)ᮀ۟❁'￫\n🤖 Botᮀ۟❁'￫\n👑 Donoᮀ۟❁'￫\n🌐 Siteᮀ۟❁'￫`,
            type: 'image'
          }, {
            quoted: info
          });
          
          // Limpar arquivos temporários
          try {
            fs.rmSync(tempDir, { recursive: true, force: true });
          } catch (cleanupError) {
            console.error('Erro ao limpar arquivos temporários:', cleanupError);
          }
          
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao criar o sticker animado. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [breakText — index.js:26203](../funcoes/F00123.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`promisify`, `text.split`, `lines.push`, `lines.join`, `Math.floor`, `Math.random`, `path.join`, `Date.now`, `fs.existsSync`, `fs.mkdirSync`, `encodeURIComponent`, `String(i).padStart`, `String`, `downloadPromises.push`, `axios({
                url: imageUrl,
                method: 'GET',
                responseType: 'arraybuffer'
              }).then`, `axios`, `fs.writeFileSync`, `Promise.all`, `execAsync`, `fs.readFileSync`, `fs.rmSync`, `console.error`


# C0405 — !st

---
**Comando(s):** `!st` / `!stk` / `!sticker` / `!s`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26352 — `reply`:

````javascript
reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + command} (mencionando a mídia)`)
````

Envio em index.js:26354 — `reply`:

````javascript
reply(`O vídeo precisa ter no máximo 9.9 segundos para ser convertido em figurinha.`)
````

Envio em index.js:26356 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image',
            forceSquare: true
          }, {
            quoted: info
          })
````

Envio em index.js:26367 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26349:
````javascript
RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
````

Linha 26350:
````javascript
boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage
````

Linha 26351:
````javascript
boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage
````

Linha 26353:
````javascript
isVideo2 = !!boij
````

Linha 26355:
````javascript
buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image')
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
sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image',
            forceSquare: true
          }, {
            quoted: info
          })

sticker: buffer (linha 26357)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26352: se (!boij && !boij2)
26354: se (isVideo2 && boij.seconds > 9.9)
````

**Local:** [index.js:26344](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26344>) até linha 26369.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'st':
      case 'stk':
      case 'sticker':
      case 's':
        try {
          var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
          var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
          if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + command} (mencionando a mídia)`);
          var isVideo2 = !!boij;
          if (isVideo2 && boij.seconds > 9.9) return reply(`O vídeo precisa ter no máximo 9.9 segundos para ser convertido em figurinha.`);
          var buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image');
          await sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image',
            forceSquare: true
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

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0406 — !st2

---
**Comando(s):** `!st2` / `!stk2` / `!sticker2` / `!s2`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26378 — `reply`:

````javascript
reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + command} (mencionando a mídia)`)
````

Envio em index.js:26380 — `reply`:

````javascript
reply(`O vídeo precisa ter no máximo 9.9 segundos para ser convertido em figurinha.`)
````

Envio em index.js:26382 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image'
          }, {
            quoted: info
          })
````

Envio em index.js:26392 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26375:
````javascript
RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
````

Linha 26376:
````javascript
boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage
````

Linha 26377:
````javascript
boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage
````

Linha 26379:
````javascript
isVideo2 = !!boij
````

Linha 26381:
````javascript
buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image')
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
sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image'
          }, {
            quoted: info
          })

sticker: buffer (linha 26383)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26378: se (!boij && !boij2)
26380: se (isVideo2 && boij.seconds > 9.9)
````

**Local:** [index.js:26370](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26370>) até linha 26394.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'st2':
      case 'stk2':
      case 'sticker2':
      case 's2':
        try {
          var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
          var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
          if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + command} (mencionando a mídia)`);
          var isVideo2 = !!boij;
          if (isVideo2 && boij.seconds > 9.9) return reply(`O vídeo precisa ter no máximo 9.9 segundos para ser convertido em figurinha.`);
          var buffer = await getFileBuffer(isVideo2 ? boij : boij2, isVideo2 ? 'video' : 'image');
          await sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo2 ? 'video' : 'image'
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

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0407 — !figualeatoria

---
**Comando(s):** `!figualeatoria` / `!randomsticker`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26398 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            sticker: {
              url: `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${Math.floor(Math.random() * 8051)}).webp`
            }
          }, {
            quoted: info
          })
````

Envio em index.js:26407 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sticker: {
              url: `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${Math.floor(Math.random() * 8051)}).webp`
            } (linha 26399)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:26395](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26395>) até linha 26409.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'figualeatoria':
      case 'randomsticker':
        try {
          await nazu.sendMessage(from, {
            sticker: {
              url: `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${Math.floor(Math.random() * 8051)}).webp`
            }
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

`Math.floor`, `Math.random`, `console.error`


# C0408 — !rename

---
**Comando(s):** `!rename` / `!renomear` / `!mudarpack`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26414 — `reply`:

````javascript
reply('Você usou de forma errada... Marque uma figurinha.')
````

Envio em index.js:26418 — `reply`:

````javascript
reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`)
````

Envio em index.js:26428 — `reply`:

````javascript
reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`)
````

Envio em index.js:26434 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
      sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
      author: packname,
      packname: author,
      rename: true
    }, {
      quoted: info
    })
````

Envio em index.js:26444 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26415:
````javascript
author = ""
````

Linha 26416:
````javascript
packname = ""
````

Linha 26421:
````javascript
author = q.split("/")[0] || ""
````

Linha 26422:
````javascript
packname = q.split("/")[1] || ""
````

Linha 26424:
````javascript
packname = q
````

Linha 26425:
````javascript
author = ""
````

Linha 26430:
````javascript
encmediats = await getFileBuffer(
      info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage,
      'sticker'
    )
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
sendSticker(nazu, from, {
      sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
      author: packname,
      packname: author,
      rename: true
    }, {
      quoted: info
    })

sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}` (linha 26435)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26414: se (!isQuotedSticker)
26417: se (!q)
26420: se (q.includes("/"))
26427: se (!packname)
````

**Local:** [index.js:26410](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26410>) até linha 26446.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rename':
      case 'renomear':
      case 'mudarpack':
  try {
    if (!isQuotedSticker) return reply('Você usou de forma errada... Marque uma figurinha.');
    let author = "";
    let packname = "";
    if (!q) {
      return reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`);
    }
    if (q.includes("/")) {
      author = q.split("/")[0] || "";
      packname = q.split("/")[1] || "";
    } else {
      packname = q;
      author = "";
    }
    if (!packname) {
      return reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`);
    }
    const encmediats = await getFileBuffer(
      info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage,
      'sticker'
    );
    await sendSticker(nazu, from, {
      sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
      author: packname,
      packname: author,
      rename: true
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

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split`, `encmediats.toString`, `console.error`


# C0409 — !rgtake

---
**Comando(s):** `!rgtake`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26452 — `reply`:

````javascript
reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`)
````

Envio em index.js:26462 — `reply`:

````javascript
reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`)
````

Envio em index.js:26468 — `reply`:

````javascript
reply(`Autor e pacote salvos com sucesso!\nAutor: ${author || "(vazio)"}\nPacote: ${pack}`)
````

Envio em index.js:26471 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26449:
````javascript
author = ""
````

Linha 26450:
````javascript
pack = ""
````

Linha 26455:
````javascript
author = q.split("/")[0] || ""
````

Linha 26456:
````javascript
pack = q.split("/")[1] || ""
````

Linha 26458:
````javascript
pack = q
````

Linha 26459:
````javascript
author = ""
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(filePath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26451: se (!q)
26454: se (q.includes("/"))
26461: se (!pack)
````

**Local:** [index.js:26447](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26447>) até linha 26473.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rgtake':
  try {
    let author = "";
    let pack = "";
    if (!q) {
      return reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`);
    }
    if (q.includes("/")) {
      author = q.split("/")[0] || "";
      pack = q.split("/")[1] || "";
    } else {
      pack = q;
      author = "";
    }
    if (!pack) {
      return reply(`Formato errado, utilize:\n${prefix}${command} Autor/Pack\nEx: ${prefix}${command} By:/Kim`);
    }
  const filePath = pathz.join(USERS_DIR, 'take.json');
    const dataTake = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : {};
    dataTake[sender] = { author, pack };
    fs.writeFileSync(filePath, JSON.stringify(dataTake, null, 2), 'utf-8');
    reply(`Autor e pacote salvos com sucesso!\nAutor: ${author || "(vazio)"}\nPacote: ${pack}`);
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

`q.includes`, `q.split`, `pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0410 — !take

---
**Comando(s):** `!take`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26476 — `reply`:

````javascript
reply('Você usou de forma errada... Marque uma figurinha.')
````

Envio em index.js:26478 — `reply`:

````javascript
reply('Nenhum autor e pacote salvos. Use o comando *rgtake* primeiro.')
````

Envio em index.js:26480 — `reply`:

````javascript
reply('Você não tem autor e pacote salvos. Use o comando *rgtake* primeiro.')
````

Envio em index.js:26486 — `sendSticker`:

````javascript
sendSticker(nazu, from, {
            sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
            author: pack,
            packname: author,
            rename: true
          }, {
            quoted: info
          })
````

Envio em index.js:26496 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26485:
````javascript
encmediats = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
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
fs.readFileSync(filePath, 'utf-8')

sendSticker(nazu, from, {
            sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
            author: pack,
            packname: author,
            rename: true
          }, {
            quoted: info
          })

sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}` (linha 26487)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26476: se (!isQuotedSticker)
26478: se (!fs.existsSync(filePath))
26480: se (!dataTake[sender])
````

**Local:** [index.js:26474](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26474>) até linha 26498.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'take':
        try {
          if (!isQuotedSticker) return reply('Você usou de forma errada... Marque uma figurinha.');
          const filePath = pathz.join(USERS_DIR, 'take.json');
          if (!fs.existsSync(filePath)) return reply('Nenhum autor e pacote salvos. Use o comando *rgtake* primeiro.');
          const dataTake = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
          if (!dataTake[sender]) return reply('Você não tem autor e pacote salvos. Use o comando *rgtake* primeiro.');
          const {
            author,
            pack
          } = dataTake[sender];
          const encmediats = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker');
          await sendSticker(nazu, from, {
            sticker: `data:image/jpeg;base64,${encmediats.toString('base64')}`,
            author: pack,
            packname: author,
            rename: true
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

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `encmediats.toString`, `console.error`


# C0411 — !figurinhas

---
**Comando(s):** `!figurinhas` / `!stickerpack` / `!packfig`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26504 — `reply`:

````javascript
reply(`🎨 *Gerador de Figurinhas*\n\n🔢 *Como usar:*\n• Escolha quantas figurinhas deseja (1-15)\n• Ex: ${prefix}figurinhas 10\n• Ex: ${prefix}figurinhas 5\n\n✨ As figurinhas serão enviadas uma por uma!\n${isGroup ? '📬 *Nota:* Em grupos, as figurinhas serão enviadas no seu privado!' : ''}`)
````

Envio em index.js:26509 — `reply`:

````javascript
reply('❌ Número inválido! Escolha entre 1 e 15 figurinhas.')
````

Envio em index.js:26516 — `reply`:

````javascript
reply(`📬 Enviando ${quantidade} figurinha${quantidade > 1 ? 's' : ''} no seu privado...\n⏳ Aguarde um momento!`)
````

Envio em index.js:26518 — `reply`:

````javascript
reply(`🎨 Enviando ${quantidade} figurinha${quantidade > 1 ? 's' : ''}...\n⏳ Aguarde um momento!`)
````

Envio em index.js:26545 — `sendMessage`:

````javascript
nazu.sendMessage(destino, {
                sticker: stickerBuffer
              })
````

Envio em index.js:26563 — `sendMessage`:

````javascript
nazu.sendMessage(destino, {
            text: finalMsg
          })
````

Envio em index.js:26569 — `reply`:

````javascript
reply("🐝 Oh não! Aconteceu um errinho ao enviar as figurinhas. Tente de novo daqui a pouquinho, por favor! 🥺")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26506:
````javascript
quantidade = parseInt(q)
````

Linha 26522:
````javascript
successCount = 0
````

Linha 26523:
````javascript
failCount = 0
````

Linha 26530:
````javascript
randomNum = Math.floor(Math.random() * 8051)
````

Linha 26536:
````javascript
stickerUrl = `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${randomNum}).webp`
````

Linha 26537:
````javascript
stickerResponse = await axios.get(stickerUrl, {
                responseType: 'arraybuffer',
                timeout: 120000
              })
````

Linha 26542:
````javascript
stickerBuffer = Buffer.from(stickerResponse.data)
````

Linha 26561:
````javascript
finalMsg = `✅ Pronto!\n\n📊 *Resultado:*\n• Enviadas: ${successCount} figurinha${successCount !== 1 ? 's' : ''}\n${failCount > 0 ? `• Falhas: ${failCount}\n` : ''}`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sticker: stickerBuffer (linha 26546)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26504: se (!q)
26508: se (isNaN(quantidade) || quantidade < 1 || quantidade > 15)
26515: se (isGroup)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
26552: setTimeout — intervalo: 800
````

**Local:** [index.js:26500](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26500>) até linha 26571.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'figurinhas':
      case 'stickerpack':
      case 'packfig':
        try {
          if (!q) return reply(`🎨 *Gerador de Figurinhas*\n\n🔢 *Como usar:*\n• Escolha quantas figurinhas deseja (1-15)\n• Ex: ${prefix}figurinhas 10\n• Ex: ${prefix}figurinhas 5\n\n✨ As figurinhas serão enviadas uma por uma!\n${isGroup ? '📬 *Nota:* Em grupos, as figurinhas serão enviadas no seu privado!' : ''}`);
          
          const quantidade = parseInt(q);
          
          if (isNaN(quantidade) || quantidade < 1 || quantidade > 15) {
            return reply('❌ Número inválido! Escolha entre 1 e 15 figurinhas.');
          }
          
          // Destino: PV se for grupo, ou o próprio chat se for PV
          const destino = isGroup ? sender : from;
          
          if (isGroup) {
            await reply(`📬 Enviando ${quantidade} figurinha${quantidade > 1 ? 's' : ''} no seu privado...\n⏳ Aguarde um momento!`);
          } else {
            await reply(`🎨 Enviando ${quantidade} figurinha${quantidade > 1 ? 's' : ''}...\n⏳ Aguarde um momento!`);
          }
          
          const usedNumbers = new Set();
          let successCount = 0;
          let failCount = 0;
          
          for (let i = 0; i < quantidade; i++) {
            try {
              // Gerar número único
              let randomNum;
              do {
                randomNum = Math.floor(Math.random() * 8051);
              } while (usedNumbers.has(randomNum));
              
              usedNumbers.add(randomNum);
              
              // Buscar a figurinha
              const stickerUrl = `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${randomNum}).webp`;
              const stickerResponse = await axios.get(stickerUrl, {
                responseType: 'arraybuffer',
                timeout: 120000
              });
              
              const stickerBuffer = Buffer.from(stickerResponse.data);
              
              // Enviar figurinha
              await nazu.sendMessage(destino, {
                sticker: stickerBuffer
              });
              
              successCount++;
              
              // Pequeno delay para não sobrecarregar
              await new Promise(resolve => setTimeout(resolve, 800));
              
            } catch (stickerError) {
              console.error(`Erro ao enviar figurinha ${i + 1}:`, stickerError.message);
              failCount++;
            }
          }
          
          // Mensagem final
          const finalMsg = `✅ Pronto!\n\n📊 *Resultado:*\n• Enviadas: ${successCount} figurinha${successCount !== 1 ? 's' : ''}\n${failCount > 0 ? `• Falhas: ${failCount}\n` : ''}`;
          
          await nazu.sendMessage(destino, {
            text: finalMsg
          });
          
        } catch (e) {
          console.error('Erro no comando figurinhas:', e);
          await reply("🐝 Oh não! Aconteceu um errinho ao enviar as figurinhas. Tente de novo daqui a pouquinho, por favor! 🥺");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `Math.floor`, `Math.random`, `usedNumbers.has`, `usedNumbers.add`, `axios.get`, `Buffer.from`, `setTimeout`, `console.error`


# C0412 — !mention

---
**Comando(s):** `!mention`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26575 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26576 — `reply`:

````javascript
reply(`📢 *Configuração de Marcações*\n\n🔧 Escolha como deseja ser mencionado:\n\n✅ *${prefix}mention all* → Marcado em tudo (marcações e jogos).\n📢 *${prefix}mention marca* → Apenas em marcações de administradores.\n🎮 *${prefix}mention games* → Somente em jogos do bot.\n🚫 *${prefix}mention 0* → Não será mencionado em nenhuma ocasião.`)
````

Envio em index.js:26589 — `reply`:

````javascript
reply(`*${options[q.toLowerCase()]}*`)
````

Envio em index.js:26591 — `reply`:

````javascript
reply(`❌ Opção inválida! Use *${prefix}mention* para ver as opções.`)
````

Envio em index.js:26594 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26577:
````javascript
options = {
            all: '✨ Você agora será mencionado em todas as interações do bot, incluindo marcações de administradores e os jogos!',
            marca: '📢 A partir de agora, você será mencionado apenas quando um administrador marcar.',
            games: '🎮 Você optou por ser mencionado somente em jogos do bot.',
            0: '🔕 Silêncio ativado! Você não será mais mencionado pelo bot, nem em marcações nem em jogos.'
          }
````



### Retorno de buildGroupFilePath — [index.js:904](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:904>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26575: se (!isGroup)
26576: se (!q)
26583: se (options[q.toLowerCase()] !== undefined)
26584: se (!groupData.mark)
````
Barreiras locais de papel/contexto:

index.js:26575
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:26573](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26573>) até linha 26596.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mention':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!q) return reply(`📢 *Configuração de Marcações*\n\n🔧 Escolha como deseja ser mencionado:\n\n✅ *${prefix}mention all* → Marcado em tudo (marcações e jogos).\n📢 *${prefix}mention marca* → Apenas em marcações de administradores.\n🎮 *${prefix}mention games* → Somente em jogos do bot.\n🚫 *${prefix}mention 0* → Não será mencionado em nenhuma ocasião.`);
          let options = {
            all: '✨ Você agora será mencionado em todas as interações do bot, incluindo marcações de administradores e os jogos!',
            marca: '📢 A partir de agora, você será mencionado apenas quando um administrador marcar.',
            games: '🎮 Você optou por ser mencionado somente em jogos do bot.',
            0: '🔕 Silêncio ativado! Você não será mais mencionado pelo bot, nem em marcações nem em jogos.'
          };
          if (options[q.toLowerCase()] !== undefined) {
            if (!groupData.mark) {
              groupData.mark = {};
            }
            groupData.mark[sender] = q.toLowerCase();
            fs.writeFileSync(buildGroupFilePath(from), JSON.stringify(groupData, null, 2));
            return reply(`*${options[q.toLowerCase()]}*`);
          }
          reply(`❌ Opção inválida! Use *${prefix}mention* para ver as opções.`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0413 — !deletar

---
**Comando(s):** `!deletar` / `!delete` / `!del` / `!d`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:26601 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26602 — `reply`:

````javascript
reply("Marque uma mensagem.")
````

Envio em index.js:26612 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: stanzaId,
              participant: participant
            }
          })
````

Envio em index.js:26621 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26605:
````javascript
stanzaId = info.message.extendedTextMessage.contextInfo.stanzaId
````

Linha 26606:
````javascript
participant = info.message.extendedTextMessage.contextInfo.participant || menc_prt
````

Linha 26608:
````javascript
stanzaId = info.key.id
````

Linha 26609:
````javascript
participant = info.key.participant || menc_prt
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26601: se (!isGroupAdmin)
26602: se (!menc_prt)
26604: se (info.message.extendedTextMessage)
26607: se (info.message.viewOnceMessage)
````
Barreiras locais de papel/contexto:

index.js:26601
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

**Local:** [index.js:26597](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26597>) até linha 26623.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'deletar':
      case 'delete':
      case 'del':
      case 'd':
        if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
        if (!menc_prt) return reply("Marque uma mensagem.");
        let stanzaId, participant;
        if (info.message.extendedTextMessage) {
          stanzaId = info.message.extendedTextMessage.contextInfo.stanzaId;
          participant = info.message.extendedTextMessage.contextInfo.participant || menc_prt;
        } else if (info.message.viewOnceMessage) {
          stanzaId = info.key.id;
          participant = info.key.participant || menc_prt;
        }
        try {
          await nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: stanzaId,
              participant: participant
            }
          });
        } catch (error) {
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0414 — !apagar

---
**Comando(s):** `!apagar`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:26629 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26639 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: stanzaId,
                  participant: participant
                }
              })
````

Envio em index.js:26648 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26632:
````javascript
stanzaId = info.message.extendedTextMessage.contextInfo.stanzaId
````

Linha 26633:
````javascript
participant = info.message.extendedTextMessage.contextInfo.participant || menc_prt
````

Linha 26635:
````javascript
stanzaId = info.key.id
````

Linha 26636:
````javascript
participant = info.key.participant || menc_prt
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26625: se (args[0] && args[0].toLowerCase() === 'bot')
26628: se (menc_prt)
26629: se (!isGroupAdmin)
26631: se (info.message?.extendedTextMessage)
26634: se (info.message?.viewOnceMessage)
````
Barreiras locais de papel/contexto:

index.js:26629
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

**Local:** [index.js:26624](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26624>) até linha 26652.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'apagar':
        if (args[0] && args[0].toLowerCase() === 'bot') {
          args.shift();
        } else {
          if (menc_prt) {
            if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
            let stanzaId, participant;
            if (info.message?.extendedTextMessage) {
              stanzaId = info.message.extendedTextMessage.contextInfo.stanzaId;
              participant = info.message.extendedTextMessage.contextInfo.participant || menc_prt;
            } else if (info.message?.viewOnceMessage) {
              stanzaId = info.key.id;
              participant = info.key.participant || menc_prt;
            }
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: stanzaId,
                  participant: participant
                }
              });
            } catch (error) {
              reply("ocorreu um erro 💔");
            }
            break;
          }
        }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0].toLowerCase`, `args.shift`


# C0415 — !apagarbot

---
**Comando(s):** `!apagarbot` / `!limparbot` / `!clearbot`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin && !isOwner) return reply("Comando restrito a Administradores do grupo. 💔");
````


**Resposta:**

Envio em index.js:26656 — `reply`:

````javascript
reply("Este comando só pode ser usado em grupos. 💔")
````

Envio em index.js:26657 — `reply`:

````javascript
reply("Comando restrito a Administradores do grupo. 💔")
````

Envio em index.js:26669 — `reply`:

````javascript
reply(`ℹ️ Nenhuma mensagem enviada pelo bot nos últimos *${mins}* minuto(s) foi encontrada para apagar neste grupo.`)
````

Envio em index.js:26672 — `reply`:

````javascript
reply(`⏳ *INICIANDO LIMPEZA...*\n\nApagando *${messagesToDelete.length}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s)...`)
````

Envio em index.js:26679 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: true,
                  id: msg.id
                }
              })
````

Envio em index.js:26699 — `reply`:

````javascript
reply(`🗑️ *LIMPEZA CONCLUÍDA!*\n\nForam apagadas *${deletedCount}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s).`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26659:
````javascript
mins = parseInt(args[0])
````

Linha 26661:
````javascript
mins = 1
````

Linha 26664:
````javascript
mins = 1440
````

Linha 26667:
````javascript
messagesToDelete = getBotMessagesInLastMinutes(from, mins)
````

Linha 26675:
````javascript
deletedCount = 0
````



### Retorno de getBotMessagesInLastMinutes — [start/dados/src/utils/botMessageTracker.js:35](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/botMessageTracker.js:35>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 41:
````javascript
return rows;
````

Montagem dos retornos:

Linha 38:
````javascript
db = getDB()
````

Linha 39:
````javascript
cutoff = Date.now() - (minutes * 60 * 1000)
````

Linha 40:
````javascript
rows = db.prepare('SELECT id, timestamp FROM bot_sent_messages WHERE group_id = ? AND timestamp >= ? ORDER BY timestamp DESC').all(String(groupId), cutoff)
````

### Retorno de removeBotMessageRecordsBatch — [start/dados/src/utils/botMessageTracker.js:56](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/botMessageTracker.js:56>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26656: se (!isGroup)
26657: se (!isGroupAdmin && !isOwner)
26660: se (isNaN(mins) || mins <= 0)
26663: se (mins > 1440)
26668: se (!messagesToDelete || messagesToDelete.length === 0)
26694: se (deletedIds.length > 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
26691: setTimeout — intervalo: 60
````
Barreiras locais de papel/contexto:

index.js:26656
````javascript
if (!isGroup) return reply("Este comando só pode ser usado em grupos. 💔");
````

index.js:26657
````javascript
if (!isGroupAdmin && !isOwner) return reply("Comando restrito a Administradores do grupo. 💔");
````

**Local:** [index.js:26653](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26653>) até linha 26703.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'apagarbot':
      case 'limparbot':
      case 'clearbot':
        if (!isGroup) return reply("Este comando só pode ser usado em grupos. 💔");
        if (!isGroupAdmin && !isOwner) return reply("Comando restrito a Administradores do grupo. 💔");
        
        let mins = parseInt(args[0]);
        if (isNaN(mins) || mins <= 0) {
          mins = 1;
        }
        if (mins > 1440) {
          mins = 1440;
        }

        const messagesToDelete = getBotMessagesInLastMinutes(from, mins);
        if (!messagesToDelete || messagesToDelete.length === 0) {
          return reply(`ℹ️ Nenhuma mensagem enviada pelo bot nos últimos *${mins}* minuto(s) foi encontrada para apagar neste grupo.`);
        }

        await reply(`⏳ *INICIANDO LIMPEZA...*\n\nApagando *${messagesToDelete.length}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s)...`);

        (async () => {
          let deletedCount = 0;
          const deletedIds = [];
          for (const msg of messagesToDelete) {
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: true,
                  id: msg.id
                }
              });
              deletedCount++;
              deletedIds.push(msg.id);
            } catch (errDel) {
              console.error(`[ApagarBot] Erro ao deletar mensagem ${msg.id}:`, errDel.message);
            }
            await new Promise(r => setTimeout(r, 60));
          }

          if (deletedIds.length > 0) {
            removeBotMessageRecordsBatch(deletedIds);
          }

          try {
            await reply(`🗑️ *LIMPEZA CONCLUÍDA!*\n\nForam apagadas *${deletedCount}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s).`);
          } catch (e) {}
        })().catch(err => console.error('[ApagarBot Erro BG]:', err));

        break;
````

### Funções vinculadas

- [getBotMessagesInLastMinutes — start/dados/src/utils/botMessageTracker.js:35](../funcoes/F01201.md)
- [removeBotMessageRecordsBatch — start/dados/src/utils/botMessageTracker.js:56](../funcoes/F01203.md)
- [initBotMessageTrackerTable — start/dados/src/utils/botMessageTracker.js:5](../funcoes/F01199.md)
- [getDB — start/dados/src/funcs/pokemon/core/database.js:641](../funcoes/F00520.md)
- [initDatabase — start/dados/src/funcs/pokemon/core/database.js:21](../funcoes/F00510.md)
- [runMigrations — start/dados/src/funcs/pokemon/core/database.js:454](../funcoes/F00513.md)
- [repairPokemonRarities — start/dados/src/funcs/pokemon/core/database.js:558](../funcoes/F00514.md)
- [insertDefaultGyms — start/dados/src/funcs/pokemon/core/database.js:584](../funcoes/F00515.md)
- [seedBiomeImages — start/dados/src/funcs/pokemon/core/database.js:395](../funcoes/F00511.md)
- [getPokemonRarity — start/dados/src/funcs/pokemon/core/pokeapi.js:898](../funcoes/F00564.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `(async () => {
          let deletedCount = 0;
          const deletedIds = [];
          for (const msg of messagesToDelete) {
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: true,
                  id: msg.id
                }
              });
              deletedCount++;
              deletedIds.push(msg.id);
            } catch (errDel) {
              console.error(`[ApagarBot] Erro ao deletar mensagem ${msg.id}:`, errDel.message);
            }
            await new Promise(r => setTimeout(r, 60));
          }

          if (deletedIds.length > 0) {
            removeBotMessageRecordsBatch(deletedIds);
          }

          try {
            await reply(`🗑️ *LIMPEZA CONCLUÍDA!*\n\nForam apagadas *${deletedCount}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s).`);
          } catch (e) {}
        })().catch`, `async () => {
          let deletedCount = 0;
          const deletedIds = [];
          for (const msg of messagesToDelete) {
            try {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: true,
                  id: msg.id
                }
              });
              deletedCount++;
              deletedIds.push(msg.id);
            } catch (errDel) {
              console.error(`[ApagarBot] Erro ao deletar mensagem ${msg.id}:`, errDel.message);
            }
            await new Promise(r => setTimeout(r, 60));
          }

          if (deletedIds.length > 0) {
            removeBotMessageRecordsBatch(deletedIds);
          }

          try {
            await reply(`🗑️ *LIMPEZA CONCLUÍDA!*\n\nForam apagadas *${deletedCount}* mensagem(ns) enviada(s) pelo bot nos últimos *${mins}* minuto(s).`);
          } catch (e) {}
        }`, `deletedIds.push`, `console.error`, `setTimeout`


# C0416 — !blockuser

---
**Comando(s):** `!blockuser`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:26705 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26706 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:26708 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:26713 — `reply`:

````javascript
reply("Erro ao processar usuário mencionado")
````

Envio em index.js:26720 — `reply`:

````javascript
reply(`✅ Usuário @${getUserName(menc_os3)} bloqueado no grupo!\nMotivo: ${reason}`, {
            mentions: [menc_os3]
          })
````

Envio em index.js:26725 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26710:
````javascript
reason = q ? q.includes('@') ? q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Não informado" : q : 'Não informado'
````

Linha 26712:
````javascript
menc_os3 = (menc_os2 && menc_os2.includes(' ')) ? menc_os2.split(' ')[0] : menc_os2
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
26705: se (!isGroup)
26706: se (!isGroupAdmin)
26708: se (!menc_os2)
26713: se (!menc_os3)
````
Barreiras locais de papel/contexto:

index.js:26705
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26706
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:26704](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26704>) até linha 26727.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'blockuser':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("você precisa ser adm 💔");
        try {
          if (!menc_os2) return reply("Marque alguém 🙄");
          var reason;
          reason = q ? q.includes('@') ? q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Não informado" : q : 'Não informado';
          var menc_os3;
          menc_os3 = (menc_os2 && menc_os2.includes(' ')) ? menc_os2.split(' ')[0] : menc_os2;
          if (!menc_os3) return reply("Erro ao processar usuário mencionado");
          groupData.blockedUsers = groupData.blockedUsers || {};
          groupData.blockedUsers[menc_os3] = {
            reason,
            timestamp: Date.now()
          };
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Usuário @${getUserName(menc_os3)} bloqueado no grupo!\nMotivo: ${reason}`, {
            mentions: [menc_os3]
          });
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

`q.includes`, `q.split(' ').slice(1).join`, `q.split(' ').slice`, `q.split`, `menc_os2.includes`, `menc_os2.split`, `Date.now`, `fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0417 — !unblockuser

---
**Comando(s):** `!unblockuser`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:26729 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26730 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:26732 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:26734 — `reply`:

````javascript
reply(`ℹ️ Não há usuários bloqueados neste grupo.`)
````

Envio em index.js:26739 — `reply`:

````javascript
reply(`❌ O usuário @${getUserName(menc_os2)} não está bloqueado no grupo!`, {
              mentions: [menc_os2]
            })
````

Envio em index.js:26745 — `reply`:

````javascript
reply(`✅ Usuário @${getUserName(menc_os2)} desbloqueado no grupo!`, {
            mentions: [menc_os2]
          })
````

Envio em index.js:26750 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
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
26729: se (!isGroup)
26730: se (!isGroupAdmin)
26732: se (!menc_os2)
26733: se (!groupData.blockedUsers)
26738: se (!userToUnblock)
````
Barreiras locais de papel/contexto:

index.js:26729
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26730
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:26728](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26728>) até linha 26752.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'unblockuser':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("você precisa ser adm 💔");
        try {
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (!groupData.blockedUsers) {
            return reply(`ℹ️ Não há usuários bloqueados neste grupo.`);
          }
          const userToUnblock = groupData.blockedUsers[menc_os2] ? menc_os2 :
                               groupData.blockedUsers[getUserName(menc_os2)] ? getUserName(menc_os2) : null;
          if (!userToUnblock) {
            return reply(`❌ O usuário @${getUserName(menc_os2)} não está bloqueado no grupo!`, {
              mentions: [menc_os2]
            });
          }
          delete groupData.blockedUsers[userToUnblock];
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Usuário @${getUserName(menc_os2)} desbloqueado no grupo!`, {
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

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0418 — !listblocksgp

---
**Comando(s):** `!listblocksgp` / `!blocklist`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:26755 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26756 — `reply`:

````javascript
reply("você precisa ser adm 💔")
````

Envio em index.js:26760 — `reply`:

````javascript
reply(message)
````

Envio em index.js:26763 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26758:
````javascript
blockedUsers = groupData.blockedUsers ? Object.entries(groupData.blockedUsers).map(([user, data]) => `👤 *${getUserName(user)}* - Motivo: ${data.reason}`).join('\n') : 'Nenhum usuário bloqueado no grupo.'
````

Linha 26759:
````javascript
message = `🔒 *Usuários Bloqueados no Grupo - ${groupName}* 🔒\n\n${blockedUsers}`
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
26755: se (!isGroup)
26756: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:26755
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26756
````javascript
if (!isGroupAdmin) return reply("você precisa ser adm 💔");
````

**Local:** [index.js:26753](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26753>) até linha 26765.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listblocksgp':
      case 'blocklist':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("você precisa ser adm 💔");
        try {
          const blockedUsers = groupData.blockedUsers ? Object.entries(groupData.blockedUsers).map(([user, data]) => `👤 *${getUserName(user)}* - Motivo: ${data.reason}`).join('\n') : 'Nenhum usuário bloqueado no grupo.';
          const message = `🔒 *Usuários Bloqueados no Grupo - ${groupName}* 🔒\n\n${blockedUsers}`;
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

`Object.entries(groupData.blockedUsers).map(([user, data]) => `👤 *${getUserName(user)}* - Motivo: ${data.reason}`).join`, `Object.entries(groupData.blockedUsers).map`, `Object.entries`, `console.error`


# C0419 — !banir

---
**Comando(s):** `!banir` / `!ban` / `!b` / `!kick`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:26771 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26772 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26773 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:26774 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:26775 — `reply`:

````javascript
reply("❌ Não posso banir o dono do bot.")
````

Envio em index.js:26776 — `reply`:

````javascript
reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔")
````

Envio em index.js:26782 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            })
````

Envio em index.js:26788 — `reply`:

````javascript
reply(`✅ Usuário banido com sucesso!${q && q.length > 0 ? '\n\nMotivo: ' + q : ''}`)
````

Envio em index.js:26791 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26781:
````javascript
reason = q && q.length > 0 ? `\n📝 Motivo: ${q}` : ''
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26771: se (!isGroup)
26772: se (!isGroupAdmin)
26773: se (!isBotAdmin)
26774: se (!menc_os2)
26775: se (menc_os2 === nmrdn)
26776: se (menc_os2 === botNumber)
26780: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:26771
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26772
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:26773
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:26766](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26766>) até linha 26793.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'banir':
      case 'ban':
      case 'b':
      case 'kick':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (menc_os2 === nmrdn) return reply("❌ Não posso banir o dono do bot.");
          if (menc_os2 === botNumber) return reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔");
          await nazu.groupParticipantsUpdate(from, [menc_os2], 'remove');
          
          // Notificação X9 para banimento
          if (groupData.x9) {
            const reason = q && q.length > 0 ? `\n📝 Motivo: ${q}` : '';
            await nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          reply(`✅ Usuário banido com sucesso!${q && q.length > 0 ? '\n\nMotivo: ' + q : ''}`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupParticipantsUpdate`, `nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            }).catch`, `menc_os2.split`, `sender.split`, `console.error`


# C0420 — !ban2

---
**Comando(s):** `!ban2` / `!banir2`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:26798 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26799 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26800 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:26801 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:26802 — `reply`:

````javascript
reply("❌ Não posso banir o dono do bot.")
````

Envio em index.js:26803 — `reply`:

````javascript
reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔")
````

Envio em index.js:26806 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `⚠️ *ÚLTIMAS PALAVRAS!*\n\n@${menc_os2.split('@')[0]}, você tem *10 segundos* para dizer suas últimas palavras antes de ser banido! ⏰`,
            mentions: [menc_os2]
          })
````

Envio em index.js:26820 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            })
````

Envio em index.js:26826 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `👋 @${menc_os2.split('@')[0]} foi banido! Adeus! 🚪${q && q.length > 0 ? '\n\n📝 Motivo: ' + q : ''}`,
            mentions: [menc_os2]
          })
````

Envio em index.js:26832 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26819:
````javascript
reason = q && q.length > 0 ? `\n📝 Motivo: ${q}` : ''
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26798: se (!isGroup)
26799: se (!isGroupAdmin)
26800: se (!isBotAdmin)
26801: se (!menc_os2)
26802: se (menc_os2 === nmrdn)
26803: se (menc_os2 === botNumber)
26818: se (groupData.x9)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
26812: setTimeout — intervalo: 10000
````
Barreiras locais de papel/contexto:

index.js:26798
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26799
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:26800
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:26795](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26795>) até linha 26834.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ban2':
      case 'banir2':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          if (menc_os2 === nmrdn) return reply("❌ Não posso banir o dono do bot.");
          if (menc_os2 === botNumber) return reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔");
          
          // Aviso com contagem regressiva
          await nazu.sendMessage(from, {
            text: `⚠️ *ÚLTIMAS PALAVRAS!*\n\n@${menc_os2.split('@')[0]}, você tem *10 segundos* para dizer suas últimas palavras antes de ser banido! ⏰`,
            mentions: [menc_os2]
          });
          
          // Aguarda 10 segundos
          await new Promise(resolve => setTimeout(resolve, 10000));
          
          // Remove o usuário
          await nazu.groupParticipantsUpdate(from, [menc_os2], 'remove');
          
          // Notificação X9 para banimento
          if (groupData.x9) {
            const reason = q && q.length > 0 ? `\n📝 Motivo: ${q}` : '';
            await nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          await nazu.sendMessage(from, {
            text: `👋 @${menc_os2.split('@')[0]} foi banido! Adeus! 🚪${q && q.length > 0 ? '\n\n📝 Motivo: ' + q : ''}`,
            mentions: [menc_os2]
          });
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`menc_os2.split`, `setTimeout`, `nazu.groupParticipantsUpdate`, `nazu.sendMessage(from, {
              text: `🚪 *X9 Report:* @${menc_os2.split('@')[0]} foi removido(a) do grupo por @${sender.split('@')[0]}.${reason}`,
              mentions: [menc_os2, sender],
            }).catch`, `sender.split`, `console.error`


# C0421 — !bam

---
**Comando(s):** `!bam` / `!banfake`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:26838 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26839 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26840 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:26841 — `reply`:

````javascript
reply("❌ Não posso banir o dono do bot.")
````

Envio em index.js:26842 — `reply`:

````javascript
reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔")
````

Envio em index.js:26845 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: `⚠️ *ÚLTIMAS PALAVRAS!*\n\n@${menc_os2.split('@')[0]}, você tem *10 segundos* para dizer suas últimas palavras antes de ser banido! ⏰`,
            mentions: [menc_os2]
          })
````

Envio em index.js:26855 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: customMemeMsg.replace(/#user#/g, `@${menc_os2.split('@')[0]}`),
            mentions: [menc_os2]
          })
````

Envio em index.js:26861 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26852:
````javascript
defaultMemeMsg = `😂 *ERA MEME!*\n\n@${menc_os2.split('@')[0]}, relaxa, era só uma brincadeira! 🤣\n\nVocê não vai ser banido... dessa vez! 😎`
````

Linha 26853:
````javascript
customMemeMsg = groupData.bamMessage || defaultMemeMsg
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26838: se (!isGroup)
26839: se (!isGroupAdmin)
26840: se (!menc_os2)
26841: se (menc_os2 === nmrdn)
26842: se (menc_os2 === botNumber)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
26850: setTimeout — intervalo: 10000
26853: customMemeMsg = groupData.bamMessage || defaultMemeMsg
````
Barreiras locais de papel/contexto:

index.js:26838
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26839
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

**Local:** [index.js:26836](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26836>) até linha 26863.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'bam':
      case 'banfake':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
        if (!menc_os2) return reply("Marque alguém 🙄");
        if (menc_os2 === nmrdn) return reply("❌ Não posso banir o dono do bot.");
        if (menc_os2 === botNumber) return reply("❌ Ops! Eu faço parte da bagunça, não dá pra me remover 💔");
        
        try {
          await nazu.sendMessage(from, {
            text: `⚠️ *ÚLTIMAS PALAVRAS!*\n\n@${menc_os2.split('@')[0]}, você tem *10 segundos* para dizer suas últimas palavras antes de ser banido! ⏰`,
            mentions: [menc_os2]
          });
          
          await new Promise(resolve => setTimeout(resolve, 10000));
          
          const defaultMemeMsg = `😂 *ERA MEME!*\n\n@${menc_os2.split('@')[0]}, relaxa, era só uma brincadeira! 🤣\n\nVocê não vai ser banido... dessa vez! 😎`;
          const customMemeMsg = groupData.bamMessage || defaultMemeMsg;
          
          await nazu.sendMessage(from, {
            text: customMemeMsg.replace(/#user#/g, `@${menc_os2.split('@')[0]}`),
            mentions: [menc_os2]
          });
        } catch (e) {
          console.error('Erro no bam:', e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`menc_os2.split`, `setTimeout`, `customMemeMsg.replace`, `console.error`


# C0422 — !setbammsg

---
**Comando(s):** `!setbammsg` / `!editarbam`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:26867 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26868 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:26871 — `reply`:

````javascript
reply(`📝 *Configurar Mensagem do Bam*\n\nUse: ${prefix}setbammsg <mensagem>\n\n*Variável disponível:*\n#user# - Será substituído pelo nome do usuário\n\n*Exemplo:*\n${prefix}setbammsg 😂 Era só uma pegadinha #user#!\n\nPara ver a mensagem atual: ${prefix}verbammsg\nPara resetar: ${prefix}resetbammsg`)
````

Envio em index.js:26877 — `reply`:

````javascript
reply(`✅ *Mensagem do bam configurada!*\n\n📝 Nova mensagem:\n${q}\n\n💡 Use #user# para mencionar o usuário marcado.`)
````

Envio em index.js:26880 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26867: se (!isGroup)
26868: se (!isGroupAdmin)
26870: se (!q)
````
Barreiras locais de papel/contexto:

index.js:26867
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26868
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

**Local:** [index.js:26865](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26865>) até linha 26882.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setbammsg':
      case 'editarbam':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
        
        if (!q) {
          return reply(`📝 *Configurar Mensagem do Bam*\n\nUse: ${prefix}setbammsg <mensagem>\n\n*Variável disponível:*\n#user# - Será substituído pelo nome do usuário\n\n*Exemplo:*\n${prefix}setbammsg 😂 Era só uma pegadinha #user#!\n\nPara ver a mensagem atual: ${prefix}verbammsg\nPara resetar: ${prefix}resetbammsg`);
        }
        
        try {
          groupData.bamMessage = q;
          persistGroupData();
          await reply(`✅ *Mensagem do bam configurada!*\n\n📝 Nova mensagem:\n${q}\n\n💡 Use #user# para mencionar o usuário marcado.`);
        } catch (e) {
          console.error('Erro no setbammsg:', e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0423 — !verbammsg

---
**Comando(s):** `!verbammsg` / `!verbam`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:26886 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26891 — `reply`:

````javascript
reply(`📝 *Mensagem Atual do Bam:*\n\n${currentMsg}\n\n${!groupData.bamMessage ? '⚠️ Usando mensagem padrão\n\n' : ''}Para editar: ${prefix}setbammsg <nova_mensagem>`)
````

Envio em index.js:26894 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26889:
````javascript
defaultMsg = `😂 *ERA MEME!*\n\n#user#, relaxa, era só uma brincadeira! 🤣\n\nVocê não vai ser banido... dessa vez! 😎`
````

Linha 26890:
````javascript
currentMsg = groupData.bamMessage || defaultMsg
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26886: se (!isGroup)
````
Barreiras locais de papel/contexto:

index.js:26886
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:26884](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26884>) até linha 26896.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'verbammsg':
      case 'verbam':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        
        try {
          const defaultMsg = `😂 *ERA MEME!*\n\n#user#, relaxa, era só uma brincadeira! 🤣\n\nVocê não vai ser banido... dessa vez! 😎`;
          const currentMsg = groupData.bamMessage || defaultMsg;
          await reply(`📝 *Mensagem Atual do Bam:*\n\n${currentMsg}\n\n${!groupData.bamMessage ? '⚠️ Usando mensagem padrão\n\n' : ''}Para editar: ${prefix}setbammsg <nova_mensagem>`);
        } catch (e) {
          console.error('Erro no verbammsg:', e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0424 — !resetbammsg

---
**Comando(s):** `!resetbammsg` / `!resetarbam`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:26900 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26901 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:26906 — `reply`:

````javascript
reply(`✅ Mensagem do bam resetada para o padrão!\n\nUse ${prefix}verbammsg para ver a mensagem padrão.`)
````

Envio em index.js:26909 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



### Retorno de persistGroupData — [index.js:2153](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:2153>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26900: se (!isGroup)
26901: se (!isGroupAdmin)
````
Barreiras locais de papel/contexto:

index.js:26900
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26901
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

**Local:** [index.js:26898](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26898>) até linha 26911.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'resetbammsg':
      case 'resetarbam':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
        
        try {
          delete groupData.bamMessage;
          persistGroupData();
          await reply(`✅ Mensagem do bam resetada para o padrão!\n\nUse ${prefix}verbammsg para ver a mensagem padrão.`);
        } catch (e) {
          console.error('Erro no resetbammsg:', e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [persistGroupData — index.js:2153](../funcoes/F00046.md)
- [writeJsonFileAsync — index.js:623](../funcoes/F00012.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0425 — !linkgp

---
**Comando(s):** `!linkgp` / `!linkgroup`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:26916 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:26917 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:26918 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:26921 — `reply`:

````javascript
reply('https://chat.whatsapp.com/' + linkgc)
````

Envio em index.js:26924 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26920:
````javascript
linkgc = await nazu.groupInviteCode(from)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26916: se (!isGroup)
26917: se (!isGroupAdmin)
26918: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:26916
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:26917
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:26918
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:26913](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26913>) até linha 26926.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'linkgp':
      case 'linkgroup':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          var linkgc;
          linkgc = await nazu.groupInviteCode(from);
          await reply('https://chat.whatsapp.com/' + linkgc);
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

`nazu.groupInviteCode`, `console.error`


# C0426 — !solicitacoes

---
**Comando(s):** `!solicitacoes` / `!pendentes` / `!requests`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:26931 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:26932 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:26933 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:26965 — `reply`:

````javascript
reply('❌ Este recurso não está disponível na versão atual do WhatsApp ou não há solicitações pendentes.')
````

Envio em index.js:26969 — `reply`:

````javascript
reply('📭 Não há solicitações pendentes neste grupo.')
````

Envio em index.js:26982 — `reply`:

````javascript
reply(msg, { mentions: requests.map(r => r.jid) })
````

Envio em index.js:26985 — `reply`:

````javascript
reply("❌ Erro ao buscar solicitações. Verifique se há solicitações pendentes.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 26936:
````javascript
requests = []
````

Linha 26940:
````javascript
requests = await nazu.groupGetRequestParticipants(from)
````

Linha 26942:
````javascript
requests = await nazu.groupRequestParticipantsList(from)
````

Linha 26945:
````javascript
result = await nazu.query({
                tag: 'iq',
                attrs: {
                  type: 'get',
                  xmlns: 'w:g2',
                  to: from
                },
                content: [{ tag: 'membership_approval_requests', attrs: {} }]
              })
````

Linha 26956:
````javascript
requestsNode = result?.content?.find(n => n.tag === 'membership_approval_requests')
````

Linha 26958:
````javascript
requests = requestsNode.content
                  .filter(n => n.tag === 'membership_approval_request')
                  .map(n => ({ jid: n.attrs.jid }))
````

Linha 26972:
````javascript
msg = `📨 *Solicitações Pendentes* (${requests.length})\n\n`
````

Linha 26974:
````javascript
number = req.jid.split('@')[0]
````

Linha 26975:
````javascript
msg += `${index + 1}. @${number}\n`
````

Linha 26977:
````javascript
msg += `\n💡 Comandos disponíveis:\n`
````

Linha 26978:
````javascript
msg += `• ${prefix}aprovar @usuario - Aceitar uma solicitação\n`
````

Linha 26979:
````javascript
msg += `• ${prefix}aprovar all - Aceitar TODAS\n`
````

Linha 26980:
````javascript
msg += `• ${prefix}recusarsolic @usuario - Recusar solicitação`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26931: se (!isGroup)
26932: se (!isGroupAdmin)
26933: se (!isBotAdmin)
26939: se (typeof nazu.groupGetRequestParticipants === 'function')
26941: se (typeof nazu.groupRequestParticipantsList === 'function')
26957: se (requestsNode && requestsNode.content)
26968: se (!requests || requests.length === 0)
````
Barreiras locais de papel/contexto:

index.js:26931
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:26932
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

index.js:26933
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:26927](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26927>) até linha 26987.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'solicitacoes':
      case 'pendentes':
      case 'requests':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          
          // Função para obter solicitações pendentes (compatível com versões antigas do Baileys)
          let requests = [];
          try {
            // Tenta o método padrão se existir
            if (typeof nazu.groupGetRequestParticipants === 'function') {
              requests = await nazu.groupGetRequestParticipants(from);
            } else if (typeof nazu.groupRequestParticipantsList === 'function') {
              requests = await nazu.groupRequestParticipantsList(from);
            } else {
              // Fallback: fazer a query manualmente
              const result = await nazu.query({
                tag: 'iq',
                attrs: {
                  type: 'get',
                  xmlns: 'w:g2',
                  to: from
                },
                content: [{ tag: 'membership_approval_requests', attrs: {} }]
              });
              
              // Extrair participantes do resultado
              const requestsNode = result?.content?.find(n => n.tag === 'membership_approval_requests');
              if (requestsNode && requestsNode.content) {
                requests = requestsNode.content
                  .filter(n => n.tag === 'membership_approval_request')
                  .map(n => ({ jid: n.attrs.jid }));
              }
            }
          } catch (queryErr) {
            console.error('Erro ao buscar solicitações:', queryErr);
            return reply('❌ Este recurso não está disponível na versão atual do WhatsApp ou não há solicitações pendentes.');
          }
          
          if (!requests || requests.length === 0) {
            return reply('📭 Não há solicitações pendentes neste grupo.');
          }
          
          let msg = `📨 *Solicitações Pendentes* (${requests.length})\n\n`;
          requests.forEach((req, index) => {
            const number = req.jid.split('@')[0];
            msg += `${index + 1}. @${number}\n`;
          });
          msg += `\n💡 Comandos disponíveis:\n`;
          msg += `• ${prefix}aprovar @usuario - Aceitar uma solicitação\n`;
          msg += `• ${prefix}aprovar all - Aceitar TODAS\n`;
          msg += `• ${prefix}recusarsolic @usuario - Recusar solicitação`;
          
          await reply(msg, { mentions: requests.map(r => r.jid) });
        } catch (e) {
          console.error(e);
          await reply("❌ Erro ao buscar solicitações. Verifique se há solicitações pendentes.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupGetRequestParticipants`, `nazu.groupRequestParticipantsList`, `nazu.query`, `result?.content?.find`, `requestsNode.content
                  .filter(n => n.tag === 'membership_approval_request')
                  .map`, `requestsNode.content
                  .filter`, `console.error`, `requests.forEach`, `req.jid.split`, `requests.map`


# C0427 — !aprovar

---
**Comando(s):** `!aprovar` / `!aceitar` / `!approve`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:26992 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:26993 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:26994 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27020 — `reply`:

````javascript
reply('❌ Erro ao buscar solicitações pendentes.')
````

Envio em index.js:27024 — `reply`:

````javascript
reply('📭 Não há solicitações pendentes para aprovar.')
````

Envio em index.js:27042 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: `✅ *X9 Report:* ${approved.length} solicitações foram aprovadas em massa por @${sender.split('@')[0]}.`,
                mentions: [sender],
              })
````

Envio em index.js:27052 — `reply`:

````javascript
reply(responseMsg)
````

Envio em index.js:27056 — `reply`:

````javascript
reply(`❌ Marque alguém ou use "all" para aprovar todos.\n\n💡 Exemplos:\n• ${prefix}aprovar @usuario\n• ${prefix}aprovar all\n\nUse ${prefix}solicitacoes para ver pendentes.`)
````

Envio em index.js:27070 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  text: `✅ *X9 Report:* Solicitação de @${user.split('@')[0]} foi aprovada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                })
````

Envio em index.js:27091 — `reply`:

````javascript
reply(responseMsg, { mentions: [...approved, ...failed] })
````

Envio em index.js:27094 — `reply`:

````javascript
reply("❌ Erro ao aprovar solicitações.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27027:
````javascript
approved = []
````

Linha 27028:
````javascript
failed = []
````

Linha 27048:
````javascript
responseMsg = `✅ *Aprovação em Massa Concluída!*\n\n`
````

Linha 27049:
````javascript
responseMsg += `✅ Aprovados: ${approved.length}\n`
````

Linha 27050:
````javascript
responseMsg += `❌ Falhas: ${failed.length}\n`
````

Linha 27060:
````javascript
approved = []
````

Linha 27061:
````javascript
failed = []
````

Linha 27081:
````javascript
responseMsg = ''
````

Linha 27083:
````javascript
responseMsg += `✅ *Solicitações aprovadas:* (${approved.length})\n`
````

Linha 27084:
````javascript
responseMsg += `• @${u.split('@')[0]}\n`
````

Linha 27087:
````javascript
responseMsg += `\n❌ *Falhas:* (${failed.length})\n`
````

Linha 27088:
````javascript
responseMsg += `• @${u.split('@')[0]}\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
26992: se (!isGroup)
26993: se (!isGroupAdmin)
26994: se (!isBotAdmin)
26997: se (q && q.toLowerCase().trim() === 'all')
27001: se (typeof nazu.groupGetRequestParticipants === 'function')
27003: se (typeof nazu.groupRequestParticipantsList === 'function')
27012: se (requestsNode && requestsNode.content)
27023: se (!allRequests || allRequests.length === 0)
27041: se (groupData.x9 && approved.length > 0)
27050: se (failed.length > 0)
27055: se (!menc_jid2 || menc_jid2.length === 0)
27069: se (groupData.x9)
27082: se (approved.length > 0)
27086: se (failed.length > 0)
````
Barreiras locais de papel/contexto:

index.js:26992
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:26993
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

index.js:26994
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:26988](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:26988>) até linha 27096.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'aprovar':
      case 'aceitar':
      case 'approve':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          
          // Verificar se é "all" para aceitar todos
          if (q && q.toLowerCase().trim() === 'all') {
            // Função para obter solicitações pendentes (compatível com versões antigas do Baileys)
            let allRequests = [];
            try {
              if (typeof nazu.groupGetRequestParticipants === 'function') {
                allRequests = await nazu.groupGetRequestParticipants(from);
              } else if (typeof nazu.groupRequestParticipantsList === 'function') {
                allRequests = await nazu.groupRequestParticipantsList(from);
              } else {
                const result = await nazu.query({
                  tag: 'iq',
                  attrs: { type: 'get', xmlns: 'w:g2', to: from },
                  content: [{ tag: 'membership_approval_requests', attrs: {} }]
                });
                const requestsNode = result?.content?.find(n => n.tag === 'membership_approval_requests');
                if (requestsNode && requestsNode.content) {
                  allRequests = requestsNode.content
                    .filter(n => n.tag === 'membership_approval_request')
                    .map(n => ({ jid: n.attrs.jid }));
                }
              }
            } catch (queryErr) {
              console.error('Erro ao buscar solicitações:', queryErr);
              return reply('❌ Erro ao buscar solicitações pendentes.');
            }
            
            if (!allRequests || allRequests.length === 0) {
              return reply('📭 Não há solicitações pendentes para aprovar.');
            }
            
            const approved = [];
            const failed = [];
            
            for (const req of allRequests) {
              try {
                await nazu.groupRequestParticipantsUpdate(from, [req.jid], 'approve');
                approved.push(req.jid);
              } catch (err) {
                failed.push(req.jid);
                console.error(`Erro ao aprovar ${req.jid}:`, err);
              }
            }
            
            // Notificação X9 para aprovação em massa
            if (groupData.x9 && approved.length > 0) {
              await nazu.sendMessage(from, {
                text: `✅ *X9 Report:* ${approved.length} solicitações foram aprovadas em massa por @${sender.split('@')[0]}.`,
                mentions: [sender],
              }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
            }
            
            let responseMsg = `✅ *Aprovação em Massa Concluída!*\n\n`;
            responseMsg += `✅ Aprovados: ${approved.length}\n`;
            if (failed.length > 0) responseMsg += `❌ Falhas: ${failed.length}\n`;
            
            return reply(responseMsg);
          }
          
          if (!menc_jid2 || menc_jid2.length === 0) {
            return reply(`❌ Marque alguém ou use "all" para aprovar todos.\n\n💡 Exemplos:\n• ${prefix}aprovar @usuario\n• ${prefix}aprovar all\n\nUse ${prefix}solicitacoes para ver pendentes.`);
          }
          
          const usersToApprove = menc_jid2;
          const approved = [];
          const failed = [];
          
          for (const user of usersToApprove) {
            try {
              await nazu.groupRequestParticipantsUpdate(from, [user], 'approve');
              approved.push(user);
              
              // Notificação X9 para aprovação de solicitação
              if (groupData.x9) {
                await nazu.sendMessage(from, {
                  text: `✅ *X9 Report:* Solicitação de @${user.split('@')[0]} foi aprovada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
              }
            } catch (err) {
              failed.push(user);
              console.error(`Erro ao aprovar ${user}:`, err);
            }
          }
          
          let responseMsg = '';
          if (approved.length > 0) {
            responseMsg += `✅ *Solicitações aprovadas:* (${approved.length})\n`;
            approved.forEach(u => responseMsg += `• @${u.split('@')[0]}\n`);
          }
          if (failed.length > 0) {
            responseMsg += `\n❌ *Falhas:* (${failed.length})\n`;
            failed.forEach(u => responseMsg += `• @${u.split('@')[0]}\n`);
          }
          
          await reply(responseMsg, { mentions: [...approved, ...failed] });
        } catch (e) {
          console.error(e);
          await reply("❌ Erro ao aprovar solicitações.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().trim`, `q.toLowerCase`, `nazu.groupGetRequestParticipants`, `nazu.groupRequestParticipantsList`, `nazu.query`, `result?.content?.find`, `requestsNode.content
                    .filter(n => n.tag === 'membership_approval_request')
                    .map`, `requestsNode.content
                    .filter`, `console.error`, `nazu.groupRequestParticipantsUpdate`, `approved.push`, `failed.push`, `nazu.sendMessage(from, {
                text: `✅ *X9 Report:* ${approved.length} solicitações foram aprovadas em massa por @${sender.split('@')[0]}.`,
                mentions: [sender],
              }).catch`, `sender.split`, `nazu.sendMessage(from, {
                  text: `✅ *X9 Report:* Solicitação de @${user.split('@')[0]} foi aprovada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                }).catch`, `user.split`, `approved.forEach`, `u.split`, `failed.forEach`


# C0428 — !recusarsolic

---
**Comando(s):** `!recusarsolic` / `!recusarsolicitacao` / `!reject`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:27101 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:27102 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:27103 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27106 — `reply`:

````javascript
reply(`❌ Marque alguém ou mencione números.\n\n💡 Exemplo: ${prefix}recusarsolic @usuario\n\nUse ${prefix}solicitacoes para ver pendentes.`)
````

Envio em index.js:27120 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  text: `❌ *X9 Report:* Solicitação de @${user.split('@')[0]} foi recusada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                })
````

Envio em index.js:27141 — `reply`:

````javascript
reply(responseMsg, { mentions: [...rejected, ...failed] })
````

Envio em index.js:27144 — `reply`:

````javascript
reply("❌ Erro ao recusar solicitações.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27110:
````javascript
rejected = []
````

Linha 27111:
````javascript
failed = []
````

Linha 27131:
````javascript
responseMsg = ''
````

Linha 27133:
````javascript
responseMsg += `❌ *Solicitações recusadas:* (${rejected.length})\n`
````

Linha 27134:
````javascript
responseMsg += `• @${u.split('@')[0]}\n`
````

Linha 27137:
````javascript
responseMsg += `\n⚠️ *Falhas:* (${failed.length})\n`
````

Linha 27138:
````javascript
responseMsg += `• @${u.split('@')[0]}\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27101: se (!isGroup)
27102: se (!isGroupAdmin)
27103: se (!isBotAdmin)
27105: se (!menc_jid2 || menc_jid2.length === 0)
27119: se (groupData.x9)
27132: se (rejected.length > 0)
27136: se (failed.length > 0)
````
Barreiras locais de papel/contexto:

index.js:27101
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:27102
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

index.js:27103
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27097](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27097>) até linha 27146.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'recusarsolic':
      case 'recusarsolicitacao':
      case 'reject':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          
          if (!menc_jid2 || menc_jid2.length === 0) {
            return reply(`❌ Marque alguém ou mencione números.\n\n💡 Exemplo: ${prefix}recusarsolic @usuario\n\nUse ${prefix}solicitacoes para ver pendentes.`);
          }
          
          const usersToReject = menc_jid2;
          const rejected = [];
          const failed = [];
          
          for (const user of usersToReject) {
            try {
              await nazu.groupRequestParticipantsUpdate(from, [user], 'reject');
              rejected.push(user);
              
              // Notificação X9 para recusa de solicitação
              if (groupData.x9) {
                await nazu.sendMessage(from, {
                  text: `❌ *X9 Report:* Solicitação de @${user.split('@')[0]} foi recusada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
              }
            } catch (err) {
              failed.push(user);
              console.error(`Erro ao recusar ${user}:`, err);
            }
          }
          
          let responseMsg = '';
          if (rejected.length > 0) {
            responseMsg += `❌ *Solicitações recusadas:* (${rejected.length})\n`;
            rejected.forEach(u => responseMsg += `• @${u.split('@')[0]}\n`);
          }
          if (failed.length > 0) {
            responseMsg += `\n⚠️ *Falhas:* (${failed.length})\n`;
            failed.forEach(u => responseMsg += `• @${u.split('@')[0]}\n`);
          }
          
          await reply(responseMsg, { mentions: [...rejected, ...failed] });
        } catch (e) {
          console.error(e);
          await reply("❌ Erro ao recusar solicitações.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupRequestParticipantsUpdate`, `rejected.push`, `nazu.sendMessage(from, {
                  text: `❌ *X9 Report:* Solicitação de @${user.split('@')[0]} foi recusada por @${sender.split('@')[0]}.`,
                  mentions: [user, sender],
                }).catch`, `user.split`, `sender.split`, `console.error`, `failed.push`, `rejected.forEach`, `u.split`, `failed.forEach`


# C0429 — !autoaceitarsolic

---
**Comando(s):** `!autoaceitarsolic` / `!autoaprovar` / `!autoacceptr`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:27151 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:27152 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:27173 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:27176 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao configurar auto-aceitar.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27157:
````javascript
status = groupData.autoAcceptRequests ? 'ativado' : 'desativado'
````

Linha 27158:
````javascript
emoji = groupData.autoAcceptRequests ? '✅' : '❌'
````

Linha 27160:
````javascript
msg = `${emoji} *Auto-Aceitar Solicitações ${status}!*\n\n`
````

Linha 27163:
````javascript
msg += `🤖 O bot agora irá aprovar automaticamente todas as solicitações de entrada no grupo.\n\n`
````

Linha 27165:
````javascript
msg += `🔐 *Captcha ativo:* Novos membros precisarão resolver uma conta no PV antes de serem aceitos.\n\n`
````

Linha 27167:
````javascript
msg += `💡 Quer adicionar segurança? Use ${prefix}captchasolic para ativar verificação por captcha.\n\n`
````

Linha 27170:
````javascript
msg += `📝 Solicitações precisarão ser aprovadas manualmente pelos administradores.`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27151: se (!isGroup)
27152: se (!isGroupAdmin)
27162: se (groupData.autoAcceptRequests)
27164: se (groupData.captchaEnabled)
````
Barreiras locais de papel/contexto:

index.js:27151
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:27152
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

**Local:** [index.js:27147](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27147>) até linha 27178.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autoaceitarsolic':
      case 'autoaprovar':
      case 'autoacceptr':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
          
          groupData.autoAcceptRequests = !groupData.autoAcceptRequests;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          
          const status = groupData.autoAcceptRequests ? 'ativado' : 'desativado';
          const emoji = groupData.autoAcceptRequests ? '✅' : '❌';
          
          let msg = `${emoji} *Auto-Aceitar Solicitações ${status}!*\n\n`;
          
          if (groupData.autoAcceptRequests) {
            msg += `🤖 O bot agora irá aprovar automaticamente todas as solicitações de entrada no grupo.\n\n`;
            if (groupData.captchaEnabled) {
              msg += `🔐 *Captcha ativo:* Novos membros precisarão resolver uma conta no PV antes de serem aceitos.\n\n`;
            } else {
              msg += `💡 Quer adicionar segurança? Use ${prefix}captchasolic para ativar verificação por captcha.\n\n`;
            }
          } else {
            msg += `📝 Solicitações precisarão ser aprovadas manualmente pelos administradores.`;
          }
          
          await reply(msg);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao configurar auto-aceitar.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0430 — !captchasolic

---
**Comando(s):** `!captchasolic` / `!captcha` / `!captcharequests`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````


**Resposta:**

Envio em index.js:27183 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:27184 — `reply`:

````javascript
reply("Comando restrito a Administradores 💔")
````

Envio em index.js:27210 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:27213 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao configurar captcha.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27189:
````javascript
status = groupData.captchaEnabled ? 'ativado' : 'desativado'
````

Linha 27190:
````javascript
emoji = groupData.captchaEnabled ? '🔐' : '❌'
````

Linha 27192:
````javascript
msg = `${emoji} *Captcha para Solicitações ${status}!*\n\n`
````

Linha 27195:
````javascript
msg += `🔒 Quando alguém solicitar entrar no grupo:\n`
````

Linha 27196:
````javascript
msg += `1️⃣ Receberá uma conta matemática no PV\n`
````

Linha 27197:
````javascript
msg += `2️⃣ Terá 5 minutos para responder\n`
````

Linha 27198:
````javascript
msg += `3️⃣ Se acertar, será aprovado\n`
````

Linha 27199:
````javascript
msg += `4️⃣ Se errar ou não responder, será recusado\n\n`
````

Linha 27202:
````javascript
msg += `⚠️ *Atenção:* Para o captcha funcionar automaticamente, ative também:\n${prefix}autoaceitarsolic`
````

Linha 27204:
````javascript
msg += `✅ Auto-aceitar já está ativo! O captcha será usado automaticamente.`
````

Linha 27207:
````javascript
msg += `📝 Captcha desativado. ${groupData.autoAcceptRequests ? 'Solicitações serão aprovadas automaticamente sem verificação.' : 'Solicitações precisarão ser aprovadas manualmente.'}`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27183: se (!isGroup)
27184: se (!isGroupAdmin)
27194: se (groupData.captchaEnabled)
27201: se (!groupData.autoAcceptRequests)
````
Barreiras locais de papel/contexto:

index.js:27183
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:27184
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
````

**Local:** [index.js:27179](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27179>) até linha 27215.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'captchasolic':
      case 'captcha':
      case 'captcharequests':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores 💔");
          
          groupData.captchaEnabled = !groupData.captchaEnabled;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          
          const status = groupData.captchaEnabled ? 'ativado' : 'desativado';
          const emoji = groupData.captchaEnabled ? '🔐' : '❌';
          
          let msg = `${emoji} *Captcha para Solicitações ${status}!*\n\n`;
          
          if (groupData.captchaEnabled) {
            msg += `🔒 Quando alguém solicitar entrar no grupo:\n`;
            msg += `1️⃣ Receberá uma conta matemática no PV\n`;
            msg += `2️⃣ Terá 5 minutos para responder\n`;
            msg += `3️⃣ Se acertar, será aprovado\n`;
            msg += `4️⃣ Se errar ou não responder, será recusado\n\n`;
            
            if (!groupData.autoAcceptRequests) {
              msg += `⚠️ *Atenção:* Para o captcha funcionar automaticamente, ative também:\n${prefix}autoaceitarsolic`;
            } else {
              msg += `✅ Auto-aceitar já está ativo! O captcha será usado automaticamente.`;
            }
          } else {
            msg += `📝 Captcha desativado. ${groupData.autoAcceptRequests ? 'Solicitações serão aprovadas automaticamente sem verificação.' : 'Solicitações precisarão ser aprovadas manualmente.'}`;
          }
          
          await reply(msg);
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro ao configurar captcha.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0431 — !promover

---
**Comando(s):** `!promover` / `!promote`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27219 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27220 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27221 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27222 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:27227 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `⬆️ *X9 Report:* @${menc_os2.split('@')[0]} foi promovido(a) a ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            })
````

Envio em index.js:27233 — `reply`:

````javascript
reply(`✅ Usuário promovido a administrador!`)
````

Envio em index.js:27236 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27219: se (!isGroup)
27220: se (!isGroupAdmin)
27221: se (!isBotAdmin)
27222: se (!menc_os2)
27226: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27219
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27220
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27221
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27216](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27216>) até linha 27238.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'promover':
      case 'promote':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          await nazu.groupParticipantsUpdate(from, [menc_os2], 'promote');
          
          // Notificação X9 para promoção
          if (groupData.x9) {
            await nazu.sendMessage(from, {
              text: `⬆️ *X9 Report:* @${menc_os2.split('@')[0]} foi promovido(a) a ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          reply(`✅ Usuário promovido a administrador!`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupParticipantsUpdate`, `nazu.sendMessage(from, {
              text: `⬆️ *X9 Report:* @${menc_os2.split('@')[0]} foi promovido(a) a ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            }).catch`, `menc_os2.split`, `sender.split`, `console.error`


# C0432 — !rebaixar

---
**Comando(s):** `!rebaixar` / `!demote`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27242 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27243 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27244 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27245 — `reply`:

````javascript
reply("Marque alguém 🙄")
````

Envio em index.js:27250 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `⬇️ *X9 Report:* @${menc_os2.split('@')[0]} foi rebaixado(a) de ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            })
````

Envio em index.js:27256 — `reply`:

````javascript
reply(`✅ Usuário rebaixado com sucesso!`)
````

Envio em index.js:27259 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27242: se (!isGroup)
27243: se (!isGroupAdmin)
27244: se (!isBotAdmin)
27245: se (!menc_os2)
27249: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27242
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27243
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27244
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27239](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27239>) até linha 27261.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'rebaixar':
      case 'demote':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!menc_os2) return reply("Marque alguém 🙄");
          await nazu.groupParticipantsUpdate(from, [menc_os2], 'demote');
          
          // Notificação X9 para rebaixamento
          if (groupData.x9) {
            await nazu.sendMessage(from, {
              text: `⬇️ *X9 Report:* @${menc_os2.split('@')[0]} foi rebaixado(a) de ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          reply(`✅ Usuário rebaixado com sucesso!`);
        } catch (e) { 
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupParticipantsUpdate`, `nazu.sendMessage(from, {
              text: `⬇️ *X9 Report:* @${menc_os2.split('@')[0]} foi rebaixado(a) de ADM por @${sender.split('@')[0]}.`,
              mentions: [menc_os2, sender],
            }).catch`, `menc_os2.split`, `sender.split`, `console.error`


# C0433 — !setname

---
**Comando(s):** `!setname` / `!nomegp` / `!mudarnome` / `!alterarnome` / `!renomeargrupo`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27268 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27269 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27270 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27272 — `reply`:

````javascript
reply('❌ Digite um novo nome para o grupo.\n\n📝 *Uso:* ' + groupPrefix + 'nomegp Nome do Grupo')
````

Envio em index.js:27279 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `✏️ *X9 Report:* Nome do grupo alterado por @${sender.split('@')[0]}\n\n🔹 Anterior: *${oldName}*\n🔸 Novo: *${newName}*`,
              mentions: [sender],
            })
````

Envio em index.js:27285 — `reply`:

````javascript
reply(`✅ Nome do grupo alterado para: *${newName}*`)
````

Envio em index.js:27288 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27271:
````javascript
newName = q.trim()
````

Linha 27274:
````javascript
oldName = groupMetadata?.subject || 'Nome anterior'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27268: se (!isGroup)
27269: se (!isGroupAdmin)
27270: se (!isBotAdmin)
27272: se (!newName)
27278: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27268
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27269
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27270
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27262](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27262>) até linha 27290.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setname':
      case 'nomegp':
      case 'mudarnome':
      case 'alterarnome':
      case 'renomeargrupo':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const newName = q.trim();
          if (!newName) return reply('❌ Digite um novo nome para o grupo.\n\n📝 *Uso:* ' + groupPrefix + 'nomegp Nome do Grupo');
          
          const oldName = groupMetadata?.subject || 'Nome anterior';
          await nazu.groupUpdateSubject(from, newName);
          
          // Notificação X9 para mudança de nome
          if (groupData.x9) {
            await nazu.sendMessage(from, {
              text: `✏️ *X9 Report:* Nome do grupo alterado por @${sender.split('@')[0]}\n\n🔹 Anterior: *${oldName}*\n🔸 Novo: *${newName}*`,
              mentions: [sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          reply(`✅ Nome do grupo alterado para: *${newName}*`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `nazu.groupUpdateSubject`, `nazu.sendMessage(from, {
              text: `✏️ *X9 Report:* Nome do grupo alterado por @${sender.split('@')[0]}\n\n🔹 Anterior: *${oldName}*\n🔸 Novo: *${newName}*`,
              mentions: [sender],
            }).catch`, `sender.split`, `console.error`


# C0434 — !setdesc

---
**Comando(s):** `!setdesc` / `!descgrupo` / `!mudardesc` / `!alterardesc` / `!descricao`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27297 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27298 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27299 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27301 — `reply`:

````javascript
reply('❌ Digite uma nova descrição para o grupo.\n\n📝 *Uso:* ' + groupPrefix + 'descgrupo Descrição do grupo aqui')
````

Envio em index.js:27306 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
              text: `📝 *X9 Report:* Descrição do grupo alterada por @${sender.split('@')[0]}`,
              mentions: [sender],
            })
````

Envio em index.js:27312 — `reply`:

````javascript
reply(`✅ Descrição do grupo alterada!`)
````

Envio em index.js:27315 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27297: se (!isGroup)
27298: se (!isGroupAdmin)
27299: se (!isBotAdmin)
27301: se (!newDesc)
27305: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27297
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27298
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27299
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27291](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27291>) até linha 27317.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setdesc':
      case 'descgrupo':
      case 'mudardesc':
      case 'alterardesc':
      case 'descricao':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          const newDesc = q.trim();
          if (!newDesc) return reply('❌ Digite uma nova descrição para o grupo.\n\n📝 *Uso:* ' + groupPrefix + 'descgrupo Descrição do grupo aqui');
          await nazu.groupUpdateDescription(from, newDesc);
          
          // Notificação X9 para mudança de descrição
          if (groupData.x9) {
            await nazu.sendMessage(from, {
              text: `📝 *X9 Report:* Descrição do grupo alterada por @${sender.split('@')[0]}`,
              mentions: [sender],
            }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
          }
          
          reply(`✅ Descrição do grupo alterada!`);
        } catch (e) {
          console.error(e);
          reply("ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `nazu.groupUpdateDescription`, `nazu.sendMessage(from, {
              text: `📝 *X9 Report:* Descrição do grupo alterada por @${sender.split('@')[0]}`,
              mentions: [sender],
            }).catch`, `sender.split`, `console.error`


# C0435 — !setfoto

---
**Comando(s):** `!setfoto` / `!fotogrupo` / `!mudarfoto` / `!alterarfoto` / `!fotogp`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27324 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27325 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27326 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27327 — `reply`:

````javascript
reply('❌ Envie ou marque uma imagem para definir como foto do grupo.\n\n📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ' + groupPrefix + 'fotogrupo')
````

Envio em index.js:27331 — `reply`:

````javascript
reply('❌ Mídia inválida. Envie uma imagem.')
````

Envio em index.js:27342 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: `📸 *X9 Report:* Foto do grupo alterada por @${sender.split('@')[0]}`,
                mentions: [sender],
              })
````

Envio em index.js:27348 — `reply`:

````javascript
reply('✅ Foto do grupo alterada com sucesso!')
````

Envio em index.js:27351 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao alterar a foto do grupo. Verifique se o ffmpeg está instalado e a imagem é válida.')
````

Envio em index.js:27355 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao alterar a foto do grupo 💔")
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
27324: se (!isGroup)
27325: se (!isGroupAdmin)
27326: se (!isBotAdmin)
27327: se (!isQuotedImage && !isImage)
27331: se (!mediaInfo || mediaInfo.type !== 'image')
27341: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27324
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27325
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27326
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27318](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27318>) até linha 27357.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setfoto':
      case 'fotogrupo':
      case 'mudarfoto':
      case 'alterarfoto':
      case 'fotogp':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (!isQuotedImage && !isImage) return reply('❌ Envie ou marque uma imagem para definir como foto do grupo.\n\n📝 *Uso:* Envie uma imagem com o comando ou responda uma imagem com ' + groupPrefix + 'fotogrupo');
          
          const messageToUse = isQuotedImage ? quotedMessageContent : info.message;
          const mediaInfo = getMediaInfo(messageToUse);
          if (!mediaInfo || mediaInfo.type !== 'image') return reply('❌ Mídia inválida. Envie uma imagem.');
          
          const imageBuffer = await getFileBuffer(mediaInfo.media, 'image');
          
          try {
            // Processa a imagem com ffmpeg antes de atualizar
            const processedBuffer = await processImageForProfile(imageBuffer);
            await nazu.updateProfilePicture(from, processedBuffer);
            
            // Notificação X9 para mudança de foto
            if (groupData.x9) {
              await nazu.sendMessage(from, {
                text: `📸 *X9 Report:* Foto do grupo alterada por @${sender.split('@')[0]}`,
                mentions: [sender],
              }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
            }
            
            reply('✅ Foto do grupo alterada com sucesso!');
          } catch (updateError) {
            console.error('Erro ao alterar foto do grupo:', updateError);
            reply('❌ Ocorreu um erro ao alterar a foto do grupo. Verifique se o ffmpeg está instalado e a imagem é válida.');
          }
        } catch (e) {
          console.error('Erro no comando fotogrupo:', e);
          reply("❌ Ocorreu um erro ao alterar a foto do grupo 💔");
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

`nazu.updateProfilePicture`, `nazu.sendMessage(from, {
                text: `📸 *X9 Report:* Foto do grupo alterada por @${sender.split('@')[0]}`,
                mentions: [sender],
              }).catch`, `sender.split`, `console.error`


# C0436 — !marcar

---
**Comando(s):** `!marcar` / `!mark`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27360 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27361 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27362 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27367 — `reply`:

````javascript
reply(massMentionCheck.message)
````

Envio em index.js:27377 — `reply`:

````javascript
reply('❌ Nenhum membro para mencionar.')
````

Envio em index.js:27386 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            text: msg + membros.map(m => `➤ @${getUserName(m)}`).join('\n'),
            mentions: membros
          })
````

Envio em index.js:27392 — `reply`:

````javascript
reply("ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27365:
````javascript
massMentionCheck = checkMassMentionLimit(from, AllgroupMembers.length)
````

Linha 27370:
````javascript
path = pathz.join(GRUPOS_DIR, `${from}.json`)
````

Linha 27372:
````javascript
data = await optimizer.loadJsonWithCache(path, { mark: {} })
````

Linha 27376:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'games'].includes(data.mark[m]))
````

Linha 27385:
````javascript
msg = `📢 *Membros mencionados:* ${q ? `\n💬 *Mensagem:* ${q}` : ''}\n\n`
````



### Retorno de checkMassMentionLimit — [index.js:773](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:773>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 777:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 782:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 806:
````javascript
return {
      allowed: false,
      remainingUses: 0,
      resetTime: resetTime,
      message: `⚠️ *Proteção Anti-Ban Ativada pelo Dono*\n\n` +
               `Este grupo tem ${memberCount} membros. Para evitar banimento do número do bot pela Meta, ` +
               `o dono ativou uma proteção que limita comandos de marcação em massa a *${MASS_MENTION_MAX_USES} usos a cada 5 horas*.\n\n` +
               `⏰ Próximo uso disponível em: *${hours}h ${minutes}min*`
    };
````

Linha 819:
````javascript
return {
    allowed: true,
    remainingUses: MASS_MENTION_MAX_USES - groupData.uses.length,
    resetTime: null,
    message: null
  };
````

Montagem dos retornos:

Linha 785:
````javascript
data = loadMassMentionLimit()
````

Linha 786:
````javascript
now = Date.now()
````

Linha 793:
````javascript
groupData = data[groupId]
````

Linha 800:
````javascript
oldestUse = Math.min(...groupData.uses)
````

Linha 801:
````javascript
resetTime = oldestUse + MASS_MENTION_COOLDOWN
````

Linha 802:
````javascript
timeLeft = resetTime - now
````

Linha 803:
````javascript
hours = Math.floor(timeLeft / (60 * 60 * 1000))
````

Linha 804:
````javascript
minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000))
````

### Retorno de loadMassMentionConfig — [index.js:717](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:717>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 718:
````javascript
return massMentionConfigCache;
````

Linha 729:
````javascript
return massMentionConfigCache;
````

Montagem dos retornos:

Linha 721:
````javascript
massMentionConfigCache = JSON.parse(fs.readFileSync(MASS_MENTION_CONFIG_FILE, 'utf-8'))
````

Linha 723:
````javascript
massMentionConfigCache = {}
````

Linha 727:
````javascript
massMentionConfigCache = {}
````

### Retorno de registerMassMentionUse — [index.js:831](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:831>)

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
27360: se (!isGroup)
27361: se (!isGroupAdmin)
27362: se (!isBotAdmin)
27366: se (!massMentionCheck.allowed)
27373: se (!data.mark)
27377: se (!membros.length)
27381: se (configMarcar[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD)
````
Barreiras locais de papel/contexto:

index.js:27360
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27361
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27362
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27358](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27358>) até linha 27394.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'marcar':
      case 'mark':
        if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
        if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
        if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
        try {
          // Proteção Anti-Ban: Verifica rate limit para grupos grandes
          const massMentionCheck = checkMassMentionLimit(from, AllgroupMembers.length);
          if (!massMentionCheck.allowed) {
            return reply(massMentionCheck.message);
          }
          
          let path = pathz.join(GRUPOS_DIR, `${from}.json`);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          if (!data.mark) {
            data.mark = {};
          }
          let membros = AllgroupMembers.filter(m => !['0', 'games'].includes(data.mark[m]));
          if (!membros.length) return reply('❌ Nenhum membro para mencionar.');
          
          // Registra uso para grupos grandes (proteção anti-ban) se estiver ativa
          const configMarcar = loadMassMentionConfig();
          if (configMarcar[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD) {
            registerMassMentionUse(from);
          }
          
          let msg = `📢 *Membros mencionados:* ${q ? `\n💬 *Mensagem:* ${q}` : ''}\n\n`;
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

- [checkMassMentionLimit — index.js:773](../funcoes/F00019.md)
- [loadMassMentionConfig — index.js:717](../funcoes/F00015.md)
- [registerMassMentionUse — index.js:831](../funcoes/F00020.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadMassMentionLimit — index.js:742](../funcoes/F00017.md)
- [saveMassMentionLimit — index.js:757](../funcoes/F00018.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'games'].includes`, `membros.map(m => `➤ @${getUserName(m)}`).join`, `membros.map`, `console.error`


# C0437 — !grupo

---
**Comando(s):** `!grupo` / `!gp` / `!group`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27399 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27400 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27401 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27407 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: `🔓 *X9 Report:* Grupo aberto por @${sender.split('@')[0]}. Agora todos podem enviar mensagens.`,
                mentions: [sender],
              })
````

Envio em index.js:27413 — `reply`:

````javascript
reply('Grupo aberto.')
````

Envio em index.js:27419 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                text: `🔒 *X9 Report:* Grupo fechado por @${sender.split('@')[0]}. Apenas ADMs podem enviar mensagens.`,
                mentions: [sender],
              })
````

Envio em index.js:27425 — `reply`:

````javascript
reply('Grupo fechado.')
````

Envio em index.js:27429 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27399: se (!isGroup)
27400: se (!isGroupAdmin)
27401: se (!isBotAdmin)
27402: se (q.toLowerCase() === 'a' || q.toLowerCase() === 'o' || q.toLowerCase() === 'open' || q.toLowerCase() === 'abrir')
27406: se (groupData.x9)
27414: se (q.toLowerCase() === 'f' || q.toLowerCase() === 'c' || q.toLowerCase() === 'close' || q.toLowerCase() === 'fechar')
27418: se (groupData.x9)
````
Barreiras locais de papel/contexto:

index.js:27399
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27400
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27401
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27395](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27395>) até linha 27431.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'grupo':
      case 'gp':
      case 'group':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          if (q.toLowerCase() === 'a' || q.toLowerCase() === 'o' || q.toLowerCase() === 'open' || q.toLowerCase() === 'abrir') {
            await nazu.groupSettingUpdate(from, 'not_announcement');
            
            // Notificação X9 para abertura do grupo
            if (groupData.x9) {
              await nazu.sendMessage(from, {
                text: `🔓 *X9 Report:* Grupo aberto por @${sender.split('@')[0]}. Agora todos podem enviar mensagens.`,
                mentions: [sender],
              }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
            }
            
            await reply('Grupo aberto.');
          } else if (q.toLowerCase() === 'f' || q.toLowerCase() === 'c' || q.toLowerCase() === 'close' || q.toLowerCase() === 'fechar') {
            await nazu.groupSettingUpdate(from, 'announcement');
            
            // Notificação X9 para fechamento do grupo
            if (groupData.x9) {
              await nazu.sendMessage(from, {
                text: `🔒 *X9 Report:* Grupo fechado por @${sender.split('@')[0]}. Apenas ADMs podem enviar mensagens.`,
                mentions: [sender],
              }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
            }
            
            await reply('Grupo fechado.');
          }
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

`q.toLowerCase`, `nazu.groupSettingUpdate`, `nazu.sendMessage(from, {
                text: `🔓 *X9 Report:* Grupo aberto por @${sender.split('@')[0]}. Agora todos podem enviar mensagens.`,
                mentions: [sender],
              }).catch`, `sender.split`, `console.error`, `nazu.sendMessage(from, {
                text: `🔒 *X9 Report:* Grupo fechado por @${sender.split('@')[0]}. Apenas ADMs podem enviar mensagens.`,
                mentions: [sender],
              }).catch`


# C0438 — !opengp

---
**Comando(s):** `!opengp` / `!abrirgp`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````


**Resposta:**

Envio em index.js:27435 — `reply`:

````javascript
reply('Este comando só pode ser usado em grupos 💔')
````

Envio em index.js:27436 — `reply`:

````javascript
reply('Apenas administradores podem usar este comando 💔')
````

Envio em index.js:27437 — `reply`:

````javascript
reply(`Uso: ${groupPrefix}${command} HH:MM (24h)\nExemplos: ${groupPrefix}${command} 07:00 | ${groupPrefix}${command} off`)
````

Envio em index.js:27456 — `reply`:

````javascript
reply('✅ Agendamento diário para ABRIR o grupo foi removido.')
````

Envio em index.js:27462 — `reply`:

````javascript
reply(`⏰ ${timeValidation.error}\nExemplo: ${prefix}opengp 07:30`)
````

Envio em index.js:27466 — `reply`:

````javascript
reply(`⏰ Não consegui entender o horário informado. Use o formato HH:MM, por exemplo ${prefix}opengp 07:30`)
````

Envio em index.js:27484 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:27487 — `reply`:

````javascript
reply('Ocorreu um erro ao salvar o agendamento 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27438:
````javascript
rawArg = q.trim()
````

Linha 27460:
````javascript
timeValidation = validateTimeFormat(rawArg)
````

Linha 27464:
````javascript
normalizedTime = normalizeScheduleTime(rawArg)
````

Linha 27482:
````javascript
msg = `✅ Agendamento salvo! O grupo será ABERTO todos os dias às ${normalizedTime} (horário de São Paulo).`
````

Linha 27483:
````javascript
msg += '\n⚠️ Observação: Eu preciso ser administrador para efetivar a abertura no horário.'
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### scheduleGroupJob — [index.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3316>)

Envio em index.js:3340 — `sendMessage`:

````javascript
nazuInstance.sendMessage(groupId, { text: '🔓 Grupo aberto automaticamente pelo agendamento diário.' })
````

Envio em index.js:3348 — `sendMessage`:

````javascript
nazuInstance.sendMessage(groupId, { text: '🔒 Grupo fechado automaticamente pelo agendamento diário.' })
````


### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de unscheduleGroupJob — [index.js:3307](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3307>)

### Retorno de validateTimeFormat — [index.js:3086](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3086>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3088:
````javascript
return { valid: false, error: 'Horário inválido. O horário não pode ser vazio.' };
````

Linha 3094:
````javascript
return { valid: false, error: 'Formato inválido. Use HH:MM (24 horas).' };
````

Linha 3101:
````javascript
return { valid: false, error: 'Hora inválida. Use entre 00 e 23.' };
````

Linha 3105:
````javascript
return { valid: false, error: 'Minuto inválido. Use entre 00 e 59.' };
````

Linha 3110:
````javascript
return { valid: false, error: 'Use 23:59 como horário máximo.' };
````

Linha 3113:
````javascript
return { valid: true, timeStr };
````

### Retorno de normalizeScheduleTime — [index.js:3115](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3115>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3122:
````javascript
return `${hours}:${minutes}`;
````

Montagem dos retornos:

Linha 3117:
````javascript
trimmed = timeStr.trim()
````

Linha 3118:
````javascript
match = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
````

Linha 3120:
````javascript
hours = String(parseInt(match[1], 10)).padStart(2, '0')
````

Linha 3121:
````javascript
minutes = match[2]
````

### Retorno de scheduleGroupJob — [index.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3316>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath, 'utf-8')
````


Função scheduleGroupJob:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(filePath, 'utf8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27435: se (!isGroup)
27436: se (!isGroupAdmin)
27437: se (!q)
27445: se (argLower === 'off' || argLower === 'desativar' || argLower === 'remove' || argLower === 'rm')
27447: se (data.schedule?.lastRun)
27449: se (Object.keys(data.schedule.lastRun).length === 0)
27461: se (!timeValidation.valid)
27465: se (!normalizedTime)
27471: se (data.schedule.lastRun && typeof data.schedule.lastRun === 'object')
27473: se (Object.keys(data.schedule.lastRun).length === 0)
27483: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:27435
````javascript
if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
````

index.js:27436
````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````

**Local:** [index.js:27432](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27432>) até linha 27489.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'opengp':
      case  'abrirgp':
        try {
          if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
          if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
          if (!q) return reply(`Uso: ${groupPrefix}${command} HH:MM (24h)\nExemplos: ${groupPrefix}${command} 07:00 | ${groupPrefix}${command} off`);
          const rawArg = q.trim();
          const argLower = rawArg.toLowerCase();
          const groupFilePath = pathz.join(GRUPOS_DIR, `${from}.json`);
          let data = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath, 'utf-8')) : {};
          data.schedule = data.schedule || {};
          
          // Handle disabling the schedule
          if (argLower === 'off' || argLower === 'desativar' || argLower === 'remove' || argLower === 'rm') {
            delete data.schedule.openTime;
            if (data.schedule?.lastRun) {
              delete data.schedule.lastRun.open;
              if (Object.keys(data.schedule.lastRun).length === 0) {
                delete data.schedule.lastRun;
              }
            }
            writeJsonFile(groupFilePath, data);
            // Remove cron job in memory (se houver)
            try { unscheduleGroupJob(from, 'open'); } catch (e) {}
            return reply('✅ Agendamento diário para ABRIR o grupo foi removido.');
          }
          
          // Validate time format with enhanced validation
          const timeValidation = validateTimeFormat(rawArg);
          if (!timeValidation.valid) {
            return reply(`⏰ ${timeValidation.error}\nExemplo: ${prefix}opengp 07:30`);
          }
          const normalizedTime = normalizeScheduleTime(rawArg);
          if (!normalizedTime) {
            return reply(`⏰ Não consegui entender o horário informado. Use o formato HH:MM, por exemplo ${prefix}opengp 07:30`);
          }
          
          // Save the schedule
          data.schedule.openTime = normalizedTime;
          if (data.schedule.lastRun && typeof data.schedule.lastRun === 'object') {
            delete data.schedule.lastRun.open;
            if (Object.keys(data.schedule.lastRun).length === 0) {
              delete data.schedule.lastRun;
            }
          }
          writeJsonFile(groupFilePath, data);

          // (Re)agendar job em memória
          try { scheduleGroupJob(from, 'open', normalizedTime, nazu); } catch (e) { console.error('Erro ao agendar open cron:', e); }
          
          let msg = `✅ Agendamento salvo! O grupo será ABERTO todos os dias às ${normalizedTime} (horário de São Paulo).`;
          if (!isBotAdmin) msg += '\n⚠️ Observação: Eu preciso ser administrador para efetivar a abertura no horário.';
          await reply(msg);
        } catch (e) {
          console.error('Erro no opengp:', e);
          await reply('Ocorreu um erro ao salvar o agendamento 💔');
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [unscheduleGroupJob — index.js:3307](../funcoes/F00074.md)
- [validateTimeFormat — index.js:3086](../funcoes/F00062.md)
- [normalizeScheduleTime — index.js:3115](../funcoes/F00063.md)
- [scheduleGroupJob — index.js:3316](../funcoes/F00075.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [recordScheduleRun — index.js:3138](../funcoes/F00065.md)
- [getTodayStr — index.js:3164](../funcoes/F00068.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `rawArg.toLowerCase`, `pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Object.keys`, `console.error`


# C0439 — !closegp

---
**Comando(s):** `!closegp` / `!fechargp`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````


**Resposta:**

Envio em index.js:27493 — `reply`:

````javascript
reply('Este comando só pode ser usado em grupos 💔')
````

Envio em index.js:27494 — `reply`:

````javascript
reply('Apenas administradores podem usar este comando 💔')
````

Envio em index.js:27495 — `reply`:

````javascript
reply(`Uso: ${groupPrefix}${command} HH:MM (24h)\nExemplos: ${groupPrefix}${command} 22:30 | ${groupPrefix}${command} off`)
````

Envio em index.js:27514 — `reply`:

````javascript
reply('✅ Agendamento diário para FECHAR o grupo foi removido.')
````

Envio em index.js:27520 — `reply`:

````javascript
reply(`⏰ ${timeValidation.error}\nExemplo: ${prefix}closegp 22:30`)
````

Envio em index.js:27524 — `reply`:

````javascript
reply(`⏰ Não consegui entender o horário informado. Use o formato HH:MM, por exemplo ${prefix}closegp 22:30`)
````

Envio em index.js:27542 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:27545 — `reply`:

````javascript
reply('Ocorreu um erro ao salvar o agendamento 💔')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27496:
````javascript
rawArg = q.trim()
````

Linha 27518:
````javascript
timeValidation = validateTimeFormat(rawArg)
````

Linha 27522:
````javascript
normalizedTime = normalizeScheduleTime(rawArg)
````

Linha 27540:
````javascript
msg = `✅ Agendamento salvo! O grupo será FECHADO todos os dias às ${normalizedTime} (horário de São Paulo).`
````

Linha 27541:
````javascript
msg += '\n⚠️ Observação: Eu preciso ser administrador para efetivar o fechamento no horário.'
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### scheduleGroupJob — [index.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3316>)

Envio em index.js:3340 — `sendMessage`:

````javascript
nazuInstance.sendMessage(groupId, { text: '🔓 Grupo aberto automaticamente pelo agendamento diário.' })
````

Envio em index.js:3348 — `sendMessage`:

````javascript
nazuInstance.sendMessage(groupId, { text: '🔒 Grupo fechado automaticamente pelo agendamento diário.' })
````


### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de unscheduleGroupJob — [index.js:3307](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3307>)

### Retorno de validateTimeFormat — [index.js:3086](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3086>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3088:
````javascript
return { valid: false, error: 'Horário inválido. O horário não pode ser vazio.' };
````

Linha 3094:
````javascript
return { valid: false, error: 'Formato inválido. Use HH:MM (24 horas).' };
````

Linha 3101:
````javascript
return { valid: false, error: 'Hora inválida. Use entre 00 e 23.' };
````

Linha 3105:
````javascript
return { valid: false, error: 'Minuto inválido. Use entre 00 e 59.' };
````

Linha 3110:
````javascript
return { valid: false, error: 'Use 23:59 como horário máximo.' };
````

Linha 3113:
````javascript
return { valid: true, timeStr };
````

### Retorno de normalizeScheduleTime — [index.js:3115](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3115>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3122:
````javascript
return `${hours}:${minutes}`;
````

Montagem dos retornos:

Linha 3117:
````javascript
trimmed = timeStr.trim()
````

Linha 3118:
````javascript
match = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
````

Linha 3120:
````javascript
hours = String(parseInt(match[1], 10)).padStart(2, '0')
````

Linha 3121:
````javascript
minutes = match[2]
````

### Retorno de scheduleGroupJob — [index.js:3316](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3316>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath, 'utf-8')
````


Função scheduleGroupJob:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(filePath, 'utf8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27493: se (!isGroup)
27494: se (!isGroupAdmin)
27495: se (!q)
27503: se (argLower === 'off' || argLower === 'desativar' || argLower === 'remove' || argLower === 'rm')
27505: se (data.schedule?.lastRun)
27507: se (Object.keys(data.schedule.lastRun).length === 0)
27519: se (!timeValidation.valid)
27523: se (!normalizedTime)
27529: se (data.schedule.lastRun && typeof data.schedule.lastRun === 'object')
27531: se (Object.keys(data.schedule.lastRun).length === 0)
27541: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:27493
````javascript
if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
````

index.js:27494
````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````

**Local:** [index.js:27490](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27490>) até linha 27547.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'closegp':
      case 'fechargp':
        try {
          if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
          if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
          if (!q) return reply(`Uso: ${groupPrefix}${command} HH:MM (24h)\nExemplos: ${groupPrefix}${command} 22:30 | ${groupPrefix}${command} off`);
          const rawArg = q.trim();
          const argLower = rawArg.toLowerCase();
          const groupFilePath = pathz.join(GRUPOS_DIR, `${from}.json`);
          let data = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath, 'utf-8')) : {};
          data.schedule = data.schedule || {};
          
          // Handle disabling the schedule
          if (argLower === 'off' || argLower === 'desativar' || argLower === 'remove' || argLower === 'rm') {
            delete data.schedule.closeTime;
            if (data.schedule?.lastRun) {
              delete data.schedule.lastRun.close;
              if (Object.keys(data.schedule.lastRun).length === 0) {
                delete data.schedule.lastRun;
              }
            }
            writeJsonFile(groupFilePath, data);
            // Remove cron job in memory (se houver)
            try { unscheduleGroupJob(from, 'close'); } catch (e) {}
            return reply('✅ Agendamento diário para FECHAR o grupo foi removido.');
          }
          
          // Validate time format with enhanced validation
          const timeValidation = validateTimeFormat(rawArg);
          if (!timeValidation.valid) {
            return reply(`⏰ ${timeValidation.error}\nExemplo: ${prefix}closegp 22:30`);
          }
          const normalizedTime = normalizeScheduleTime(rawArg);
          if (!normalizedTime) {
            return reply(`⏰ Não consegui entender o horário informado. Use o formato HH:MM, por exemplo ${prefix}closegp 22:30`);
          }
          
          // Save the schedule
          data.schedule.closeTime = normalizedTime;
          if (data.schedule.lastRun && typeof data.schedule.lastRun === 'object') {
            delete data.schedule.lastRun.close;
            if (Object.keys(data.schedule.lastRun).length === 0) {
              delete data.schedule.lastRun;
            }
          }
          writeJsonFile(groupFilePath, data);

          // (Re)agendar job em memória
          try { scheduleGroupJob(from, 'close', normalizedTime, nazu); } catch (e) { console.error('Erro ao agendar close cron:', e); }
          
          let msg = `✅ Agendamento salvo! O grupo será FECHADO todos os dias às ${normalizedTime} (horário de São Paulo).`;
          if (!isBotAdmin) msg += '\n⚠️ Observação: Eu preciso ser administrador para efetivar o fechamento no horário.';
          await reply(msg);
        } catch (e) {
          console.error('Erro no closegp:', e);
          await reply('Ocorreu um erro ao salvar o agendamento 💔');
        }
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [unscheduleGroupJob — index.js:3307](../funcoes/F00074.md)
- [validateTimeFormat — index.js:3086](../funcoes/F00062.md)
- [normalizeScheduleTime — index.js:3115](../funcoes/F00063.md)
- [scheduleGroupJob — index.js:3316](../funcoes/F00075.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [buildGroupFilePath — index.js:904](../funcoes/F00023.md)
- [recordScheduleRun — index.js:3138](../funcoes/F00065.md)
- [getTodayStr — index.js:3164](../funcoes/F00068.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `rawArg.toLowerCase`, `pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `Object.keys`, `console.error`


# C0440 — !automsg

---
**Comando(s):** `!automsg`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````


**Resposta:**

Envio em index.js:27550 — `reply`:

````javascript
reply('Este comando só pode ser usado em grupos 💔')
````

Envio em index.js:27551 — `reply`:

````javascript
reply('Apenas administradores podem usar este comando 💔')
````

Envio em index.js:27556 — `reply`:

````javascript
reply(`📨 *Auto Mensagens*

Use os subcomandos:
• ${groupPrefix}automsg add - Adicionar mensagem
• ${groupPrefix}automsg list - Listar mensagens
• ${groupPrefix}automsg del [id] - Remover mensagem
• ${groupPrefix}automsg on [id] - Ativar mensagem
• ${groupPrefix}automsg off [id] - Desativar mensagem`)
````

Envio em index.js:27573 — `reply`:

````javascript
reply(`📨 *Adicionar Auto Mensagem*

Para adicionar, responda a uma mensagem (texto, imagem, vídeo, documento, figurinha ou áudio) e use:

${groupPrefix}automsg add HH:MM | descrição

Exemplos:
• ${groupPrefix}automsg add 08:00 | Bom dia!
• ${groupPrefix}automsg add 20:00 | Boa noite!

A mensagem será enviada todos os dias no horário especificado.`)
````

Envio em index.js:27592 — `reply`:

````javascript
reply(`⏰ ${timeValidation.error}\nExemplo: ${groupPrefix}automsg add 08:00 | Bom dia!`)
````

Envio em index.js:27597 — `reply`:

````javascript
reply(`⏰ Horário inválido. Use o formato HH:MM`)
````

Envio em index.js:27689 — `reply`:

````javascript
reply('❌ Tipo de mensagem não suportado. Use texto, imagem, vídeo, documento, figurinha ou áudio.')
````

Envio em index.js:27694 — `reply`:

````javascript
reply('❌ Você precisa responder a uma mensagem ou fornecer um texto após o horário.')
````

Envio em index.js:27707 — `reply`:

````javascript
reply(`✅ Mensagem automática adicionada!

🆔 ID: ${msgConfig.id}
⏰ Horário: ${normalizedTime}
📝 Tipo: ${msgConfig.type}
📋 Descrição: ${description}

A mensagem será enviada todos os dias às ${normalizedTime} (horário de São Paulo).`)
````

Envio em index.js:27720 — `reply`:

````javascript
reply('📭 Nenhuma mensagem automática configurada.')
````

Envio em index.js:27732 — `reply`:

````javascript
reply(listMsg)
````

Envio em index.js:27740 — `reply`:

````javascript
reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg del [id]`)
````

Envio em index.js:27745 — `reply`:

````javascript
reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.')
````

Envio em index.js:27766 — `reply`:

````javascript
reply(`✅ Mensagem automática removida!

🆔 ID: ${msgId}
⏰ Horário: ${removedMsg.time}`)
````

Envio em index.js:27776 — `reply`:

````javascript
reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg on [id]`)
````

Envio em index.js:27781 — `reply`:

````javascript
reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.')
````

Envio em index.js:27790 — `reply`:

````javascript
reply(`✅ Mensagem automática ativada!\n\n🆔 ID: ${onMsgId}`)
````

Envio em index.js:27797 — `reply`:

````javascript
reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg off [id]`)
````

Envio em index.js:27802 — `reply`:

````javascript
reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.')
````

Envio em index.js:27811 — `reply`:

````javascript
reply(`✅ Mensagem automática desativada!\n\n🆔 ID: ${offMsgId}`)
````

Envio em index.js:27815 — `reply`:

````javascript
reply(`❌ Subcomando inválido. Use: add, list, del, on ou off`)
````

Envio em index.js:27819 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao processar o comando de auto mensagem.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27566:
````javascript
groupFilePath = pathz.join(GRUPOS_DIR, `${from}.json`)
````

Linha 27567:
````javascript
data = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath, 'utf-8')) : {}
````

Linha 27587:
````javascript
description = descParts.join('|').trim() || 'Sem descrição'
````

Linha 27590:
````javascript
timeValidation = validateTimeFormat(timeStr)
````

Linha 27595:
````javascript
normalizedTime = normalizeScheduleTime(timeStr)
````

Linha 27601:
````javascript
msgConfig = {
                id: Date.now().toString(),
                time: normalizedTime,
                description: description,
                enabled: true,
                createdAt: new Date().toISOString(),
                createdBy: sender
              }
````

Linha 27723:
````javascript
listMsg = '📨 *Auto Mensagens Configuradas*\n\n'
````

Linha 27725:
````javascript
status = msg.enabled ? '✅' : '❌'
````

Linha 27726:
````javascript
listMsg += `${status} *${idx + 1}.* ID: ${msg.id}\n`
````

Linha 27727:
````javascript
listMsg += `   ⏰ Horário: ${msg.time}\n`
````

Linha 27728:
````javascript
listMsg += `   📝 Tipo: ${msg.type}\n`
````

Linha 27729:
````javascript
listMsg += `   📋 Descrição: ${msg.description}\n\n`
````

Linha 27738:
````javascript
msgId = args[1]
````

Linha 27743:
````javascript
msgIndex = data.autoMessages.findIndex(m => m.id === msgId)
````

Linha 27748:
````javascript
removedMsg = data.autoMessages[msgIndex]
````

Linha 27774:
````javascript
onMsgId = args[1]
````

Linha 27795:
````javascript
offMsgId = args[1]
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### scheduleAutoMessage — [index.js:3551](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3551>)

Envio em index.js:3673 — `sendMessage`:

````javascript
activeNazu.sendMessage(groupId, messageContent)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3576:
````javascript
filePath = pathz.join(GRUPOS_DIR, `${groupId}.json`)
````

Linha 3582:
````javascript
groupFileData = {}
````

Linha 3584:
````javascript
groupFileData = JSON.parse(fs.readFileSync(filePath, 'utf8'))
````

Linha 3590:
````javascript
autoMessages = groupFileData.autoMessages || []
````

Linha 3591:
````javascript
currentMsg = autoMessages.find(m => m.id === msgConfig.id)
````

Linha 3604:
````javascript
resolveAutoMsgPath = (mPath) => {
              if (!mPath) return null;
              if (fs.existsSync(mPath)) return mPath;
              const normalizedStr = String(mPath).replace(/\\/g, '/');
              const idx = normalizedStr.indexOf('midias/automsg');
              if (idx !== -1) {
                const subPath = normalizedStr.substring(idx);
                const localPath = pathz.join(__dirname, '..', subPath);
                if (fs.existsSync(localPath)) return localPath;
              }
              return null;
            }
````

Linha 3607:
````javascript
normalizedStr = String(mPath).replace(/\\/g, '/')
````

Linha 3608:
````javascript
idx = normalizedStr.indexOf('midias/automsg')
````

Linha 3610:
````javascript
subPath = normalizedStr.substring(idx)
````

Linha 3611:
````javascript
localPath = pathz.join(__dirname, '..', subPath)
````

Linha 3617:
````javascript
buildMessageContent = (msg) => {
              const content = {};
              if (msg.type === 'text') {
                if (!msg.content) { console.warn(`[AutoMsg] Mensagem texto sem conteúdo: ${msg.id}`); return null; }
                content.text = msg.content;
                return content;
              }

              // Para tipos de mídia: lê o arquivo como Buffer (evita URL inválida de disco)
              const mediaPath = resolveAutoMsgPath(msg.mediaPath);
              if (!mediaPath) {
                console.error(`[AutoMsg] Arquivo de mídia não encontrado para ID=${msg.id}: ${msg.mediaPath}`);
                return null;
              }

              let buffer;
              try { buffer = fs.readFileSync(mediaPath); } catch (readErr) {
                console.error(`[AutoMsg] Erro ao ler mídia ID=${msg.id}:`, readErr.message);
                return null;
              }

              if (msg.type === 'image') {
                content.image = buffer;
                if (msg.caption) content.caption = msg.caption;
              } else if (msg.type === 'video') {
                content.video = buffer;
                if (msg.caption) content.caption = msg.caption;
              } else if (msg.type === 'document') {
                content.document = buffer;
                content.fileName = msg.fileName || 'documento.pdf';
                if (msg.caption) content.caption = msg.caption;
              } else if (msg.type === 'sticker') {
                content.sticker = buffer;
              } else if (msg.type === 'audio') {
                content.audio = buffer;
                content.mimetype = 'audio/mp4';
                content.ptt = false;
              } else {
                console.warn(`[AutoMsg] Tipo desconhecido: ${msg.type}`);
                return null;
              }
              return content;
            }
````

Linha 3618:
````javascript
content = {}
````

Linha 3626:
````javascript
mediaPath = resolveAutoMsgPath(msg.mediaPath)
````

Linha 3633:
````javascript
buffer = fs.readFileSync(mediaPath)
````

Linha 3661:
````javascript
messageContent = buildMessageContent(currentMsg)
````


### Retorno de validateTimeFormat — [index.js:3086](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3086>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3088:
````javascript
return { valid: false, error: 'Horário inválido. O horário não pode ser vazio.' };
````

Linha 3094:
````javascript
return { valid: false, error: 'Formato inválido. Use HH:MM (24 horas).' };
````

Linha 3101:
````javascript
return { valid: false, error: 'Hora inválida. Use entre 00 e 23.' };
````

Linha 3105:
````javascript
return { valid: false, error: 'Minuto inválido. Use entre 00 e 59.' };
````

Linha 3110:
````javascript
return { valid: false, error: 'Use 23:59 como horário máximo.' };
````

Linha 3113:
````javascript
return { valid: true, timeStr };
````

### Retorno de normalizeScheduleTime — [index.js:3115](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3115>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3122:
````javascript
return `${hours}:${minutes}`;
````

Montagem dos retornos:

Linha 3117:
````javascript
trimmed = timeStr.trim()
````

Linha 3118:
````javascript
match = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
````

Linha 3120:
````javascript
hours = String(parseInt(match[1], 10)).padStart(2, '0')
````

Linha 3121:
````javascript
minutes = match[2]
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

### Retorno de ensureDirectoryExists — [start/dados/src/utils/helpers.js:489](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:489>)

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

### Retorno de scheduleAutoMessage — [index.js:3551](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3551>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3606:
````javascript
return mPath;
````

Linha 3612:
````javascript
return localPath;
````

Linha 3622:
````javascript
return content;
````

Linha 3658:
````javascript
return content;
````

Montagem dos retornos:

Linha 3607:
````javascript
normalizedStr = String(mPath).replace(/\\/g, '/')
````

Linha 3608:
````javascript
idx = normalizedStr.indexOf('midias/automsg')
````

Linha 3610:
````javascript
subPath = normalizedStr.substring(idx)
````

Linha 3611:
````javascript
localPath = pathz.join(__dirname, '..', subPath)
````

Linha 3618:
````javascript
content = {}
````

### Retorno de unscheduleAutoMessage — [index.js:3542](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3542>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(groupFilePath, 'utf-8')
````


Função scheduleAutoMessage:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(filePath, 'utf8')

fs.readFileSync(mediaPath)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27550: se (!isGroup)
27551: se (!isGroupAdmin)
27555: se (!subCommand)
27572: se (!q.includes('|'))
27591: se (!timeValidation.valid)
27596: se (!normalizedTime)
27610: se (quotedMessageContent)
27612: se (isQuotedImage || isQuotedVisuU || isQuotedVisuU2)
27629: se (isQuotedVideo)
27642: se (isQuotedDocument || isQuotedDocW)
27659: se (isQuotedSticker)
27671: se (isQuotedAudio)
27683: se (isQuotedMsg || isQuotedMsg2)
27693: se (!description || description === 'Sem descrição')
27719: se (data.autoMessages.length === 0)
27739: se (!msgId)
27744: se (msgIndex === -1)
27751: se (removedMsg.mediaPath && fs.existsSync(removedMsg.mediaPath))
27775: se (!onMsgId)
27780: se (!onMsg)
27796: se (!offMsgId)
27801: se (!offMsg)
````
Barreiras locais de papel/contexto:

index.js:27550
````javascript
if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
````

index.js:27551
````javascript
if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
````
Seletores internos (não confundir um estado interno com um comando digitável):

````javascript
[
  {
    "expression": "subCommand",
    "line": 27570,
    "cases": [
      "'add'",
      "'list'",
      "'lista'",
      "'del'",
      "'delete'",
      "'remover'",
      "'on'",
      "'ativar'",
      "'off'",
      "'desativar'",
      "default"
    ]
  }
]
````

**Local:** [index.js:27548](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27548>) até linha 27821.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'automsg':
        try {
          if (!isGroup) return reply('Este comando só pode ser usado em grupos 💔');
          if (!isGroupAdmin) return reply('Apenas administradores podem usar este comando 💔');
          
          const subCommand = args[0]?.toLowerCase();
          
          if (!subCommand) {
            return reply(`📨 *Auto Mensagens*

Use os subcomandos:
• ${groupPrefix}automsg add - Adicionar mensagem
• ${groupPrefix}automsg list - Listar mensagens
• ${groupPrefix}automsg del [id] - Remover mensagem
• ${groupPrefix}automsg on [id] - Ativar mensagem
• ${groupPrefix}automsg off [id] - Desativar mensagem`);
          }
          
          const groupFilePath = pathz.join(GRUPOS_DIR, `${from}.json`);
          let data = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath, 'utf-8')) : {};
          data.autoMessages = data.autoMessages || [];
          
          switch (subCommand) {
            case 'add':
              if (!q.includes('|')) {
                return reply(`📨 *Adicionar Auto Mensagem*

Para adicionar, responda a uma mensagem (texto, imagem, vídeo, documento, figurinha ou áudio) e use:

${groupPrefix}automsg add HH:MM | descrição

Exemplos:
• ${groupPrefix}automsg add 08:00 | Bom dia!
• ${groupPrefix}automsg add 20:00 | Boa noite!

A mensagem será enviada todos os dias no horário especificado.`);
              }
              
              const [timeStr, ...descParts] = args.slice(1).join(' ').split('|').map(s => s.trim());
              const description = descParts.join('|').trim() || 'Sem descrição';
              
              // Validar horário
              const timeValidation = validateTimeFormat(timeStr);
              if (!timeValidation.valid) {
                return reply(`⏰ ${timeValidation.error}\nExemplo: ${groupPrefix}automsg add 08:00 | Bom dia!`);
              }
              
              const normalizedTime = normalizeScheduleTime(timeStr);
              if (!normalizedTime) {
                return reply(`⏰ Horário inválido. Use o formato HH:MM`);
              }
              
              // Verificar se há mensagem respondida ou texto
              let msgConfig = {
                id: Date.now().toString(),
                time: normalizedTime,
                description: description,
                enabled: true,
                createdAt: new Date().toISOString(),
                createdBy: sender
              };
              
              if (quotedMessageContent) {
                // Processar mídia respondida
                if (isQuotedImage || isQuotedVisuU || isQuotedVisuU2) {
                  const mediaMsg = quotedMessageContent.imageMessage || 
                                  quotedMessageContent.viewOnceMessage?.message?.imageMessage ||
                                  quotedMessageContent.viewOnceMessageV2?.message?.imageMessage;
                  
                  const buffer = await getFileBuffer(mediaMsg, 'image');
                  const autoMsgDir = pathz.join(__dirname, '..', 'midias', 'automsg', from);
                  ensureDirectoryExists(autoMsgDir);
                  
                  const fileName = `${msgConfig.id}.jpg`;
                  const filePath = pathz.join(autoMsgDir, fileName);
                  fs.writeFileSync(filePath, buffer);
                  
                  msgConfig.type = 'image';
                  msgConfig.mediaPath = filePath;
                  msgConfig.caption = mediaMsg.caption || description;
                  
                } else if (isQuotedVideo) {
                  const buffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video');
                  const autoMsgDir = pathz.join(__dirname, '..', 'midias', 'automsg', from);
                  ensureDirectoryExists(autoMsgDir);
                  
                  const fileName = `${msgConfig.id}.mp4`;
                  const filePath = pathz.join(autoMsgDir, fileName);
                  fs.writeFileSync(filePath, buffer);
                  
                  msgConfig.type = 'video';
                  msgConfig.mediaPath = filePath;
                  msgConfig.caption = quotedMessageContent.videoMessage.caption || description;
                  
                } else if (isQuotedDocument || isQuotedDocW) {
                  const docMsg = quotedMessageContent.documentMessage || 
                                quotedMessageContent.documentWithCaptionMessage?.message?.documentMessage;
                  const buffer = await getFileBuffer(docMsg, 'document');
                  const autoMsgDir = pathz.join(__dirname, '..', 'midias', 'automsg', from);
                  ensureDirectoryExists(autoMsgDir);
                  
                  const ext = docMsg.fileName?.split('.').pop() || 'pdf';
                  const fileName = `${msgConfig.id}.${ext}`;
                  const filePath = pathz.join(autoMsgDir, fileName);
                  fs.writeFileSync(filePath, buffer);
                  
                  msgConfig.type = 'document';
                  msgConfig.mediaPath = filePath;
                  msgConfig.fileName = docMsg.fileName || 'documento.pdf';
                  msgConfig.caption = docMsg.caption || description;
                  
                } else if (isQuotedSticker) {
                  const buffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker');
                  const autoMsgDir = pathz.join(__dirname, '..', 'midias', 'automsg', from);
                  ensureDirectoryExists(autoMsgDir);
                  
                  const fileName = `${msgConfig.id}.webp`;
                  const filePath = pathz.join(autoMsgDir, fileName);
                  fs.writeFileSync(filePath, buffer);
                  
                  msgConfig.type = 'sticker';
                  msgConfig.mediaPath = filePath;
                  
                } else if (isQuotedAudio) {
                  const buffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio');
                  const autoMsgDir = pathz.join(__dirname, '..', 'midias', 'automsg', from);
                  ensureDirectoryExists(autoMsgDir);
                  
                  const fileName = `${msgConfig.id}.mp3`;
                  const filePath = pathz.join(autoMsgDir, fileName);
                  fs.writeFileSync(filePath, buffer);
                  
                  msgConfig.type = 'audio';
                  msgConfig.mediaPath = filePath;
                  
                } else if (isQuotedMsg || isQuotedMsg2) {
                  const text = quotedMessageContent.conversation || 
                              quotedMessageContent.extendedTextMessage?.text;
                  msgConfig.type = 'text';
                  msgConfig.content = text;
                } else {
                  return reply('❌ Tipo de mensagem não suportado. Use texto, imagem, vídeo, documento, figurinha ou áudio.');
                }
              } else {
                // Usar descrição como texto
                if (!description || description === 'Sem descrição') {
                  return reply('❌ Você precisa responder a uma mensagem ou fornecer um texto após o horário.');
                }
                msgConfig.type = 'text';
                msgConfig.content = description;
              }
              
              // Adicionar à lista
              data.autoMessages.push(msgConfig);
              writeJsonFile(groupFilePath, data);
              
              // Agendar
              scheduleAutoMessage(from, msgConfig, nazu);
              
              await reply(`✅ Mensagem automática adicionada!

🆔 ID: ${msgConfig.id}
⏰ Horário: ${normalizedTime}
📝 Tipo: ${msgConfig.type}
📋 Descrição: ${description}

A mensagem será enviada todos os dias às ${normalizedTime} (horário de São Paulo).`);
              break;
              
            case 'list':
            case 'lista':
              if (data.autoMessages.length === 0) {
                return reply('📭 Nenhuma mensagem automática configurada.');
              }
              
              let listMsg = '📨 *Auto Mensagens Configuradas*\n\n';
              data.autoMessages.forEach((msg, idx) => {
                const status = msg.enabled ? '✅' : '❌';
                listMsg += `${status} *${idx + 1}.* ID: ${msg.id}\n`;
                listMsg += `   ⏰ Horário: ${msg.time}\n`;
                listMsg += `   📝 Tipo: ${msg.type}\n`;
                listMsg += `   📋 Descrição: ${msg.description}\n\n`;
              });
              
              await reply(listMsg);
              break;
              
            case 'del':
            case 'delete':
            case 'remover':
              const msgId = args[1];
              if (!msgId) {
                return reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg del [id]`);
              }
              
              const msgIndex = data.autoMessages.findIndex(m => m.id === msgId);
              if (msgIndex === -1) {
                return reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.');
              }
              
              const removedMsg = data.autoMessages[msgIndex];
              
              // Remover arquivo de mídia se existir
              if (removedMsg.mediaPath && fs.existsSync(removedMsg.mediaPath)) {
                try {
                  fs.unlinkSync(removedMsg.mediaPath);
                } catch (e) {
                  console.error('Erro ao remover arquivo de mídia:', e);
                }
              }
              
              // Desagendar
              unscheduleAutoMessage(from, msgId);
              
              // Remover da lista
              data.autoMessages.splice(msgIndex, 1);
              writeJsonFile(groupFilePath, data);
              
              await reply(`✅ Mensagem automática removida!

🆔 ID: ${msgId}
⏰ Horário: ${removedMsg.time}`);
              break;
              
            case 'on':
            case 'ativar':
              const onMsgId = args[1];
              if (!onMsgId) {
                return reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg on [id]`);
              }
              
              const onMsg = data.autoMessages.find(m => m.id === onMsgId);
              if (!onMsg) {
                return reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.');
              }
              
              onMsg.enabled = true;
              writeJsonFile(groupFilePath, data);
              
              // Reagendar
              scheduleAutoMessage(from, onMsg, nazu);
              
              await reply(`✅ Mensagem automática ativada!\n\n🆔 ID: ${onMsgId}`);
              break;
              
            case 'off':
            case 'desativar':
              const offMsgId = args[1];
              if (!offMsgId) {
                return reply(`❌ Forneça o ID da mensagem.\nUso: ${groupPrefix}automsg off [id]`);
              }
              
              const offMsg = data.autoMessages.find(m => m.id === offMsgId);
              if (!offMsg) {
                return reply('❌ Mensagem não encontrada. Use automsg list para ver os IDs.');
              }
              
              offMsg.enabled = false;
              writeJsonFile(groupFilePath, data);
              
              // Desagendar
              unscheduleAutoMessage(from, offMsgId);
              
              await reply(`✅ Mensagem automática desativada!\n\n🆔 ID: ${offMsgId}`);
              break;
              
            default:
              return reply(`❌ Subcomando inválido. Use: add, list, del, on ou off`);
          }
        } catch (e) {
          console.error('Erro no automsg:', e);
          await reply('❌ Ocorreu um erro ao processar o comando de auto mensagem.');
        }
        break;
````

### Funções vinculadas

- [validateTimeFormat — index.js:3086](../funcoes/F00062.md)
- [normalizeScheduleTime — index.js:3115](../funcoes/F00063.md)
- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [scheduleAutoMessage — index.js:3551](../funcoes/F00080.md)
- [unscheduleAutoMessage — index.js:3542](../funcoes/F00079.md)
- [resolveAutoMsgPath — index.js:3604](../funcoes/F00081.md)
- [buildMessageContent — index.js:3617](../funcoes/F00082.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0]?.toLowerCase`, `pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `q.includes`, `args.slice(1).join(' ').split('|').map`, `args.slice(1).join(' ').split`, `args.slice(1).join`, `args.slice`, `s.trim`, `descParts.join('|').trim`, `descParts.join`, `Date.now().toString`, `Date.now`, `new Date().toISOString`, `fs.writeFileSync`, `docMsg.fileName?.split('.').pop`, `docMsg.fileName?.split`, `data.autoMessages.push`, `data.autoMessages.forEach`, `data.autoMessages.findIndex`, `fs.unlinkSync`, `console.error`, `data.autoMessages.splice`, `data.autoMessages.find`


# C0441 — !chaveamento

---
**Comando(s):** `!chaveamento`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:27824 — `reply`:

````javascript
reply("Este comando só pode ser usado em grupos 💔")
````

Envio em index.js:27829 — `reply`:

````javascript
reply(`❌ Forneça exatamente 16 nomes! Você forneceu ${participantes.length}. Exemplo: ${prefix}${command} nome1,nome2,...,nome16`)
````

Envio em index.js:27832 — `reply`:

````javascript
reply(`❌ Forneça exatamente 16 nomes! Você forneceu 0. Exemplo: ${prefix}${command} nome1,nome2,...,nome16`)
````

Envio em index.js:27868 — `reply`:

````javascript
reply(mensagem)
````

Envio em index.js:27871 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27825:
````javascript
participantes = []
````

Linha 27827:
````javascript
participantes = q.split(',').map(n => n.trim()).filter(n => n)
````

Linha 27834:
````javascript
participantes = participantes.sort(() => Math.random() - 0.5)
````

Linha 27839:
````javascript
mensagem = `🏆 *Chaveamento do Torneio* 🏆\n\n`
````

Linha 27841:
````javascript
mensagem += `📌 *Grupo 1*\n`
````

Linha 27844:
````javascript
mensagem += `  ${i + 1}. ${p.includes('@') ? `@${getUserName(p)}` : p}\n`
````

Linha 27847:
````javascript
mensagem += `\n*Confrontos do Grupo 1*:\n`
````

Linha 27849:
````javascript
p1 = confronto[0].includes('@') ? `@${getUserName(confronto[0])}` : confronto[0]
````

Linha 27850:
````javascript
p2 = confronto[1].includes('@') ? `@${getUserName(confronto[1])}` : confronto[1]
````

Linha 27852:
````javascript
mensagem += `  🥊 Partida ${i + 1}: ${p1} vs ${p2}\n`
````

Linha 27855:
````javascript
mensagem += `\n📌 *Grupo 2*\n`
````

Linha 27858:
````javascript
mensagem += `  ${i + 1}. ${p.includes('@') ? `@${getUserName(p)}` : p}\n`
````

Linha 27861:
````javascript
mensagem += `\n*Confrontos do Grupo 2*:\n`
````

Linha 27863:
````javascript
p1 = confronto[0].includes('@') ? `@${getUserName(confronto[0])}` : confronto[0]
````

Linha 27864:
````javascript
p2 = confronto[1].includes('@') ? `@${getUserName(confronto[1])}` : confronto[1]
````

Linha 27866:
````javascript
mensagem += `  🥊 Partida ${i + 1}: ${p1} vs ${p2}\n`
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
27824: se (!isGroup)
27826: se (q)
27828: se (participantes.length !== 16)
````
Barreiras locais de papel/contexto:

index.js:27824
````javascript
if (!isGroup) return reply("Este comando só pode ser usado em grupos 💔");
````

**Local:** [index.js:27822](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27822>) até linha 27873.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'chaveamento':
        try {
          if (!isGroup) return reply("Este comando só pode ser usado em grupos 💔");
          let participantes = [];
          if (q) {
            participantes = q.split(',').map(n => n.trim()).filter(n => n);
            if (participantes.length !== 16) {
              return reply(`❌ Forneça exatamente 16 nomes! Você forneceu ${participantes.length}. Exemplo: ${prefix}${command} nome1,nome2,...,nome16`);
            }
          } else {
            return reply(`❌ Forneça exatamente 16 nomes! Você forneceu 0. Exemplo: ${prefix}${command} nome1,nome2,...,nome16`);
          }
          participantes = participantes.sort(() => Math.random() - 0.5);
          const grupo1 = participantes.slice(0, 8);
          const grupo2 = participantes.slice(8, 16);
          const confrontosGrupo1 = [[grupo1[0], grupo1[1]], [grupo1[2], grupo1[3]], [grupo1[4], grupo1[5]], [grupo1[6], grupo1[7]]];
          const confrontosGrupo2 = [[grupo2[0], grupo2[1]], [grupo2[2], grupo2[3]], [grupo2[4], grupo2[5]], [grupo2[6], grupo2[7]]];
          let mensagem = `🏆 *Chaveamento do Torneio* 🏆\n\n`;
          
          mensagem += `📌 *Grupo 1*\n`;
          grupo1.forEach((p, i) => {
            
            mensagem += `  ${i + 1}. ${p.includes('@') ? `@${getUserName(p)}` : p}\n`;
          });
          
          mensagem += `\n*Confrontos do Grupo 1*:\n`;
          confrontosGrupo1.forEach((confronto, i) => {
            const p1 = confronto[0].includes('@') ? `@${getUserName(confronto[0])}` : confronto[0];
            const p2 = confronto[1].includes('@') ? `@${getUserName(confronto[1])}` : confronto[1];
            
            mensagem += `  🥊 Partida ${i + 1}: ${p1} vs ${p2}\n`;
          });
          
          mensagem += `\n📌 *Grupo 2*\n`;
          grupo2.forEach((p, i) => {
            
            mensagem += `  ${i + 1}. ${p.includes('@') ? `@${getUserName(p)}` : p}\n`;
          });
          
          mensagem += `\n*Confrontos do Grupo 2*:\n`;
          confrontosGrupo2.forEach((confronto, i) => {
            const p1 = confronto[0].includes('@') ? `@${getUserName(confronto[0])}` : confronto[0];
            const p2 = confronto[1].includes('@') ? `@${getUserName(confronto[1])}` : confronto[1];
            
            mensagem += `  🥊 Partida ${i + 1}: ${p1} vs ${p2}\n`;
          });
          await reply(mensagem);
        } catch (e) {
          console.error('Erro no comando chaveamento:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split(',').map(n => n.trim()).filter`, `q.split(',').map`, `q.split`, `n.trim`, `participantes.sort`, `Math.random`, `participantes.slice`, `grupo1.forEach`, `p.includes`, `confrontosGrupo1.forEach`, `confronto[0].includes`, `confronto[1].includes`, `grupo2.forEach`, `confrontosGrupo2.forEach`, `console.error`


# C0442 — !sorteionum

---
**Comando(s):** `!sorteionum`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:27876 — `reply`:

````javascript
reply(`Por favor, forneça um intervalo de números. Exemplo: ${prefix}sorteionum 1-50`)
````

Envio em index.js:27878 — `reply`:

````javascript
reply('❌ Intervalo inválido! Use o formato: min-max (ex.: 1-50).')
````

Envio em index.js:27880 — `reply`:

````javascript
reply(`🎲 *Sorteio de Número* 🎲\n\nNúmero sorteado: *${numeroSorteado}*`)
````

Envio em index.js:27883 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27879:
````javascript
numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27876: se (!q)
27878: se (isNaN(min) || isNaN(max) || min >= max)
````

**Local:** [index.js:27874](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27874>) até linha 27885.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sorteionum':
        try {
          if (!q) return reply(`Por favor, forneça um intervalo de números. Exemplo: ${prefix}sorteionum 1-50`);
          const [min, max] = q.split('-').map(n => parseInt(n.trim()));
          if (isNaN(min) || isNaN(max) || min >= max) return reply('❌ Intervalo inválido! Use o formato: min-max (ex.: 1-50).');
          const numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min;
          await reply(`🎲 *Sorteio de Número* 🎲\n\nNúmero sorteado: *${numeroSorteado}*`);
        } catch (e) {
          console.error('Erro no comando sorteionum:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split('-').map`, `q.split`, `parseInt`, `n.trim`, `isNaN`, `Math.floor`, `Math.random`, `console.error`


# C0443 — !sorteionome

---
**Comando(s):** `!sorteionome`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:27888 — `reply`:

````javascript
reply(`Por favor, forneça os nomes para o sorteio. Exemplo: ${prefix}sorteionome 4/nick1,nick2,nick3,... ou ${prefix}sorteionome nick1,nick2,nick3,...`)
````

Envio em index.js:27901 — `reply`:

````javascript
reply(`❌ Não há nomes suficientes! Você precisa de pelo menos ${numVencedores * numGrupos} nomes para sortear ${numVencedores} vencedor${numVencedores > 1 ? 'es' : ''}${numGrupos > 1 ? ` em ${numGrupos} grupos` : ''}.`)
````

Envio em index.js:27902 — `reply`:

````javascript
reply('❌ Quantidade de vencedores ou grupos inválida! Use números positivos.')
````

Envio em index.js:27927 — `reply`:

````javascript
reply(resultado)
````

Envio em index.js:27930 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27889:
````javascript
numVencedores = 1
````

Linha 27890:
````javascript
numGrupos = 1
````

Linha 27895:
````javascript
numVencedores = vencedores || 1
````

Linha 27896:
````javascript
numGrupos = grupos || 1
````

Linha 27903:
````javascript
resultado = `🎉 *Resultado do Sorteio de Nomes* 🎉\n\n`
````

Linha 27906:
````javascript
vencedores = []
````

Linha 27907:
````javascript
i = 0
````

Linha 27913:
````javascript
resultado += vencedores.map((v, i) => `🏆 *#${i + 1}* - ${v}`).join('\n')
````

Linha 27915:
````javascript
g = 1
````

Linha 27916:
````javascript
resultado += `📌 *Grupo ${g}*:\n`
````

Linha 27917:
````javascript
vencedores = []
````

Linha 27918:
````javascript
i = 0
````

Linha 27924:
````javascript
resultado += vencedores.map((v, i) => `  🏆 *#${i + 1}* - ${v}`).join('\n') + '\n\n'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27888: se (!q)
27892: se (q.includes('/'))
27901: se (nomes.length < numVencedores * numGrupos)
27902: se (numVencedores < 1 || numGrupos < 1)
27905: se (numGrupos === 1)
27908: se (nomesDisponiveis.length === 0)
27919: se (nomesDisponiveis.length === 0)
````

**Local:** [index.js:27886](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27886>) até linha 27932.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sorteionome':
        try {
          if (!q) return reply(`Por favor, forneça os nomes para o sorteio. Exemplo: ${prefix}sorteionome 4/nick1,nick2,nick3,... ou ${prefix}sorteionome nick1,nick2,nick3,...`);
          let numVencedores = 1;
          let numGrupos = 1;
          let nomes = [];
          if (q.includes('/')) {
            const [config, listaNomes] = q.split('/').map(s => s.trim());
            const [vencedores, grupos] = config.includes('-') ? config.split('-').map(n => parseInt(n.trim())) : [parseInt(config), 1];
            numVencedores = vencedores || 1;
            numGrupos = grupos || 1;
            nomes = listaNomes.split(',').map(n => n.trim()).filter(n => n);
          } else {
            nomes = q.split(',').map(n => n.trim()).filter(n => n);
          }
          if (nomes.length < numVencedores * numGrupos) return reply(`❌ Não há nomes suficientes! Você precisa de pelo menos ${numVencedores * numGrupos} nomes para sortear ${numVencedores} vencedor${numVencedores > 1 ? 'es' : ''}${numGrupos > 1 ? ` em ${numGrupos} grupos` : ''}.`);
          if (numVencedores < 1 || numGrupos < 1) return reply('❌ Quantidade de vencedores ou grupos inválida! Use números positivos.');
          let resultado = `🎉 *Resultado do Sorteio de Nomes* 🎉\n\n`;
          let nomesDisponiveis = [...nomes];
          if (numGrupos === 1) {
            let vencedores = [];
            for (let i = 0; i < numVencedores; i++) {
              if (nomesDisponiveis.length === 0) break;
              const indice = Math.floor(Math.random() * nomesDisponiveis.length);
              vencedores.push(nomesDisponiveis[indice]);
              nomesDisponiveis.splice(indice, 1);
            }
            resultado += vencedores.map((v, i) => `🏆 *#${i + 1}* - ${v}`).join('\n');
          } else {
            for (let g = 1; g <= numGrupos; g++) {
              resultado += `📌 *Grupo ${g}*:\n`;
              let vencedores = [];
              for (let i = 0; i < numVencedores; i++) {
                if (nomesDisponiveis.length === 0) break;
                const indice = Math.floor(Math.random() * nomesDisponiveis.length);
                vencedores.push(nomesDisponiveis[indice]);
                nomesDisponiveis.splice(indice, 1);
              }
              resultado += vencedores.map((v, i) => `  🏆 *#${i + 1}* - ${v}`).join('\n') + '\n\n';
            }
          }
          await reply(resultado);
        } catch (e) {
          console.error('Erro no comando sorteionome:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split('/').map`, `q.split`, `s.trim`, `config.includes`, `config.split('-').map`, `config.split`, `parseInt`, `n.trim`, `listaNomes.split(',').map(n => n.trim()).filter`, `listaNomes.split(',').map`, `listaNomes.split`, `q.split(',').map(n => n.trim()).filter`, `q.split(',').map`, `Math.floor`, `Math.random`, `vencedores.push`, `nomesDisponiveis.splice`, `vencedores.map((v, i) => `🏆 *#${i + 1}* - ${v}`).join`, `vencedores.map`, `vencedores.map((v, i) => `  🏆 *#${i + 1}* - ${v}`).join`, `console.error`


# C0444 — !sorteio

---
**Comando(s):** `!sorteio`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:27935 — `reply`:

````javascript
reply("Este comando só pode ser usado em grupos 💔")
````

Envio em index.js:27936 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27941 — `reply`:

````javascript
reply('❌ Preciso de pelo menos 2 membros válidos no grupo para realizar o sorteio!')
````

Envio em index.js:27943 — `reply`:

````javascript
reply('❌ O número de vencedores deve ser maior que 0!')
````

Envio em index.js:27944 — `reply`:

````javascript
reply(`❌ Não há membros suficientes! O grupo tem apenas ${membros.length} membros válidos.`)
````

Envio em index.js:27954 — `reply`:

````javascript
reply(`🎉 *Resultado do Sorteio* 🎉\n\n${vencedoresText}`, {
            mentions: vencedores
          })
````

Envio em index.js:27959 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27937:
````javascript
path = pathz.join(GRUPOS_DIR, `${from}.json`)
````

Linha 27939:
````javascript
data = await optimizer.loadJsonWithCache(path, { mark: {} })
````

Linha 27940:
````javascript
membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]))
````

Linha 27945:
````javascript
vencedores = []
````

Linha 27947:
````javascript
i = 0
````

Linha 27953:
````javascript
vencedoresText = vencedores.map((v, i) => `🏆 *#${i + 1}* - @${getUserName(v)}`).join('\n')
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
27935: se (!isGroup)
27936: se (!isGroup)
27941: se (membros.length < 2)
27943: se (numVencedores < 1)
27944: se (numVencedores > membros.length)
27948: se (membrosDisponiveis.length === 0)
````
Barreiras locais de papel/contexto:

index.js:27935
````javascript
if (!isGroup) return reply("Este comando só pode ser usado em grupos 💔");
````

index.js:27936
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

**Local:** [index.js:27933](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27933>) até linha 27961.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'sorteio':
        try {
          if (!isGroup) return reply("Este comando só pode ser usado em grupos 💔");
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          let path = pathz.join(GRUPOS_DIR, `${from}.json`);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          let membros = AllgroupMembers.filter(m => !['0', 'marca'].includes(data.mark[m]));
          if (membros.length < 2) return reply('❌ Preciso de pelo menos 2 membros válidos no grupo para realizar o sorteio!');
          let numVencedores = parseInt(q) || 1;
          if (numVencedores < 1) return reply('❌ O número de vencedores deve ser maior que 0!');
          if (numVencedores > membros.length) return reply(`❌ Não há membros suficientes! O grupo tem apenas ${membros.length} membros válidos.`);
          let vencedores = [];
          let membrosDisponiveis = [...membros];
          for (let i = 0; i < numVencedores; i++) {
            if (membrosDisponiveis.length === 0) break;
            const indice = Math.floor(Math.random() * membrosDisponiveis.length);
            vencedores.push(membrosDisponiveis[indice]);
            membrosDisponiveis.splice(indice, 1);
          }
          const vencedoresText = vencedores.map((v, i) => `🏆 *#${i + 1}* - @${getUserName(v)}`).join('\n');
          await reply(`🎉 *Resultado do Sorteio* 🎉\n\n${vencedoresText}`, {
            mentions: vencedores
          });
        } catch (e) {
          console.error('Erro no comando sorteio:', e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'marca'].includes`, `parseInt`, `Math.floor`, `Math.random`, `vencedores.push`, `membrosDisponiveis.splice`, `vencedores.map((v, i) => `🏆 *#${i + 1}* - @${getUserName(v)}`).join`, `vencedores.map`, `console.error`


# C0445 — !totag

---
**Comando(s):** `!totag` / `!cita` / `!hidetag`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````


**Resposta:**

Envio em index.js:27966 — `reply`:

````javascript
reply("isso so pode ser usado em grupo 💔")
````

Envio em index.js:27967 — `reply`:

````javascript
reply("Comando restrito a Administradores ou Moderadores com permissão. 💔")
````

Envio em index.js:27968 — `reply`:

````javascript
reply("Eu preciso ser adm 💔")
````

Envio em index.js:27973 — `reply`:

````javascript
reply(massMentionCheckHidetag.message)
````

Envio em index.js:28009 — `reply`:

````javascript
reply('❌ Erro ao baixar a mídia marcada. Tente novamente.')
````

Envio em index.js:28149 — `sendMessage`:

````javascript
nazu.sendMessage(from, DFC4)
````

Envio em index.js:28152 — `reply`:

````javascript
reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 27971:
````javascript
massMentionCheckHidetag = checkMassMentionLimit(from, AllgroupMembers.length)
````

Linha 27976:
````javascript
DFC4 = ""
````

Linha 27977:
````javascript
rsm4 = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
````

Linha 28014:
````javascript
pink4 = isQuotedImage ? rsm4?.imageMessage : info.message?.imageMessage
````

Linha 28015:
````javascript
blue4 = isQuotedVideo ? rsm4?.videoMessage : info.message?.videoMessage
````

Linha 28016:
````javascript
purple4 = isQuotedDocument ? rsm4?.documentMessage : info.message?.documentMessage
````

Linha 28017:
````javascript
yellow4 = isQuotedDocW ? rsm4?.documentWithCaptionMessage?.message?.documentMessage : info.message?.documentWithCaptionMessage?.message?.documentMessage
````

Linha 28018:
````javascript
aud_d4 = isQuotedAudio ? rsm4.audioMessage : ""
````

Linha 28019:
````javascript
figu_d4 = isQuotedSticker ? rsm4.stickerMessage : ""
````

Linha 28030:
````javascript
DFC4 = pink4
````

Linha 28047:
````javascript
DFC4 = blue4
````

Linha 28064:
````javascript
black4 = {}
````

Linha 28069:
````javascript
DFC4 = black4
````

Linha 28071:
````javascript
brown4 = {}
````

Linha 28076:
````javascript
DFC4 = brown4
````

Linha 28078:
````javascript
DFC4 = purple4
````

Linha 28093:
````javascript
DFC4 = yellow4
````

Linha 28110:
````javascript
DFC4 = figu_d4
````

Linha 28125:
````javascript
DFC4 = aud_d4
````



### Retorno de checkMassMentionLimit — [index.js:773](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:773>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 777:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 782:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 806:
````javascript
return {
      allowed: false,
      remainingUses: 0,
      resetTime: resetTime,
      message: `⚠️ *Proteção Anti-Ban Ativada pelo Dono*\n\n` +
               `Este grupo tem ${memberCount} membros. Para evitar banimento do número do bot pela Meta, ` +
               `o dono ativou uma proteção que limita comandos de marcação em massa a *${MASS_MENTION_MAX_USES} usos a cada 5 horas*.\n\n` +
               `⏰ Próximo uso disponível em: *${hours}h ${minutes}min*`
    };
````

Linha 819:
````javascript
return {
    allowed: true,
    remainingUses: MASS_MENTION_MAX_USES - groupData.uses.length,
    resetTime: null,
    message: null
  };
````

Montagem dos retornos:

Linha 785:
````javascript
data = loadMassMentionLimit()
````

Linha 786:
````javascript
now = Date.now()
````

Linha 793:
````javascript
groupData = data[groupId]
````

Linha 800:
````javascript
oldestUse = Math.min(...groupData.uses)
````

Linha 801:
````javascript
resetTime = oldestUse + MASS_MENTION_COOLDOWN
````

Linha 802:
````javascript
timeLeft = resetTime - now
````

Linha 803:
````javascript
hours = Math.floor(timeLeft / (60 * 60 * 1000))
````

Linha 804:
````javascript
minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000))
````

### Retorno de loadMassMentionConfig — [index.js:717](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:717>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 718:
````javascript
return massMentionConfigCache;
````

Linha 729:
````javascript
return massMentionConfigCache;
````

Montagem dos retornos:

Linha 721:
````javascript
massMentionConfigCache = JSON.parse(fs.readFileSync(MASS_MENTION_CONFIG_FILE, 'utf-8'))
````

Linha 723:
````javascript
massMentionConfigCache = {}
````

Linha 727:
````javascript
massMentionConfigCache = {}
````

### Retorno de registerMassMentionUse — [index.js:831](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:831>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
27966: se (!isGroup)
27967: se (!isGroupAdmin)
27968: se (!isBotAdmin)
27972: se (!massMentionCheckHidetag.allowed)
27980: se (isQuotedMsg && rsm4)
27984: se (isQuotedImage || isQuotedVideo || isQuotedAudio || isQuotedDocument || isQuotedDocW || isQuotedSticker)
27994: se (isQuotedImage && rsm4.imageMessage)
27996: se (isQuotedVideo && rsm4.videoMessage)
27998: se (isQuotedAudio && rsm4.audioMessage)
28000: se (isQuotedSticker && rsm4.stickerMessage)
28002: se (isQuotedDocument && rsm4.documentMessage)
28004: se (isQuotedDocW && rsm4.documentWithCaptionMessage?.message?.documentMessage)
28025: se (!data.mark)
28029: se (pink4 && !aud_d4 && !purple4)
28035: se (pink4.buffer)
28046: se (blue4 && !aud_d4 && !purple4)
28052: se (blue4.buffer)
28063: se (red4 && !aud_d4 && !purple4)
28070: se (!aud_d4 && !figu_d4 && green4 && !purple4)
28077: se (purple4)
28081: se (purple4.buffer)
28092: se (yellow4 && !aud_d4)
28098: se (yellow4.buffer)
28109: se (figu_d4 && !aud_d4)
28113: se (figu_d4.buffer)
28124: se (aud_d4)
28128: se (aud_d4.buffer)
28145: se (configHidetag[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD)
````
Barreiras locais de papel/contexto:

index.js:27966
````javascript
if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
````

index.js:27967
````javascript
if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
````

index.js:27968
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
````

**Local:** [index.js:27962](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:27962>) até linha 28154.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'totag':
      case 'cita':
      case 'hidetag':
        try {
          if (!isGroup) return reply("isso so pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Comando restrito a Administradores ou Moderadores com permissão. 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm 💔");
          
          // Proteção Anti-Ban: Verifica rate limit para grupos grandes
          const massMentionCheckHidetag = checkMassMentionLimit(from, AllgroupMembers.length);
          if (!massMentionCheckHidetag.allowed) {
            return reply(massMentionCheckHidetag.message);
          }
          
          var DFC4 = "";
          var rsm4 = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
          
          // Para mensagens marcadas, precisa baixar a mídia
          if (isQuotedMsg && rsm4) {
            const quotedMsg = info.message?.extendedTextMessage?.contextInfo;
            
            // Se for mídia marcada, baixa primeiro
            if (isQuotedImage || isQuotedVideo || isQuotedAudio || isQuotedDocument || isQuotedDocW || isQuotedSticker) {
              try {
                const buffer = await downloadContentBuffer(quotedMsg, 
                  isQuotedImage ? 'image' : 
                  isQuotedVideo ? 'video' : 
                  isQuotedAudio ? 'audio' :
                  isQuotedSticker ? 'sticker' : 'document'
                );
                
                // Atualiza as mensagens para incluir o buffer baixado
                if (isQuotedImage && rsm4.imageMessage) {
                  rsm4.imageMessage.buffer = buffer;
                } else if (isQuotedVideo && rsm4.videoMessage) {
                  rsm4.videoMessage.buffer = buffer;
                } else if (isQuotedAudio && rsm4.audioMessage) {
                  rsm4.audioMessage.buffer = buffer;
                } else if (isQuotedSticker && rsm4.stickerMessage) {
                  rsm4.stickerMessage.buffer = buffer;
                } else if (isQuotedDocument && rsm4.documentMessage) {
                  rsm4.documentMessage.buffer = buffer;
                } else if (isQuotedDocW && rsm4.documentWithCaptionMessage?.message?.documentMessage) {
                  rsm4.documentWithCaptionMessage.message.documentMessage.buffer = buffer;
                }
              } catch (err) {
                console.error('Erro ao baixar mídia marcada para hidetag:', err);
                return reply('❌ Erro ao baixar a mídia marcada. Tente novamente.');
              }
            }
          }
          
          var pink4 = isQuotedImage ? rsm4?.imageMessage : info.message?.imageMessage;
          var blue4 = isQuotedVideo ? rsm4?.videoMessage : info.message?.videoMessage;
          var purple4 = isQuotedDocument ? rsm4?.documentMessage : info.message?.documentMessage;
          var yellow4 = isQuotedDocW ? rsm4?.documentWithCaptionMessage?.message?.documentMessage : info.message?.documentWithCaptionMessage?.message?.documentMessage;
          var aud_d4 = isQuotedAudio ? rsm4.audioMessage : "";
          var figu_d4 = isQuotedSticker ? rsm4.stickerMessage : "";
          var red4 = isQuotedMsg && !aud_d4 && !figu_d4 && !pink4 && !blue4 && !purple4 && !yellow4 ? rsm4.conversation : info.message?.conversation;
          var green4 = rsm4?.extendedTextMessage?.text || info?.message?.extendedTextMessage?.text;
          let path = pathz.join(GRUPOS_DIR, `${from}.json`);
          // Otimização: Usar cache para leitura de arquivo
          let data = await optimizer.loadJsonWithCache(path, { mark: {} });
          if (!data.mark) {
            data.mark = {};
          }
          var MRC_TD4 = AllgroupMembers.filter(m => !['0', 'games'].includes(data.mark[m]));
          if (pink4 && !aud_d4 && !purple4) {
            var DFC4 = pink4;
            
            pink4.caption = q.length > 1 ? q : pink4.caption?.replace(new RegExp(prefix + command, "gi"), ` `) || '';

            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (pink4.buffer) {
              pink4.image = pink4.buffer;
              delete pink4.buffer;
              delete pink4.url;
            } else {
              pink4.image = {
                url: pink4.url
              };
            }
            
            pink4.mentions = MRC_TD4;
          } else if (blue4 && !aud_d4 && !purple4) {
            var DFC4 = blue4;
            
            blue4.caption = q.length > 1 ? q.trim() : blue4.caption?.replace(new RegExp(prefix + command, "gi"), ` `).trim() || '';
            
            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (blue4.buffer) {
              blue4.video = blue4.buffer;
              delete blue4.buffer;
              delete blue4.url;
            } else {
              blue4.video = {
                url: blue4.url
              };
            }
            
            blue4.mentions = MRC_TD4;
          } else if (red4 && !aud_d4 && !purple4) {
            var black4 = {};
            
            black4.text = red4.replace(new RegExp(prefix + command, "gi"), ` `).trim();
            
            black4.mentions = MRC_TD4;
            var DFC4 = black4;
          } else if (!aud_d4 && !figu_d4 && green4 && !purple4) {
            var brown4 = {};
            
            brown4.text = green4.replace(new RegExp(prefix + command, "gi"), ` `).trim();
            
            brown4.mentions = MRC_TD4;
            var DFC4 = brown4;
          } else if (purple4) {
            var DFC4 = purple4;
            
            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (purple4.buffer) {
              purple4.document = purple4.buffer;
              delete purple4.buffer;
              delete purple4.url;
            } else {
              purple4.document = {
                url: purple4.url
              };
            }
            
            purple4.mentions = MRC_TD4;
          } else if (yellow4 && !aud_d4) {
            var DFC4 = yellow4;
            
            yellow4.caption = q.length > 1 ? q.trim() : yellow4.caption?.replace(new RegExp(prefix + command, "gi"), `${pushname}\n\n`).trim() || '';
            
            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (yellow4.buffer) {
              yellow4.document = yellow4.buffer;
              delete yellow4.buffer;
              delete yellow4.url;
            } else {
              yellow4.document = {
                url: yellow4.url
              };
            }
            
            yellow4.mentions = MRC_TD4;
          } else if (figu_d4 && !aud_d4) {
            var DFC4 = figu_d4;
            
            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (figu_d4.buffer) {
              figu_d4.sticker = figu_d4.buffer;
              delete figu_d4.buffer;
              delete figu_d4.url;
            } else {
              figu_d4.sticker = {
                url: figu_d4.url
              };
            }
            
            figu_d4.mentions = MRC_TD4;
          } else if (aud_d4) {
            var DFC4 = aud_d4;
            
            // Se tiver buffer (mídia baixada), usa ele. Senão usa URL
            if (aud_d4.buffer) {
              aud_d4.audio = aud_d4.buffer;
              delete aud_d4.buffer;
              delete aud_d4.url;
            } else {
              aud_d4.audio = {
                url: aud_d4.url
              };
            }
            
            aud_d4.mentions = MRC_TD4;
            
            aud_d4.ptt = true;
          }
          
          // Registra uso para grupos grandes (proteção anti-ban) se estiver ativa
          const configHidetag = loadMassMentionConfig();
          if (configHidetag[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD) {
            registerMassMentionUse(from);
          }
          
          await nazu.sendMessage(from, DFC4).catch(error => {});
        } catch (e) {
          console.error(e);
          await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
        }
        break;
````

### Funções vinculadas

- [checkMassMentionLimit — index.js:773](../funcoes/F00019.md)
- [loadMassMentionConfig — index.js:717](../funcoes/F00015.md)
- [registerMassMentionUse — index.js:831](../funcoes/F00020.md)
- [loadMassMentionLimit — index.js:742](../funcoes/F00017.md)
- [saveMassMentionLimit — index.js:757](../funcoes/F00018.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`downloadContentBuffer`, `console.error`, `pathz.join`, `optimizer.loadJsonWithCache`, `AllgroupMembers.filter`, `['0', 'games'].includes`, `pink4.caption?.replace`, `q.trim`, `blue4.caption?.replace(new RegExp(prefix + command, "gi"), ` `).trim`, `blue4.caption?.replace`, `red4.replace(new RegExp(prefix + command, "gi"), ` `).trim`, `red4.replace`, `green4.replace(new RegExp(prefix + command, "gi"), ` `).trim`, `green4.replace`, `yellow4.caption?.replace(new RegExp(prefix + command, "gi"), `${pushname}\n\n`).trim`, `yellow4.caption?.replace`, `nazu.sendMessage(from, DFC4).catch`


# C0446 — !antilinkhard

---
**Comando(s):** `!antilinkhard`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28157 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28158 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28159 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28162 — `reply`:

````javascript
reply(`✅ Antilinkhard ${groupData.antilinkhard ? 'ativado' : 'desativado'}! Qualquer link enviado resultará em banimento.`)
````

Envio em index.js:28165 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28157: se (!isGroup)
28158: se (!isGroupAdmin)
28159: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:28157
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28158
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28159
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28155](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28155>) até linha 28167.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antilinkhard':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          groupData.antilinkhard = !groupData.antilinkhard;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Antilinkhard ${groupData.antilinkhard ? 'ativado' : 'desativado'}! Qualquer link enviado resultará em banimento.`);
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

`fs.writeFileSync`, `JSON.stringify`, `console.error`


# C0447 — !divdono

---
**Comando(s):** `!divdono`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````


**Resposta:**

Envio em index.js:28171 — `reply`:

````javascript
reply("Apenas o dono do bot pode usar este comando.")
````

Envio em index.js:28188 — `reply`:

````javascript
reply(helpText)
````

Envio em index.js:28194 — `reply`:

````javascript
reply(`💡 Use: ${prefix}divdono add [id_do_grupo]`)
````

Envio em index.js:28200 — `reply`:

````javascript
reply('❌ ID de grupo inválido! Deve terminar com @g.us')
````

Envio em index.js:28207 — `reply`:

````javascript
reply(`✅ Grupo registrado para divulgação.\n📌 Total: ${groups.length}`)
````

Envio em index.js:28209 — `reply`:

````javascript
reply('⚠️ Este grupo já está registrado.')
````

Envio em index.js:28213 — `reply`:

````javascript
reply(`💡 Use: ${prefix}divdono rem <id_do_grupo>`)
````

Envio em index.js:28220 — `reply`:

````javascript
reply('⚠️ Grupo não encontrado na lista.')
````

Envio em index.js:28224 — `reply`:

````javascript
reply(`✅ Grupo removido da divulgação.\n📌 Total: ${newGroups.length}`)
````

Envio em index.js:28228 — `reply`:

````javascript
reply('⚠️ Nenhum grupo registrado para divulgação.')
````

Envio em index.js:28245 — `reply`:

````javascript
reply(text)
````

Envio em index.js:28251 — `reply`:

````javascript
reply(`📝 *Mensagem atual:*\n${current}`)
````

Envio em index.js:28255 — `reply`:

````javascript
reply('✅ Mensagem de divulgação salva com sucesso.')
````

Envio em index.js:28261 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:28262 — `reply`:

````javascript
reply(`✅ Divulgação enviada.\n📨 Enviadas: ${result.sent}\n⚠️ Falhas: ${result.failed}`)
````

Envio em index.js:28269 — `reply`:

````javascript
reply(`⏰ *Agendamento:* ${status}\n🕒 Horário: ${time}\n💡 Use ${prefix}divdono time HH:MM ou off`)
````

Envio em index.js:28279 — `reply`:

````javascript
reply('✅ Agendamento diário desativado.')
````

Envio em index.js:28284 — `reply`:

````javascript
reply('❌ Formato inválido. Use HH:MM (ex: 09:30).')
````

Envio em index.js:28294 — `reply`:

````javascript
reply(`✅ Agendamento diário definido para ${normalized} (horário de São Paulo).`)
````

Envio em index.js:28313 — `reply`:

````javascript
reply(text)
````

Envio em index.js:28316 — `reply`:

````javascript
reply(helpText)
````

Envio em index.js:28319 — `reply`:

````javascript
reply('💔 Ocorreu um erro ao processar o comando.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28174:
````javascript
rest = args.slice(1).join(' ').trim()
````

Linha 28175:
````javascript
config = loadDonoDivulgacao()
````

Linha 28176:
````javascript
groups = Array.isArray(config.groups) ? config.groups : []
````

Linha 28178:
````javascript
helpText = `📣 *DIVULGAÇÃO DO DONO (NOVO)*\n\n` +
            `• ${prefix}divdono add [id] (no grupo ou com ID)\n` +
            `• ${prefix}divdono rem <id>\n` +
            `• ${prefix}divdono list\n` +
            `• ${prefix}divdono msg <texto>\n` +
            `• ${prefix}divdono send [texto] (usa msg salva)\n` +
            `• ${prefix}divdono time <HH:MM|off>\n` +
            `• ${prefix}divdono status`
````

Linha 28192:
````javascript
targetGroupId = rest
````

Linha 28193:
````javascript
targetGroupId = from
````

Linha 28197:
````javascript
targetGroupId += '@g.us'
````

Linha 28214:
````javascript
targetGroupId = rest.trim()
````

Linha 28216:
````javascript
targetGroupId += '@g.us'
````

Linha 28218:
````javascript
newGroups = groups.filter(id => id !== targetGroupId)
````

Linha 28230:
````javascript
text = `📣 *GRUPOS REGISTRADOS (${groups.length})*\n`
````

Linha 28231:
````javascript
index = 1
````

Linha 28233:
````javascript
groupName = null
````

Linha 28235:
````javascript
meta = await nazu.groupMetadata(groupId).catch(() => null)
````

Linha 28236:
````javascript
groupName = meta?.subject || null
````

Linha 28238:
````javascript
text += `\n${index}. ${groupName ? groupName + ' - ' : ''}${groupId}`
````

Linha 28241:
````javascript
text += `\n\n...e mais ${groups.length - 30} grupo(s).`
````

Linha 28250:
````javascript
current = (config.message || '').trim() || 'Nenhuma mensagem salva.'
````

Linha 28259:
````javascript
customText = rest || null
````

Linha 28260:
````javascript
result = await runDonoDivulgacaoSend(nazu, customText, 'manual')
````

Linha 28267:
````javascript
status = config.schedule?.enabled ? 'ativado' : 'desativado'
````

Linha 28268:
````javascript
time = config.schedule?.time || '—'
````

Linha 28282:
````javascript
normalized = normalizeScheduleTime(rest)
````

Linha 28298:
````javascript
schedule = config.schedule || {}
````

Linha 28299:
````javascript
status = schedule.enabled ? 'ativado' : 'desativado'
````

Linha 28300:
````javascript
time = schedule.time || '—'
````

Linha 28301:
````javascript
msgPreview = (config.message || '').trim()
````

Linha 28302:
````javascript
lastAuto = config.stats?.lastAuto ? new Date(config.stats.lastAuto).toLocaleString('pt-BR') : '—'
````

Linha 28303:
````javascript
lastManual = config.stats?.lastManual ? new Date(config.stats.lastManual).toLocaleString('pt-BR') : '—'
````

Linha 28305:
````javascript
text = `📣 *STATUS DIVULGAÇÃO DO DONO*\n\n`
````

Linha 28306:
````javascript
text += `📌 Grupos: ${groups.length}\n`
````

Linha 28307:
````javascript
text += `🕒 Agendamento: ${status}\n`
````

Linha 28308:
````javascript
text += `⏰ Horário: ${time}\n`
````

Linha 28309:
````javascript
text += `🧾 Mensagem: ${msgPreview ? msgPreview.slice(0, 120) + (msgPreview.length > 120 ? '...' : '') : 'Nenhuma'}\n`
````

Linha 28310:
````javascript
text += `📨 Total enviado: ${config.stats?.totalSent || 0}\n`
````

Linha 28311:
````javascript
text += `🗓️ Último manual: ${lastManual}\n`
````

Linha 28312:
````javascript
text += `🤖 Último automático: ${lastAuto}`
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### runDonoDivulgacaoSend — [index.js:3820](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3820>)

Envio em index.js:3841 — `sendMessage`:

````javascript
nazuInstance.sendMessage(groupId, { text })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 3821:
````javascript
config = loadDonoDivulgacao()
````

Linha 3823:
````javascript
text = (messageText || config.message || '').trim()
````


### Retorno de loadDonoDivulgacao — [start/dados/src/utils/database.js:861](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:861>)

### Retorno de isGroupId — [start/dados/src/utils/helpers.js:445](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:445>)

### Retorno de saveDonoDivulgacao — [start/dados/src/utils/database.js:879](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:879>)

### Retorno de runDonoDivulgacaoSend — [index.js:3820](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3820>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3826:
````javascript
return { success: false, message: '❌ Nenhuma mensagem configurada para divulgar.' };
````

Linha 3829:
````javascript
return { success: false, message: '❌ Nenhum grupo registrado para divulgação.' };
````

Linha 3858:
````javascript
return { success: true, sent, failed };
````

Montagem dos retornos:

Linha 3832:
````javascript
sent = 0
````

Linha 3833:
````javascript
failed = 0
````

### Retorno de unscheduleDonoDivulgacaoJob — [index.js:3812](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3812>)

### Retorno de normalizeScheduleTime — [index.js:3115](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3115>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3122:
````javascript
return `${hours}:${minutes}`;
````

Montagem dos retornos:

Linha 3117:
````javascript
trimmed = timeStr.trim()
````

Linha 3118:
````javascript
match = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
````

Linha 3120:
````javascript
hours = String(parseInt(match[1], 10)).padStart(2, '0')
````

Linha 3121:
````javascript
minutes = match[2]
````

### Retorno de scheduleDonoDivulgacaoJob — [index.js:3861](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3861>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função runDonoDivulgacaoSend:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28171: se (!isOwner)
28187: se (!sub || sub === 'help')
28191: se (sub === 'add' || sub === 'registrar' || sub === 'register')
28193: se (!targetGroupId && isGroup)
28194: se (!targetGroupId)
28196: se (!targetGroupId.includes('@g.us'))
28199: se (!isGroupId(targetGroupId))
28203: se (!groups.includes(targetGroupId))
28212: se (sub === 'rem' || sub === 'remove' || sub === 'del')
28213: se (!rest)
28215: se (!targetGroupId.includes('@g.us'))
28219: se (newGroups.length === groups.length)
28227: se (sub === 'list' || sub === 'lista')
28228: se (!groups.length)
28240: se (index > 30)
28248: se (sub === 'msg' || sub === 'mensagem')
28249: se (!rest)
28258: se (sub === 'send' || sub === 'enviar')
28261: se (!result.success)
28265: se (sub === 'time' || sub === 'hora' || sub === 'agendar')
28266: se (!rest)
28272: se (['off', 'desligar', 'desativar'].includes(rest.toLowerCase()))
28283: se (!normalized)
28297: se (sub === 'status')
````
Valores/expressões de tempo, custo e recompensa:

````javascript
28259: customText = rest || null
````
Barreiras locais de papel/contexto:

index.js:28171
````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````

**Local:** [index.js:28169](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28169>) até linha 28321.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'divdono':
        try {
          if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");

          const sub = (args[0] || '').toLowerCase();
          const rest = args.slice(1).join(' ').trim();
          const config = loadDonoDivulgacao();
          const groups = Array.isArray(config.groups) ? config.groups : [];

          const helpText = `📣 *DIVULGAÇÃO DO DONO (NOVO)*\n\n` +
            `• ${prefix}divdono add [id] (no grupo ou com ID)\n` +
            `• ${prefix}divdono rem <id>\n` +
            `• ${prefix}divdono list\n` +
            `• ${prefix}divdono msg <texto>\n` +
            `• ${prefix}divdono send [texto] (usa msg salva)\n` +
            `• ${prefix}divdono time <HH:MM|off>\n` +
            `• ${prefix}divdono status`;

          if (!sub || sub === 'help') {
            return reply(helpText);
          }

          if (sub === 'add' || sub === 'registrar' || sub === 'register') {
            let targetGroupId = rest;
            if (!targetGroupId && isGroup) targetGroupId = from;
            if (!targetGroupId) return reply(`💡 Use: ${prefix}divdono add [id_do_grupo]`);

            if (!targetGroupId.includes('@g.us')) {
              targetGroupId += '@g.us';
            }
            if (!isGroupId(targetGroupId)) {
              return reply('❌ ID de grupo inválido! Deve terminar com @g.us');
            }

            if (!groups.includes(targetGroupId)) {
              groups.push(targetGroupId);
              config.groups = groups;
              saveDonoDivulgacao(config);
              return reply(`✅ Grupo registrado para divulgação.\n📌 Total: ${groups.length}`);
            }
            return reply('⚠️ Este grupo já está registrado.');
          }

          if (sub === 'rem' || sub === 'remove' || sub === 'del') {
            if (!rest) return reply(`💡 Use: ${prefix}divdono rem <id_do_grupo>`);
            let targetGroupId = rest.trim();
            if (!targetGroupId.includes('@g.us')) {
              targetGroupId += '@g.us';
            }
            const newGroups = groups.filter(id => id !== targetGroupId);
            if (newGroups.length === groups.length) {
              return reply('⚠️ Grupo não encontrado na lista.');
            }
            config.groups = newGroups;
            saveDonoDivulgacao(config);
            return reply(`✅ Grupo removido da divulgação.\n📌 Total: ${newGroups.length}`);
          }

          if (sub === 'list' || sub === 'lista') {
            if (!groups.length) return reply('⚠️ Nenhum grupo registrado para divulgação.');

            let text = `📣 *GRUPOS REGISTRADOS (${groups.length})*\n`;
            let index = 1;
            for (const groupId of groups) {
              let groupName = null;
              try {
                const meta = await nazu.groupMetadata(groupId).catch(() => null);
                groupName = meta?.subject || null;
              } catch (e) {}
              text += `\n${index}. ${groupName ? groupName + ' - ' : ''}${groupId}`;
              index++;
              if (index > 30) {
                text += `\n\n...e mais ${groups.length - 30} grupo(s).`;
                break;
              }
            }
            return reply(text);
          }

          if (sub === 'msg' || sub === 'mensagem') {
            if (!rest) {
              const current = (config.message || '').trim() || 'Nenhuma mensagem salva.';
              return reply(`📝 *Mensagem atual:*\n${current}`);
            }
            config.message = rest;
            saveDonoDivulgacao(config);
            return reply('✅ Mensagem de divulgação salva com sucesso.');
          }

          if (sub === 'send' || sub === 'enviar') {
            const customText = rest || null;
            const result = await runDonoDivulgacaoSend(nazu, customText, 'manual');
            if (!result.success) return reply(result.message);
            return reply(`✅ Divulgação enviada.\n📨 Enviadas: ${result.sent}\n⚠️ Falhas: ${result.failed}`);
          }

          if (sub === 'time' || sub === 'hora' || sub === 'agendar') {
            if (!rest) {
              const status = config.schedule?.enabled ? 'ativado' : 'desativado';
              const time = config.schedule?.time || '—';
              return reply(`⏰ *Agendamento:* ${status}\n🕒 Horário: ${time}\n💡 Use ${prefix}divdono time HH:MM ou off`);
            }

            if (['off', 'desligar', 'desativar'].includes(rest.toLowerCase())) {
              config.schedule = config.schedule || {};
              config.schedule.enabled = false;
              config.schedule.time = null;
              config.schedule.lastRun = null;
              saveDonoDivulgacao(config);
              unscheduleDonoDivulgacaoJob();
              return reply('✅ Agendamento diário desativado.');
            }

            const normalized = normalizeScheduleTime(rest);
            if (!normalized) {
              return reply('❌ Formato inválido. Use HH:MM (ex: 09:30).');
            }

            config.schedule = config.schedule || {};
            config.schedule.enabled = true;
            config.schedule.time = normalized;
            config.schedule.lastRun = null;
            saveDonoDivulgacao(config);
            scheduleDonoDivulgacaoJob(normalized, nazu);

            return reply(`✅ Agendamento diário definido para ${normalized} (horário de São Paulo).`);
          }

          if (sub === 'status') {
            const schedule = config.schedule || {};
            const status = schedule.enabled ? 'ativado' : 'desativado';
            const time = schedule.time || '—';
            const msgPreview = (config.message || '').trim();
            const lastAuto = config.stats?.lastAuto ? new Date(config.stats.lastAuto).toLocaleString('pt-BR') : '—';
            const lastManual = config.stats?.lastManual ? new Date(config.stats.lastManual).toLocaleString('pt-BR') : '—';

            let text = `📣 *STATUS DIVULGAÇÃO DO DONO*\n\n`;
            text += `📌 Grupos: ${groups.length}\n`;
            text += `🕒 Agendamento: ${status}\n`;
            text += `⏰ Horário: ${time}\n`;
            text += `🧾 Mensagem: ${msgPreview ? msgPreview.slice(0, 120) + (msgPreview.length > 120 ? '...' : '') : 'Nenhuma'}\n`;
            text += `📨 Total enviado: ${config.stats?.totalSent || 0}\n`;
            text += `🗓️ Último manual: ${lastManual}\n`;
            text += `🤖 Último automático: ${lastAuto}`;
            return reply(text);
          }

          return reply(helpText);
        } catch (e) {
          console.error('Erro no comando divdono:', e);
          await reply('💔 Ocorreu um erro ao processar o comando.');
        }
        break;
````

### Funções vinculadas

- [loadDonoDivulgacao — start/dados/src/utils/database.js:861](../funcoes/F01246.md)
- [isGroupId — start/dados/src/utils/helpers.js:445](../funcoes/F01398.md)
- [saveDonoDivulgacao — start/dados/src/utils/database.js:879](../funcoes/F01247.md)
- [runDonoDivulgacaoSend — index.js:3820](../funcoes/F00086.md)
- [unscheduleDonoDivulgacaoJob — index.js:3812](../funcoes/F00085.md)
- [normalizeScheduleTime — index.js:3115](../funcoes/F00063.md)
- [scheduleDonoDivulgacaoJob — index.js:3861](../funcoes/F00087.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [getTodayStr — index.js:3164](../funcoes/F00068.md)
- [hasRunForScheduleToday — index.js:3124](../funcoes/F00064.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(args[0] || '').toLowerCase`, `args.slice(1).join(' ').trim`, `args.slice(1).join`, `args.slice`, `Array.isArray`, `targetGroupId.includes`, `groups.includes`, `groups.push`, `rest.trim`, `groups.filter`, `nazu.groupMetadata(groupId).catch`, `nazu.groupMetadata`, `(config.message || '').trim`, `['off', 'desligar', 'desativar'].includes`, `rest.toLowerCase`, `new Date(config.stats.lastAuto).toLocaleString`, `new Date(config.stats.lastManual).toLocaleString`, `msgPreview.slice`, `console.error`


# C0448 — !setdiv

---
**Comando(s):** `!setdiv`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````


**Resposta:**

Envio em index.js:28325 — `reply`:

````javascript
reply("Apenas o dono do bot pode usar este comando.")
````

Envio em index.js:28335 — `reply`:

````javascript
reply(`*Mensagem de divulgação atual:*\n${currentMessage}`)
````

Envio em index.js:28341 — `reply`:

````javascript
reply(`✅ Mensagem de divulgação salva:\n\n${q}`)
````

Envio em index.js:28343 — `reply`:

````javascript
reply("💔 Ocorreu um erro ao salvar a mensagem.")
````

Envio em index.js:28347 — `reply`:

````javascript
reply("💔 Ocorreu um erro geral ao processar o comando.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28329:
````javascript
config = await optimizer.memoize(
              'divulgacao:config',
              () => Promise.resolve(loadDivulgacao()),
              30000 // 30 segundos
            )
````

Linha 28334:
````javascript
currentMessage = config.savedMessage || "Nenhuma mensagem salva."
````



### Retorno de loadDivulgacao — [start/dados/src/utils/database.js:846](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:846>)

### Retorno de saveDivulgacao — [start/dados/src/utils/database.js:850](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:850>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28325: se (!isOwner)
28327: se (!q)
28338: se (saveDivulgacao({ savedMessage: q }))
````
Barreiras locais de papel/contexto:

index.js:28325
````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````

**Local:** [index.js:28323](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28323>) até linha 28349.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'setdiv':
        try {
          if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");

          if (!q) {
            // Otimização: Cache de divulgacao
            const config = await optimizer.memoize(
              'divulgacao:config',
              () => Promise.resolve(loadDivulgacao()),
              30000 // 30 segundos
            );
            const currentMessage = config.savedMessage || "Nenhuma mensagem salva.";
            return reply(`*Mensagem de divulgação atual:*\n${currentMessage}`);
          }

          if (saveDivulgacao({ savedMessage: q })) {
            // Invalida cache após salvar
            optimizer.clearStatic('divulgacao:config');
            await reply(`✅ Mensagem de divulgação salva:\n\n${q}`);
          } else {
            await reply("💔 Ocorreu um erro ao salvar a mensagem.");
          }
        } catch (e) {
          console.error('Erro no comando setdiv:', e);
          await reply("💔 Ocorreu um erro geral ao processar o comando.");
        }
        break;
````

### Funções vinculadas

- [loadDivulgacao — start/dados/src/utils/database.js:846](../funcoes/F01244.md)
- [saveDivulgacao — start/dados/src/utils/database.js:850](../funcoes/F01245.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.memoize`, `Promise.resolve`, `optimizer.clearStatic`, `console.error`


# C0449 — !div

---
**Comando(s):** `!div` / `!divulgar`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````


**Resposta:**

Envio em index.js:28354 — `reply`:

````javascript
reply("Este comando só pode ser usado em grupos.")
````

Envio em index.js:28355 — `reply`:

````javascript
reply("Apenas o dono do bot pode usar este comando.")
````

Envio em index.js:28366 — `reply`:

````javascript
reply(`❌ Nenhuma mensagem para divulgar.`)
````

Envio em index.js:28367 — `reply`:

````javascript
reply(`❌ Quantidade inválida.`)
````

Envio em index.js:28373 — `reply`:

````javascript
reply(massMentionCheckDiv.message)
````

Envio em index.js:28387 — `reply`:

````javascript
reply(`- Falhas: ${falhas}`)
````

Envio em index.js:28400 — `relayMessage`:

````javascript
nazu.relayMessage(from, msg.message, { messageId: msg.key.id })
````

Envio em index.js:28411 — `reply`:

````javascript
reply("💔 Ocorreu um erro ao iniciar a divulgação.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28359:
````javascript
markAll = args[args.length - 1]?.toLowerCase() === 'all'
````

Linha 28362:
````javascript
messageText = args.join(' ').trim()
````

Linha 28364:
````javascript
messageText = loadDivulgacao().savedMessage
````

Linha 28371:
````javascript
massMentionCheckDiv = checkMassMentionLimit(from, AllgroupMembers.length)
````

Linha 28383:
````javascript
contextInfo = markAll ? { contextInfo: { mentionedJid: AllgroupMembers } } : {}
````

Linha 28391:
````javascript
paymentObject = {
                    requestPaymentMessage: {
                        currencyCodeIso4217: 'BRL', amount1000: '0', requestFrom: sender,
                        noteMessage: { extendedTextMessage: { text: messageText, ...contextInfo } },
                        amount: { value: '0', offset: 1000, currencyCode: 'BRL' },
                        expiryTimestamp: Math.floor(Date.now() / 1000) + 86400
                    }
                }
````

Linha 28399:
````javascript
msg = await generateWAMessageFromContent(from, paymentObject, { userJid: nazu?.user?.id })
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### processarProxima — [index.js:28385](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28385>)

Envio em index.js:28387 — `reply`:

````javascript
reply(`- Falhas: ${falhas}`)
````

Envio em index.js:28400 — `relayMessage`:

````javascript
nazu.relayMessage(from, msg.message, { messageId: msg.key.id })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 28391:
````javascript
paymentObject = {
                    requestPaymentMessage: {
                        currencyCodeIso4217: 'BRL', amount1000: '0', requestFrom: sender,
                        noteMessage: { extendedTextMessage: { text: messageText, ...contextInfo } },
                        amount: { value: '0', offset: 1000, currencyCode: 'BRL' },
                        expiryTimestamp: Math.floor(Date.now() / 1000) + 86400
                    }
                }
````

Linha 28399:
````javascript
msg = await generateWAMessageFromContent(from, paymentObject, { userJid: nazu?.user?.id })
````


### Retorno de loadDivulgacao — [start/dados/src/utils/database.js:846](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:846>)

### Retorno de checkMassMentionLimit — [index.js:773](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:773>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 777:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 782:
````javascript
return { allowed: true, remainingUses: -1, resetTime: null, message: null };
````

Linha 806:
````javascript
return {
      allowed: false,
      remainingUses: 0,
      resetTime: resetTime,
      message: `⚠️ *Proteção Anti-Ban Ativada pelo Dono*\n\n` +
               `Este grupo tem ${memberCount} membros. Para evitar banimento do número do bot pela Meta, ` +
               `o dono ativou uma proteção que limita comandos de marcação em massa a *${MASS_MENTION_MAX_USES} usos a cada 5 horas*.\n\n` +
               `⏰ Próximo uso disponível em: *${hours}h ${minutes}min*`
    };
````

Linha 819:
````javascript
return {
    allowed: true,
    remainingUses: MASS_MENTION_MAX_USES - groupData.uses.length,
    resetTime: null,
    message: null
  };
````

Montagem dos retornos:

Linha 785:
````javascript
data = loadMassMentionLimit()
````

Linha 786:
````javascript
now = Date.now()
````

Linha 793:
````javascript
groupData = data[groupId]
````

Linha 800:
````javascript
oldestUse = Math.min(...groupData.uses)
````

Linha 801:
````javascript
resetTime = oldestUse + MASS_MENTION_COOLDOWN
````

Linha 802:
````javascript
timeLeft = resetTime - now
````

Linha 803:
````javascript
hours = Math.floor(timeLeft / (60 * 60 * 1000))
````

Linha 804:
````javascript
minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000))
````

### Retorno de loadMassMentionConfig — [index.js:717](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:717>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 718:
````javascript
return massMentionConfigCache;
````

Linha 729:
````javascript
return massMentionConfigCache;
````

Montagem dos retornos:

Linha 721:
````javascript
massMentionConfigCache = JSON.parse(fs.readFileSync(MASS_MENTION_CONFIG_FILE, 'utf-8'))
````

Linha 723:
````javascript
massMentionConfigCache = {}
````

Linha 727:
````javascript
massMentionConfigCache = {}
````

### Retorno de registerMassMentionUse — [index.js:831](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:831>)

### Retorno de processarProxima — [index.js:28385](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28385>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função processarProxima:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28354: se (!isGroup)
28355: se (!isOwner)
28360: se (markAll)
28364: se (!messageText)
28366: se (!messageText)
28367: se (isNaN(count) || count <= 0 || count > maxCount)
28370: se (markAll)
28372: se (!massMentionCheckDiv.allowed)
28378: se (configDiv[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD)
28386: se (index >= count)
28387: se (falhas > 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
28357: delay = 500
28405: setTimeout — intervalo: delay
````
Barreiras locais de papel/contexto:

index.js:28354
````javascript
if (!isGroup) return reply("Este comando só pode ser usado em grupos.");
````

index.js:28355
````javascript
if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");
````

**Local:** [index.js:28351](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28351>) até linha 28413.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'div':
case 'divulgar':
    try {
        if (!isGroup) return reply("Este comando só pode ser usado em grupos.");
        if (!isOwner) return reply("Apenas o dono do bot pode usar este comando.");

        const delay = 500;
        const maxCount = 50;
        const markAll = args[args.length - 1]?.toLowerCase() === 'all';
        if (markAll) args.pop();
        const count = parseInt(args.pop());
        let messageText = args.join(' ').trim();

        if (!messageText) messageText = loadDivulgacao().savedMessage;
        
        if (!messageText) return reply(`❌ Nenhuma mensagem para divulgar.`);
        if (isNaN(count) || count <= 0 || count > maxCount) return reply(`❌ Quantidade inválida.`);

        // Proteção Anti-Ban: Verifica rate limit para grupos grandes (apenas se markAll estiver ativo)
        if (markAll) {
          const massMentionCheckDiv = checkMassMentionLimit(from, AllgroupMembers.length);
          if (!massMentionCheckDiv.allowed) {
            return reply(massMentionCheckDiv.message);
          }
          
          // Registra uso para grupos grandes (proteção anti-ban) se estiver ativa
          const configDiv = loadMassMentionConfig();
          if (configDiv[from]?.enabled && AllgroupMembers.length >= MASS_MENTION_THRESHOLD) {
            registerMassMentionUse(from);
          }
        }

        const contextInfo = markAll ? { contextInfo: { mentionedJid: AllgroupMembers } } : {};

        const processarProxima = async (index, falhas) => {
            if (index >= count) {
                if (falhas > 0) await reply(`- Falhas: ${falhas}`);
                return;
            }
            try {
                const paymentObject = {
                    requestPaymentMessage: {
                        currencyCodeIso4217: 'BRL', amount1000: '0', requestFrom: sender,
                        noteMessage: { extendedTextMessage: { text: messageText, ...contextInfo } },
                        amount: { value: '0', offset: 1000, currencyCode: 'BRL' },
                        expiryTimestamp: Math.floor(Date.now() / 1000) + 86400
                    }
                };
                const msg = await generateWAMessageFromContent(from, paymentObject, { userJid: nazu?.user?.id });
                await nazu.relayMessage(from, msg.message, { messageId: msg.key.id });
            } catch (e) {
                console.error(`Falha ao enviar mensagem ${index + 1}:`, e);
                falhas++;
            }
            setTimeout(() => processarProxima(index + 1, falhas), delay);
        };

        processarProxima(0, 0);
    } catch (e) {
        console.error("Erro no comando 'divulgar':", e);
        await reply("💔 Ocorreu um erro ao iniciar a divulgação.");
    }
    break;
````

### Funções vinculadas

- [loadDivulgacao — start/dados/src/utils/database.js:846](../funcoes/F01244.md)
- [checkMassMentionLimit — index.js:773](../funcoes/F00019.md)
- [loadMassMentionConfig — index.js:717](../funcoes/F00015.md)
- [registerMassMentionUse — index.js:831](../funcoes/F00020.md)
- [processarProxima — index.js:28385](../funcoes/F00125.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [loadMassMentionLimit — index.js:742](../funcoes/F00017.md)
- [saveMassMentionLimit — index.js:757](../funcoes/F00018.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[args.length - 1]?.toLowerCase`, `args.pop`, `parseInt`, `args.join(' ').trim`, `args.join`, `isNaN`, `Math.floor`, `Date.now`, `generateWAMessageFromContent`, `console.error`, `setTimeout`


# C0450 — !antibotao

---
**Comando(s):** `!antibotao` / `!antibtn`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````


**Resposta:**

Envio em index.js:28418 — `reply`:

````javascript
reply("Isso só pode ser usado em grupo 💔")
````

Envio em index.js:28419 — `reply`:

````javascript
reply("Você precisa ser adm 💔")
````

Envio em index.js:28420 — `reply`:

````javascript
reply("Eu preciso ser adm para isso 💔")
````

Envio em index.js:28423 — `reply`:

````javascript
reply(`✅ Anti Botão ${groupData.antibtn ? 'ativado' : 'desativado'}!`)
````

Envio em index.js:28426 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
28418: se (!isGroup)
28419: se (!isGroupAdmin)
28420: se (!isBotAdmin)
````
Barreiras locais de papel/contexto:

index.js:28418
````javascript
if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
````

index.js:28419
````javascript
if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
````

index.js:28420
````javascript
if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
````

**Local:** [index.js:28415](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:28415>) até linha 28428.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'antibotao':
      case 'antibtn':
        try {
          if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
          if (!isGroupAdmin) return reply("Você precisa ser adm 💔");
          if (!isBotAdmin) return reply("Eu preciso ser adm para isso 💔");
          groupData.antibtn = !groupData.antibtn;
          fs.writeFileSync(groupFile, JSON.stringify(groupData, null, 2));
          await reply(`✅ Anti Botão ${groupData.antibtn ? 'ativado' : 'desativado'}!`);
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

`fs.writeFileSync`, `JSON.stringify`, `console.error`
