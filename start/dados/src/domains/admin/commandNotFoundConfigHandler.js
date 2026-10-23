const COMMAND_NOT_FOUND_CONFIG_ALIASES = new Set(['configcmdnotfound', 'setcmdmsg']);

export async function handleCommandNotFoundConfig(command, context) {
  if (!COMMAND_NOT_FOUND_CONFIG_ALIASES.has(command)) return false;
  const { isOwner, reply, OWNER_ONLY_MESSAGE, loadCmdNotFoundConfig, saveCmdNotFoundConfig, args, prefix, prefixo, nomebot, pushname, sender, getUserName, validateMessageTemplate, formatMessageWithFallback } = context;
  if (!isOwner) { await reply(OWNER_ONLY_MESSAGE); return true; }

  const config = loadCmdNotFoundConfig();
  const subcommand = args[0]?.toLowerCase();
  if (!subcommand) {
    await reply(`📝 *Uso do ${prefix}configcmdnotfound:*\n\n• ${prefix}configcmdnotfound activate - Ativar mensagens de comando não encontrado\n• ${prefix}configcmdnotfound deactivate - Desativar mensagens de comando não encontrado\n• ${prefix}configcmdnotfound set <mensagem> - Definir mensagem personalizada\n• ${prefix}configcmdnotfound style <estilo> - Definir estilo (friendly, formal, casual, emoji)\n• ${prefix}configcmdnotfound preview - Pré-visualizar mensagem atual\n• ${prefix}configcmdnotfound reset - Restaurar configurações padrão\n\n📌 *Variáveis disponíveis:*\n{command} - Comando digitado\n{prefix} - Prefixo do bot\n{user} - Usuário que digitou\n{botName} - Nome do bot\n{userName} - Nome do usuário`);
    return true;
  }

  switch (subcommand) {
    case 'activate':
      config.enabled = true;
      if (saveCmdNotFoundConfig(config, 'ativado')) await reply('✅ Mensagens de comando não encontrados foram ativadas!');
      break;
    case 'deactivate':
      config.enabled = false;
      if (saveCmdNotFoundConfig(config, 'desativado')) await reply('✅ Mensagens de comando não encontrados foram desativadas!');
      break;
    case 'set': {
      const newMessage = args.slice(1).join(' ');
      if (!newMessage) { await reply(`❌ Por favor, forneça uma mensagem personalizada.\n\nExemplo: ${prefix}configcmdnotfound set O comando {command} não existe! Tente {prefix}menu`); break; }
      const validation = validateMessageTemplate(newMessage);
      if (!validation.valid) { await reply(`❌ A mensagem contém problemas:\n\n• ${validation.issues.join('\n• ')}\n\nCorrija esses problemas e tente novamente.`); break; }
      config.message = newMessage;
      if (saveCmdNotFoundConfig(config)) { await reply('✅ Mensagem personalizada salva com sucesso!'); console.log(`🔧 Comando não encontrado: Mensagem alterada por ${pushname} (${sender})`); }
      else await reply('❌ Ocorreu um erro ao salvar a mensagem. Tente novamente.');
      break;
    }
    case 'style': {
      const style = args[1]?.toLowerCase();
      const validStyles = ['friendly', 'formal', 'casual', 'emoji'];
      if (!validStyles.includes(style)) { await reply(`❌ Estilo inválido! Estilos disponíveis: ${validStyles.join(', ')}`); break; }
      config.style = style;
      if (saveCmdNotFoundConfig(config, `estilo alterado para ${style}`)) await reply(`✅ Estilo alterado para "${style}" com sucesso!`);
      break;
    }
    case 'preview': {
      const userName = pushname || getUserName(sender);
      const preview = formatMessageWithFallback(config.message, { command: 'exemplo', prefix: prefixo, user: sender, botName: nomebot, userName }, `❌ Comando não encontrado! Tente ${prefixo}menu para ver todos os comandos disponíveis.`);
      await reply(`🔍 *Pré-visualização da mensagem:*\n\n${preview}\n\n✅ *Status da configuração:*\n• Ativado: ${config.enabled ? 'Sim' : 'Não'}\n• Estilo: ${config.style}\n• Última atualização: ${new Date(config.lastUpdated || Date.now()).toLocaleString('pt-BR')}`);
      break;
    }
    case 'reset':
      config.enabled = true;
      config.message = '❌ Comando não encontrado! Tente {prefix}menu para ver todos os comandos disponíveis.';
      config.style = 'friendly';
      config.variables = { command: '{command}', prefix: '{prefix}', user: '{user}', botName: '{botName}', userName: '{userName}' };
      if (saveCmdNotFoundConfig(config, 'resetado para padrão')) await reply('✅ Configurações de comando não encontradas restauradas para o padrão!');
      break;
    default:
      await reply(`❌ Subcomando inválido! Use ${prefix}configcmdnotfound para ver a lista de comandos disponíveis.`);
  }
  return true;
}

export { COMMAND_NOT_FOUND_CONFIG_ALIASES };
