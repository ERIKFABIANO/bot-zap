const COMMAND_SYSTEM_ALIASES = new Set([
  'addnoprefix', 'addnopref',
  'listnoprefix', 'listnopref',
  'delnoprefix', 'delnopref',
  'listcmd', 'listarcmd', 'comandospersonalizados',
  'cachedebug', 'debugcache'
]);

export async function handleCommandSystemCommand(command, context) {
  if (!COMMAND_SYSTEM_ALIASES.has(command)) return false;
  const {
    isOwner, isOwnerOrSub, reply, q, from, groupPrefix, groupName,
    optimizer, loadNoPrefixCommands, saveNoPrefixCommands, normalizar,
    loadCustomCommands, OWNER_ONLY_MESSAGE, fs, JID_LID_CACHE_FILE
  } = context;

  switch (command) {
    case 'addnoprefix':
    case 'addnopref':
      try {
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!q || !q.includes('/')) return reply(`Por favor, forneça a mensagem e o comando separados por /. Ex: ${groupPrefix}addnoprefix f/grupo f\nVocê pode incluir parâmetros fixos no comando!`);
        const [trigger, ...commandParts] = q.split('/');
        const targetCommand = commandParts.join('/').trim();
        if (!trigger.trim() || !targetCommand) return reply("Formato inválido. Use: mensagem/comando [parâmetros]");
        // Otimização: Cache de comandos sem prefixo
        const noPrefixCommands = await optimizer.memoize(
          `noprefix:${from}`,
          () => Promise.resolve(loadNoPrefixCommands()),
          10000 // 10 segundos
        );
        if (noPrefixCommands.some(cmd => cmd.trigger === trigger.trim())) {
          return reply(`A mensagem "${trigger.trim()}" já está mapeada para um comando.`);
        }
        const commandWords = targetCommand.split(' ');
        const baseCommand = normalizar(commandWords[0]);
        const fixedParams = commandWords.slice(1).join(' ');

        noPrefixCommands.push({
          trigger: trigger.trim(),
          command: baseCommand,
          fixedParams: fixedParams || ''
        });
        if (saveNoPrefixCommands(noPrefixCommands)) {
          // Invalida cache após salvar
          optimizer.clearStatic(`noprefix:${from}`);
          await reply(`✅ Comando sem prefixo adicionado!\nMensagem: ${trigger.trim()}\nComando: ${targetCommand}`);
        } else {
          await reply("😥 Erro ao salvar o comando sem prefixo. Tente novamente!");
        }
      } catch (e) {
        console.error('Erro no comando addnoprefix:', e);
        await reply("Ocorreu um erro ao adicionar comando sem prefixo 💔");
      }
      break;
    case 'listnoprefix':
    case 'listnopref':
      try {
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        // Otimização: Cache de comandos sem prefixo
        const noPrefixCommands = await optimizer.memoize(
          `noprefix:${from}`,
          () => Promise.resolve(loadNoPrefixCommands()),
          10000 // 10 segundos
        );
        if (noPrefixCommands.length === 0) return reply("📜 Nenhum comando sem prefixo definido.");
        let responseText = `📜 *Comandos Sem Prefixo do Grupo ${groupName}*\n\n`;
        noPrefixCommands.forEach((item, index) => {
          const fullCommand = item.fixedParams ? `${item.command} ${item.fixedParams}` : item.command;
          responseText += `${index + 1}. Mensagem: ${item.trigger}\n   Comando: ${fullCommand}\n`;
        });
        await reply(responseText);
      } catch (e) {
        console.error('Erro no comando listnoprefix:', e);
        await reply("Ocorreu um erro ao listar comandos sem prefixo 💔");
      }
      break;
    case 'delnoprefix':
    case 'delnopref':
      try {
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
        if (!q || isNaN(parseInt(q))) return reply(`Por favor, forneça o número do comando sem prefixo a ser removido. Ex: ${groupPrefix}delnoprefix 1`);
        const index = parseInt(q) - 1;
        // Otimização: Cache de comandos sem prefixo
        const noPrefixCommands = await optimizer.memoize(
          `noprefix:${from}`,
          () => Promise.resolve(loadNoPrefixCommands()),
          10000 // 10 segundos
        );
        if (index < 0 || index >= noPrefixCommands.length) return reply(`❌ Número inválido. Use ${groupPrefix}listnoprefix para ver a lista.`);
        const removed = noPrefixCommands.splice(index, 1)[0];
        if (saveNoPrefixCommands(noPrefixCommands)) {
          // Invalida cache após salvar
          optimizer.clearStatic(`noprefix:${from}`);
          await reply(`🗑️ Comando sem prefixo removido:\nMensagem: ${removed.trigger}\nComando: ${removed.command}`);
        } else {
          await reply("😥 Erro ao remover o comando sem prefixo. Tente novamente!");
        }
      } catch (e) {
        console.error('Erro no comando delnoprefix:', e);
        await reply("Ocorreu um erro ao remover comando sem prefixo 💔");
      }
      break;
    case 'listcmd':
    case 'listarcmd':
    case 'comandospersonalizados':
      try {
        if (!isOwner) return reply(OWNER_ONLY_MESSAGE);

        // Otimização: Cache de comandos personalizados
        const commands = await optimizer.memoize(
          `customcmds:${from}`,
          () => Promise.resolve(loadCustomCommands()),
          10000 // 10 segundos
        );
        if (commands.length === 0) {
          return reply(`📜 *Nenhum comando personalizado criado.*\n\nUse ${groupPrefix}addcmd para criar um!`);
        }

        let responseText = `📜 *Comandos Personalizados (${commands.length})*\n\n`;

        commands.forEach((cmd, index) => {
          const responseInfo = cmd.response;
          const displayTrigger = cmd.trigger;
          const settings = cmd.settings || {};
          const flags = [];
          if (settings.ownerOnly) flags.push('🔐 Dono');
          if (settings.adminOnly) flags.push('🔐 Admin');
          if (settings.context === 'group') flags.push('📍 Grupo');
          if (settings.context === 'private') flags.push('📮 Privado');
          const flagsText = flags.length ? ` ${flags.join(' ')}` : '';

          if (typeof responseInfo === 'string') {
            const preview = responseInfo.length > 50 ? responseInfo.substring(0, 50) + '...' : responseInfo;
            responseText += `${index + 1}. 📝 *${displayTrigger}*${flagsText}\n   ↳ ${preview}\n${cmd.usage ? `   ↳ Uso: ${cmd.usage}\n` : ''}\n`;
          } else if (responseInfo && typeof responseInfo === 'object') {
            const typeEmoji = {
              text: '📝',
              image: '🖼️',
              video: '🎥',
              audio: '🎵',
              sticker: '🎭'
            };
            responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} *${displayTrigger}*${flagsText}\n   ↳ Tipo: ${responseInfo.type}${cmd.usage ? `\n   ↳ Uso: ${cmd.usage}` : ''}`;
            if (responseInfo.caption) {
              responseText += `\n   ↳ Legenda: ${responseInfo.caption.substring(0, 40)}${responseInfo.caption.length > 40 ? '...' : ''}`;
            }
            responseText += `\n\n`;
          }
        });

        responseText += `\n🔧 *Comandos disponíveis:*\n`;
        responseText += `• ${groupPrefix}addcmd <cmd> <resposta>\n`;
        responseText += `• ${groupPrefix}addcmdmidia <cmd> (com mídia)\n`;
        responseText += `• ${groupPrefix}delcmd <número>\n`;
        responseText += `• ${groupPrefix}testcmd <cmd>`;
        responseText += `\n\n*Placeholders disponíveis para respostas:*
• {args} ou {all} - Todos os argumentos passados após o gatilho
• {1}, {2}, ... - Argumentos por posição (1-based)
• {mention} - Menção ao primeiro usuário marcado na mensagem
• {mentions} - Menção a todos os marcados na mensagem
• {quoted} - Texto da mensagem citada (quando houver)`;

        await reply(responseText);
      } catch (e) {
        console.error('Erro no comando listcmd:', e);
        await reply("❌ Ocorreu um erro ao listar comandos personalizados.");
      }
      break;
    case 'cachedebug':
    case 'debugcache':
      try {
        if (!isOwnerOrSub) return reply('🚫 Apenas o dono e subdonos podem usar este comando.');

        const { saveJidLidCache } = await import('../../utils/helpers.js');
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
  }
  return true;
}

export { COMMAND_SYSTEM_ALIASES };
