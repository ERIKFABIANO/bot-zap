const BOT_CONFIG_ALIASES = new Set([
  'prefixo', 'prefix',
  'numerodono', 'numero-dono',
  'nomedono', 'nome-dono',
  'nomebot', 'botname', 'nome-bot'
]);

export async function handleBotConfigCommand(command, context) {
  if (!BOT_CONFIG_ALIASES.has(command)) return false;
  const { isOwner, reply, q, prefix, fs, CONFIG_FILE, writeJsonFile } = context;

  switch (command) {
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
  }
  return true;
}

export { BOT_CONFIG_ALIASES };
