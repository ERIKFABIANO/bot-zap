import crypto from 'crypto';

const REMINDER_COMMANDS = new Set(['lembrete', 'lembrar', 'meuslembretes', 'listalembretes', 'apagalembrete', 'removerlembrete']);

export async function handleReminderCommand(command, context) {
  if (!REMINDER_COMMANDS.has(command)) return false;
  const { q, prefix, sender, from, pushname, reply, parseReminderInput, loadReminders, saveReminders, tzFormat, optimizer } = context;

  if (command === 'lembrete' || command === 'lembrar') {
    try {
      if (!q) return reply(`📅 *Como usar o comando lembrete:*\n\n💡 *Exemplos:*\n• ${prefix}lembrete em 30m beber água\n• ${prefix}lembrete 15/09 18:30 reunião\n• ${prefix}lembrete amanhã 08:00 acordar`);
      const parsed = parseReminderInput(q);
      if (!parsed) return reply('❌ Não consegui entender a data/hora. Exemplos:\n- em 10m tomar remédio\n- 25/12 09:00 ligar para a família\n- hoje 21:15 estudar');
      const { at, message } = parsed;
      if (at - Date.now() < 10 * 1000) return reply('⏳ Escolha um horário pelo menos 10 segundos à frente.');
      const newReminder = {
        id: (() => { try { return crypto.randomBytes(6).toString('hex'); } catch { return Math.random().toString(16).substring(2, 14); } })(),
        userId: sender, chatId: from, createdByName: pushname || '', createdAt: new Date().toISOString(), at, message, status: 'pending'
      };
      const list = await optimizer.memoize('reminders:all', () => Promise.resolve(loadReminders()), 5000);
      list.push(newReminder);
      saveReminders(list);
      optimizer.clearStatic('reminders:all');
      optimizer.clearStatic('reminders:all');
      await reply(`✅ Lembrete agendado para ${tzFormat(at)}.\n📝 Mensagem: ${message}`);
    } catch (error) {
      console.error('Erro ao agendar lembrete:', error);
      await reply('❌ Ocorreu um erro ao agendar seu lembrete.');
    }
    return true;
  }

  if (command === 'meuslembretes' || command === 'listalembretes') {
    try {
      const allReminders = await optimizer.memoize('reminders:all', () => Promise.resolve(loadReminders()), 5000);
      const list = allReminders.filter((reminder) => reminder.userId === sender && reminder.status !== 'sent');
      if (!list.length) return reply('📭 Você não tem lembretes pendentes.');
      const lines = list.sort((a, b) => a.at - b.at).map((reminder, index) => `${index + 1}. [${reminder.id.slice(0, 6)}] ${tzFormat(reminder.at)} — ${reminder.message}`);
      await reply(`🗓️ Seus lembretes pendentes:\n\n${lines.join('\n')}`);
    } catch (error) {
      console.error('Erro ao listar lembretes:', error);
      await reply('❌ Ocorreu um erro ao listar seus lembretes.');
    }
    return true;
  }

  try {
    const idArg = (q || '').trim();
    if (!idArg) return reply(`🗑️ *Uso do comando apagalembrete:*\n\n📝 *Formato:* ${prefix}apagalembrete <id|tudo>\n\n💡 *Exemplos:*\n• ${prefix}apagalembrete 123456\n• ${prefix}apagalembrete tudo`);
    let list = await optimizer.memoize('reminders:all', () => Promise.resolve(loadReminders()), 5000);
    if (['tudo', 'todos', 'all'].includes(idArg.toLowerCase())) {
      const before = list.length;
      list = list.filter((reminder) => !(reminder.userId === sender && reminder.status !== 'sent'));
      const removed = before - list.length;
      saveReminders(list);
      optimizer.clearStatic('reminders:all');
      return reply(`🗑️ Removidos ${removed} lembrete(s) pendente(s).`);
    }
    const index = list.findIndex((reminder) => reminder.id.startsWith(idArg) && reminder.userId === sender && reminder.status !== 'sent');
    if (index === -1) return reply('❌ Lembrete não encontrado ou já enviado. Dica: use o ID mostrado em "meuslembretes".');
    const removed = list.splice(index, 1)[0];
    saveReminders(list);
    optimizer.clearStatic('reminders:all');
    await reply(`🗑️ Lembrete removido: ${removed.message}`);
  } catch (error) {
    console.error('Erro ao apagar lembrete:', error);
    await reply('❌ Ocorreu um erro ao remover seu lembrete.');
  }
  return true;
}

export { REMINDER_COMMANDS };
