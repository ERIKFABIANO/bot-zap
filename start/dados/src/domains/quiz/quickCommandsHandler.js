const QUICK_QUIZ_COMMANDS = new Set([
  'menuquiz', 'quizmenu', 'quizdono', 'spawnquiz', 'quizspawn'
]);

/**
 * Handles the standalone Quiz commands that do not need the legacy switch.
 * Dependencies are injected so the user-visible behaviour remains identical.
 */
export async function handleQuickQuizCommand(command, context) {
  if (!QUICK_QUIZ_COMMANDS.has(command)) return false;

  const {
    isOwner, isSubdono, isGroup, from, nazu, reply,
    sendMenuWithMedia, menuQuiz, menuQuizDono, spawnQuizQuestion,
    OWNER_ONLY_MESSAGE
  } = context;

  if (command === 'menuquiz' || command === 'quizmenu') {
    try {
      await sendMenuWithMedia('quiz', menuQuiz);
    } catch (error) {
      console.error('Erro ao enviar menu de quiz:', error);
      await reply('❌ Ocorreu um erro ao carregar o menu de quiz');
    }
    return true;
  }

  if (command === 'quizdono') {
    if (!isOwner && !isSubdono) {
      await reply(OWNER_ONLY_MESSAGE);
      return true;
    }
    try {
      await sendMenuWithMedia('quizdono', menuQuizDono);
    } catch (error) {
      console.error('Erro ao enviar menu quiz dono:', error);
      await reply('❌ Ocorreu um erro ao carregar o menu quiz dono');
    }
    return true;
  }

  if (!isOwner && !isSubdono) {
    await reply(OWNER_ONLY_MESSAGE);
    return true;
  }
  if (!isGroup) {
    await reply('❌ Este comando deve ser executado dentro de um grupo.');
    return true;
  }
  await reply('⏳ *Forçando spawn da pergunta de Quiz no grupo...*');
  const res = await spawnQuizQuestion(from, nazu, true);
  if (!res.success) {
    await reply(`❌ Erro ao forçar spawn: ${res.reason}`);
  }
  return true;
}

export { QUICK_QUIZ_COMMANDS };
