const BOT_STATUS_ALIASES = new Set([
  'statusbot', 'infobot', 'botinfo',
  'topcmd', 'topcmds', 'comandosmaisusados',
  'cmdinfo', 'comandoinfo'
]);

export async function handleBotStatusCommand(command, context) {
  if (!BOT_STATUS_ALIASES.has(command)) return false;
  const {
    reply, nazu, from, info, q, prefix, pushname,
    formatUptime, os, fs, __dirname,
    botState, isRentalModeActive, nomebot, nomedono, botVersion,
    premiumListaZinha, isUserId, globalBlocks,
    commandStats, menuTopCmd, getUserName
  } = context;

  switch (command) {
    case 'statusbot':
    case 'infobot':
    case 'botinfo':
      try {
        const botUptime = formatUptime(process.uptime(), true);
        const botMemUsage = process.memoryUsage();
        const memUsed = (botMemUsage.heapUsed / 1024 / 1024).toFixed(2);
        const memTotal = (botMemUsage.heapTotal / 1024 / 1024).toFixed(2);
        const allGroups = await nazu.groupFetchAllParticipating();
        const totalGroups = Object.keys(allGroups).length;
        let totalUsers = 0;
        Object.values(allGroups).forEach(group => {
          totalUsers += group.participants.length;
        });
        const botStatus = botState.status === 'on' ? '✅ Online' : '❌ Offline';
        const rentalMode = isRentalModeActive() ? '✅ Ativo' : '❌ Desativo';
        const nodeVersion = process.version;
        const platform = os.platform();
        let totalCommands = 0;
        try {
          const indexContent = fs.readFileSync(__dirname + '/index.js', 'utf-8');
          const comandos = [...indexContent.matchAll(/case [`'"](\w+)[`'"]/g)].map(m => m[1]);
          totalCommands = comandos.length;
        } catch (e) {
          totalCommands = 'N/A';
        }
        const premiumUsers = Object.keys(premiumListaZinha).filter(key => isUserId(key)).length;
        const premiumGroups = Object.keys(premiumListaZinha).filter(key => key.includes('@g.us')).length;
        const blockedUsers = Object.keys(globalBlocks.users || {}).length;
        const blockedCommands = Object.keys(globalBlocks.commands || {}).length;
        const currentTime = new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo'
        });
        const lines = ["╭───🤖 STATUS DO BOT ───╮", `┊ 🏷️ Nome: ${nomebot}`, `┊ 👨‍💻 Dono: ${nomedono}`, `┊ 🆚 Versão: ${botVersion}`, `┊ 🟢 Status: ${botStatus}`, `┊ ⏰ Online há: ${botUptime}`, `┊ 🖥️ Plataforma: ${platform}`, `┊ 🟢 Node.js: ${nodeVersion}`, "┊", "┊ 📊 *Estatísticas:*", `┊ • 👥 Grupos: ${totalGroups}`, `┊ • 👤 Usuários: ${totalUsers}`, `┊ • ⚒️ Comandos: ${totalCommands}`, `┊ • 💎 Users Premium: ${premiumUsers}`, `┊ • 💎 Grupos Premium: ${premiumGroups}`, "┊", "┊ 🛡️ *Segurança:*", `┊ • 🚫 Users Bloqueados: ${blockedUsers}`, `┊ • 🚫 Cmds Bloqueados: ${blockedCommands}`, `┊ • 🏠 Modo Aluguel: ${rentalMode}`, "┊", "┊ 💾 *Sistema:*", `┊ • 🧠 RAM Usada: ${memUsed}MB`, `┊ • 📦 RAM Total: ${memTotal}MB`, `┊ • 🕐 Hora Atual: ${currentTime}`, "╰───────────────╯"].join("\n");
        await reply(lines);
      } catch (e) {
        console.error("Erro em statusbot:", e);
        await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
      }
      break;
    case 'topcmd':
    case 'topcmds':
    case 'comandosmaisusados':
      try {
        if (!commandStats || typeof commandStats.getMostUsedCommands !== 'function') {
          console.warn('[COMMANDSTATS] getMostUsedCommands not available');
          return reply("Sistema de estatísticas temporariamente indisponível.");
        }
        const topCommands = await commandStats.getMostUsedCommands(10);
        const menuVideoPath = __dirname + '/../midias/menu.mp4';
        const menuImagePath = __dirname + '/../midias/menu.jpg';
        const useVideo = fs.existsSync(menuVideoPath);
        const mediaPath = useVideo ? menuVideoPath : menuImagePath;
        const mediaBuffer = fs.readFileSync(mediaPath);
        const menuText = await menuTopCmd(prefix, nomebot, pushname, topCommands);
        await nazu.sendMessage(from, {
          [useVideo ? 'video' : 'image']: mediaBuffer,
          caption: menuText,
          gifPlayback: useVideo,
          mimetype: useVideo ? 'video/mp4' : 'image/jpeg'
        }, {
          quoted: info
        });
      } catch (e) {
        console.error(e);
        await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
      }
      break;
    case 'cmdinfo':
    case 'comandoinfo':
      try {
        if (!q) return reply(`📊 *Estatísticas de Comandos*\n\n📝 *Como usar:*\n• Especifique o comando após o comando\n• Ex: ${prefix}cmdinfo menu\n• Ex: ${prefix}cmdinfo ping\n\n📈 Visualize estatísticas detalhadas de uso do comando!`);
        const cmdName = q.startsWith(prefix) ? q.slice(prefix.length) : q;
        if (!commandStats || typeof commandStats.getCommandStats !== 'function') {
          console.warn('[COMMANDSTATS] getCommandStats not available');
          return reply("Sistema de estatísticas temporariamente indisponível.");
        }
        const stats = await commandStats.getCommandStats(cmdName);
        if (!stats) {
          return reply(`❌ Comando *${cmdName}* não encontrado ou nunca foi usado.`);
        }
        const topUsersText = stats.topUsers.length > 0 ? stats.topUsers.map((user, index) => {
          return `${index + 1}º @${getUserName(user.userId)} - ${user.count} usos`;
        }).join('\n') : 'Nenhum usuário registrado';
        const lastUsed = new Date(stats.lastUsed).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
        const infoMessage = `📊 *Estatísticas do Comando: ${prefix}${stats.name}* 📊\n\n` + `📈 *Total de Usos*: ${stats.count}\n` + `👥 *Usuários Únicos*: ${stats.uniqueUsers}\n` + `🕒 *Último Uso*: ${lastUsed}\n\n` + `🏆 *Top Usuários*:\n${topUsersText}\n\n` + `✨ *Bot*: ${nomebot} by ${nomedono} ✨`;
        await nazu.sendMessage(from, {
          text: infoMessage,
          mentions: stats.topUsers.map(u => u.userId)
        }, {
          quoted: info
        });
      } catch (e) {
        console.error(e);
        await reply("❌ Ocorreu um erro interno. Tente novamente em alguns minutos.");
      }
      break;
  }
  return true;
}

export { BOT_STATUS_ALIASES };
