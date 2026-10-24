const STICKER_VARIATIONS_ALIASES = new Set([
  'st', 'stk', 'sticker', 's',
  'st2', 'stk2', 'sticker2', 's2',
  'figualeatoria', 'randomsticker',
  'rename', 'renomear', 'mudarpack',
  'rgtake',
  'take',
  'figurinhas', 'stickerpack', 'packfig'
]);

export async function handleStickerVariationsCommand(command, context) {
  if (!STICKER_VARIATIONS_ALIASES.has(command)) return false;
  const {
    info, reply, prefix, command: cmd, getFileBuffer, sendSticker, nazu, from,
    pushname, nomebot, nomedono, isQuotedSticker, q, pathz, USERS_DIR, fs,
    sender, isGroup, axios
  } = context;

  if (command === 'st' || command === 'stk' || command === 'sticker' || command === 's') {
    try {
      var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
      var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
      if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + cmd} (mencionando a mídia)`);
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
    return true;
  }

  if (command === 'st2' || command === 'stk2' || command === 'sticker2' || command === 's2') {
    try {
      var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage;
      var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage;
      if (!boij && !boij2) return reply(`Marque uma imagem ou um vídeo de até 9.9 segundos para fazer figurinha, com o comando: ${prefix + cmd} (mencionando a mídia)`);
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
    return true;
  }

  if (command === 'figualeatoria' || command === 'randomsticker') {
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
    return true;
  }

  if (command === 'rename' || command === 'renomear' || command === 'mudarpack') {
    try {
      if (!isQuotedSticker) return reply('Você usou de forma errada... Marque uma figurinha.');
      let author = "";
      let packname = "";
      if (!q) {
        return reply(`Formato errado, utilize:\n${prefix}${cmd} Autor/Pack\nEx: ${prefix}${cmd} By:/Kim`);
      }
      if (q.includes("/")) {
        author = q.split("/")[0] || "";
        packname = q.split("/")[1] || "";
      } else {
        packname = q;
        author = "";
      }
      if (!packname) {
        return reply(`Formato errado, utilize:\n${prefix}${cmd} Autor/Pack\nEx: ${prefix}${cmd} By:/Kim`);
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
    return true;
  }

  if (command === 'rgtake') {
    try {
      let author = "";
      let pack = "";
      if (!q) {
        return reply(`Formato errado, utilize:\n${prefix}${cmd} Autor/Pack\nEx: ${prefix}${cmd} By:/Kim`);
      }
      if (q.includes("/")) {
        author = q.split("/")[0] || "";
        pack = q.split("/")[1] || "";
      } else {
        pack = q;
        author = "";
      }
      if (!pack) {
        return reply(`Formato errado, utilize:\n${prefix}${cmd} Autor/Pack\nEx: ${prefix}${cmd} By:/Kim`);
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
    return true;
  }

  if (command === 'take') {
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
    return true;
  }

  // figurinhas / stickerpack / packfig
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
  return true;
}

export { STICKER_VARIATIONS_ALIASES };
