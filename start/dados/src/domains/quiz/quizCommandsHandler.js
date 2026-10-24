const QUIZ_MAIN_COMMANDS = new Set(['quizrank', 'quiztop', 'rankquiz', 'topquiz', 'quiz']);
const QUIZ_RESET_COMMANDS = new Set(['quizreset']);
const QUIZ_STATUS_COMMANDS = new Set(['quizstatus']);

const QUIZ_COMMANDS_COMMANDS = new Set([
  ...QUIZ_MAIN_COMMANDS,
  ...QUIZ_RESET_COMMANDS,
  ...QUIZ_STATUS_COMMANDS
]);

/**
 * Handles the main `quiz`/ranking family, `quizreset` and `quizstatus`.
 * NOTE: there is a second, unreachable `case 'quiz':` later in legacyDispatcher.js
 * (shared with 'trivia'/'pergunta', a different text-based trivia game). Because JS
 * switch statements resolve to the FIRST matching case label, that later block was
 * already dead code before this extraction and remains dead code (untouched) after it.
 */
export async function handleQuizCommandsCommand(command, context) {
  if (!QUIZ_COMMANDS_COMMANDS.has(command)) return false;

  const {
    args, from, nazu, info, sender, pushname, isGroup, isGroupAdmin, isOwner,
    isSubdono, reply, prefixo, OWNER_ONLY_MESSAGE, sendMenuWithMedia, menuQuiz,
    spawnQuizQuestion, TOPICS_MAP, setGroupQuizStatus, getQuizGroupsData,
    getQuizScoresData, saveQuizScoresData
  } = context;

  if (QUIZ_MAIN_COMMANDS.has(command)) {
    const isDirectRankCmd = ['quizrank', 'quiztop', 'rankquiz', 'topquiz'].includes(command.toLowerCase());
    const sub = isDirectRankCmd ? 'ranking' : (args[0] ? args[0].toLowerCase() : 'menu');

    if (sub === 'menu' || sub === 'help') {
      try {
        await sendMenuWithMedia('quiz', menuQuiz);
      } catch (error) {
        console.error('Erro ao enviar menu de quiz:', error);
        await reply("❌ Ocorreu um erro ao carregar o menu de quiz");
      }
      return true;
    }

    if (sub === 'ativar' || sub === 'on' || sub === 'ligar') {
      if (!isGroup) {
        await reply('❌ O Quiz só pode ser ativado dentro de um grupo.');
        return true;
      }
      if (!isGroupAdmin && !isOwner && !isSubdono) {
        await reply('❌ Apenas administradores do grupo podem ativar/desativar o Quiz.');
        return true;
      }

      const normId = from.includes('@g.us') ? from : `${from}@g.us`;
      const groupsData = getQuizGroupsData();
      const currentCfg = groupsData[normId] || { enabled: false, topic: 'sortido' };
      const hasSpecificTopicArg = Boolean(args[1]);

      // Se já estiver ativado no grupo e nenhum novo tópico diferente foi especificado, alterna para desativado
      if (currentCfg.enabled && (!hasSpecificTopicArg || (args[1] && args[1].toLowerCase() === currentCfg.topic))) {
        setGroupQuizStatus(from, false);
        await reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`);
        return true;
      }

      let topicArg = (args[1] || currentCfg.topic || 'sortido').toLowerCase();
      if (!TOPICS_MAP[topicArg]) {
        await reply(`❌ *Tópico ou Categoria inválido!*\n\n💡 Use *${prefixo}quiz topicos* para listar todas as opções disponíveis.\n\nExemplo: \`${prefixo}quiz ativar mobile_legends\` ou \`${prefixo}quiz ativar futebol\``);
        return true;
      }

      const isTopicChangeOnly = currentCfg.enabled && hasSpecificTopicArg;
      setGroupQuizStatus(from, true, topicArg);
      const tName = TOPICS_MAP[topicArg].name;

      if (isTopicChangeOnly) {
        await reply(`🔄 *TÓPICO DO QUIZ ATUALIZADO!* 🎉\n\n📌 *Novo Tópico:* ${tName}\n⏱️ *Próximo Quiz:* Em 15 minutos ou use \`${prefixo}quiz spawn\` para testar.`);
      } else {
        await reply(`✅ *QUIZ GAME ATIVADO NO GRUPO!* 🎉\n\n📌 *Tópico / Categoria:* ${tName}\n📊 *Dificuldade Inicial:* 🟢 FÁCIL (+10 pts por acerto / -5 por erro)\n⏱️ *Frequência:* Pergunta enviada a cada 15 minutos!\n\n⏳ *Enviando a primeira pergunta de teste...*`);
        await spawnQuizQuestion(from, nazu, true);
      }
      return true;
    }

    if (sub === 'desativar' || sub === 'off' || sub === 'desligar') {
      if (!isGroup) {
        await reply('❌ Este comando deve ser usado dentro de um grupo.');
        return true;
      }
      if (!isGroupAdmin && !isOwner && !isSubdono) {
        await reply('❌ Apenas administradores do grupo podem desativar o Quiz.');
        return true;
      }

      const normId = from.includes('@g.us') ? from : `${from}@g.us`;
      const groupsData = getQuizGroupsData();
      const currentCfg = groupsData[normId];

      if (!currentCfg || !currentCfg.enabled) {
        await reply(`🛑 *O Quiz Game já está desativado neste grupo!*`);
        return true;
      }

      setGroupQuizStatus(from, false);
      await reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`);
      return true;
    }

    if (sub === 'spawn') {
      if (!isOwner && !isSubdono) {
        await reply(OWNER_ONLY_MESSAGE);
        return true;
      }
      if (!isGroup) {
        await reply('❌ Este comando deve ser usado dentro de um grupo.');
        return true;
      }
      const res = await spawnQuizQuestion(from, nazu, true);
      if (!res.success) {
        await reply(`❌ Erro ao forçar spawn: ${res.reason}`);
      }
      return true;
    }

    if (sub === 'topicos' || sub === 'categorias' || sub === 'lista') {
      let tMsg = `🧠 *CATEGORIAS E TÓPICOS DISPONÍVEIS DO QUIZ* 🧠\n`;
      tMsg += `─────────────────────────────\n`;
      tMsg += `💡 *Conjuntos Sortidos por Categoria:*\n`;
      tMsg += `• \`jogos_mobile\` ── 🎮 Jogos Mobile\n`;
      tMsg += `• \`jogos_pc\` ── 🖥️ Jogos PC / Console\n`;
      tMsg += `• \`esportes\` ── ⚽ Esportes (Futebol, NBA, F1, UFC)\n`;
      tMsg += `• \`musica\` ── 🎵 Música (Funk, Rap, K-Pop, etc.)\n`;
      tMsg += `• \`entretenimento\` ── 🎬 Filmes, Séries, Marvel, DC\n`;
      tMsg += `• \`anime\` ── 🇯🇵 Naruto, One Piece, DBZ, etc.\n`;
      tMsg += `• \`internet\` ── 📱 TikTok, YouTube, Instagram, Memes\n`;
      tMsg += `• \`trivia\` ── 🧠 Curiosidades, Ciência, História, Geografia\n`;
      tMsg += `• \`sortido\` ── 🎲 Todos os Tópicos (Geral)\n\n`;
      tMsg += `🎮 *Tópicos Individuais Específicos:*\n`;
      tMsg += `• *Mobile:* \`mobile_legends\`, \`honor_of_kings\`, \`wild_rift\`, \`free_fire\`, \`pubg_mobile\`, \`cod_mobile\`, \`clash_royale\`, \`clash_of_clans\`, \`brawl_stars\`, \`genshin_impact\`, \`pokemon_go\`, \`roblox\`\n`;
      tMsg += `• *PC/Console:* \`league_of_legends\`, \`cs2\`, \`valorant\`, \`fortnite\`, \`minecraft\`, \`gta\`, \`pokemon\`, \`call_of_duty\`, \`resident_evil\`, \`fnaf\`, \`world_of_warcraft\`, \`dota_2\`\n`;
      tMsg += `• *Esportes:* \`futebol\`, \`nba\`, \`f1\`, \`ufc\`\n`;
      tMsg += `• *Música:* \`funk\`, \`rap\`, \`kpop\`, \`sertanejo\`, \`musica_internacional\`\n`;
      tMsg += `• *Entretenimento:* \`filmes\`, \`series\`, \`marvel\`, \`dc\`\n`;
      tMsg += `• *Anime:* \`naruto\`, \`one_piece\`, \`dragon_ball\`, \`demon_slayer\`, \`jujutsu_kaisen\`\n`;
      tMsg += `• *Internet:* \`tiktok\`, \`youtube\`, \`instagram\`, \`memes\`\n`;
      tMsg += `• *Trivia:* \`curiosidades\`, \`ciencia\`, \`historia\`, \`geografia\`\n\n`;
      tMsg += `📌 *Para ativar no grupo:* \`${prefixo}quiz ativar <nome_do_topico>\``;
      await reply(tMsg);
      return true;
    }

    if (sub === 'status') {
      if (!isGroup) {
        await reply('❌ Este comando deve ser usado dentro de um grupo.');
        return true;
      }
      const normId = from.includes('@g.us') ? from : `${from}@g.us`;
      const groupsData = getQuizGroupsData();
      const cfg = groupsData[normId] || { enabled: false, topic: 'sortido', currentDifficulty: 'facil', totalQuestions: 0, totalCorrect: 0, totalWrong: 0 };
      const topicInfo = TOPICS_MAP[cfg.topic] || { name: cfg.topic };
      const diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL');

      let sMsg = `📊 *STATUS DO QUIZ NO GRUPO* 📊\n`;
      sMsg += `─────────────────────────────\n`;
      sMsg += `⚡ *Status:* ${cfg.enabled ? '🟢 ATIVO (Spawns a cada 15m)' : '🔴 INATIVO'}\n`;
      sMsg += `📌 *Tópico / Categoria:* ${topicInfo.name}\n`;
      sMsg += `📊 *Dificuldade Atual:* ${diffText}\n`;
      sMsg += `❓ *Perguntas Respondidas:* ${cfg.totalQuestions || 0}\n`;
      sMsg += `✅ *Total de Acertos do Grupo:* ${cfg.totalCorrect || 0}\n`;
      sMsg += `❌ *Total de Erros do Grupo:* ${cfg.totalWrong || 0}\n`;

      await reply(sMsg);
      return true;
    }

    if (sub === 'ranking' || sub === 'rank' || sub === 'rankingrupo') {
      if (!isGroup) {
        await reply('❌ Este comando deve ser executado dentro de um grupo.');
        return true;
      }
      const normId = from.includes('@g.us') ? from : `${from}@g.us`;
      const scoresData = getQuizScoresData();
      const usersObj = scoresData.users || {};

      const groupUsers = [];
      Object.entries(usersObj).forEach(([uJid, uData]) => {
        const cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
        if (uData.groups && uData.groups[normId] && uData.groups[normId].points > 0) {
          groupUsers.push({
            jid: cleanJid,
            name: uData.name || 'Jogador',
            points: uData.groups[normId].points,
            correct: uData.groups[normId].correctCount || 0,
            wrong: uData.groups[normId].wrongCount || 0
          });
        }
      });

      groupUsers.sort((a, b) => b.points - a.points);

      if (groupUsers.length === 0) {
        await reply('📭 *Nenhum jogador pontuou no Quiz deste grupo ainda!* Aguarde o próximo spawn.');
        return true;
      }

      const top10 = groupUsers.slice(0, 10);
      const mentions = [];
      let rMsg = `🏆 *RANKING DE QUIZ DO GRUPO* 🏆\n`;
      rMsg += `─────────────────────────────\n`;

      const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
      top10.forEach((u, idx) => {
        const cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
        const num = cleanJid.split('@')[0];
        rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`;
        rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos | ${u.wrong} erros)\n\n`;
        mentions.push(cleanJid);
      });

      await nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info });
      return true;
    }

    if (sub === 'rankinglobal' || sub === 'rankglobal' || sub === 'globalrank') {
      const topicFilter = (args[1] || '').toLowerCase();
      const scoresData = getQuizScoresData();
      const usersObj = scoresData.users || {};

      const globalUsers = [];
      Object.entries(usersObj).forEach(([uJid, uData]) => {
        const cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
        let pts = 0;
        if (topicFilter && TOPICS_MAP[topicFilter]) {
          pts = uData.categories?.[topicFilter] || 0;
        } else {
          pts = uData.totalPoints || 0;
        }

        if (pts > 0) {
          globalUsers.push({
            jid: cleanJid,
            name: uData.name || 'Jogador',
            points: pts,
            correct: uData.correctCount || 0,
            wrong: uData.wrongCount || 0
          });
        }
      });

      globalUsers.sort((a, b) => b.points - a.points);

      if (globalUsers.length === 0) {
        await reply(`📭 *Nenhum registro encontrado no Ranking Global ${topicFilter ? `para '${topicFilter}'` : ''}.*`);
        return true;
      }

      const top10 = globalUsers.slice(0, 10);
      const mentions = [];
      const filterName = topicFilter && TOPICS_MAP[topicFilter] ? `[${TOPICS_MAP[topicFilter].name}]` : '[Geral]';

      let rMsg = `🌐 *RANKING GLOBAL DE QUIZ* ${filterName} 🌐\n`;
      rMsg += `─────────────────────────────\n`;

      const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
      top10.forEach((u, idx) => {
        const cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
        const num = cleanJid.split('@')[0];
        rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`;
        rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos totais)\n\n`;
        mentions.push(cleanJid);
      });

      await nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info });
      return true;
    }

    if (sub === 'perfil' || sub === 'me' || sub === 'stats') {
      const scoresData = getQuizScoresData();
      const uData = scoresData.users?.[sender];

      if (!uData || (!uData.totalPoints && !uData.correctCount)) {
        await reply('👤 *Você ainda não possui pontos no Quiz Game!* Responda às enquetes nos grupos para subir no ranking.');
        return true;
      }

      const totalAns = (uData.correctCount || 0) + (uData.wrongCount || 0);
      const winRate = totalAns > 0 ? ((uData.correctCount / totalAns) * 100).toFixed(1) : 0;

      let pMsg = `👤 *PERFIL DE QUIZ DE ${pushname || uData.name}* 👤\n`;
      pMsg += `─────────────────────────────\n`;
      pMsg += `🎯 *Pontuação Total Global:* ${uData.totalPoints || 0} pts\n`;
      pMsg += `✅ *Respostas Corretas:* ${uData.correctCount || 0}\n`;
      pMsg += `❌ *Respostas Incorretas:* ${uData.wrongCount || 0}\n`;
      pMsg += `📊 *Taxa de Precisão:* ${winRate}%\n`;

      if (isGroup) {
        const normId = from.includes('@g.us') ? from : `${from}@g.us`;
        const gStats = uData.groups?.[normId];
        if (gStats) {
          pMsg += `\n🏰 *Neste Grupo:* ${gStats.points || 0} pts (${gStats.correctCount || 0} acertos | ${gStats.wrongCount || 0} erros)\n`;
        }
      }

      await reply(pMsg);
      return true;
    }

    await reply(`❓ Comando sub-opção não reconhecida. Use *${prefixo}quiz menu* ou *${prefixo}quiz topicos*.`);
    return true;
  }

  if (QUIZ_RESET_COMMANDS.has(command)) {
    if (!isOwner && !isSubdono) {
      await reply(OWNER_ONLY_MESSAGE);
      return true;
    }
    const opt = (args[0] || '').toLowerCase();
    if (opt === 'global') {
      saveQuizScoresData({ users: {} });
      await reply('🔄 *Ranking Global de Quiz resetado com sucesso pelo Dono!*');
    } else if (opt === 'grupo' || opt === 'group') {
      if (!isGroup) {
        await reply('❌ Informe o grupo ou execute este comando em um grupo.');
        return true;
      }
      const normId = from.includes('@g.us') ? from : `${from}@g.us`;
      const scoresData = getQuizScoresData();
      Object.keys(scoresData.users || {}).forEach(uKey => {
        if (scoresData.users[uKey].groups && scoresData.users[uKey].groups[normId]) {
          delete scoresData.users[uKey].groups[normId];
        }
      });
      saveQuizScoresData(scoresData);
      await reply(`🔄 *Ranking do Quiz do grupo \`${normId}\` foi resetado com sucesso!*`);
    } else if (opt === 'user' || opt === 'usuario') {
      const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || args[1];
      if (!mentioned) {
        await reply('❌ Marque o usuário para resetar a pontuação. Ex: `!quizreset user @usuario`');
        return true;
      }
      const scoresData = getQuizScoresData();
      if (scoresData.users[mentioned]) {
        delete scoresData.users[mentioned];
        saveQuizScoresData(scoresData);
        await reply(`🔄 *Pontuação do usuário @${mentioned.split('@')[0]} resetada!*`);
      } else {
        await reply('❌ Usuário não encontrado no banco de dados do Quiz.');
      }
    } else {
      await reply(`💡 *Uso correto:* \n• \`${prefixo}quizreset global\`\n• \`${prefixo}quizreset grupo\`\n• \`${prefixo}quizreset user @user\``);
    }
    return true;
  }

  if (QUIZ_STATUS_COMMANDS.has(command)) {
    if (!isOwner && !isSubdono) {
      await reply(OWNER_ONLY_MESSAGE);
      return true;
    }
    const groupsData = getQuizGroupsData();
    const activeGps = Object.entries(groupsData).filter(([id, cfg]) => cfg.enabled);

    let stMsg = `📊 *PAINEL DE STATUS GLOBAL DO QUIZ* 📊\n`;
    stMsg += `─────────────────────────────\n`;
    stMsg += `👥 *Total de Grupos Ativos:* ${activeGps.length}\n\n`;

    if (activeGps.length === 0) {
      stMsg += `_Nenhum grupo com Quiz ativo no momento._`;
    } else {
      activeGps.forEach(([gId, cfg], idx) => {
        const topicName = TOPICS_MAP[cfg.topic]?.name || cfg.topic;
        const diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL');
        stMsg += `${idx + 1}. 🆔 \`${gId}\`\n`;
        stMsg += `   📌 Tópico: ${topicName} | Diff: ${diffText}\n`;
        stMsg += `   ❓ Perguntas: ${cfg.totalQuestions || 0} (${cfg.totalCorrect || 0} acertos | ${cfg.totalWrong || 0} erros)\n\n`;
      });
    }

    await reply(stMsg);
    return true;
  }

  return false;
}

export { QUIZ_COMMANDS_COMMANDS, QUIZ_MAIN_COMMANDS, QUIZ_RESET_COMMANDS, QUIZ_STATUS_COMMANDS };
