# Pré-processamento e filtros globais

Este documento é parte de todos os blocos. Permissões podem ser mais restritas conforme configuração do grupo, VIP, bloqueios, limites e disponibilidade. Os números/defaults não provam os valores atuais do servidor.

## Parsing, aliases e contexto

````javascript
    const groupPrefix = groupData.customPrefix || prefixo;
    var isCmd = body.trim().startsWith(groupPrefix);
    
    // Suporte para "! comando" (com espaço após o prefixo)
    const bodyWithoutPrefix = body.trim().slice(groupPrefix.length).trimStart();
    
    const aliases = loadCommandAliases();
    const matchedAlias = aliases.find(item => normalizar(bodyWithoutPrefix.split(/ +/).shift().trim()) === item.alias);
    
    // Se encontrou um alias, aplicar parâmetros fixos
    if (matchedAlias && matchedAlias.fixedParams) {
      const userArgs = bodyWithoutPrefix.split(/ +/).slice(1).join(' ');
      const combinedParams = matchedAlias.fixedParams + (userArgs ? ' ' + userArgs : '');
      q = combinedParams;
      args.length = 0;
      args.push(...combinedParams.split(/ +/));
    }
    
    var command = isCmd ? matchedAlias ? matchedAlias.command : normalizar(bodyWithoutPrefix.split(/ +/).shift().trim()).replace(/\s+/g, '') : null;
    
    // Recalcular args usando bodyWithoutPrefix para suportar "! comando" (com espaço)
    if (isCmd && !matchedAlias) {
      const newArgs = bodyWithoutPrefix.split(/ +/).slice(1);
      args.length = 0;
      args.push(...newArgs);
      q = newArgs.join(' ');
    }
    
    const isPremium = premiumListaZinha[sender] || premiumListaZinha[from] || isOwner;
    
    // Verificação de captcha para solicitações de entrada em grupos (DEVE vir ANTES de antipv)
    // Otimizado: usa índice de captcha em vez de varrer todos os arquivos
    if (!isGroup && !info.key.fromMe) { // Ignora mensagens do próprio bot
````

## Processamento anterior ao dispatcher

Fonte literal completa do trecho que precede switch(command), incluindo filtros de permissão, cooldowns, comandos customizados, mensagens de erro e interceptação Pokémon. Contém também eventos não comandados; estes não são aliases.

````javascript
      const captchaData = getCaptcha(sender);
      
      if (captchaData) {
        if (debug) {
          console.log('[DEBUG CAPTCHA] Captcha pendente encontrado via índice:', {
            sender,
            body: body.trim(),
            expectedAnswer: captchaData.answer,
            groupId: captchaData.groupId
          });
        }
        
        const userAnswer = parseInt(body.trim());
        
        if (debug) {
          console.log('[DEBUG CAPTCHA] Resposta do usuário:', userAnswer, 'É número?', !isNaN(userAnswer));
        }
        
        if (isNaN(userAnswer)) {
          await reply('❌ Resposta inválida! Por favor, envie apenas o número da resposta.');
          return;
        }
        
        const groupPath = pathz.join(GRUPOS_DIR, captchaData.groupFile || `${captchaData.groupId.replace('@g.us', '')}.json`);
        
        if (userAnswer === captchaData.answer) {
          // Resposta correta - aprovar no grupo
          try {
            if (debug) {
              console.log('[DEBUG CAPTCHA] ✅ Resposta correta! Aprovando no grupo:', captchaData.groupId);
            }
            await nazu.groupRequestParticipantsUpdate(captchaData.groupId, [sender], 'approve');
            await reply('✅ *Correto!* Você foi aprovado no grupo. Bem-vindo! 🎉');
            
            // Limpar captcha pendente do índice
            removeCaptcha(sender);
            
            // Também limpa do arquivo do grupo (async para não bloquear)
            readJsonFileAsync(groupPath, {}).then(async groupDataCaptcha => {
              if (groupDataCaptcha.pendingCaptchas?.[sender]) {
                delete groupDataCaptcha.pendingCaptchas[sender];
                await writeJsonFileAsync(groupPath, groupDataCaptcha);
              }
              
              // Notificação X9
              if (groupDataCaptcha.x9) {
                await nazu.sendMessage(captchaData.groupId, {
                  text: `✅ *X9 Report:* @${sender.split('@')[0]} passou na verificação de captcha e foi aprovado automaticamente.`,
                  mentions: [sender],
                }).catch(err => console.error(`❌ Erro ao enviar X9: ${err.message}`));
              }
            }).catch(err => console.error('Erro ao limpar captcha do arquivo:', err));
            
          } catch (err) {
            await reply('❌ Erro ao aprovar sua solicitação. Tente novamente mais tarde.');
            console.error('Erro ao aprovar após captcha:', err);
          }
        } else {
          // Resposta incorreta - recusar
          try {
            if (debug) {
              console.log('[DEBUG CAPTCHA] ❌ Resposta incorreta! Recusando no grupo:', captchaData.groupId);
            }
            await nazu.groupRequestParticipantsUpdate(captchaData.groupId, [sender], 'reject');
            await reply('❌ *Resposta incorreta!* Sua solicitação foi recusada. Você pode tentar solicitar novamente.');
            
            // Limpar captcha pendente do índice
            removeCaptcha(sender);
            
            // Também limpa do arquivo do grupo (async)
            readJsonFileAsync(groupPath, {}).then(async groupDataCaptcha => {
              if (groupDataCaptcha.pendingCaptchas?.[sender]) {
                delete groupDataCaptcha.pendingCaptchas[sender];
                await writeJsonFileAsync(groupPath, groupDataCaptcha);
              }
            }).catch(err => console.error('Erro ao limpar captcha do arquivo:', err));
            
          } catch (err) {
            await reply('❌ Resposta incorreta!');
            console.error('Erro ao recusar após captcha:', err);
          }
        }
        return;
      }
    }
    
    if (!isGroup) {
      // Exceção para comandos de transmissão ou cadastros que devem funcionar no PV
      const tm2Commands = ['inscrevertm', 'inscrevertm2', 'desinscrever', 'desinscrevertm', 'cancelartm'];
      const supportAdminCommands = ['ticketaceitar', 'aceitarticket', 'suporteaceitar', 'ticket.aceitar'];
      const isSupportAdminCommand = supportAdminCommands.some(cmd => command === cmd);
      const isTm2Command = tm2Commands.some(cmd => command === cmd) || isSupportAdminCommand;
      
      if (isCmd && !isOwner && !isPremium && !isTm2Command) {
        if (antipvData.mode === 'antipv3') {
          await nazu.updateBlockStatus(sender, 'block');
          await reply('🚫 Você foi bloqueado por usar comandos no privado!');
          return;
        } else if (antipvData.mode === 'antipv') {
          // Silêncio total se antipv modo estrito sem resposta estiver ativo
          return;
        } else {
          // Padrão: Bloqueia comandos no privado e avisa com a mensagem configurada pelo dono
          const msgPv = antipvData.message || '❌ Os comandos do bot funcionam apenas em grupos! Adicione o bot em um grupo para utilizar.';
          await reply(msgPv);
          return;
        }
      }
    };
    if (isGroup && banGpIds[from] && !isOwner && !isPremium) {
      return;
    };
    // Enhanced participant ID extraction with both LID and JID support
    const extractParticipantId = (participant) => {
      if (!participant) return null;
      // Retorna LID se disponível, senão retorna o ID padrão
      let id = participant.lid || participant.id || null;
      
      // Remove :XX se existir (ex: 267955023654984:13@lid -> 267955023654984@lid)
      if (id && id.includes(':')) {
        const suffix = id.includes('@lid') ? '@lid' : '@s.whatsapp.net';
        id = id.split(':')[0] + suffix;
      }
      
      return id;
    };

    // Helper para normalizar nomes de clã - remove acentos e caracteres não alfanuméricos
    function normalizeClanName(name) {
      if (!name) return '';
      const n = name.normalize('NFD').replace(/\p{Diacritic}/gu, '');
      return n.replace(/[^a-zA-Z0-9 ]/g, '').trim().toLowerCase();
    }
    
    // Helper para normalizar comandos - remove acentos mas mantém espaços
    function normalizeCommand(cmd) {
      if (!cmd) return '';
      const n = cmd.normalize('NFD').replace(/\p{Diacritic}/gu, '');
      return n.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase();
    }

    // Extrai IDs dos membros (pode estar em JID)
    const rawMembers = !isGroup ? [] :
      groupMetadata.participants?.map(extractParticipantId).filter(Boolean) || [];
    
    // Extrai IDs dos admins (pode estar em JID)
    const rawAdmins = !isGroup ? [] :
      groupMetadata.participants?.filter(p => p.admin === 'admin' || p.admin === 'superadmin').map(extractParticipantId).filter(Boolean) || [];

    // Converte todos os membros e admins para LID (usando cache)
    const AllgroupMembers = await convertIdsToLid(nazu, rawMembers);
    const groupAdmins = await convertIdsToLid(nazu, rawAdmins);
    
    // Debug log
    debugLog('Membros e Admins convertidos:', {
      totalMembros: AllgroupMembers.length,
      totalAdmins: groupAdmins.length,
      admins: groupAdmins.map(a => a?.substring(0, 20))
    });

    // Robust bot ID extraction with multiple fallback mechanisms
    const getBotNumber = (nazu) => {
      try {
        // Tenta pegar LID primeiro
        if (nazu.user?.lid) {
          // Remove o sufixo `:XX` se existir (ex: 267955023654984:13@lid -> 267955023654984@lid)
          const lid = nazu.user.lid;
          const cleanLid = lid.includes(':') ? lid.split(':')[0] + '@lid' : lid;
          return cleanLid;
        }
        
        // Fallback para ID padrão
        if (nazu.user?.id) {
          const botId = nazu.user.id.split(':')[0];
          return `${botId}@s.whatsapp.net`;
        }

        // Usa helper se disponível
        if (typeof getBotId === 'function') {
          return getBotId(nazu);
        }

        console.warn('Unable to determine bot number - user object:', nazu.user);
        return null;
      } catch (error) {
        console.error('Error extracting bot number:', error);
        return null;
      }
    };

    const botNumber = getBotNumber(nazu);
    
    // Converte o botNumber para LID se for JID
    const botNumberLid = botNumber && isValidJid(botNumber) 
      ? await getLidFromJidCached(nazu, botNumber) 
      : botNumber;
    
    const isBotAdmin = !isGroup || !botNumberLid ? false : idInArray(botNumberLid, groupAdmins);
    
    let isGroupAdmin = false;
    if (isGroup) {
      const isModeratorActionAllowed = groupData.moderators?.includes(sender) && groupData.allowedModCommands?.includes(command);
      
      // Usa a função idsMatch para comparação robusta
      const isAdminMatch = idInArray(sender, groupAdmins);
      
      isGroupAdmin = isAdminMatch || isOwner || isModeratorActionAllowed;
      
      // Debug: log das verificações de admin
      debugLog('Verificação de admin:', { 
        sender: sender?.substring(0, 30),
        senderBase: sender?.split('@')[0],
        groupAdminsCount: groupAdmins.length,
        groupAdmins: groupAdmins.map(a => a?.substring(0, 20)),
        isAdminMatch,
        isGroupAdmin,
        isModerator: isModeratorActionAllowed,
        isBotAdmin,
        botNumber: botNumberLid?.substring(0, 30)
      });
    }
    const isModoBn = groupData.modobrincadeira;
    const isOnlyAdmin = groupData.soadm;
    const soadmBypassCommands = ['suporte', 'ticketsuporte', 'suporteticket', 'ticket'];
    
    // Se modo soadm ativo e não é admin, ignorar aliases silenciosamente
    if (isGroup && isOnlyAdmin && !isGroupAdmin && !isOwner && matchedAlias) {
      return; // Ignora silenciosamente o alias para não-admins
    }
    
    const isAntiPorn = groupData.antiporn;
    const isMuted = isUserInMap(groupData.mutedUsers, sender);
    const isMuted2 = isUserInMap(groupData.mutedUsers2, sender);
    const isAntiLinkGp = groupData.antilinkgp;
    const isAntiLinkCanal = groupData.antilinkcanal;
    const isAntiLinkSoft = groupData.antilinksoft;
    const isAntiDel = groupData.antidel;
    const isAntiBtn = groupData.antibtn;
    const isAntiStatus = groupData.antistatus;
    const isAutoRepo = groupData.autorepo;
    const isAssistente = groupData.assistente;
    const isAstra = groupData.astra;
    const isModoLite = isGroup && isModoLiteActive(groupData, modoLiteGlobal);
    
    if (type === 'reactionMessage') {
      await processReactionMessage();
      return;
    }
    
    if (isGroup && groupData.minMessage && (isImage || isVideo || isVisuU || isVisuU2) && !isGroupAdmin && !isOwner) {
  let caption = '';
  if (isImage) {
    caption = info.message.imageMessage?.caption || '';
  } else if (isVideo) {
    caption = info.message.videoMessage?.caption || '';
  } else if (isVisuU) {
    caption = info.message.viewOnceMessage?.message?.imageMessage?.caption || info.message.viewOnceMessage?.message?.videoMessage?.caption || '';
  } else if (isVisuU2) {
    caption = info.message.viewOnceMessageV2?.message?.imageMessage?.caption || info.message.viewOnceMessageV2?.message?.videoMessage?.caption || '';
  }
  if (caption.length < groupData.minMessage.minDigits) {
    try {
      await nazu.sendMessage(from, { delete: info.key });
      if (groupData.minMessage.action === 'ban') {
        if (isBotAdmin) {
          await nazu.groupParticipantsUpdate(from, [sender], 'remove');
          await reply(`🚫 Usuário removido por enviar mídia sem legenda suficiente (mínimo: ${groupData.minMessage.minDigits} caracteres).`);
        } else {
          await reply(`⚠️ Mídia sem legenda suficiente detectada, mas não sou admin para remover o usuário.`);
        }
      } else { // adv
        await reply(`⚠️ Advertência: Envie mídias com pelo menos ${groupData.minMessage.minDigits} caracteres na legenda para evitar remoção.`);
      }
    } catch (error) {
      console.error('Erro ao processar minMessage:', error);
    }
  }
};

    if (isGroup && isStatusMention && isAntiStatus && !isGroupAdmin) {
      if (!isUserWhitelisted(sender, 'antistatus')) {
        if (isBotAdmin) {
          await nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: info.key.id,
              participant: sender
            }
          });
          await nazu.groupParticipantsUpdate(from, [sender], 'remove');
        } else {
          await reply("⚠️ Não posso remover o usuário porque não sou administrador.");
        }
      }
    }
    if (isGroup && isButtonMessage && isAntiBtn && !isGroupAdmin) {
      if (!isUserWhitelisted(sender, 'antibtn')) {
        if (isBotAdmin) {
          await nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: info.key.id,
              participant: sender
            }
          });
          await nazu.groupParticipantsUpdate(from, [sender], 'remove');
        } else {
          await reply("⚠️ Não posso remover o usuário porque não sou administrador.");
        }
      }
    }
    if (isGroup && isCmd && isOnlyAdmin && !isGroupAdmin && !soadmBypassCommands.includes(command)) {
      return;
    }
    if (isGroup && info.message.protocolMessage && info.message.protocolMessage.type === 0 && isAntiDel) {
      const deletedMsgKey = info.message.protocolMessage.key;
      const cacheKey = `${deletedMsgKey.remoteJid || from}_${deletedMsgKey.id}`;
      const cachedInfo = messagesCache.get(cacheKey);
      
      if (!cachedInfo || !cachedInfo.message) return;

      const msgOriginal = cachedInfo.message;
      
      const clone = JSON.parse(
          JSON.stringify(msgOriginal)
              .replaceAll('conversation', 'text')
              .replaceAll('Message', '')
      );
      
      for (const key in clone) {
          const media = clone[key];
          if (media && typeof media === 'object' && media.url) {
              clone[key] = {
                  url: media.url
              };
              for (const subkey in media) {
                  if (subkey !== 'url') {
                      clone[subkey] = media[subkey];
                  }
              }
          }
      }

      
      const participant = cachedInfo.key.participant || info.message.protocolMessage.key.participant; 
      const fromGroup = cachedInfo.key.remoteJid; 
      
      if (!participant) return;
      
      let userName = 'Usuário Desconhecido';
      let profilePic = 'https://telegra.ph/file/b5427ea4b8701bc47e751.jpg';
      const pushNameFromMsg = cachedInfo?.pushName || ''; 
      
      if (pushNameFromMsg) {
          userName = pushNameFromMsg;
      } else {
          try {
              const fetchedName = await nazu.getName(fromGroup, participant); 
              const numeroLimpoFallback = participant.split('@')[0];
              
              if (fetchedName && fetchedName !== numeroLimpoFallback) {
                  userName = fetchedName;
              } else {
                  userName = numeroLimpoFallback;
              }
          } catch (e) {
              userName = participant.split('@')[0];
          }
      }
      
      try {
          profilePic = await nazu.profilePictureUrl(participant, 'image');
      } catch (e) {
      }
      
      clone.contextInfo = {
          isForwarded: false,
          mentionedJid: [participant],
          externalAdReply: {
              title: `MENSAGEM APAGADA POR: ${userName}`,            
              body: `Número: ${participant.split("@")[0]}`, 
              thumbnailUrl: profilePic,
              sourceUrl: '',
              mediaType: 1,
              renderLargerThumbnail: false,
          },
      };
      
      try {
          await nazu.sendMessage(fromGroup, clone);
      } catch (err) {
          console.error('ERRO CRÍTICO AO REENVIAR MENSAGEM:', err);
      }
    }
    if (isGroup && isCmd && !isGroupAdmin && groupData.blockedCommands && groupData.blockedCommands[command]) {
      await reply('⛔ Este comando foi bloqueado pelos administradores do grupo.');
      return;
    };

    if (isCmd && antiSpamGlobal?.enabled && !isOwnerOrSub) {
      try {
        const cfg = antiSpamGlobal;
        cfg.users = cfg.users || {};
        cfg.blocks = cfg.blocks || {};
        const now = Date.now();
        const blockInfo = cfg.blocks[sender];
        if (blockInfo && blockInfo.until && now < blockInfo.until) {
          const msLeft = blockInfo.until - now;
          const secs = Math.ceil(msLeft / 1000);
          const m = Math.floor(secs / 60), s = secs % 60;
          return reply(`🚫 Você está temporariamente bloqueado de usar comandos por anti-spam.
⏳ Aguarde ${m > 0 ? `${m}m ${s}s` : `${secs}s`}.`);
        } else if (blockInfo && blockInfo.until && now >= blockInfo.until) {
          delete cfg.blocks[sender];
        }
        const intervalMs = (cfg.interval || 10) * 1000;
        const limit = Math.max(1, parseInt(cfg.limit || 5));
        const arr = (cfg.users[sender]?.times || []).filter(ts => now - ts <= intervalMs);
        arr.push(now);
        cfg.users[sender] = { times: arr };
        if (arr.length > limit) {
          const blockMs = Math.max(1, parseInt(cfg.blockTime || 600)) * 1000;
          cfg.blocks[sender] = { until: now + blockMs, at: new Date().toISOString(), count: arr.length };
          writeJsonFile(DATABASE_DIR + '/antispam.json', cfg);
          return reply(`🚫 Anti-spam: você excedeu o limite de ${limit} comandos em ${cfg.interval}s.
🔒 Bloqueado por ${Math.floor(blockMs/60000)} min.`);
        }
        writeJsonFile(DATABASE_DIR + '/antispam.json', cfg);
      } catch (e) {
        console.error('Erro no AntiSpam Global:', e);
      }
    }
    if (isGroup && groupData.afkUsers && groupData.afkUsers[sender]) {
      try {
        const afkReason = groupData.afkUsers[sender].reason;
        const afkSince = new Date(groupData.afkUsers[sender].since || Date.now()).toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo'
        });
        delete groupData.afkUsers[sender];
    writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
        await reply(`👋 *Bem-vindo(a) de volta!*\nSeu status AFK foi removido.\nVocê estava ausente desde: ${afkSince}`);
      } catch (error) {
        console.error("Erro ao processar remoção de AFK:", error);
      }
    }
    if (isGroup && isMuted && !isGroupAdmin && !isOwner) {
      try {
        await nazu.sendMessage(from, {
          text: `🤫 *Usuário mutado detectado*\n\n@${getUserName(sender)}, você está tentando falar enquanto está mutado neste grupo. Você será removido conforme as regras.`,
          mentions: [sender]
        }, {
          quoted: info
        });
        await nazu.sendMessage(from, {
          delete: {
            remoteJid: from,
            fromMe: false,
            id: info.key.id,
            participant: sender
          }
        });
        if (isBotAdmin) {
          await nazu.groupParticipantsUpdate(from, [sender], 'remove');
        } else {
          await reply("⚠️ Não posso remover o usuário porque não sou administrador.");
        }
        removeUserFromMap(groupData.mutedUsers, sender);
        writeJsonFile(groupFile, groupData);
        // Otimização: Invalida cache quando groupData é salvo
        if (isGroup) {
          optimizer.invalidateGroup(from);
        }
        return;
      } catch (error) {
        console.error("Erro ao processar usuário mutado:", error);
      }
    }
    if (isGroup && isMuted2 && !isGroupAdmin && !isOwner) {
      try {
        await nazu.sendMessage(from, {
          delete: {
            remoteJid: from,
            fromMe: false,
            id: info.key.id,
            participant: sender
          }
        });
      } catch (error) {
        console.error("Erro ao deletar mensagem de usuário mutado2:", error);
      }
      return;
    }
    const rentalModeOn = isRentalModeActive();
    let groupHasActiveRental = false;
    let rentalStatusChecked = false;
    if (isGroup && rentalModeOn) {
      const rentalStatus = getGroupRentalStatus(from);
      groupHasActiveRental = rentalStatus.active;
      rentalStatusChecked = true;
      const allowedCommandsBypass = [
        'modoaluguel', 'addaluguel', 'gerarcodigo', 'addsubdono', 'remsubdono', 'listasubdonos',
        'gerarpixaluguel', 'renovaraluguel', 'pixaluguel', 'falarcomdono', 'donobot', 'contatodono',
        'aluguel', 'painelaluguel', 'aluguelpainel', 'rentaltest', 'checaraluguel', 'verificaraluguel', 'mapearaluguel', 'rentalstats', 'rentalconfig'
      ];
      if (!groupHasActiveRental && isCmd && !isOwnerOrSub && !allowedCommandsBypass.includes(command)) {
        const groupName = groupMetadata?.subject || 'este grupo';
        const rentalPrice = getGroupRentalPrice(from);
        const fmtPrice = Number(rentalPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const ownerName = config.nomedono || 'Dono do Bot';
        const botName = config.nomebot || 'Bot';
        const cmdPrefix = prefix || '!';

        const expiredText = `O aluguel do grupo *${groupName}* expirou! ❤️\n\n` +
          `Adoramos ter vocês conosco! Para que o bot continue funcionando no grupo sem interrupções, você pode fazer a renovação rápida a qualquer momento.\n\n` +
          `📞 *Dono do Bot:* ${ownerName}\n\n` +
          `Escolha uma das opções nos botões abaixo:`;

        const interactiveMessage = {
          header: {
            title: `❤️ Aluguel Expirado`,
            hasMediaAttachment: false
          },
          body: {
            text: expiredText
          },
          footer: {
            text: `✨ ${botName} — Renovação de Aluguel`
          },
          nativeFlowMessage: {
            messageVersion: 1,
            buttons: [
              {
                name: 'quick_reply',
                buttonParamsJson: JSON.stringify({
                  display_text: '⚡ Gerar PIX',
                  id: `${cmdPrefix}gerarpixaluguel`
                })
              },
              {
                name: 'quick_reply',
                buttonParamsJson: JSON.stringify({
                  display_text: '📞 Falar com Dono',
                  id: `${cmdPrefix}falarcomdono`
                })
              }
            ]
          }
        };

        try {
          await nazu.sendMessage(from, { interactiveMessage }, { quoted: info });
        } catch (errMsg) {
          await reply(
            `❤️ *Aluguel Expirado — ${groupName}*\n\n` +
            `${expiredText}\n\n` +
            `💡 *Como Renovar:*\n` +
            `⚡ *${cmdPrefix}gerarpixaluguel* (PIX Automático)\n` +
            `📞 *${cmdPrefix}falarcomdono* (Contato com Dono)`
          );
        }
        return;
      }
    }
    if (isGroup && !isCmd && body && /\b[A-F0-9]{8}\b/.test(body.toUpperCase())) {
      const potentialCode = body.match(/\b[A-F0-9]{8}\b/)[0].toUpperCase();
      const validation = validateActivationCode(potentialCode);
      if (validation.valid) {
        try {
          const activationResult = useActivationCode(potentialCode, from, sender);
          await reply(activationResult.message);
          if (activationResult.success) {
            return;
          }
        } catch (e) {
          console.error(`Erro ao tentar usar código de ativação ${potentialCode} no grupo ${from}:`, e);
        }
      }
    }
    if (isGroup) {
      try {
        groupData.contador = groupData.contador || [];
        const userIndex = groupData.contador.findIndex(user => user.id === sender);
        if (userIndex !== -1) {
          const userData = groupData.contador[userIndex];
          if (isCmd) {
            userData.cmd = (userData.cmd || 0) + 1;
          } else if (type === "stickerMessage") {
            userData.figu = (userData.figu || 0) + 1;
          } else {
            userData.msg = (userData.msg || 0) + 1;
          }
          if (pushname && userData.pushname !== pushname) {
            userData.pushname = pushname;
          }
          userData.lastActivity = new Date().toISOString();
        } else {
          groupData.contador.push({
            id: sender,
            msg: isCmd ? 0 : 1,
            cmd: isCmd ? 1 : 0,
            figu: type === "stickerMessage" ? 1 : 0,
            pushname: pushname || 'Usuário Desconhecido',
            firstSeen: new Date().toISOString(),
            lastActivity: new Date().toISOString()
          });
    }
    writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
      } catch (error) {
        console.error("Erro no sistema de contagem de mensagens:", error);
      }
    }
    if (isGroup && groupData.levelingEnabled) {
      try {
        const levelingData = loadLevelingSafe();
        const userData = getLevelingUser(levelingData, sender);
        
        // Atualiza contadores
        userData.messages = (userData.messages || 0) + 1;
        if (isCmd) {
          userData.commands = (userData.commands || 0) + 1;
          userData.xp = (userData.xp || 0) + 10;
        } else {
          userData.xp = (userData.xp || 0) + 5;
        }
        userData.lastMessage = Date.now();
        
        // Verifica level up e salva
        checkLevelUp(sender, userData, levelingData, nazu, from);
        saveLevelingSafe(levelingData);
      } catch (levelingError) {
        console.error('❌ Erro no sistema de leveling:', levelingError.message);
      }
    }
    async function reply(text, options = {}) {
      try {
        const {
          mentions = [],
          noForward = false,
          noQuote = false
        } = options;
        const messageContent = {
          text: text.trim(),
          mentions: mentions
        };
        const sendOptions = {
          sendEphemeral: true
        };
        if (!noForward) {
          sendOptions.contextInfo = {
            forwardingScore: 50,
            isForwarded: true,
            externalAdReply: {
              showAdAttribution: true
            }
          };
        }
        if (!noQuote) {
          sendOptions.quoted = info;
        }
        const result = await nazu.sendMessage(from, messageContent, sendOptions);
        return result;
      } catch (error) {
        console.error("Erro ao enviar mensagem:", error);
        return null;
      }
    }
    nazu.reply = reply;
    const reagir = async (emj, options = {}) => {
      try {
        const messageKey = options.key || info.key;
        const delay = options.delay || 500;
        if (!messageKey) {
          console.error("Chave de mensagem inválida para reação");
          return false;
        }
        if (typeof emj === 'string') {
          if (emj.length < 1 || emj.length > 5) {
            console.warn("Emoji inválido para reação:", emj);
            return false;
          }
          await nazu.sendMessage(from, {
            react: {
              text: emj,
              key: messageKey
            }
          });
          return true;
        } else if (Array.isArray(emj) && emj.length > 0) {
          for (const emoji of emj) {
            if (typeof emoji !== 'string' || emoji.length < 1 || emoji.length > 5) {
              console.warn("Emoji inválido na sequência:", emoji);
              continue;
            }
            await nazu.sendMessage(from, {
              react: {
                text: emoji,
                key: messageKey
              }
            });
            if (delay > 0 && emj.indexOf(emoji) < emj.length - 1) {
              await new Promise(resolve => setTimeout(resolve, delay));
            }
          }
          return true;
        }
        return false;
      } catch (error) {
        console.error("Erro ao reagir com emoji:", error);
        return false;
      }
    };
    nazu.react = reagir;

    
    async function processReactionMessage() {
      try {
        if (!isGroup) {
          return;
        }

        const reaction = info.message?.reactionMessage;
        if (!reaction || !reaction.key || !reaction.key.id) {
          return;
        }

        const targetMessageId = reaction.key.id;
        const emoji = reaction.text || '';
        const actorId = sender;

        if (!actorId) {
          return;
        }

        const roleCode = groupData.roleMessages?.[targetMessageId];
        if (roleCode && groupData.roles && groupData.roles[roleCode]) {
          const roleData = groupData.roles[roleCode];
          roleData.participants = roleData.participants && typeof roleData.participants === 'object' ? roleData.participants : {};
          const goingSet = new Set(Array.isArray(roleData.participants.going) ? roleData.participants.going : []);
          const notGoingSet = new Set(Array.isArray(roleData.participants.notGoing) ? roleData.participants.notGoing : []);
          let changed = false;

          if (!emoji) {
            if (goingSet.delete(actorId) || notGoingSet.delete(actorId)) {
              changed = true;
            }
          } else if (isGoingEmoji(emoji)) {
            if (!goingSet.has(actorId)) {
              changed = true;
            }
            goingSet.add(actorId);
            if (notGoingSet.delete(actorId)) {
              changed = true;
            }
          } else if (isNotGoingEmoji(emoji)) {
            if (!notGoingSet.has(actorId)) {
              changed = true;
            }
            notGoingSet.add(actorId);
            if (goingSet.delete(actorId)) {
              changed = true;
            }
          } else {
            return;
          }

          if (changed) {
            roleData.participants.going = Array.from(goingSet);
            roleData.participants.notGoing = Array.from(notGoingSet);
            roleData.participants.updatedAt = new Date().toISOString();
            persistGroupData();

            try {
              if (emoji) {
                const confirmationText = isGoingEmoji(emoji)
                  ? `🙋 Presença confirmada no rolê *${roleData.title || roleCode}*.`
                  : `🤷 Você sinalizou que não vai mais no rolê *${roleData.title || roleCode}*.`;
                await nazu.sendMessage(actorId, {
                  text: `${confirmationText}
Código: *${roleCode}*`,
                  mentions: [actorId]
                });
              }
            } catch (dmError) {
              console.warn('Não foi possível enviar confirmação de reação:', dmError.message || dmError);
            }

            // Atualiza a mensagem principal do rolê com as novas listas
            await refreshRoleAnnouncement(roleCode, roleData);
          }
          return;
        }
      } catch (reactionError) {
        console.error('Erro ao processar reação de rolê/resenha:', reactionError);
      }
    }
    const parsePipeArgs = (input) => (input || '').split('|').map(part => part.trim()).filter(Boolean);
    const sanitizeRoleCode = (code) => normalizar(code || '', true).replace(/[^0-9a-z]/gi, '').toUpperCase();
    
    const formatRoleSummary = (code, roleData, index = null) => {
      const participants = ensureRoleParticipants(roleData);
      const goingCount = participants.going.length;
      const notGoingCount = participants.notGoing.length;
      const lines = [];
      if (index !== null) {
        lines.push(`*${index + 1}.*`);
      }
      lines.push(`🎫 *Código:* ${code}`);
      if (roleData.title) {
        lines.push(`📛 *Título:* ${roleData.title}`);
      }
      if (roleData.when) {
        lines.push(`🗓️ *Quando:* ${roleData.when}`);
      }
      if (roleData.where) {
        lines.push(`📍 *Onde:* ${roleData.where}`);
      }
      if (roleData.description) {
        lines.push(`📝 *Descrição:* ${roleData.description}`);
      }
      lines.push(`🙋 *Confirmados:* ${goingCount}`);
      lines.push(`🤷 *Desistências:* ${notGoingCount}`);
      return lines.join('\n');
    };
    const formatMentionList = (ids) => ids.map(id => `@${getUserName(id)}`).join(' ');
    const parseTimeToMinutes = (timeStr) => {
      if (typeof timeStr !== 'string') return null;
      
      // Validate basic format
      const m = timeStr.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
      if (!m) return null;
      
      const h = parseInt(m[1]);
      const mi = parseInt(m[2]);
      
      // Validate hour range
      if (h < 0 || h > 23) return null;
      
      // Validate minute range
      if (mi < 0 || mi > 59) return null;
      
      return h * 60 + mi;
    };
    
    // Enhanced time validation function
    const validateTimeFormat = (timeStr) => {
      if (!timeStr || typeof timeStr !== 'string') {
        return { valid: false, error: 'Horário inválido. O horário não pode ser vazio.' };
      }
      
      // Check for valid format
      const isValidFormat = /^([01]?\d|2[0-3]):([0-5]\d)$/.test(timeStr);
      if (!isValidFormat) {
        return { valid: false, error: 'Formato inválido. Use HH:MM (24 horas).' };
      }
      
      // Parse and validate components
      const [hours, minutes] = timeStr.split(':').map(Number);
      
      if (hours < 0 || hours > 23) {
        return { valid: false, error: 'Hora inválida. Use entre 00 e 23.' };
      }
      
      if (minutes < 0 || minutes > 59) {
        return { valid: false, error: 'Minuto inválido. Use entre 00 e 59.' };
      }
      
      // Check for edge cases
      if (timeStr === '24:00') {
        return { valid: false, error: 'Use 23:59 como horário máximo.' };
      }
      
      return { valid: true, timeStr };
    };
    const normalizeScheduleTime = (timeStr) => {
      if (typeof timeStr !== 'string') return null;
      const trimmed = timeStr.trim();
      const match = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
      if (!match) return null;
      const hours = String(parseInt(match[1], 10)).padStart(2, '0');
      const minutes = match[2];
      return `${hours}:${minutes}`;
    };
    const hasRunForScheduleToday = (entry, today, targetTime) => {
      if (!entry) return false;
      if (typeof entry === 'string') {
        return entry === today;
      }
      if (typeof entry === 'object') {
        const { date, time } = entry;
        if (!date || date !== today) return false;
        if (!targetTime) return true;
        if (!time) return true;
        return time === targetTime;
      }
      return false;
    };
    const recordScheduleRun = (schedule, key, today, targetTime) => {
      if (!schedule || typeof schedule !== 'object') return;
      schedule.lastRun = typeof schedule.lastRun === 'object' && schedule.lastRun !== null ? schedule.lastRun : {};
      schedule.lastRun[key] = {
        date: today,
        time: targetTime
      };
    };
    const formatScheduleLastRun = (entry) => {
      if (!entry) return '—';
      if (typeof entry === 'string') return entry;
      if (typeof entry === 'object') {
        const date = entry.date || '—';
        if (entry.time) {
          return `${date} ${entry.time}`;
        }
        return date;
      }
      return '—';
    };
    const getNowMinutes = () => {
      // Use Brazil/Sao_Paulo timezone for accurate time comparisons
      const now = new Date();
      const saoPauloTime = new Date(now.toLocaleString("en-US", {timeZone: "America/Sao_Paulo"}));
      return saoPauloTime.getHours() * 60 + saoPauloTime.getMinutes();
    };
    const getTodayStr = () => {
      // Use Brazil/Sao_Paulo timezone for consistent date handling
      const d = new Date();
      const saoPauloDate = new Date(d.toLocaleString("en-US", {timeZone: "America/Sao_Paulo"}));
      const y = saoPauloDate.getFullYear();
      const m = String(saoPauloDate.getMonth() + 1).padStart(2, '0');
      const day = String(saoPauloDate.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    const tzFormat = (date) => new Date(date).toLocaleString('pt-BR');
    const parseAbsoluteDateTime = (str) => {
      if (!str) return null;
      const cleaned = str.toLowerCase().replace(/\s+às\s+/g, ' ').replace(/\s+as\s+/g, ' ').trim();
      let m = cleaned.match(/\b(\d{1,2})[\/](\d{1,2})(?:[\/](\d{2,4}))?\s+(\d{1,2}):(\d{2})\b/);
      if (m) {
        let [ , d, mo, y, h, mi ] = m;
        d = parseInt(d); mo = parseInt(mo); h = parseInt(h); mi = parseInt(mi);
        y = y ? parseInt(y) : new Date().getFullYear();
        if (y < 100) y += 2000;
        const dt = new Date(y, mo - 1, d, h, mi, 0, 0);
        if (!isNaN(dt.getTime())) return dt.getTime();
      }
      m = cleaned.match(/\b(\d{1,2}):(\d{2})\s+(\d{1,2})[\/](\d{1,2})(?:[\/](\d{2,4}))?\b/);
      if (m) {
        let [ , h, mi, d, mo, y ] = m;
        d = parseInt(d); mo = parseInt(mo); h = parseInt(h); mi = parseInt(mi);
        y = y ? parseInt(y) : new Date().getFullYear();
        if (y < 100) y += 2000;
        const dt = new Date(y, mo - 1, d, h, mi, 0, 0);
        if (!isNaN(dt.getTime())) return dt.getTime();
      }
      m = cleaned.match(/\bhoje\b\s*(\d{1,2}):(\d{2})/);
      if (m) {
        const now = new Date();
        const h = parseInt(m[1]); const mi = parseInt(m[2]);
        const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, mi, 0, 0);
        return dt.getTime();
      }
      m = cleaned.match(/\bamanh[ãa]\b\s*(\d{1,2}):(\d{2})/);
      if (m) {
        const now = new Date();
        const h = parseInt(m[1]); const mi = parseInt(m[2]);
        const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, h, mi, 0, 0);
        return dt.getTime();
      }
      return null;
    };
    const parseRelative = (str) => {
      if (!str) return null;
      const m = str.toLowerCase().match(/\bem\s+(\d{1,5})\s*(m|min|mins|minutos?|h|hora?s?|d|dias?)\b/);
      if (!m) return null;
      const n = parseInt(m[1]);
      const unit = m[2];
      let ms = 0;
      if (/^m(in|ins|inutos?)?$/.test(unit)) ms = n * 60 * 1000;
      else if (/^h|hora/.test(unit)) ms = n * 60 * 60 * 1000;
      else if (/^d|dia/.test(unit)) ms = n * 24 * 60 * 60 * 1000;
      else return null;
      return Date.now() + ms;
    };
    const parseReminderInput = (text) => {
      if (!text) return null;
      const relTs = parseRelative(text);
      if (relTs) {
        const after = text.toLowerCase().replace(/\bem\s+\d{1,5}\s*(m|min|mins|minutos?|h|hora?s?|d|dias?)\b\s*/,'');
        const msg = after.trim();
        return { at: relTs, message: msg || 'Seu lembrete!' };
      }
      let m = text.toLowerCase().replace(/\s+às\s+/g, ' ').match(/(\d{1,2}[\/]\d{1,2}(?:[\/]\d{2,4})?\s+\d{1,2}:\d{2})/);
      if (!m) m = text.toLowerCase().match(/(\d{1,2}:\d{2}\s+\d{1,2}[\/]\d{1,2}(?:[\/]\d{2,4})?)/);
      if (!m) {
        let hm = text.toLowerCase().match(/(hoje\s*\d{1,2}:\d{2}|amanh[ãa]\s*\d{1,2}:\d{2})/);
        if (hm) {
          const ts = parseAbsoluteDateTime(hm[1]);
          const msg = text.toLowerCase().replace(hm[1], '').replace(/\s+às\s+/g, ' ').trim();
          if (ts) return { at: ts, message: msg || 'Seu lembrete!' };
        }
        return null;
      }
      const whenStr = m[1];
      const ts = parseAbsoluteDateTime(whenStr);
      if (!ts) return null;
      const msg = text.toLowerCase().replace(whenStr, '').replace(/\s+às\s+/g, ' ').trim();
      return { at: ts, message: msg || 'Seu lembrete!' };
    };

    let remindersWorkerStarted = global.remindersWorkerStarted || false;
    const startRemindersWorker = (nazuInstance) => {
      try {
        if (remindersWorkerStarted) return;
        remindersWorkerStarted = true;
        global.remindersWorkerStarted = true;
        setInterval(async () => {
          try {
            // Otimização: Cache de reminders
            const list = await optimizer.memoize(
              'reminders:all',
              () => Promise.resolve(loadReminders()),
              5000 // 5 segundos
            );
            if (!Array.isArray(list) || list.length === 0) return;
            const now = Date.now();
            let changed = false;
            for (const r of list) {
              if (!r || r.status === 'sent') continue;
              if (typeof r.at !== 'number') continue;
              if (r.at <= now) {
                const textMsg = `⏰ Lembrete${r.createdByName ? ` de ${r.createdByName}` : ''}: ${r.message}`;
                try {
                  if (r.chatId && String(r.chatId).endsWith('@g.us')) {
                    await nazuInstance.sendMessage(r.chatId, { text: textMsg, mentions: r.userId ? [r.userId] : [] });
                  } else {
                    const dest = r.chatId || r.userId;
                    if (dest) await nazuInstance.sendMessage(dest, { text: textMsg });
                  }
                  r.status = 'sent';
                  r.sentAt = new Date().toISOString();
                  changed = true;
                } catch (e) {
                }
              }
            }
            if (changed) {
              saveReminders(list);
          // Invalida cache após salvar
          optimizer.clearStatic('reminders:all');
              // Invalida cache após salvar
              optimizer.clearStatic('reminders:all');
            }
          } catch (err) {
          }
        }, 30 * 1000);
      } catch (e) {
      }
    };
    startRemindersWorker(nazu);


    // GP schedule using cron jobs (daily execution)
    let gpScheduleWorkerStarted = global.gpScheduleWorkerStarted || false;
    const gpCronJobs = {}; // key: `${groupId}:${type}` where type is 'open'|'close'

    const unscheduleGroupJob = (groupId, type) => {
      const key = `${groupId}:${type}`;
      const j = gpCronJobs[key];
      if (j && typeof j.stop === 'function') {
        try { j.stop(); } catch (e) {}
      }
      delete gpCronJobs[key];
    };

    const scheduleGroupJob = (groupId, type, timeStr, nazuInstance) => {
      if (!groupId || !timeStr) return;
      const normalized = normalizeScheduleTime(timeStr);
      if (!normalized) return;
      const [hh, mm] = normalized.split(':');
      if (typeof hh === 'undefined' || typeof mm === 'undefined') return;
      const key = `${groupId}:${type}`;
      // unschedule previous if exists
      unscheduleGroupJob(groupId, type);

      const cronExpr = `${parseInt(mm, 10)} ${parseInt(hh, 10)} * * *`;
      try {
        const task = cron.schedule(cronExpr, async () => {
          try {
            const filePath = buildGroupFilePath(groupId);
            if (!fs.existsSync(filePath)) return;
            let data = {};
            try { data = JSON.parse(fs.readFileSync(filePath, 'utf8')) || {}; } catch (e) { data = {}; }
            data.schedule = data.schedule || {};
            const schedule = data.schedule;

            if (type === 'open') {
              try {
                await nazuInstance.groupSettingUpdate(groupId, 'not_announcement');
                await nazuInstance.sendMessage(groupId, { text: '🔓 Grupo aberto automaticamente pelo agendamento diário.' });
                console.log(`[Cron] ✅ Grupo ABERTO automaticamente: ${groupId.substring(0, 15)}... às ${normalized}`);
              } catch (e) {
                console.error(`[Cron Error] open ${groupId}:`, e);
              }
            } else {
              try {
                await nazuInstance.groupSettingUpdate(groupId, 'announcement');
                await nazuInstance.sendMessage(groupId, { text: '🔒 Grupo fechado automaticamente pelo agendamento diário.' });
                console.log(`[Cron] ✅ Grupo FECHADO automaticamente: ${groupId.substring(0, 15)}... às ${normalized}`);
              } catch (e) {
                console.error(`[Cron Error] close ${groupId}:`, e);
              }
            }

            // record run and persist
            recordScheduleRun(schedule, type, getTodayStr(), normalized);
            data.schedule = schedule;
            try { writeJsonFile(filePath, data); } catch (e) { console.error('[Cron] Failed to write schedule run:', e); }
          } catch (e) {
            console.error('[Cron] Unexpected error in scheduled job:', e);
          }
        }, { timezone: 'America/Sao_Paulo' });

        gpCronJobs[key] = task;
      } catch (e) {
        console.error('[Cron] Failed to schedule job', cronExpr, e);
      }
    };

    const loadAllGroupSchedules = (nazuInstance) => {
      try {
        if (!ensureDirectoryExists(GRUPOS_DIR)) return;
        const files = fs.readdirSync(GRUPOS_DIR).filter(f => f.endsWith('.json'));
        let loadedCount = 0;
        for (const f of files) {
          const groupId = f.replace(/\.json$/, '');
          if (!groupId.endsWith('@g.us')) continue;
          const filePath = pathz.join(GRUPOS_DIR, f);
          let data = {};
          try { data = JSON.parse(fs.readFileSync(filePath, 'utf8')) || {}; } catch (e) { continue; }
          const schedule = data.schedule && typeof data.schedule === 'object' ? data.schedule : {};
          if (schedule.openTime) {
            scheduleGroupJob(groupId, 'open', schedule.openTime, nazuInstance);
            console.log(`[Cron] ✅ Agendamento ABRIR carregado: Grupo ${groupId.substring(0, 15)}... às ${schedule.openTime}`);
            loadedCount++;
          }
          if (schedule.closeTime) {
            scheduleGroupJob(groupId, 'close', schedule.closeTime, nazuInstance);
            console.log(`[Cron] ✅ Agendamento FECHAR carregado: Grupo ${groupId.substring(0, 15)}... às ${schedule.closeTime}`);
            loadedCount++;
          }
        }
        if (loadedCount > 0) {
          console.log(`[Cron] 📅 Total de ${loadedCount} agendamento(s) carregado(s) com sucesso`);
        }
      } catch (e) {
        console.error('[Cron] Failed to load group schedules:', e);
      }
    };

    const startGpScheduleWorker = (nazuInstance) => {
      try {
        if (gpScheduleWorkerStarted) return;
        gpScheduleWorkerStarted = true;
        global.gpScheduleWorkerStarted = true;
        // load existing schedules and create cron jobs
        loadAllGroupSchedules(nazuInstance);
      } catch (e) {
        console.error('[Cron] startGpScheduleWorker error:', e);
      }
    };
    startGpScheduleWorker(nazu);

    let autoHorariosWorkerStarted = global.autoHorariosWorkerStarted || false;
    const startAutoHorariosWorker = (nazuInstance) => {
      try {
        if (autoHorariosWorkerStarted) return;
        autoHorariosWorkerStarted = true;
        global.autoHorariosWorkerStarted = true;
        
        setInterval(async () => {
          try {
            const now = new Date();
            const minutes = now.getMinutes();
            const seconds = now.getSeconds();
            
            if (minutes !== 0 || seconds > 30) return;
            
            const autoSchedulesPath = './dados/database/autohorarios.json';
            if (!fs.existsSync(autoSchedulesPath)) return;
            
            let autoSchedules = {};
            try {
              autoSchedules = JSON.parse(fs.readFileSync(autoSchedulesPath, 'utf8'));
            } catch (e) {
              return;
            }
            
            const currentHour = now.getHours();
            
            for (const [chatId, config] of Object.entries(autoSchedules)) {
              if (!config.enabled) continue;
              if (!chatId.endsWith('@g.us')) continue;
              
              try {
                const currentTime = new Date();
                const currentBrazilTime = new Date(currentTime.getTime() - (3 * 60 * 60 * 1000));
                
                const games = [
                  { name: "🎯 FORTUNE TIGER", hours: [9, 11, 14, 16, 18, 20, 22] },
                  { name: "🐂 FORTUNE OX", hours: [8, 10, 13, 15, 17, 19, 21] },
                  { name: "🐭 FORTUNE MOUSE", hours: [7, 12, 14, 16, 19, 21, 23] },
                  { name: "🐰 FORTUNE RABBIT", hours: [6, 9, 11, 15, 18, 20, 22] },
                  { name: "🐉 FORTUNE DRAGON", hours: [8, 10, 12, 16, 18, 21, 23] },
                  { name: "💎 GATES OF OLYMPUS", hours: [7, 9, 13, 17, 19, 22, 0] },
                  { name: "⚡ GATES OF AZTEC", hours: [6, 11, 14, 16, 20, 22, 1] },
                  { name: "🍭 SWEET BONANZA", hours: [8, 12, 15, 17, 19, 21, 23] },
                  { name: "🏺 HAND OF MIDAS", hours: [7, 10, 13, 16, 18, 20, 0] },
                  { name: "🌟 STARLIGHT PRINCESS", hours: [6, 9, 12, 15, 19, 22, 1] },
                  { name: "🔥 FIRE PORTALS", hours: [8, 11, 14, 17, 20, 23, 2] },
                  { name: "⭐ STAR CLUSTERS", hours: [7, 10, 12, 16, 18, 21, 0] },
                  { name: "🌊 AQUA MILLIONS", hours: [6, 9, 13, 15, 19, 22, 1] },
                  { name: "🎪 CIRCUS LAUNCH", hours: [8, 11, 14, 16, 20, 23, 2] },
                  { name: "🏖️ CASH PATROL", hours: [7, 10, 13, 17, 19, 21, 0] },
                  { name: "🎊 PARTY FEVER", hours: [6, 12, 15, 18, 20, 22, 1] },
                  { name: "🎭 MYSTERY JOKER", hours: [8, 10, 14, 16, 19, 23, 2] },
                  { name: "🎰 SPIN PARTY", hours: [7, 9, 13, 15, 18, 21, 0] },
                  { name: "💰 MONEY MAKER", hours: [6, 11, 12, 17, 20, 22, 1] }
                ];
                
                let responseText = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`;
                responseText += `┃    🎰 *HORÁRIOS PAGANTES*   ┃\n`;
                responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`;
                responseText += `🕐 *Atualizado automaticamente:*\n`;
                responseText += `📅 ${currentBrazilTime.toLocaleDateString('pt-BR')}\n`;
                responseText += `⏰ ${currentBrazilTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}\n\n`;
                
                games.forEach(game => {
                  const todayHours = game.hours.map(baseHour => {
                    const variation = Math.floor(Math.random() * 21) - 10;
                    const finalHour = baseHour + Math.floor(variation / 60);
                    const finalMinutes = Math.abs(variation % 60);
                    
                    const displayHour = finalHour < 0 ? 24 + finalHour : finalHour > 23 ? finalHour - 24 : finalHour;
                    return `${displayHour.toString().padStart(2, '0')}:${finalMinutes.toString().padStart(2, '0')}`;
                  });
                  
                  responseText += `${game.name}\n`;
                  responseText += `🕐 ${todayHours.join(' • ')}\n\n`;
                });
                
                if (config.link) {
                  responseText += `┏━━━━━━━━━━━━━━━━━━━━━━━━┓\n`;
                  responseText += `┃      🔗 *LINK DE APOSTAS*     ┃\n`;
                  responseText += `┗━━━━━━━━━━━━━━━━━━━━━━━━┛\n\n`;
                  responseText += `${config.link}\n\n`;
                }
                
                responseText += `⚠️ *AVISOS IMPORTANTES:*\n`;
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
                
                await nazuInstance.sendMessage(chatId, { text: responseText });
                
                config.lastSent = Date.now();
                
              } catch (e) {
                console.error(`Erro ao enviar auto horários para ${chatId}:`, e);
              }
            }
            
            try {
              writeJsonFile(autoSchedulesPath, autoSchedules);
            } catch (e) {
              console.error('Erro ao salvar auto schedules:', e);
            }
            
          } catch (err) {
            console.error('Erro no auto horários worker:', err);
          }
        }, 60 * 1000);
        
      } catch (e) {
        console.error('Erro ao iniciar auto horários worker:', e);
      }
    };
    startAutoHorariosWorker(nazu);

    // Auto Mensagens Worker usando cron jobs (executa conforme horários programados)
    let autoMensagensWorkerStarted = global.autoMensagensWorkerStarted || false;
    const autoMsgCronJobs = global.autoMsgCronJobs || {}; // key: `${groupId}:${msgId}`
    global.autoMsgCronJobs = autoMsgCronJobs; // Garantir persistência global

    const unscheduleAutoMessage = (groupId, msgId) => {
      const key = `${groupId}:${msgId}`;
      const j = autoMsgCronJobs[key];
      if (j && typeof j.stop === 'function') {
        try { j.stop(); } catch (e) {}
      }
      delete autoMsgCronJobs[key];
    };

    const scheduleAutoMessage = (groupId, msgConfig, nazuInstance) => {
      if (!groupId || !msgConfig || !msgConfig.id || !msgConfig.time) return;
      
      const normalized = normalizeScheduleTime(msgConfig.time);
      if (!normalized) return;
      
      const [hh, mm] = normalized.split(':');
      if (typeof hh === 'undefined' || typeof mm === 'undefined') return;
      
      const key = `${groupId}:${msgConfig.id}`;
      
      // Remover agendamento anterior se existir
      unscheduleAutoMessage(groupId, msgConfig.id);

      const cronExpr = `${parseInt(mm, 10)} ${parseInt(hh, 10)} * * *`;
      
      try {
        const task = cron.schedule(cronExpr, async () => {
          try {
            // ── Usa SEMPRE o socket ativo no momento do disparo ──────────────
            // global.autoMensagensNazuRef é atualizado em cada reconexão,
            // então o cron job nunca fica preso no socket antigo (morto).
            const activeNazu = global.autoMensagensNazuRef || nazuInstance;

            // Recarregar dados do arquivo para pegar versão mais recente
            const filePath = pathz.join(GRUPOS_DIR, `${groupId}.json`);
            if (!fs.existsSync(filePath)) {
              console.warn(`[AutoMsg] Arquivo do grupo não encontrado: ${groupId}`);
              return;
            }
            
            let groupFileData = {};
            try {
              groupFileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            } catch (e) {
              console.error(`[AutoMsg] Erro ao ler arquivo do grupo ${groupId}:`, e);
              return;
            }
            
            const autoMessages = groupFileData.autoMessages || [];
            const currentMsg = autoMessages.find(m => m.id === msgConfig.id);
            
            if (!currentMsg) {
              console.warn(`[AutoMsg] Mensagem ${msgConfig.id} não encontrada no arquivo`);
              return;
            }
            
            if (!currentMsg.enabled) {
              console.log(`[AutoMsg] Mensagem ${msgConfig.id} desativada — pulando envio`);
              return;
            }
            
            // ── Resolve caminho de mídia e converte para Buffer ───────────────
            const resolveAutoMsgPath = (mPath) => {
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
            };

            const buildMessageContent = (msg) => {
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
            };

            const messageContent = buildMessageContent(currentMsg);
            if (!messageContent) {
              console.error(`[AutoMsg] Conteúdo inválido para ${groupId}:${msgConfig.id} — envio cancelado`);
              return;
            }
            // ─────────────────────────────────────────────────────────────────

            let sent = false;
            let attempts = 0;
            while (!sent && attempts < 3) {
              attempts++;
              try {
                await activeNazu.sendMessage(groupId, messageContent);
                sent = true;
                console.log(`[AutoMsg] ✅ Mensagem enviada: Grupo ${groupId.substring(0, 15)}... ID=${msgConfig.id} às ${normalized}`);
              } catch (sendErr) {
                console.error(`[AutoMsg] Tentativa ${attempts}/3 falhou para ${groupId}:${msgConfig.id}: ${sendErr.message}`);
                if (attempts < 3) {
                  await new Promise(r => setTimeout(r, 5000));
                } else {
                  throw sendErr;
                }
              }
            }
            
          } catch (e) {
            console.error(`[AutoMsg Error] ${groupId}:${msgConfig.id}:`, e);
          }
        }, { 
          scheduled: true,
          timezone: 'America/Sao_Paulo' 
        });

        task.start();
        autoMsgCronJobs[key] = task;
        console.log(`[AutoMsg] 🔔 Agendamento criado: ${key} → ${cronExpr} (America/Sao_Paulo)`);
      } catch (e) {
        console.error('[AutoMsg] Falha ao criar agendamento', cronExpr, e);
      }
    };

    const loadAllAutoMessages = (nazuInstance) => {
      try {
        if (!ensureDirectoryExists(GRUPOS_DIR)) return;
        const files = fs.readdirSync(GRUPOS_DIR).filter(f => f.endsWith('.json'));
        let newCount = 0;
        let skippedCount = 0;
        
        for (const f of files) {
          const groupId = f.replace(/\.json$/, '');
          if (!groupId.endsWith('@g.us')) continue;
          
          const filePath = pathz.join(GRUPOS_DIR, f);
          let data = {};
          try { data = JSON.parse(fs.readFileSync(filePath, 'utf8')) || {}; } catch (e) { continue; }
          
          const autoMessages = data.autoMessages && Array.isArray(data.autoMessages) ? data.autoMessages : [];
          
          for (const msgConfig of autoMessages) {
            if (!msgConfig.enabled || !msgConfig.time) continue;

            const key = `${groupId}:${msgConfig.id}`;

            // ── Evita recriar cron jobs que já estão ativos ────────────────────
            // Só cria se: (a) ainda não existe ou (b) o job parou de rodar
            const existingJob = autoMsgCronJobs[key];
            if (existingJob && typeof existingJob.getStatus === 'function') {
              const status = existingJob.getStatus();
              if (status === 'scheduled' || status === 'running') {
                skippedCount++;
                continue; // job saudável, não precisa recriar
              }
            } else if (existingJob) {
              // node-cron v3+ não tem getStatus — confia que o job existe
              skippedCount++;
              continue;
            }
            // ──────────────────────────────────────────────────────────────────

            scheduleAutoMessage(groupId, msgConfig, nazuInstance);
            console.log(`[AutoMsg] 📌 Novo agendamento: Grupo ${groupId.substring(0, 15)}... ID=${msgConfig.id} às ${msgConfig.time}`);
            newCount++;
          }
        }
        
        if (newCount > 0 || skippedCount > 0) {
          console.log(`[AutoMsg] 📨 Carregamento concluído — ${newCount} novo(s), ${skippedCount} já ativo(s)`);
        }
      } catch (e) {
        console.error('[AutoMsg] Erro ao carregar auto messages:', e);
      }
    };


    const startAutoMensagensWorker = (nazuInstance) => {
      try {
        // Detecta mudança de socket (reconexão) comparando referência
        const socketChanged = global.autoMensagensNazuRef && global.autoMensagensNazuRef !== nazuInstance;
        
        if (autoMensagensWorkerStarted && !socketChanged) return;
        
        if (socketChanged) {
          console.log('[AutoMsg] 🔌 Novo socket detectado — recriando todos os cron jobs...');
          // Para todos os cron jobs antigos (capturam o socket morto)
          for (const key of Object.keys(autoMsgCronJobs)) {
            try { autoMsgCronJobs[key]?.stop(); } catch (_e) {}
            delete autoMsgCronJobs[key];
          }
          autoMensagensWorkerStarted = false;
          global.autoMensagensWorkerStarted = false;
        }
        
        autoMensagensWorkerStarted = true;
        global.autoMensagensWorkerStarted = true;
        global.autoMensagensNazuRef = nazuInstance;
        
        // Carrega todas as mensagens e cria cron jobs com o socket atual
        loadAllAutoMessages(nazuInstance);

        // Refresh periódico de 5 em 5 minutos:
        // (1) Recria jobs de novas mensagens adicionadas via comando
        // (2) Verifica saúde dos jobs e recria os que pararam
        if (!global.autoMensagensRefreshTimer) {
          global.autoMensagensRefreshTimer = setInterval(() => {
            try {
              // Health-check: verifica se o socket atual é o mesmo que criou os jobs
              if (global.autoMensagensNazuRef && global.autoMensagensNazuRef !== nazuInstance) {
                console.log('[AutoMsg] ⚠️ Socket divergente detectado no refresh — pulando (outro worker assumiu)');
                return;
              }

              // Recarrega mensagens para pegar novas configurações
              loadAllAutoMessages(nazuInstance);
              console.log('[AutoMsg] 🔄 Refresh de cron jobs concluído.');
            } catch (e) {
              console.error('[AutoMsg] Erro no refresh periódico:', e);
            }
          }, 5 * 60 * 1000); // a cada 5 minutos
        }
      } catch (e) {
        console.error('[AutoMsg] startAutoMensagensWorker error:', e);
      }
    };

    
    startAutoMensagensWorker(nazu);

    // ============== DIVULGAÇÃO DO DONO (NOVO SISTEMA) ==============
    let donoDivulgacaoWorkerStarted = global.donoDivulgacaoWorkerStarted || false;
    let donoDivulgacaoCronJob = global.donoDivulgacaoCronJob || null;

    const unscheduleDonoDivulgacaoJob = () => {
      if (donoDivulgacaoCronJob && typeof donoDivulgacaoCronJob.stop === 'function') {
        try { donoDivulgacaoCronJob.stop(); } catch (e) {}
      }
      donoDivulgacaoCronJob = null;
      global.donoDivulgacaoCronJob = null;
    };

    const runDonoDivulgacaoSend = async (nazuInstance, messageText, source = 'manual') => {
      const config = loadDonoDivulgacao();
      const groups = Array.isArray(config.groups) ? config.groups : [];
      const text = (messageText || config.message || '').trim();

      if (!text) {
        return { success: false, message: '❌ Nenhuma mensagem configurada para divulgar.' };
      }
      if (groups.length === 0) {
        return { success: false, message: '❌ Nenhum grupo registrado para divulgação.' };
      }

      let sent = 0;
      let failed = 0;

      for (const groupId of groups) {
        if (!isGroupId(groupId)) {
          failed++;
          continue;
        }
        try {
          await nazuInstance.sendMessage(groupId, { text });
          sent++;
        } catch (e) {
          failed++;
        }
      }

      config.stats = config.stats || { totalSent: 0, lastManual: null, lastAuto: null };
      config.stats.totalSent = (config.stats.totalSent || 0) + sent;
      if (source === 'auto') {
        config.stats.lastAuto = new Date().toISOString();
      } else {
        config.stats.lastManual = new Date().toISOString();
      }

      saveDonoDivulgacao(config);

      return { success: true, sent, failed };
    };

    const scheduleDonoDivulgacaoJob = (timeStr, nazuInstance) => {
      const normalized = normalizeScheduleTime(timeStr);
      if (!normalized) return false;
      const [hh, mm] = normalized.split(':');
      if (typeof hh === 'undefined' || typeof mm === 'undefined') return false;

      unscheduleDonoDivulgacaoJob();

      const cronExpr = `${parseInt(mm, 10)} ${parseInt(hh, 10)} * * *`;
      try {
        const task = cron.schedule(cronExpr, async () => {
          try {
            const config = loadDonoDivulgacao();
            const schedule = config.schedule || {};

            if (!schedule.enabled || !schedule.time) return;
            const targetTime = normalizeScheduleTime(schedule.time);
            if (!targetTime) return;

            const today = getTodayStr();
            if (hasRunForScheduleToday(schedule.lastRun, today, targetTime)) return;

            const result = await runDonoDivulgacaoSend(nazuInstance, null, 'auto');
            if (result.success) {
              schedule.lastRun = { date: today, time: targetTime };
              config.schedule = schedule;
              saveDonoDivulgacao(config);
            }
          } catch (e) {
            console.error('[DivDono] Erro no agendamento:', e);
          }
        }, { timezone: 'America/Sao_Paulo' });

        task.start();
        donoDivulgacaoCronJob = task;
        global.donoDivulgacaoCronJob = task;
        return true;
      } catch (e) {
        console.error('[DivDono] Falha ao agendar job', cronExpr, e);
        return false;
      }
    };

    const startDonoDivulgacaoWorker = (nazuInstance) => {
      try {
        if (donoDivulgacaoWorkerStarted) return;
        donoDivulgacaoWorkerStarted = true;
        global.donoDivulgacaoWorkerStarted = true;

        const config = loadDonoDivulgacao();
        if (config.schedule?.enabled && config.schedule?.time) {
          scheduleDonoDivulgacaoJob(config.schedule.time, nazuInstance);
        }
      } catch (e) {
        console.error('[DivDono] Erro ao iniciar worker:', e);
      }
    };

    startDonoDivulgacaoWorker(nazu);

    const getFileBuffer = async (mediakey, mediaType, options = {}) => {
      try {
        if (!mediakey) {
          throw new Error('Chave de mídia inválida');
        }
        const stream = await downloadContentFromMessage(mediakey, mediaType);
        let buffer = Buffer.from([]);
        const MAX_BUFFER_SIZE = 50 * 1024 * 1024;
        let totalSize = 0;
        for await (const chunk of stream) {
          buffer = Buffer.concat([buffer, chunk]);
          totalSize += chunk.length;
          if (totalSize > MAX_BUFFER_SIZE) {
            throw new Error(`Tamanho máximo de buffer excedido (${MAX_BUFFER_SIZE / (1024 * 1024)}MB)`);
          }
        }
        if (options.saveToTemp) {
          try {
            const tempDir = pathz.join(__dirname, '..', 'database', 'tmp');
            ensureDirectoryExists(tempDir);
            const fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
            const extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            };
            const extension = extensionMap[mediaType] || '.dat';
            const filePath = pathz.join(tempDir, fileName + extension);
            fs.writeFileSync(filePath, buffer);
            return filePath;
          } catch (fileError) {
            console.error('Erro ao salvar arquivo temporário:', fileError);
          }
        }
        return buffer;
      } catch (error) {
        console.error(`Erro ao obter buffer de ${mediaType}:`, error);
        throw error;
      }
    };
    const getMediaInfo = message => {
      if (!message) return null;
      if (message.imageMessage) return {
        media: message.imageMessage,
        type: 'image'
      };
      if (message.videoMessage) return {
        media: message.videoMessage,
        type: 'video'
      };
      if (message.viewOnceMessage?.message?.imageMessage) return {
        media: message.viewOnceMessage.message.imageMessage,
        type: 'image'
      };
      if (message.viewOnceMessage?.message?.videoMessage) return {
        media: message.viewOnceMessage.message.videoMessage,
        type: 'video'
      };
      if (message.viewOnceMessageV2?.message?.imageMessage) return {
        media: message.viewOnceMessageV2.message.imageMessage,
        type: 'image'
      };
      if (message.viewOnceMessageV2?.message?.videoMessage) return {
        media: message.viewOnceMessageV2.message.videoMessage,
        type: 'video'
      };
      return null;
    };
    
    /**
     * Processa uma imagem usando ffmpeg para formato adequado para foto de perfil
     * Redimensiona para 640x640 (máximo) e converte para JPEG
     */
    const processImageForProfile = async (imageBuffer) => {
      const tempDir = pathz.join(__dirname, '..', 'database', 'tmp');
      ensureDirectoryExists(tempDir);
      
      const inputFile = pathz.join(tempDir, `input_${Date.now()}.jpg`);
      const outputFile = pathz.join(tempDir, `output_${Date.now()}.jpg`);
      
      try {
        // Salva o buffer de entrada
        fs.writeFileSync(inputFile, imageBuffer);
        
        // Processa com ffmpeg: redimensiona para 640x640 mantendo proporção e converte para JPEG
        const cmd = `ffmpeg -hide_banner -loglevel error -i "${inputFile}" -vf "scale=640:640:force_original_aspect_ratio=decrease,pad=640:640:(ow-iw)/2:(oh-ih)/2:color=white" -q:v 5 -y "${outputFile}"`;
        
        await execAsync(cmd, { timeout: 15000 });
        
        // Lê o arquivo processado
        const processedBuffer = fs.readFileSync(outputFile);
        
        // Limpa arquivos temporários
        try {
          fs.unlinkSync(inputFile);
          fs.unlinkSync(outputFile);
        } catch (cleanupError) {
          console.warn('Aviso: Erro ao limpar arquivos temporários:', cleanupError.message);
        }
        
        return processedBuffer;
      } catch (error) {
        // Limpa arquivos temporários em caso de erro
        try {
          if (fs.existsSync(inputFile)) fs.unlinkSync(inputFile);
          if (fs.existsSync(outputFile)) fs.unlinkSync(outputFile);
        } catch (cleanupError) {
          // Ignora erros de limpeza
        }
        throw new Error(`Erro ao processar imagem: ${error.message}`);
      }
    };
    
    if (isGroup && info.message?.extendedTextMessage?.contextInfo?.mentionedJid) {
      const mentioned = info.message.extendedTextMessage.contextInfo.mentionedJid;
      if (groupData.afkUsers) {
        for (const jid of mentioned) {
          if (groupData.afkUsers[jid]) {
            const afkData = groupData.afkUsers[jid];
            const afkSince = new Date(afkData.since).toLocaleString('pt-BR', {
              timeZone: 'America/Sao_Paulo'
            });
            let afkMsg = `😴 @${getUserName(jid)} está AFK desde ${afkSince}.`;
            if (afkData.reason) {
              afkMsg += `\nMotivo: ${afkData.reason}`;
            }
            await reply(afkMsg, {
              mentions: [jid]
            });
          }
        }
      }
    }
    if (isGroup && isAntiPorn && !info.key.fromMe) {
      if (!isGroupAdmin && !isUserWhitelisted(sender, 'antiporn')) {
        const mediaInfo = getMediaInfo(info.message);
        if (mediaInfo && mediaInfo.type === 'image') {
          try {
            const imageBuffer = await getFileBuffer(mediaInfo.media, 'image');
            const mediaURL = await upload(imageBuffer, true);
            if (mediaURL) {
              const apiResponse = await axios.get(`https://nsfw-demo.sashido.io/api/image/classify?url=${encodeURIComponent(mediaURL)}`);
              let scores = {
                Porn: 0,
                Hentai: 0
              };
              if (Array.isArray(apiResponse.data)) {
                scores = apiResponse.data.reduce((acc, item) => {
                  if (item && typeof item.className === 'string' && typeof item.probability === 'number') {
                    if (item.className === 'Porn' || item.className === 'Hentai') {
                      acc[item.className] = Math.max(acc[item.className] || 0, item.probability);
                    }
                  }
                  return acc;
                }, {
                  Porn: 0,
                  Hentai: 0
                });
              } else {
                console.warn("Anti-porn API response format unexpected:", apiResponse.data);
              }
              const pornThreshold = 0.7;
              const hentaiThreshold = 0.7;
              const isPorn = scores.Porn >= pornThreshold;
              const isHentai = scores.Hentai >= hentaiThreshold;
              if (isPorn || isHentai) {
                const reason = isPorn ? 'Pornografia' : 'Hentai';
                await reply(`🚨 Conteúdo impróprio detectado! (${reason})`);
                if (isBotAdmin) {
                  try {
                    await nazu.sendMessage(from, {
                      delete: info.key
                    });
                    await nazu.groupParticipantsUpdate(from, [sender], 'remove');
                    await reply(`🔞 @${getUserName(sender)}, conteúdo impróprio detectado. Você foi removido do grupo.`, {
                      mentions: [sender]
                    });
                  } catch (adminError) {
                    console.error(`Erro ao remover usuário por anti-porn: ${adminError}`);
                    await reply(`⚠️ Não consegui remover @${getUserName(sender)} automaticamente após detectar conteúdo impróprio. Admins, por favor, verifiquem!`, {
                      mentions: [sender]
                    });
                  }
                } else {
                  await reply(`@${getUserName(sender)} enviou conteúdo impróprio (${reason}), mas não posso removê-lo sem ser admin.`, {
                    mentions: [sender]
                  });
                }
              }
            } else {
              console.warn("Falha no upload da imagem para verificação anti-porn.");
            }
          } catch (error) {
            console.error("Erro na verificação anti-porn:", error);
          }
        }
      }
    }
    if (isGroup && groupData.antiloc && !isGroupAdmin && type === 'locationMessage') {
      if (!isUserWhitelisted(sender, 'antiloc')) {
        await nazu.sendMessage(from, {
          delete: {
            remoteJid: from,
            fromMe: false,
            id: info.key.id,
            participant: sender
          }
        });
        await nazu.groupParticipantsUpdate(from, [sender], 'remove');
        await reply(`🗺️ @${getUserName(sender)}, localização não permitida. Você foi removido do grupo.`, {
          mentions: [sender]
        });
      }
    }
    if (isGroup && antifloodData[from]?.enabled && isCmd && !isGroupAdmin) {
      antifloodData[from].users = antifloodData[from].users || {};
      const now = Date.now();
      const lastCmd = antifloodData[from].users[sender]?.lastCmd || 0;
      const interval = antifloodData[from].interval * 1000;
      if (now - lastCmd < interval) {
        return reply(`⏳ Aguarde ${Math.ceil((interval - (now - lastCmd)) / 1000)} segundos antes de usar outro comando.`);
      }
      antifloodData[from].users[sender] = {
        lastCmd: now
      };
      // Nota: Não salvamos em disco aqui para evitar race conditions.
      // O cache será salvo periodicamente pelo optimizer.
    }
    if (isGroup && groupData.antidoc && !isGroupAdmin && (type === 'documentMessage' || type === 'documentWithCaptionMessage')) {
      if (!isUserWhitelisted(sender, 'antidoc')) {
        await nazu.sendMessage(from, {
          delete: {
            remoteJid: from,
            fromMe: false,
            id: info.key.id,
            participant: sender
          }
        });
        await nazu.groupParticipantsUpdate(from, [sender], 'remove');
        await reply(`📄 @${getUserName(sender)}, documentos não são permitidos. Você foi removido do grupo.`, {
          mentions: [sender]
        });
      }
    }
    
    if (isGroup && groupData.autodl && budy2.includes('http') && !isCmd) {
      const urlMatch = body.match(/(https?:\/\/[^\s]+)/g);
      if (urlMatch && urlMatch.length > 0) {
        // Processa apenas o primeiro link encontrado
        try {
          handleAutoDownload(nazu, from, urlMatch[0], info)
            .then(() => null)
            .catch((e) => {
              console.error('Erro no autodl:', e);
            });
        } catch (e) {
          console.error('Erro no autodl:', e);
        }
      }
    }
    if (isGroup && groupData.autoSticker && !info.key.fromMe) {
      try {
        const mediaImage = info.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage;
        const mediaVideo = info.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage;
        if (mediaImage || mediaVideo) {
          const isVideo = !!mediaVideo;
          if (isVideo && mediaVideo.seconds > 9.9) {
            return;
          }
          const buffer = await getFileBuffer(isVideo ? mediaVideo : mediaImage, isVideo ? 'video' : 'image');
          const shouldForceSquare = global.autoStickerMode === 'square';
          await sendSticker(nazu, from, {
            sticker: buffer,
            author: `『${pushname}』\n『${nomebot}』\n『${nomedono}』\n『cognima.com.br』`,
            packname: '👤 Usuario(a)ᮀ۟❁’￫\n🤖 Botᮀ۟❁’￫\n👑 Donoᮀ۟❁’￫\n🌐 Siteᮀ۟❁’￫',
            type: isVideo ? 'video' : 'image',
            forceSquare: shouldForceSquare
          }, {
            quoted: info
          });
        }
      } catch (e) {
        console.error("Erro ao converter mídia em figurinha automática:", e);
      }
    }
    let quotedMessageContent = null;
    if (type === 'extendedTextMessage' && info.message?.extendedTextMessage?.contextInfo?.quotedMessage) {
      quotedMessageContent = info.message.extendedTextMessage.contextInfo.quotedMessage;
    }
    const isQuotedMsg = !!quotedMessageContent?.conversation;
    const isQuotedMsg2 = !!quotedMessageContent?.extendedTextMessage?.text;
    const isQuotedImage = !!quotedMessageContent?.imageMessage;
    const isQuotedVisuU = !!quotedMessageContent?.viewOnceMessage;
    const isQuotedVisuU2 = !!quotedMessageContent?.viewOnceMessageV2;
    const isQuotedVideo = !!quotedMessageContent?.videoMessage;
    const isQuotedDocument = !!quotedMessageContent?.documentMessage;
    const isQuotedDocW = !!quotedMessageContent?.documentWithCaptionMessage;
    const isQuotedAudio = !!quotedMessageContent?.audioMessage;
    const isQuotedSticker = !!quotedMessageContent?.stickerMessage;
    const isQuotedContact = !!quotedMessageContent?.contactMessage;
    const isQuotedLocation = !!quotedMessageContent?.locationMessage;
    const isQuotedProduct = !!quotedMessageContent?.productMessage;
    if (body.startsWith('$')) {
      if (!isOwner) return;
      try {
        exec(q, (err, stdout) => {
          if (err) {
            return reply(`❌ *Erro na execução*\n\n${err}`);
          }
          if (stdout) {
            reply(`✅ *Resultado do comando*\n\n${stdout}`);
          }
        });
      } catch (error) {
        reply(`❌ *Erro ao executar comando*\n\n${error}`);
      }
    }
    if (body.startsWith('>>')) {
      if (!isOwner) return;
      try {
        (async () => {
          try {
            const codeLines = body.slice(2).trim().split('\n');
            if (codeLines.length > 1) {
              if (!codeLines[codeLines.length - 1].includes('return')) {
                
                codeLines[codeLines.length - 1] = 'return ' + codeLines[codeLines.length - 1];
              }
            } else {
              if (!codeLines[0].includes('return')) {
                
                codeLines[0] = 'return ' + codeLines[0];
              }
            }
            const result = await eval(`(async () => { ${codeLines.join('\n')} })()`);
            let output;
            if (typeof result === 'object' && result !== null) {
              
              output = JSON.stringify(result, null, 2);
            } else if (typeof result === 'function') {
              
              output = result.toString();
            } else {
              
              output = String(result);
            }
            return reply(`✅ *Resultado da execução*\n\n${output}`).catch(e => reply(String(e)));
          } catch (e) {
            return reply(`❌ *Erro na execução*\n\n${String(e)}`);
          }
        })();
      } catch (e) {
        reply(`❌ *Erro crítico*\n\n${String(e)}`);
      }
    }

    // Verifica se o usuário é um parceiro registrado
    const isParceiro = !!(parceriasData?.active && parceriasData?.partners?.[sender]);

    if (isGroup && isAntiLinkGp && !isGroupAdmin && !isParceiro) {
      if (!isUserWhitelisted(sender, 'antilinkgp')) {
        let foundGroupLink = false;
        let link_dgp = null;
        try {
          if (budy2.includes('chat.whatsapp.com')) {
            foundGroupLink = true;
            link_dgp = await nazu.groupInviteCode(from);
            if (budy2.includes(link_dgp)) foundGroupLink = false;
          }
          if (!foundGroupLink && info.message?.requestPaymentMessage) {
            const paymentText = info.message.requestPaymentMessage?.noteMessage?.extendedTextMessage?.text || '';
            if (paymentText.includes('chat.whatsapp.com')) {
              foundGroupLink = true;
              link_dgp = link_dgp || await nazu.groupInviteCode(from);
              if (paymentText.includes(link_dgp)) foundGroupLink = false;
            }
          }
          if (foundGroupLink) {
            if (isOwner) return;
            if (!AllgroupMembers.includes(sender)) return;
            if (isBotAdmin) {
              await nazu.groupParticipantsUpdate(from, [sender], 'remove');
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: info.key.id,
                  participant: sender
                }
              });
              await reply(`🔗 @${getUserName(sender)}, links de outros grupos não são permitidos. Você foi removido do grupo.`, {
                mentions: [sender]
              });
            } else {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: info.key.id,
                  participant: sender
                }
              });
              await reply(`🔗 Atenção, @${getUserName(sender)}! Links de outros grupos não são permitidos. Não consigo remover você, mas evite compartilhar esses links.`, {
                mentions: [sender]
              });
            }
            return;
          }
        } catch (error) {
          console.error("Erro no sistema antilink de grupos:", error);
        }
      }
    }
    if (isGroup && isAntiLinkCanal && !isGroupAdmin && !isParceiro) {
      if (!isUserWhitelisted(sender, 'antilinkcanal')) {
        let foundChannelLink = false;
        try {
          if (budy2.includes('whatsapp.com/channel/')) {
            foundChannelLink = true;
          }
          if (!foundChannelLink && info.message?.requestPaymentMessage) {
            const paymentText = info.message.requestPaymentMessage?.noteMessage?.extendedTextMessage?.text || '';
            if (paymentText.includes('whatsapp.com/channel/')) {
              foundChannelLink = true;
            }
          }
          if (foundChannelLink) {
            if (isOwner) return;
            if (!AllgroupMembers.includes(sender)) return;
            if (isBotAdmin) {
              await nazu.groupParticipantsUpdate(from, [sender], 'remove');
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: info.key.id,
                  participant: sender
                }
              });
              await reply(`📢 @${getUserName(sender)}, links de canais não são permitidos. Você foi removido do grupo.`, {
                mentions: [sender]
              });
            } else {
              await nazu.sendMessage(from, {
                delete: {
                  remoteJid: from,
                  fromMe: false,
                  id: info.key.id,
                  participant: sender
                }
              });
              await reply(`📢 Atenção, @${getUserName(sender)}! Links de canais não são permitidos. Não consigo remover você, mas evite compartilhar esses links.`, {
                mentions: [sender]
              });
            }
            return;
          }
        } catch (error) {
          console.error("Erro no sistema antilink de canais:", error);
        }
      }
    }
    if (isGroup && isAntiLinkSoft && !isGroupAdmin && !isParceiro && budy2.includes('http') && !isOwner) {
      if (!isUserWhitelisted(sender, 'antilinksoft')) {
        try {
          await nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: info.key.id,
              participant: sender
            }
          });
          return;
        } catch (error) {
          console.error("Erro no sistema antilinksoft:", error);
        }
      }
    }
    // AntiLink Hard - Remove qualquer link compartilhado
    if (isGroup && groupData.antilinkhard && !isGroupAdmin && !isOwner && !isParceiro) {
      const linkRegex = /(https?:\/\/|www\.)[^\s]+|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?/gi;
      const hasLink = linkRegex.test(budy2);
      
      if (hasLink && !isUserWhitelisted(sender, 'antilinkhard')) {
        try {
          if (isBotAdmin) {
            await nazu.groupParticipantsUpdate(from, [sender], 'remove');
            await nazu.sendMessage(from, {
              delete: {
                remoteJid: from,
                fromMe: false,
                id: info.key.id,
                participant: sender
              }
            });
            await reply(`🔗 @${getUserName(sender)}, links não são permitidos. Você foi removido do grupo.`, {
              mentions: [sender]
            });
          } else {
            await nazu.sendMessage(from, {
              delete: {
                remoteJid: from,
                fromMe: false,
                id: info.key.id,
                participant: sender
              }
            });
            await reply(`🔗 Atenção, @${getUserName(sender)}! Links não são permitidos. Não consigo remover você, mas evite enviar links.`, {
              mentions: [sender]
            });
          }
          return;
        } catch (error) {
          console.error("Erro no sistema antilink hard:", error);
        }
      }
    }
  const botStateFile = pathz.join(DATABASE_DIR, 'botState.json');
    if (botState.status === 'off' && !isOwner) return;
    if (botState.viewMessages) nazu.readMessages([info.key]);
    try {
      if (budy2 && budy2.length > 1) {
        const timestamp = new Date().toLocaleTimeString('pt-BR', {
          hour12: false,
          timeZone: 'America/Sao_Paulo'
        });
        const messageType = isCmd ? 'COMANDO' : 'MENSAGEM';
        const context = isGroup ? 'GRUPO' : 'PRIVADO';
        const messagePreview = isCmd ? `${prefix}${command}${q ? ` ${q.substring(0, 25)}${q.length > 25 ? '...' : ''}` : ''}` : budy2.substring(0, 35) + (budy2.length > 35 ? '...' : '');
        console.log('┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓');
        console.log(`┃ ${messageType} [${context}]${' '.repeat(36 - messageType.length - context.length)}`);
        console.log('┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫');
        console.log(`┃ 📜 Conteúdo: ${messagePreview.padEnd(28)}`);
        if (isGroup) {
          console.log(`┃ 👥 Grupo: ${(groupName || 'Desconhecido').padEnd(28)}`);
          console.log(`┃ 👤 Usuário: ${(pushname || 'Sem Nome').padEnd(28)}`);
        } else {
          console.log(`┃ 👤 Usuário: ${(pushname || 'Sem Nome').padEnd(28)}`);
          console.log(`┃ 📱 Número: ${getUserName(sender).padEnd(28)}`);
        }
        console.log('┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫');
        console.log(`┃ 🕒 Data/Hora: ${timestamp.padEnd(27)}`);
        console.log('┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛\n');
      }
    } catch (error) {
      console.error('┃ 🚨 Erro ao gerar logs:', error, '');
    }
    if (isGroup) {
      try {
        if (relationshipManager && relationshipManager.hasPendingRequest && relationshipManager.processResponse) {
          try {
            if (relationshipManager.hasPendingRequest(from) && body) {
              const relResponse = relationshipManager.processResponse(from, sender, body);
              if (relResponse) {
                // Apenas envia mensagem se for sucesso, ignora respostas inválidas
                if (relResponse.success && relResponse.message) {
                  await nazu.sendMessage(from, {
                    text: relResponse.message,
                    mentions: relResponse.mentions || []
                  });
                }
              }
            }

            // Processa resposta de traição
            if (relationshipManager.hasPendingBetrayal && relationshipManager.processBetrayalResponse) {
              if (relationshipManager.hasPendingBetrayal(from) && body) {
                const betrayalResponse = relationshipManager.processBetrayalResponse(from, sender, body, groupPrefix);
                if (betrayalResponse) {
                  // Apenas envia mensagem se for sucesso, ignora respostas inválidas
                  if (betrayalResponse.success && betrayalResponse.message) {
                    await nazu.sendMessage(from, {
                      text: betrayalResponse.message,
                      mentions: betrayalResponse.mentions || []
                    });
                  }
                }
              }
            }
          } catch (relError) {
            console.warn('[RELATIONSHIP] Error processing relationship response:', relError.message);
          }
        }
        
        if (tictactoe.hasPendingInvitation(from) && budy2) {
          const normalizedResponse = budy2.toLowerCase().trim();
          const result = tictactoe.processInvitationResponse(from, sender, normalizedResponse);
          if (result.success) {
            await nazu.sendMessage(from, {
              text: result.message,
              mentions: result.mentions || []
            });
          }
        }
        if (tictactoe.hasActiveGame(from) && budy2) {
          if (['tttend', 'rv', 'fimjogo'].includes(budy2)) {
            if (!isGroupAdmin) {
              await reply("⚠️ Apenas administradores podem encerrar um jogo da velha em andamento.");
              return;
            }
            const result = tictactoe.endGame(from);
            await reply(result.message);
            return;
          }
          const position = parseInt(budy2.trim());
          if (!isNaN(position)) {
            const result = tictactoe.makeMove(from, sender, position);
            if (result.success) {
              await nazu.sendMessage(from, {
                text: result.message,
                mentions: result.mentions || [sender]
              });
            } else if (result.message) {
              await reply(result.message);
            }
          }
          return;
        }

        // Processamento de respostas para Connect4
        if (connect4 && connect4.hasPendingInvitation && connect4.hasPendingInvitation(from) && budy2) {
          const normalizedResponse = budy2.toLowerCase().trim();
          const result = connect4.processInvitationResponse(from, sender, normalizedResponse);
          if (result.success) {
            await nazu.sendMessage(from, {
              text: result.message,
              mentions: result.mentions || []
            });
          }
        }
        if (connect4 && connect4.hasActiveGame && connect4.hasActiveGame(from) && budy2) {
          if (['c4end', 'fimc4'].includes(budy2.toLowerCase())) {
            if (!isGroupAdmin) {
              await reply("⚠️ Apenas administradores podem encerrar um Connect4 em andamento.");
              return;
            }
            const result = connect4.endGame(from);
            await reply(result.message);
            return;
          }
          const column = parseInt(budy2.trim());
          if (!isNaN(column) && column >= 1 && column <= 7) {
            const result = connect4.makeMove(from, sender, column);
            if (result.success) {
              await nazu.sendMessage(from, {
                text: result.message,
                mentions: result.mentions || [sender]
              });
            } else if (result.message) {
              await reply(result.message);
            }
            return;
          }
        }

        // Processamento do antitoxic
        if (antitoxic && antitoxic.isEnabled && antitoxic.isEnabled(from) && body && ia) {
          // Função wrapper para a IA do antitoxic
          const aiFunction = (prompt) => {
            return ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null)
              .then(response => response?.data?.choices?.[0]?.message?.content || '');
          };
          
          antitoxic.analyzeMessage(body, aiFunction).then(toxicResult => {
            if (toxicResult.isToxic) {
              const action = antitoxic.getGroupAction ? antitoxic.getGroupAction(from) : 'avisar';
              if (action === 'apagar') {
                nazu.sendMessage(from, { delete: info.key }).then(() => {
                  nazu.sendMessage(from, {
                    text: `⚠️ @${sender.split('@')[0]}, sua mensagem foi removida por conteúdo tóxico.\n\n_Este sistema usa IA e pode cometer erros._`,
                    mentions: [sender]
                  });
                });
              } else if (action === 'avisar') {
                nazu.sendMessage(from, {
                  text: `⚠️ @${sender.split('@')[0]}, evite mensagens tóxicas!\n\n_Este sistema usa IA e pode cometer erros._`,
                  mentions: [sender]
                });
              }
              // Para 'mute', precisaria implementar sistema de mute
            }
          }).catch(toxicErr => {
            console.warn('[ANTITOXIC] Error:', toxicErr.message);
          });
        }

        // Processamento do antipalavra (verifica blacklist de palavras)
        if (isGroup && antipalavra && body && !isCmd) {
          try {
            // Verifica se o sistema está ativo no grupo
            if (!antipalavra.isActive(from)) {
              // Sistema desativado, não processa
            } else if (!isGroupAdmin) {
              // Apenas verifica mensagens de não-admins
              const detectionResult = antipalavra.checkMessage(from, body);
              
              if (detectionResult && detectionResult.detected) {
                console.log(`[ANTIPALAVRA] Palavra detectada: "${detectionResult.palavra}" de @${sender.split('@')[0]}`);
                
                // Verifica se o bot é admin antes de tentar remover
                if (!isBotAdmin) {
                  await nazu.sendMessage(from, {
                    text: `⚠️ *ANTIPALAVRA - DETECÇÃO*\n\n` +
                          `👤 @${sender.split('@')[0]} usou uma palavra proibida!\n` +
                          `⚠️ Palavra: "${detectionResult.palavra}"\n\n` +
                          `❌ Não posso banir pois não sou administrador!`,
                    mentions: [sender]
                  }).catch(err => console.error('[ANTIPALAVRA] Erro ao enviar notificação:', err.message));
                  return;
                }
                
                // Deleta a mensagem
                await nazu.sendMessage(from, { delete: info.key }).catch(err => 
                  console.error('[ANTIPALAVRA] Erro ao deletar mensagem:', err.message)
                );
                
                // Remove o usuário do grupo
                await nazu.groupParticipantsUpdate(from, [sender], 'remove').catch(err => 
                  console.error('[ANTIPALAVRA] Erro ao remover usuário:', err.message)
                );
                
                // Registra o banimento
                antipalavra.registerBan(from, sender, detectionResult.palavra);
                
                // Envia notificação
                await nazu.sendMessage(from, {
                  text: `🚫 *ANTIPALAVRA - BANIMENTO AUTOMÁTICO*\n\n` +
                        `👤 Usuário: @${sender.split('@')[0]}\n` +
                        `⚠️ Palavra detectada: "${detectionResult.palavra}"\n` +
                        `🔨 Ação: Banimento automático\n\n` +
                        `_O sistema antipalavra protege este grupo._`,
                  mentions: [sender]
                }).catch(err => console.error('[ANTIPALAVRA] Erro ao enviar notificação:', err.message));
                
                // Para o processamento da mensagem
                return;
              }
            }
          } catch (antipalavraErr) {
            console.error('[ANTIPALAVRA] Erro ao processar:', antipalavraErr.message);
          }
        }
      } catch (error) {

      }
    }
    if (isGroup && groupData.blockedUsers && (groupData.blockedUsers[sender] || groupData.blockedUsers[getUserName(sender)]) && isCmd) {
      return reply(`🚫 Você não tem permissão para usar comandos neste grupo.\nMotivo: ${groupData.blockedUsers[sender] ? groupData.blockedUsers[sender].reason : groupData.blockedUsers[getUserName(sender)].reason}`);
    };

    const globalBlacklist = loadGlobalBlacklist();
    if (isCmd && sender && globalBlacklist.users && (globalBlacklist.users[sender] || globalBlacklist.users[getUserName(sender)])) {
      const blacklistEntry = globalBlacklist.users[sender] || globalBlacklist.users[getUserName(sender)];
      return reply(`🚫 Você está na blacklist global e não pode usar comandos.\nMotivo: ${blacklistEntry.reason}\nAdicionado por: ${blacklistEntry.addedBy}\nData: ${new Date(blacklistEntry.addedAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`);
    };
    
    if (isGroup && isCmd && groupData.blacklist && (groupData.blacklist[sender] || groupData.blacklist[getUserName(sender)])) {
      const blacklistEntry = groupData.blacklist[sender] || groupData.blacklist[getUserName(sender)];
      return reply(`🚫 Você está na blacklist deste grupo e não pode usar comandos.\nMotivo: ${blacklistEntry.reason}\nData: ${new Date(blacklistEntry.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`);
    }
    if (sender && sender.includes('@') && globalBlocks.users && (globalBlocks.users[sender] || globalBlocks.users[getUserName(sender)]) && isCmd) {
      return reply(`🚫 Parece que você está bloqueado de usar meus comandos globalmente.\nMotivo: ${globalBlocks.users[sender] ? globalBlocks.users[sender].reason : globalBlocks.users[getUserName(sender)].reason}`);
    }
    if (isCmd && globalBlocks.commands && globalBlocks.commands[command]) {
      return reply(`🚫 O comando *${command}* está temporariamente desativado globalmente.\nMotivo: ${globalBlocks.commands[command].reason}`);
    }
    if (isCmd && commandStats && commandStats.trackCommandUsage && command && command.length > 0) {
      commandStats.trackCommandUsage(command, sender);
    }
    if (budy2.match(/^(\d+)d(\d+)$/)) reply(+budy2.match(/^(\d+)d(\d+)$/)[1] > 50 || +budy2.match(/^(\d+)d(\d+)$/)[2] > 100 ? "❌ Limite: max 50 dados e 100 lados" : "🎲 Rolando " + budy2.match(/^(\d+)d(\d+)$/)[1] + "d" + budy2.match(/^(\d+)d(\d+)$/)[2] + "...\n🎯 Resultados: " + (r = [...Array(+budy2.match(/^(\d+)d(\d+)$/)[1])].map(_ => 1 + Math.floor(Math.random() * +budy2.match(/^(\d+)d(\d+)$/)[2]))).join(", ") + "\n📊 Total: " + r.reduce((a, b) => a + b, 0));

    const _botShort = (nazu && nazu.user && (nazu.user.id || nazu.user.lid)) ? String((nazu.user.id || nazu.user.lid).split(':')[0]) : '';
    const botLid = nazu.user?.lid ? nazu.user.lid.split(':')[0] : null;
    const botJid = nazu.user?.id ? nazu.user.id.split(':')[0] : null;
    const botIdentifiers = [_botShort, botLid, botJid, botNumber, getBotId(nazu)].filter(Boolean).map(id => id.split('@')[0].split(':')[0]);
    
    // Verificar se o bot foi mencionado ou se responderam à sua mensagem
    const mentionsBot = botIdentifiers.length > 0 && botIdentifiers.some(id => budy2.includes(id)) || menc_os2 == botNumber;
    
    const quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant;
    const isQuotedBot = quotedParticipant ? botIdentifiers.some(id => quotedParticipant.includes(id)) : false;

    // Não processar pela assistente se a mensagem veio do PRO (evita loop infinito)
    if (!info.key.fromMe && (isAssistente || isAstra) && !isCmd && !info._fromPro && (mentionsBot || isQuotedBot)) {
      if (budy2.replaceAll('@' + _botShort, '').length > 2) {
        // Detectar tipo de mídia da mensagem atual
        const tipoMidiaAtual = info.message?.imageMessage ? 'imagem' : 
                              info.message?.videoMessage ? 'video' : 
                              info.message?.audioMessage ? 'audio' : 
                              info.message?.stickerMessage ? 'sticker' : 
                              info.message?.documentMessage ? 'documento' : null;
        
        // Detectar tipo de mídia marcada
        // Checar também pttMessage (mensagem de voz) que pode vir separado
        const tipoMidiaMarcada = quotedMessageContent?.imageMessage ? 'imagem' : 
                                 quotedMessageContent?.videoMessage ? 'video' : 
                                 quotedMessageContent?.audioMessage ? 'audio' : 
                                 quotedMessageContent?.pttMessage ? 'audio' :
                                 quotedMessageContent?.stickerMessage ? 'sticker' : 
                                 quotedMessageContent?.documentMessage ? 'documento' : null;
        
        // Detectar menções na mensagem
        const mencoesNaMensagem = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        // Obter todos os possíveis identificadores do bot para filtrar
        const botLid = nazu.user?.lid ? nazu.user.lid.split(':')[0] : null;
        const botJid = nazu.user?.id ? nazu.user.id.split(':')[0] : null;
        const botIdentifiers = [_botShort, botLid, botJid, botNumber].filter(Boolean);
        
        
        // Filtrar menção do bot das menções (usando todos os identificadores possíveis)
        const mencoesFiltradas = mencoesNaMensagem.filter(m => {
          const mNumber = m.split('@')[0].split(':')[0]; // Pega só o número
          return !botIdentifiers.some(id => {
            const idNumber = id.split('@')[0].split(':')[0];
            return mNumber === idNumber;
          });
        });
        
        const primeiraMencao = mencoesFiltradas.length > 0 ? mencoesFiltradas[0] : null;
        
        const jSoNzIn = {
          texto: budy2.replaceAll('@' + _botShort, '').trim(),
          id_enviou: sender,
          nome_enviou: pushname,
          id_grupo: isGroup ? from : false,
          nome_grupo: isGroup ? groupName : false,
          tem_midia: isMedia,
          tipo_midia: tipoMidiaAtual,
          marcou_mensagem: false,
          marcou_sua_mensagem: false,
          mensagem_marcada: false,
          id_enviou_marcada: false,
          tem_midia_marcada: !!tipoMidiaMarcada,
          tipo_midia_marcada: tipoMidiaMarcada,
          mencoes: mencoesFiltradas,
          primeira_mencao: primeiraMencao,
          tem_mencao: mencoesFiltradas.length > 0,
          id_mensagem: info.key.id,
          data_atual: new Date().toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo'
          }),
          data_mensagem: new Date(info.messageTimestamp * 1000).toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo'
          })
        };
        let {
          participant,
          quotedMessage
        } = info.message?.extendedTextMessage?.contextInfo || {};
        let jsonO = {
          participant,
          quotedMessage,
          texto: quotedMessage?.conversation || quotedMessage?.extendedTextMessage?.text || quotedMessage?.imageMessage?.caption || quotedMessage?.videoMessage?.caption || quotedMessage?.documentMessage?.caption || ""
        };
        if (jsonO && jsonO.participant && jsonO.texto && jsonO.texto.length > 0) {
          jSoNzIn.marcou_mensagem = true;
          jSoNzIn.mensagem_marcada = jsonO.texto;
          jSoNzIn.id_enviou_marcada = jsonO.participant;
          jSoNzIn.marcou_sua_mensagem = jsonO.participant == getBotId(nazu);
        }
        // Se marcou mensagem com mídia mas sem texto, ainda assim é marcou_mensagem
        if (jsonO && jsonO.participant && tipoMidiaMarcada && !jSoNzIn.marcou_mensagem) {
          jSoNzIn.marcou_mensagem = true;
          jSoNzIn.id_enviou_marcada = jsonO.participant;
        }
        
        // Add null check for ia object
        if (!ia || typeof ia.makeAssistentRequest !== 'function') {
          console.warn('[IA] makeAssistentRequest not available');
          reply('🤖 Sistema de IA temporariamente indisponível. Tente novamente em alguns minutos.');
          return;
        }
        
        // Obter a personalidade atual do grupo
        const personality = groupData.assistentePersonality || 'gameverse';
        
        if (isAstra) {
          const userContext = userContextDB.getUserContext(sender);
          astra.processAstraMessage(sender, pushname, jSoNzIn.texto, userContext).then(async (aiResponse) => {
            if (!aiResponse) return;
            
            // Formatar a resposta para o WhatsApp
            const formattedResponse = formatAIResponse(aiResponse);
            const styledResponse = applyAstraFont(formattedResponse);

            // Função helper para enviar texto estilizado + áudio natural juntos
            const sendTextAndVoice = async (cleanTextForTTS, styledTextToSend) => {
              if (cleanTextForTTS) {
                // A TTS precisa de textos curtos e sem links ou emojis. Vamos remover URLs e Emojis para não poluir o áudio.
                let ttsStr = cleanTextForTTS.replace(/https?:\/\/[^\s]+/g, '');
                ttsStr = ttsStr.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}\u200D\uFE0F]/gu, '');
                ttsStr = ttsStr.replace(/\s+/g, ' ').trim();
                
                // Mostrar status de "Gravando áudio..." na tela do usuário enquanto processa 
                await nazu.sendPresenceUpdate('recording', from);
                const voiceBuf = await generateAstraVoice(ttsStr);
                await nazu.sendPresenceUpdate('available', from);
                
                if (styledTextToSend) await reply(styledTextToSend);
                if (voiceBuf) {
                  await nazu.sendMessage(from, { audio: voiceBuf, mimetype: 'audio/ogg; codecs=opus', ptt: true }, { quoted: info });
                }
              } else {
                if (styledTextToSend) await reply(styledTextToSend);
              }
            };
            
            // Processar possível tool call na resposta (Regex aprimorada para multiline)
            const jsonRegex = /\{"tool":\s*"([^"]+)"[\s\S]*?\}/;
            const toolMatch = aiResponse.match(jsonRegex);
            
            if (toolMatch) {
              try {
                const toolCall = JSON.parse(toolMatch[0]);
                const handleAstraToolCall = async (toolCall, formattedResponse, styledResponse, iteration = 1) => {
                  try {
                    const unstyledClean = formattedResponse.replace(/\{"tool":\s*"[^"}]*"[\s\S]*?\}/g, '').trim();
                    const styledClean = styledResponse.replace(/\{"tool":\s*"[^"}]*"[\s\S]*?\}/g, '').trim();
                    
                    if (styledClean && iteration === 1) await sendTextAndVoice(unstyledClean, styledClean);

                    if (toolCall.tool === 'web_search') {
                      const searchResult = await search(toolCall.query);
                      if (searchResult.ok) {
                        const snippet = searchResult.results.slice(0, 8).map(r => `*${r.title}*\n${r.description}`).join('\n\n');
                        const secondResponse = await astra.processAstraMessage(sender, pushname, `[SISTEMA: Resultados da pesquisa para "${toolCall.query}":\n${snippet}\n\nAnalise esses dados e dê a RESPOSTA FINAL agora de forma precisa e carinhosa. Você deve concluir o assunto com as informações acima.]`, userContext);
                        
                        const secondFormatted = formatAIResponse(secondResponse);
                        const secondStyled = applyAstraFont(secondFormatted);

                        // Verifica se ela pediu OUTRA pesquisa (Recursão nível 2)
                        const secondToolMatch = secondResponse.match(/\{"tool":\s*"([^"]+)"[^\}]*\}/);
                        if (secondToolMatch && iteration < 2) {
                          const secondToolCall = JSON.parse(secondToolMatch[0]);
                          return await handleAstraToolCall(secondToolCall, secondFormatted, secondStyled, iteration + 1);
                        }

                        await sendTextAndVoice(secondFormatted, secondStyled);
                      } else {
                        await sendTextAndVoice("Não consegui pesquisar agora, vacilo meu... 💔", applyAstraFont("Não consegui pesquisar agora, vacilo meu... 💔"));
                      }
                    } else if (toolCall.tool === 'search_image') {
                      const pinResult = await pinterest.search(toolCall.query);
                      if (pinResult.ok && pinResult.urls.length > 0) {
                        const rndIdx = Math.floor(Math.random() * Math.min(pinResult.urls.length, 5));
                        nazu.sendMessage(from, { 
                          image: { url: pinResult.urls[rndIdx] },
                          caption: applyAstraFont(`Olha o que eu achei pra você! ✨❤️\n\n📌 *Resultado para:* ${toolCall.query}`)
                        }, { quoted: info });
                      } else {
                        await sendTextAndVoice("Nossa, não achei nenhuma imagem legal sobre isso... 💔", applyAstraFont("Nossa, não achei nenhuma imagem legal sobre isso... 💔"));
                      }
                    } else if (toolCall.tool === 'search_video') {
                      const ytResult = await youtube.search(toolCall.query);
                      if (ytResult.ok && ytResult.data && ytResult.data.url) {
                        const videoData = ytResult.data;
                        const dlResult = await youtube.mp4(videoData.url, '360p');
                        if (dlResult.ok && dlResult.buffer) {
                          nazu.sendMessage(from, {
                            video: dlResult.buffer,
                            caption: applyAstraFont(`Achei esse vídeo perfeitinho pra você! ✨❤️\n\n🎬 *${videoData.title}*`),
                            mimetype: 'video/mp4'
                          }, { quoted: info });
                        } else {
                          await sendTextAndVoice("Achei o vídeo, mas deu um erro chato na hora de baixar... 💔", applyAstraFont("Achei o vídeo, mas deu um erro chato na hora de baixar... 💔"));
                        }
                      } else {
                        await sendTextAndVoice("Não encontrei nenhum vídeo legal sobre isso, poxa... 💔", applyAstraFont("Não encontrei nenhum vídeo legal sobre isso, poxa... 💔"));
                      }
                    } else if (toolCall.tool === 'download_image' || toolCall.tool === 'download_video') {
                      if (!toolCall.url) {
                        await sendTextAndVoice("Esqueci de pegar o link... Pode mandar de novo? 🥺", applyAstraFont("Esqueci de pegar o link... Pode mandar de novo? 🥺"));
                        return;
                      }
                      const mediaResult = await getAllMedia(toolCall.url, config.apikey);
                      if (mediaResult.ok && mediaResult.media.length > 0) {
                        const media = mediaResult.media.find(m => m.quality === 'hd' || m.quality === '720p') || mediaResult.media[0];
                        const buffer = await downloadMedia(media.url);
                        if (buffer.ok) {
                          nazu.sendMessage(from, { 
                            [toolCall.tool === 'download_image' ? 'image' : 'video']: buffer.buffer,
                            caption: applyAstraFont(`Tá na mão! ✨❤️`)
                          }, { quoted: info });
                        } else {
                          await sendTextAndVoice("Deu um erro na hora de baixar isso aqui... Pode tentar outro link? 💔", applyAstraFont("Deu um erro na hora de baixar isso aqui... Pode tentar outro link? 💔"));
                        }
                      } else {
                        await sendTextAndVoice("Não consegui achar nenhuma mídia nesse link... 💔", applyAstraFont("Não consegui achar nenhuma mídia nesse link... 💔"));
                      }
                    }
                  } catch (e) {
                    console.error('Erro no processamento de tool call Astra:', e);
                  }
                };

                await handleAstraToolCall(toolCall, formattedResponse, styledResponse);
              } catch (e) {
                console.error('Erro na tool call da Astra:', e);
                const unstyledClean = formattedResponse.replace(toolMatch[0], '').trim();
                const styledClean = styledResponse.replace(applyAstraFont(toolMatch[0]), '').replace(toolMatch[0], '').trim();
                await sendTextAndVoice(unstyledClean, styledClean || styledResponse);
              }
            } else {
              await sendTextAndVoice(formattedResponse, styledResponse);
            }
          });
        } else {
          ia.makeAssistentRequest({
            mensagens: [jSoNzIn]
          }, nazu, nmrdn, personality).then((respAssist) => {
            if (respAssist.erro === 'Sistema de IA temporariamente desativado') {
              return;
            }
            
            // Tratamento especial para personalidade 'pro' (interpretador de comandos)
            if (respAssist.isPro) {
              if (respAssist.isCommand && respAssist.command) {
                // Se falta algo para executar o comando, avisa o usuário
                if (respAssist.falta) {
                  reply(`⚠️ Para executar *${prefix}${respAssist.command}*, preciso que você informe: ${respAssist.falta}`);
                  return;
                }
                
                console.log(`🤖 [PRO] Comando identificado: ${respAssist.command} ${respAssist.args || ''}`);
                
                // Simular execução do comando reutilizando o objeto info original
                const simulatedCommand = respAssist.command.toLowerCase();
                let simulatedArgs = respAssist.args || '';
                
                // Obter menções originais da mensagem e filtrar a menção do bot
                const originalMentions = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
                
                // Usar os mesmos identificadores do bot para filtrar
                const botLidPro = nazu.user?.lid ? nazu.user.lid.split(':')[0] : null;
                const botJidPro = nazu.user?.id ? nazu.user.id.split(':')[0] : null;
                const botIdentifiersPro = [_botShort, botLidPro, botJidPro, botNumber].filter(Boolean);
                
                const mentionsWithoutBot = originalMentions.filter(m => {
                  const mNumber = m.split('@')[0].split(':')[0];
                  return !botIdentifiersPro.some(id => {
                    const idNumber = id.split('@')[0].split(':')[0];
                    return mNumber === idNumber;
                  });
                });
                const targetMention = mentionsWithoutBot.length > 0 ? mentionsWithoutBot[0] : null;
                
                // Se não tem menção no texto, pode ter marcado mensagem de alguém (resposta)
                const quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant;
                // Verificar se o quotedParticipant não é o próprio bot
                const isQuotedBot = quotedParticipant ? botIdentifiersPro.some(id => {
                  const idNumber = id.split('@')[0].split(':')[0];
                  const qNumber = quotedParticipant.split('@')[0].split(':')[0];
                  return qNumber === idNumber;
                }) : true;
                const mentionOrQuoted = targetMention || (quotedParticipant && !isQuotedBot ? quotedParticipant : null);
                
                console.log(`🤖 [PRO] Menções originais: ${JSON.stringify(originalMentions)}`);
                console.log(`🤖 [PRO] Menções sem bot: ${JSON.stringify(mentionsWithoutBot)}`);
                console.log(`🤖 [PRO] Target menção: ${targetMention}`);
                console.log(`🤖 [PRO] Quoted participant: ${quotedParticipant}`);
                console.log(`🤖 [PRO] Menção ou quoted final: ${mentionOrQuoted}`);
                
                // Lista de comandos que precisam de menção (@user)
                const commandsNeedMention = ['ban', 'ban2', 'kick', 'promover', 'rebaixar', 'mute', 'desmute', 
                  'mute2', 'desmute2', 'adv', 'rmadv', 'userinfo', 'perfil', 'rep', 'presente', 'denunciar',
                  'blockuser', 'unblockuser', 'addblacklist', 'delblacklist', 'addmod', 'delmod'];
                
                // Se o comando precisa de menção e temos uma menção/quoted, adiciona ao args
                if (commandsNeedMention.includes(simulatedCommand) && mentionOrQuoted && !simulatedArgs.includes('@')) {
                  // Adicionar a menção ao início dos argumentos
                  const mentionNumber = mentionOrQuoted.split('@')[0];
                  simulatedArgs = `@${mentionNumber} ${simulatedArgs}`.trim();
                }
                
                const simulatedBody = `${prefix}${simulatedCommand} ${simulatedArgs}`.trim();
                
                // Clonar o objeto info original mantendo estrutura completa
                const fakeMessage = JSON.parse(JSON.stringify(info));
                
                // Atualizar timestamp para o momento atual
                fakeMessage.messageTimestamp = Math.floor(Date.now() / 1000);
                
                // Marcar como mensagem processada pelo PRO para evitar loop infinito
                fakeMessage._fromPro = true;
                
                // Determinar o tipo de mídia original para preservar
                const hasImage = !!info.message?.imageMessage;
                const hasVideo = !!info.message?.videoMessage;
                const hasAudio = !!info.message?.audioMessage;
                const hasDocument = !!info.message?.documentMessage;
                const hasSticker = !!info.message?.stickerMessage;
                const hasQuotedImage = !!quotedMessageContent?.imageMessage;
                const hasQuotedVideo = !!quotedMessageContent?.videoMessage;
                const hasQuotedAudio = !!quotedMessageContent?.audioMessage;
                const hasQuotedSticker = !!quotedMessageContent?.stickerMessage;
                const hasQuotedDocument = !!quotedMessageContent?.documentMessage;
                
                // Preservar contexto de mídia e menções
                if (fakeMessage.message) {
                  // Se tem imagem com legenda, preservar imagem e mudar legenda
                  if (hasImage && fakeMessage.message.imageMessage) {
                    fakeMessage.message.imageMessage.caption = simulatedBody;
                    // Limpar outros tipos de mensagem de texto
                    delete fakeMessage.message.conversation;
                    delete fakeMessage.message.extendedTextMessage;
                  }
                  // Se tem vídeo com legenda, preservar vídeo e mudar legenda
                  else if (hasVideo && fakeMessage.message.videoMessage) {
                    fakeMessage.message.videoMessage.caption = simulatedBody;
                    delete fakeMessage.message.conversation;
                    delete fakeMessage.message.extendedTextMessage;
                  }
                  // Se tem áudio, preservar áudio e adicionar comando como extendedTextMessage
                  else if (hasAudio && fakeMessage.message.audioMessage) {
                    // Áudio não tem caption, então criamos extendedTextMessage junto
                    fakeMessage.message.extendedTextMessage = {
                      text: simulatedBody,
                      contextInfo: info.message?.extendedTextMessage?.contextInfo || {}
                    };
                    delete fakeMessage.message.conversation;
                  }
                  // Se tem documento, preservar e mudar caption
                  else if (hasDocument && fakeMessage.message.documentMessage) {
                    fakeMessage.message.documentMessage.caption = simulatedBody;
                    delete fakeMessage.message.conversation;
                    delete fakeMessage.message.extendedTextMessage;
                  }
                  // Se tem sticker, preservar sticker e adicionar texto
                  else if (hasSticker && fakeMessage.message.stickerMessage) {
                    const stickerMentions = (info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])
                      .filter(m => m !== botNumber && !m.includes(_botShort));
                    // Adicionar menção do alvo se não estiver na lista
                    if (mentionOrQuoted && !stickerMentions.includes(mentionOrQuoted)) {
                      stickerMentions.push(mentionOrQuoted);
                    }
                    fakeMessage.message.extendedTextMessage = {
                      text: simulatedBody,
                      contextInfo: {
                        ...info.message?.extendedTextMessage?.contextInfo,
                        mentionedJid: stickerMentions
                      }
                    };
                    delete fakeMessage.message.conversation;
                  }
                  // Se tem mensagem marcada com mídia, preservar o contextInfo
                  else if (info.message?.extendedTextMessage?.contextInfo?.quotedMessage) {
                    const originalContext = info.message.extendedTextMessage.contextInfo;
                    // Filtrar menção do bot e adicionar menção do alvo
                    const quotedMentions = (originalContext.mentionedJid || [])
                      .filter(m => m !== botNumber && !m.includes(_botShort));
                    // Se temos um alvo e ele não está na lista, adiciona
                    if (mentionOrQuoted && !quotedMentions.includes(mentionOrQuoted)) {
                      quotedMentions.push(mentionOrQuoted);
                    }
                    fakeMessage.message.extendedTextMessage = {
                      text: simulatedBody,
                      contextInfo: {
                        ...originalContext,
                        // Preservar menções filtradas + alvo
                        mentionedJid: quotedMentions,
                        // Preservar mensagem marcada
                        quotedMessage: originalContext.quotedMessage,
                        participant: originalContext.participant,
                        stanzaId: originalContext.stanzaId
                      }
                    };
                    delete fakeMessage.message.conversation;
                    delete fakeMessage.message.imageMessage;
                    delete fakeMessage.message.videoMessage;
                    delete fakeMessage.message.audioMessage;
                    delete fakeMessage.message.documentMessage;
                    delete fakeMessage.message.stickerMessage;
                  }
                  // Mensagem de texto simples
                  else {
                    // Preservar menções se existirem (sem a menção do bot)
                    const mentionedJid = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
                    const filteredMentions = mentionedJid.filter(m => m !== botNumber && !m.includes(_botShort));
                    
                    // Se temos menção de um alvo (não bot), adicionar ao mentionedJid
                    const targetMentionsForContext = mentionOrQuoted && !filteredMentions.includes(mentionOrQuoted) 
                      ? [...filteredMentions, mentionOrQuoted] 
                      : filteredMentions;
                    
                    if (targetMentionsForContext.length > 0) {
                      fakeMessage.message.extendedTextMessage = {
                        text: simulatedBody,
                        contextInfo: {
                          mentionedJid: targetMentionsForContext
                        }
                      };
                      delete fakeMessage.message.conversation;
                    } else {
                      fakeMessage.message.conversation = simulatedBody;
                      delete fakeMessage.message.extendedTextMessage;
                    }
                    
                    delete fakeMessage.message.imageMessage;
                    delete fakeMessage.message.videoMessage;
                    delete fakeMessage.message.audioMessage;
                    delete fakeMessage.message.documentMessage;
                    delete fakeMessage.message.stickerMessage;
                  }
                } else {
                  fakeMessage.message = { conversation: simulatedBody };
                }
                
                // Feedback visual antes de executar
                const mediaInfo = hasImage ? '🖼️' : hasVideo ? '🎬' : hasAudio ? '🎵' : hasSticker ? '🎭' : 
                                 hasQuotedImage ? '🖼️ (marcado)' : hasQuotedVideo ? '🎬 (marcado)' : 
                                 hasQuotedAudio ? '🎵 (marcado)' : hasQuotedSticker ? '🎭 (marcado)' : '';
                
                nazu.sendMessage(from, { 
                  text: `🤖 *Executando:* ${prefix}${simulatedCommand}${simulatedArgs ? ' ' + simulatedArgs : ''}${mediaInfo ? '\n📎 Mídia: ' + mediaInfo : ''}`
                }, { quoted: info }).then(() => {
                  // Emitir novamente o evento de mensagem com o objeto completo
                  nazu.ev.emit('messages.upsert', {
                    messages: [fakeMessage],
                    type: 'notify'
                  });
                });
              }
              // Se não é comando, não responde nada (comportamento esperado do pro)
              return;
            }
            
            if (respAssist.resp && Array.isArray(respAssist.resp) && respAssist.resp.length > 0) {
              const processResponses = (index) => {
                if (index >= respAssist.resp.length) return;
                const msgza = respAssist.resp[index];
                const processNext = () => processResponses(index + 1);
                
                if (msgza && msgza.react) {
                  nazu.react(msgza.react.replaceAll(' ', '').replaceAll('\n', ''), {
                    key: info.key
                  }).then(() => {
                    if (msgza.resp && typeof msgza.resp === 'string' && msgza.resp.length > 0) {
                      reply(msgza.resp).then(processNext);
                    } else {
                      processNext();
                    }
                  }).catch(err => {
                    console.error('Erro ao reagir:', err);
                    if (msgza.resp && typeof msgza.resp === 'string' && msgza.resp.length > 0) {
                      reply(msgza.resp).then(processNext);
                    } else {
                      processNext();
                    }
                  });
                } else if (msgza && msgza.resp && typeof msgza.resp === 'string' && msgza.resp.length > 0) {
                  reply(msgza.resp).then(processNext);
                } else {
                  console.warn(`⚠️ [${personality}] Resposta inválida no índice ${index}:`, JSON.stringify(msgza));
                  processNext();
                }
              };
              processResponses(0);
            } else {
              console.warn(`⚠️ [${personality}] Nenhuma resposta válida retornada pela IA. respAssist.resp:`, respAssist.resp);
            }
          }).catch((assistentError) => {
            console.error('Erro no assistente virtual:', assistentError.message);
            reply('🤖 Erro técnico no assistente virtual. Tente novamente em alguns minutos.');
          });
        }
      }
    }
    //ANTI FLOOD DE MENSAGENS
    if (isGroup && groupData.messageLimit?.enabled && !isGroupAdmin && !isOwnerOrSub && !info.key.fromMe) {
      try {
        groupData.messageLimit.warnings = groupData.messageLimit.warnings || {};
        groupData.messageLimit.users = groupData.messageLimit.users || {};
        const now = Date.now();
        const userData = groupData.messageLimit.users[sender] || {
          count: 0,
          lastReset: now
        };
        if (now - userData.lastReset >= groupData.messageLimit.interval * 1000) {
          userData.count = 0;
          userData.lastReset = now;
        }
        userData.count++;
        groupData.messageLimit.users[sender] = userData;
        if (userData.count > groupData.messageLimit.limit) {
          if (groupData.messageLimit.action === 'ban' && isBotAdmin) {
            await nazu.groupParticipantsUpdate(from, [sender], 'remove');
            await reply(`🚨 @${getUserName(sender)} foi banido por exceder o limite de ${groupData.messageLimit.limit} mensagens em ${groupData.messageLimit.interval}s!`, {
              mentions: [sender]
            });
            delete groupData.messageLimit.users[sender];
          } else if (groupData.messageLimit.action === 'adv') {
            groupData.messageLimit.warnings[sender] = (groupData.messageLimit.warnings[sender] || 0) + 1;
            const warnings = groupData.messageLimit.warnings[sender];
            if (warnings >= 3 && isBotAdmin) {
              await nazu.groupParticipantsUpdate(from, [sender], 'remove');
              await reply(`🚨 @${getUserName(sender)} foi banido por exceder o limite de mensagens (${groupData.messageLimit.limit} em ${groupData.messageLimit.interval}s) 3 vezes!`, {
                mentions: [sender]
              });
              delete groupData.messageLimit.warnings[sender];
              delete groupData.messageLimit.users[sender];
            } else {
              await reply(`⚠️ @${getUserName(sender)}, você excedeu o limite de ${groupData.messageLimit.limit} mensagens em ${groupData.messageLimit.interval}s! Advertência ${warnings}/3.`, {
                mentions: [sender]
              });
            }
          }
        }
  writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
      } catch (e) {
        console.error("Erro no sistema de limite de mensagens:", e);
      }
    }
    //SISTEMA DE PARCERIA
    if (isGroup && parceriasData.active && !isGroupAdmin && body.includes('chat.whatsapp.com') && !info.key.fromMe) {
      if (parceriasData.partners[sender]) {
        const partnerData = parceriasData.partners[sender];
        if (partnerData.count < partnerData.limit) {
          partnerData.count++;
          saveParceriasData(from, parceriasData);
        } else {
          await nazu.sendMessage(from, {
            delete: info.key
          });
          await reply(`@${getUserName(sender)}, você atingiu o limite de ${partnerData.limit} links de grupos.`, {
            mentions: [sender]
          });
        }
      } else {
        await nazu.sendMessage(from, {
          delete: info.key
        });
        await reply(`@${getUserName(sender)}, você não é um parceiro e não pode enviar links de grupos.`, {
          mentions: [sender]
        });
      }
    }
    //ANTI FIGURINHAS
    if (isGroup && groupData.antifig && groupData.antifig.enabled && type === "stickerMessage" && !isGroupAdmin && !info.key.fromMe) {
      if (!isUserWhitelisted(sender, 'antifig')) {
        try {
          await nazu.sendMessage(from, {
            delete: {
              remoteJid: from,
              fromMe: false,
              id: info.key.id,
              participant: sender
            }
          });
          groupData.warnings = groupData.warnings || {};
          groupData.warnings[sender] = groupData.warnings[sender] || {
            count: 0,
            lastWarned: null
          };
          groupData.warnings[sender].count += 1;
          groupData.warnings[sender].lastWarned = new Date().toISOString();
          const warnCount = groupData.warnings[sender].count;
          const warnLimit = groupData.antifig.warnLimit || 3;
          let warnMessage = `🚫 @${getUserName(sender)}, figurinhas não são permitidas neste grupo! Advertência ${warnCount}/${warnLimit}.`;
          if (warnCount >= warnLimit && isBotAdmin) {
            warnMessage += `\n⚠️ Você atingiu o limite de advertências e será removido.`;
            await nazu.groupParticipantsUpdate(from, [sender], 'remove');
            delete groupData.warnings[sender];
          }
          await nazu.sendMessage(from, {
            text: warnMessage,
            mentions: [sender]
          });
    writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
        } catch (error) {
          console.error("Erro no sistema antifig:", error);
          await reply(`⚠️ Erro ao processar antifig para @${getUserName(sender)}. Administradores, verifiquem!`, {
            mentions: [sender]
          });
        }
      }
    }
    if (!isCmd) {
      // Se modo soadm ativo e não é admin, ignorar comandos sem prefixo silenciosamente
      if (isGroup && isOnlyAdmin && !isGroupAdmin && !isOwner) {
        // Não processar comandos sem prefixo para não-admins quando soadm está ativo
      } else {
        // Otimização: Cache de comandos sem prefixo
        const noPrefixCommands = await optimizer.memoize(
          `noprefix:${from}`,
          () => Promise.resolve(loadNoPrefixCommands()),
          10000 // 10 segundos
        );
        // Otimização: Usar regex pré-compilada para split
        const splitRegex = optimizer.getRegex('commandSplit') || /\s+/;
        const firstWord = budy2.split(splitRegex)[0]?.trim();
        const matchedCommand = noPrefixCommands.find(item => firstWord === item.trigger);
        if (matchedCommand) {
          var command = matchedCommand.command;
          var isCmd = true;
          const bodyParts = body.trim().split(/ +/);
          const dynamicArgs = bodyParts.slice(1);
          const fixedParams = matchedCommand.fixedParams || '';
          const allParams = fixedParams ? (fixedParams + (dynamicArgs.length > 0 ? ' ' + dynamicArgs.join(' ') : '')) : dynamicArgs.join(' ');
          args.length = 0;
          if (allParams) {
            args.push(...allParams.split(/ +/));
          }
          q = allParams;
        }
      }
    }

    // Verificar comandos personalizados do dono
    if (isCmd && command) {
      // Otimização: Normalização otimizada
      const normalizedTrigger = optimizer.normalizeCommand(command) || normalizar(command);
      // Otimização: Cache de comandos personalizados
      const customCmd = await optimizer.memoize(
        `customcmd:${from}:${normalizedTrigger}`,
        () => Promise.resolve(findCustomCommand(normalizedTrigger)),
        5000 // 5 segundos
      );
      if (customCmd) {
        try {
          const responseData = customCmd.response;
          const settings = customCmd.settings || {};

          // Verificações de permissão/contexto
          if (settings.ownerOnly && !isOwner) {
            return reply('🚫 Este comando só pode ser usado pelo dono do bot.');
          }
          if (settings.adminOnly && !isGroup) {
            return reply('🚫 Este comando só pode ser usado por admins do grupo (em grupos apenas).');
          }
          if (settings.adminOnly && isGroup && !isGroupAdmin) {
            return reply('🚫 Este comando só pode ser usado por admins do grupo.');
          }
          if (settings.context === 'group' && !isGroup) {
            return reply('⚠️ Este comando está restrito a grupos.');
          }
          if (settings.context === 'private' && isGroup) {
            return reply('⚠️ Este comando está restrito ao privado.');
          }

          // Verificar parâmetros obrigatórios e tipos (baseado na ordem)
          const allArgsCheck = q || '';
          let argsListCheck = parseArgsFromString(allArgsCheck);
          if (Array.isArray(settings.params) && settings.params.length) {
            // Handle rest params: if last param has rest: true, capture remainder
            const restIndex = settings.params.findIndex(p => p.rest);
            if (restIndex !== -1 && restIndex < settings.params.length) {
              if (argsListCheck.length > restIndex) {
                const restVal = argsListCheck.slice(restIndex).join(' ');
                argsListCheck = argsListCheck.slice(0, restIndex);
                argsListCheck[restIndex] = restVal;
              }
            }
            const missing = [];
            for (let i = 0; i < settings.params.length; i++) {
              const p = settings.params[i];
              let val = typeof argsListCheck[i] !== 'undefined' ? argsListCheck[i] : '';
              if ((val === '' || typeof val === 'undefined') && typeof p.default !== 'undefined') {
                val = p.default;
                argsListCheck[i] = val;
              }
              if (p.required && (typeof val === 'undefined' || val === '')) missing.push(p.name);
              if (typeof val !== 'undefined' && val !== '') {
                const check = validateParamValue(val, p);
                if (!check.ok) {
                  return reply(`❌ Parâmetro inválido: ${check.message}`);
                }
              }
            }
            if (missing.length) {
              const usage = customCmd.usage || buildUsageFromParams(customCmd.trigger, settings.params);
              return reply(`❌ Parâmetros obrigatórios ausentes: ${missing.join(', ')}\nUso: ${usage}`);
            }
          }

          // Substituir parâmetros (posicionais e por nome)
          let processedResponse = responseData;
          const allArgs = q || '';
          let argsList = typeof argsListCheck !== 'undefined' ? argsListCheck : parseArgsFromString(allArgs);
          // Support named args like key=value
          if (Array.isArray(argsList) && argsList.some(t => t.includes('='))) {
            const namedMap = {};
            const remainingPositional = [];
            for (const t of argsList) {
              const idxEq = t.indexOf('=');
              if (idxEq > 0) {
                const k = normalizar(t.slice(0, idxEq)).replace(/\s+/g, '_');
                const v = t.slice(idxEq + 1);
                namedMap[k] = v;
              } else {
                remainingPositional.push(t);
              }
            }
            const remArgs = [];
            if (Array.isArray(settings.params) && settings.params.length) {
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                const nm = p.name;
                if (Object.prototype.hasOwnProperty.call(namedMap, nm)) {
                  remArgs[i] = namedMap[nm];
                } else {
                  remArgs[i] = remainingPositional.length ? remainingPositional.shift() : '';
                }
              }
            } else {
              // no param meta, just keep positional
              remArgs.push(...remainingPositional);
            }
            // handle rest param capturing: if rest param found as last
            const restIndexLocal = (settings.params || []).findIndex(p => p.rest);
            if (restIndexLocal !== -1 && restIndexLocal < remArgs.length) {
              const restVal = remArgs.slice(restIndexLocal).join(' ');
              remArgs.splice(restIndexLocal, remArgs.length - restIndexLocal, restVal);
            }
            argsList = remArgs;
          }
          if (typeof processedResponse === 'string') {
            processedResponse = processedResponse
              .replace(/{prefixo}/gi, groupPrefix)
              .replace(/{prefix}/gi, groupPrefix)
              .replace(/{nomedono}/gi, nomedono)
              .replace(/{numerodono}/gi, numerodono)
              .replace(/{nomebot}/gi, nomebot)
              .replace(/{user}/gi, pushname || 'Usuário')
              .replace(/{grupo}/gi, isGroup ? groupName : 'Privado');
            
            // Parâmetros avançados: args, posição, named params e menções
            const allArgs = q || '';
            // re-use processed argsList from validation phase if available (argsListCheck), otherwise parse
            let argsList = typeof argsListCheck !== 'undefined' ? argsListCheck : parseArgsFromString(allArgs);
            // Map named params for replacement
            const paramsMap = {};
            if (Array.isArray(settings.params)) {
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                paramsMap[p.name] = argsList[i] || '';
              }
            }
            // {args} | {all}
            processedResponse = processedResponse.replace(/\{(?:args|all)\}/gi, allArgs);
            // {1}, {2}, ... (1-based index)
            processedResponse = processedResponse.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsList[i] || '';
            });
            // Named parameters replacement: {name}
            for (const nm in paramsMap) {
              if (!Object.prototype.hasOwnProperty.call(paramsMap, nm)) continue;
              const val = paramsMap[nm];
              if (typeof val === 'undefined' || val === '') continue;
              try {
                const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                processedResponse = processedResponse.replace(re, val);
              } catch (err) {
                console.warn('Warn: Invalid param name during regex replace:', nm, err.message);
              }
            }
            // mentions: {mention} -> first mentioned, {mentions} -> all mentioned
            const mentionedJids = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            let mentionsToInclude = Array.isArray(mentionedJids) ? mentionedJids : [];
            // fallback to menc_os2 (participant/quoted participant) when no explicit mentions
            if (!mentionsToInclude.length && typeof menc_os2 !== 'undefined' && menc_os2) {
              mentionsToInclude = [menc_os2];
            }
            const mentionText = mentionsToInclude.length > 0 ? mentionsToInclude.map(m => '@' + getUserName(m)).join(' ') : '';
            processedResponse = processedResponse.replace(/\{mention\}/gi, mentionText);
            processedResponse = processedResponse.replace(/\{mentions\}/gi, mentionText);
            // quoted
            const quotedText = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
            processedResponse = processedResponse.replace(/\{quoted\}/gi, quotedText);
            // placeholders adicionais
            const groupDescValue = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
            const latency = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
            if (groupDescValue) {
              processedResponse = processedResponse.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescValue);
            }
            if (latency !== null) {
              processedResponse = processedResponse.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latency}s`);
            }
          } else if (processedResponse && typeof processedResponse === 'object') {
            if (processedResponse.caption) {
              processedResponse.caption = processedResponse.caption
                .replace(/{prefixo}/gi, groupPrefix)
                .replace(/{prefix}/gi, groupPrefix)
                .replace(/{nomedono}/gi, nomedono)
                .replace(/{numerodono}/gi, numerodono)
                .replace(/{nomebot}/gi, nomebot)
                .replace(/{user}/gi, pushname || 'Usuário')
                .replace(/{grupo}/gi, isGroup ? groupName : 'Privado');
              // placeholders extras para legenda
              const argsListC = argsList;
              const paramsMapC = {};
              if (Array.isArray(settings.params)) {
                for (let i = 0; i < settings.params.length; i++) {
                  const p = settings.params[i];
                  paramsMapC[p.name] = argsListC[i] || '';
                }
              }
              processedResponse.caption = processedResponse.caption.replace(/\{(?:args|all)\}/gi, allArgsC);
              processedResponse.caption = processedResponse.caption.replace(/\{(\d+)\}/g, (m, idx) => {
                const i = parseInt(idx, 10) - 1;
                return argsListC[i] || '';
              });
              for (const nm in paramsMapC) {
                if (!Object.prototype.hasOwnProperty.call(paramsMapC, nm)) continue;
                const val = paramsMapC[nm];
                if (typeof val === 'undefined' || val === '') continue;
                try {
                  const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
                  processedResponse.caption = processedResponse.caption.replace(re, val);
                } catch (err) {
                  console.warn('Warn: Invalid param name during caption regex replace:', nm, err.message);
                }
              }
              const mentionedJidsC = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
              let mentionsToIncludeC = Array.isArray(mentionedJidsC) ? mentionedJidsC : [];
              if (!mentionsToIncludeC.length && typeof menc_os2 !== 'undefined' && menc_os2) {
                mentionsToIncludeC = [menc_os2];
              }
              const mentionTextC = mentionsToIncludeC.length > 0 ? mentionsToIncludeC.map(m => '@' + getUserName(m)).join(' ') : '';
              processedResponse.caption = processedResponse.caption.replace(/\{mention\}/gi, mentionTextC);
              processedResponse.caption = processedResponse.caption.replace(/\{mentions\}/gi, mentionTextC);
              const quotedTextC = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
              processedResponse.caption = processedResponse.caption.replace(/\{quoted\}/gi, quotedTextC);
              const groupDescValueC = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
              const latencyC = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
              if (groupDescValueC) processedResponse.caption = processedResponse.caption.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescValueC);
              if (latencyC !== null) processedResponse.caption = processedResponse.caption.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyC}s`);
            }
          }
          
          // Enviar resposta
          if (typeof processedResponse === 'string') {
            // Incluir mentions quando houver
            const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            let mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
            if (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2) {
              mentionsToIncludeExec = [menc_os2];
            }
            if (mentionsToIncludeExec.length > 0) {
              await reply(processedResponse, { mentions: mentionsToIncludeExec });
            } else {
              await reply(processedResponse);
            }
          } else if (processedResponse.type === 'text') {
            // substituir placeholders em conteúdo de texto
            let content = processedResponse.content || 'Resposta personalizada';
            const argsListExec = argsList;
            const paramsMapExec = {};
            if (Array.isArray(settings.params)) {
              for (let i = 0; i < settings.params.length; i++) {
                const p = settings.params[i];
                paramsMapExec[p.name] = argsListExec[i] || '';
              }
            }
            content = content.replace(/\{(?:args|all)\}/gi, allArgsExec);
            content = content.replace(/\{(\d+)\}/g, (m, idx) => {
              const i = parseInt(idx, 10) - 1;
              return argsListExec[i] || '';
            });
            // Named parameter replacement for {name}
            for (const nm in paramsMapExec) {
              if (!Object.prototype.hasOwnProperty.call(paramsMapExec, nm)) continue;
              const val = paramsMapExec[nm];
              if (typeof val === 'undefined' || val === '') continue;
              const re = new RegExp('\\{' + escapeRegExp(nm) + '\\}', 'gi');
              content = content.replace(re, val);
            }
            // mentions
            const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
            let mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
            if (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2) {
              mentionsToIncludeExec = [menc_os2];
            }
            const mentionTextExec = mentionsToIncludeExec.length > 0 ? mentionsToIncludeExec.map(m => '@' + getUserName(m)).join(' ') : '';
            content = content.replace(/\{mention\}/gi, mentionTextExec);
            content = content.replace(/\{mentions\}/gi, mentionTextExec);
            const quotedEx = (quotedMessageContent && (quotedMessageContent.conversation || quotedMessageContent.extendedTextMessage?.text)) || '';
            content = content.replace(/\{quoted\}/gi, quotedEx);
            const groupDescValueT = (groupMetadata && groupMetadata.desc) ? groupMetadata.desc : '';
            const latencyT = info?.messageTimestamp ? ((Date.now() - info.messageTimestamp * 1000) / 1000).toFixed(3) : null;
            if (groupDescValueT) content = content.replace(/\{(?:groupdesc|descricao|desc)\}/gi, groupDescValueT);
            if (latencyT !== null) content = content.replace(/\{(?:velocidade|speed|latency)\}/gi, `${latencyT}s`);

            if (mentionsToIncludeExec.length > 0) {
              await reply(content, { mentions: mentionsToIncludeExec });
            } else {
              await reply(content);
            }
          } else if (processedResponse.type === 'image') {
            const imageBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (imageBuffer) {
              const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
              let mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
              if (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2) {
                mentionsToIncludeExec = [menc_os2];
              }
              await nazu.sendMessage(from, {
                image: imageBuffer,
                caption: processedResponse.caption || '',
                mentions: mentionsToIncludeExec
              }, { quoted: info });
            }
          } else if (processedResponse.type === 'video') {
            const videoBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (videoBuffer) {
              const mentionedJidsExec = info.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
              let mentionsToIncludeExec = Array.isArray(mentionedJidsExec) ? mentionedJidsExec : [];
              if (!mentionsToIncludeExec.length && typeof menc_os2 !== 'undefined' && menc_os2) {
                mentionsToIncludeExec = [menc_os2];
              }
              await nazu.sendMessage(from, {
                video: videoBuffer,
                caption: processedResponse.caption || '',
                mentions: mentionsToIncludeExec
              }, { quoted: info });
            }
          } else if (processedResponse.type === 'audio') {
            const audioBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (audioBuffer) {
              await nazu.sendMessage(from, {
                audio: audioBuffer,
                mimetype: 'audio/mp4',
                ptt: processedResponse.ptt || false
              }, { quoted: info });
            }
          } else if (processedResponse.type === 'sticker') {
            const stickerBuffer = processedResponse.buffer ? Buffer.from(processedResponse.buffer, 'base64') : null;
            if (stickerBuffer) {
              await nazu.sendMessage(from, {
                sticker: stickerBuffer
              }, { quoted: info });
            }
          }
          
          return; // Comando personalizado executado, não continuar
        } catch (error) {
          console.error('Erro ao executar comando personalizado:', error);
          await reply('❌ Erro ao executar comando personalizado.');
        }
      }
    }

    if (isCmd && !['cmdlimitar', 'cmdlimit', 'limitarcmd', 'cmddeslimitar', 'cmdremovelimit', 'rmcmdlimit', 'cmdlimites', 'cmdlimits', 'listcmdlimites'].includes(command)) {
      const globalLimitCheck = checkCommandLimit(command, sender);
      if (globalLimitCheck.limited) {
        return reply(globalLimitCheck.message);
      }
    }

    // Verificação de comandos VIP
    if (isCmd && vipCommandsManager.isVipCommand(command)) {
      if (!isPremium) {
        await reply(`🔒 *Comando VIP Exclusivo*

Este comando está disponível apenas para usuários VIP/Premium!

💎 *Benefícios VIP:*
• Acesso a comandos exclusivos
• Sem limites de uso
• Prioridade no atendimento
• Recursos premium

📞 *Como ser VIP?*
Entre em contato com o dono do bot:
• Use: ${prefix}dono

✨ Use ${prefix}menuvip para ver todos os comandos VIP disponíveis!`);
        return;
      }
    }

    if (isCmd && command) {
      const pokemonCommand = resolvePokemonCommand(command, from);
      if (pokemonCommand) {
        ensurePokemonAutoSpawn(nazu, from);
        const pokemonResult = await handlePokemonCommand(nazu, info, pokemonCommand, [...args], sender, from, groupPrefix, isOwner, isGroupAdmin);
        if (pokemonResult !== null) return;
      }
    }

````

## Pokémon

````javascript
 * @param {string} prefix - Prefixo do bot
 */
async function handlePokemonCommand(sock, msg, command, args, userId, groupId, prefix, isOwner, isAdmin) {
  if (sock) setPokemonSocket(sock);
  await initPokemon();

  // Salvar/Atualizar nome de perfil do usuário a partir do WhatsApp (pushName)
  if (msg.pushName && typeof msg.pushName === 'string' && !msg.pushName.includes('@')) {
    try { getOrCreateTrainer(userId, groupId, msg.pushName); } catch (e) {}
  }

  // Rate limiting
  if (!checkRateLimit(userId)) {
    return await reply(sock, msg, '⏱️ Aguarde um momento antes de usar outro comando!');
  }

  let cmd = command.toLowerCase();

  // Tratamento de prefixo pk embutido no comando (ex: "!pkcurar", "!pkshop", "!pkevoluir")
  if (cmd.startsWith('pk') && cmd !== 'pk' && cmd !== 'pokedex' && cmd !== 'pkinfo') {
    const stripped = cmd.slice(2);
    if (stripped) cmd = stripped;
  }

  // Suporte a subcomandos via argumento (ex: "!pk curar", "!pokemon time", "!pk shop")
  if ((cmd === 'pk' || cmd === 'pokemon') && args && args.length > 0) {
    let possibleSub = args[0].toLowerCase();
    if (possibleSub.startsWith('pk') && possibleSub !== 'pokedex' && possibleSub !== 'pkinfo') {
      possibleSub = possibleSub.slice(2);
    }
    cmd = possibleSub;
    args = args.slice(1);
  }

  try {
````

## Dono Pokémon

````javascript
async function handlePokedono(sock, msg, args, userId, isOwner, prefix = '!') {
  if (!isOwner) {
    return await reply(sock, msg, '❌ Apenas o dono do bot pode usar este comando!');
  }

  const subCmd = (args[0] || 'help').toLowerCase();
  const db = getDB();

  switch (subCmd) {
````
