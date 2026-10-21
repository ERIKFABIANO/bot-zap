import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAggregateVotesInPollMessage, jidNormalizedUser } from 'whaileys';
import { decryptPollVote } from '@whiskeysockets/baileys';
import { getRandomQuizQuestion } from './quizManager.js';
import { loadJsonFileSafe, saveJsonFileSafe } from './helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_DIR = path.join(__dirname, '..', '..', 'database');
const GROUPS_FILE = path.join(DB_DIR, 'quiz_groups.json');
const SCORES_FILE = path.join(DB_DIR, 'quiz_scores.json');

import { sendPollMessage } from './pollHelper.js';

// Garante suporte a enquetes no whaileys automaticamente
(function patchWhaileysPollIfNeeded() {
  try {
    const whaileysMsgPath = path.join(__dirname, '..', '..', '..', 'node_modules', 'whaileys', 'lib', 'Utils', 'messages.js');
    if (fs.existsSync(whaileysMsgPath)) {
      let content = fs.readFileSync(whaileysMsgPath, 'utf8');
      if (!content.includes('"poll" in message')) {
        const regexTarget = /else if \("requestPhoneNumber" in message\) \{\s*m\.requestPhoneNumberMessage = \{\};\s*\}/;
        const replacement = `else if ("requestPhoneNumber" in message) {
        m.requestPhoneNumberMessage = {};
    }
    else if ("poll" in message) {
        var _pollA, _pollB;
        (_pollA = message.poll).selectableCount || (_pollA.selectableCount = 0);
        (_pollB = message.poll).toAnnouncementGroup || (_pollB.toAnnouncementGroup = false);
        if (!Array.isArray(message.poll.values)) {
            throw new boom_1.Boom("Invalid poll values", { statusCode: 400 });
        }
        if (message.poll.selectableCount < 0 || message.poll.selectableCount > message.poll.values.length) {
            throw new boom_1.Boom("poll.selectableCount in poll should be >= 0 and <= " + message.poll.values.length, {
                statusCode: 400
            });
        }
        m.messageContextInfo = {
            messageSecret: message.poll.messageSecret || (0, crypto_2.randomBytes)(32)
        };
        const pollCreationMessage = {
            name: message.poll.name,
            selectableOptionsCount: message.poll.selectableCount,
            options: message.poll.values.map(optionName => ({ optionName }))
        };
        if (message.poll.toAnnouncementGroup) {
            m.pollCreationMessageV2 = pollCreationMessage;
        }
        else {
            if (message.poll.selectableCount === 1) {
                m.pollCreationMessageV3 = pollCreationMessage;
            }
            else {
                m.pollCreationMessage = pollCreationMessage;
            }
        }
    }`;
        if (regexTarget.test(content)) {
          content = content.replace(regexTarget, replacement);
          fs.writeFileSync(whaileysMsgPath, content, 'utf8');
        }
      }
    }
  } catch (err) {}
})();

// Mapeamento de Tópicos e Categorias / Segmentos
export const TOPICS_MAP = {
  // SEGMENTOS / CATEGORIAS (Conjunto Sortido)
  jogos_mobile: {
    key: 'jogos_mobile',
    name: '🎮 Jogos Mobile (Sortido)',
    category: 'jogos_mobile',
    isCategory: true,
    subKeys: ['mobile_legends', 'honor_of_kings', 'wild_rift', 'free_fire', 'pubg_mobile', 'cod_mobile', 'clash_royale', 'clash_of_clans', 'brawl_stars', 'genshin_impact', 'pokemon_go', 'roblox']
  },
  jogos_pc: {
    key: 'jogos_pc',
    name: '🖥️ Jogos PC / Console (Sortido)',
    category: 'jogos_pc',
    isCategory: true,
    subKeys: ['league_of_legends', 'cs2', 'valorant', 'fortnite', 'minecraft', 'gta', 'pokemon', 'call_of_duty', 'resident_evil', 'fnaf', 'world_of_warcraft', 'dota_2']
  },
  esportes: {
    key: 'esportes',
    name: '⚽ Esportes (Sortido)',
    category: 'esportes',
    isCategory: true,
    subKeys: ['futebol', 'nba', 'f1', 'ufc']
  },
  musica: {
    key: 'musica',
    name: '🎵 Música (Sortido)',
    category: 'musica',
    isCategory: true,
    subKeys: ['funk', 'rap', 'kpop', 'sertanejo', 'musica_internacional']
  },
  entretenimento: {
    key: 'entretenimento',
    name: '🎬 Entretenimento (Sortido)',
    category: 'entretenimento',
    isCategory: true,
    subKeys: ['filmes', 'series', 'marvel', 'dc']
  },
  anime: {
    key: 'anime',
    name: '🇯🇵 Anime (Sortido)',
    category: 'anime',
    isCategory: true,
    subKeys: ['naruto', 'one_piece', 'dragon_ball', 'demon_slayer', 'jujutsu_kaisen']
  },
  internet: {
    key: 'internet',
    name: '📱 Internet & Memes (Sortido)',
    category: 'internet',
    isCategory: true,
    subKeys: ['tiktok', 'youtube', 'instagram', 'memes']
  },
  trivia: {
    key: 'trivia',
    name: '🧠 Trivia & Conhecimentos Gerais (Sortido)',
    category: 'trivia',
    isCategory: true,
    subKeys: ['curiosidades', 'ciencia', 'historia', 'geografia']
  },
  sortido: {
    key: 'sortido',
    name: '🎲 Sortido Geral (Todos os Tópicos)',
    category: 'sortido',
    isCategory: true,
    subKeys: null
  },

  // TÓPICOS INDIVIDUAIS
  mobile_legends: { key: 'mobile_legends', name: 'Mobile Legends', category: 'jogos_mobile' },
  honor_of_kings: { key: 'honor_of_kings', name: 'Honor of Kings', category: 'jogos_mobile' },
  wild_rift: { key: 'wild_rift', name: 'Wild Rift', category: 'jogos_mobile' },
  free_fire: { key: 'free_fire', name: 'Free Fire', category: 'jogos_mobile' },
  pubg_mobile: { key: 'pubg_mobile', name: 'PUBG Mobile', category: 'jogos_mobile' },
  cod_mobile: { key: 'cod_mobile', name: 'Call of Duty Mobile', category: 'jogos_mobile' },
  clash_royale: { key: 'clash_royale', name: 'Clash Royale', category: 'jogos_mobile' },
  clash_of_clans: { key: 'clash_of_clans', name: 'Clash of Clans', category: 'jogos_mobile' },
  brawl_stars: { key: 'brawl_stars', name: 'Brawl Stars', category: 'jogos_mobile' },
  genshin_impact: { key: 'genshin_impact', name: 'Genshin Impact', category: 'jogos_mobile' },
  pokemon_go: { key: 'pokemon_go', name: 'Pokémon GO', category: 'jogos_mobile' },
  roblox: { key: 'roblox', name: 'Roblox', category: 'jogos_mobile' },

  league_of_legends: { key: 'league_of_legends', name: 'League of Legends', category: 'jogos_pc' },
  cs2: { key: 'cs2', name: 'Counter-Strike 2', category: 'jogos_pc' },
  valorant: { key: 'valorant', name: 'Valorant', category: 'jogos_pc' },
  fortnite: { key: 'fortnite', name: 'Fortnite', category: 'jogos_pc' },
  minecraft: { key: 'minecraft', name: 'Minecraft', category: 'jogos_pc' },
  gta: { key: 'gta', name: 'GTA', category: 'jogos_pc' },
  pokemon: { key: 'pokemon', name: 'Pokémon', category: 'jogos_pc' },
  call_of_duty: { key: 'call_of_duty', name: 'Call of Duty', category: 'jogos_pc' },
  resident_evil: { key: 'resident_evil', name: 'Resident Evil', category: 'jogos_pc' },
  fnaf: { key: 'fnaf', name: 'FNAF', category: 'jogos_pc' },
  world_of_warcraft: { key: 'world_of_warcraft', name: 'World of Warcraft', category: 'jogos_pc' },
  dota_2: { key: 'dota_2', name: 'Dota 2', category: 'jogos_pc' },

  futebol: { key: 'futebol', name: 'Futebol', category: 'esportes' },
  nba: { key: 'nba', name: 'NBA', category: 'esportes' },
  f1: { key: 'f1', name: 'Fórmula 1', category: 'esportes' },
  ufc: { key: 'ufc', name: 'UFC', category: 'esportes' },

  funk: { key: 'funk', name: 'Funk', category: 'musica' },
  rap: { key: 'rap', name: 'Rap', category: 'musica' },
  kpop: { key: 'kpop', name: 'K-Pop', category: 'musica' },
  sertanejo: { key: 'sertanejo', name: 'Sertanejo', category: 'musica' },
  musica_internacional: { key: 'musica_internacional', name: 'Música Internacional', category: 'musica' },

  filmes: { key: 'filmes', name: 'Filmes', category: 'entretenimento' },
  series: { key: 'series', name: 'Séries', category: 'entretenimento' },
  marvel: { key: 'marvel', name: 'Marvel', category: 'entretenimento' },
  dc: { key: 'dc', name: 'DC', category: 'entretenimento' },

  naruto: { key: 'naruto', name: 'Naruto', category: 'anime' },
  one_piece: { key: 'one_piece', name: 'One Piece', category: 'anime' },
  dragon_ball: { key: 'dragon_ball', name: 'Dragon Ball', category: 'anime' },
  demon_slayer: { key: 'demon_slayer', name: 'Demon Slayer', category: 'anime' },
  jujutsu_kaisen: { key: 'jujutsu_kaisen', name: 'Jujutsu Kaisen', category: 'anime' },

  tiktok: { key: 'tiktok', name: 'TikTok', category: 'internet' },
  youtube: { key: 'youtube', name: 'YouTube', category: 'internet' },
  instagram: { key: 'instagram', name: 'Instagram', category: 'internet' },
  memes: { key: 'memes', name: 'Memes', category: 'internet' },

  curiosidades: { key: 'curiosidades', name: 'Curiosidades', category: 'trivia' },
  ciencia: { key: 'ciencia', name: 'Ciência', category: 'trivia' },
  historia: { key: 'historia', name: 'História', category: 'trivia' },
  geografia: { key: 'geografia', name: 'Geografia', category: 'trivia' }
};

let currentSocket = null;
let intervalTimer = null;
const activePolls = new Map();

/**
 * Normaliza o ID de grupo
 */
function normalizeGroupId(id) {
  if (!id) return '';
  return id.includes('@g.us') ? id : `${id}@g.us`;
}

/**
 * Carrega a configuração dos grupos
 */
export function getQuizGroupsData() {
  return loadJsonFileSafe(GROUPS_FILE, {});
}

/**
 * Salva a configuração dos grupos
 */
export function saveQuizGroupsData(data) {
  saveJsonFileSafe(GROUPS_FILE, data);
}

/**
 * Carrega o banco de pontuações dos usuários e normaliza chaves de JID
 */
export function getQuizScoresData() {
  const data = loadJsonFileSafe(SCORES_FILE, { users: {} });
  if (data && data.users) {
    const cleanedUsers = {};
    let modified = false;
    for (const [uJid, uData] of Object.entries(data.users)) {
      const cleanKey = normalizeJid(uJid);
      if (cleanKey !== uJid) {
        modified = true;
      }
      if (!cleanedUsers[cleanKey]) {
        cleanedUsers[cleanKey] = uData;
      } else {
        const target = cleanedUsers[cleanKey];
        target.totalPoints = Math.max(target.totalPoints || 0, uData.totalPoints || 0);
        target.correctCount = (target.correctCount || 0) + (uData.correctCount || 0);
        target.wrongCount = (target.wrongCount || 0) + (uData.wrongCount || 0);
        if (uData.name && (!target.name || target.name === 'Jogador')) target.name = uData.name;
        target.groups = { ...(target.groups || {}), ...(uData.groups || {}) };
        target.categories = { ...(target.categories || {}), ...(uData.categories || {}) };
      }
    }
    data.users = cleanedUsers;
    if (modified) {
      saveJsonFileSafe(SCORES_FILE, data);
    }
  }
  return data;
}

/**
 * Salva o banco de pontuações dos usuários
 */
export function saveQuizScoresData(data) {
  saveJsonFileSafe(SCORES_FILE, data);
}

/**
 * Define o socket ativo do WhatsApp
 */
export function setQuizSocket(sock) {
  currentSocket = sock;
}

/**
 * Normaliza o JID do votante ou bot (preserva @lid ou @s.whatsapp.net)
 */
function normalizeJid(jid) {
  if (!jid) return '';
  const isLid = jid.includes('@lid');
  const base = jid.split(':')[0].split('@')[0];
  return base + (isLid ? '@lid' : '@s.whatsapp.net');
}

/**
 * Tenta decodificar o voto da enquete testando combinações resilientes de JID do criador e do votante
 */
function safeDecryptPollVote(voteObj, pollId, pollEncKey, infoKey = null, pollCreationKey = null) {
  if (!voteObj || !voteObj.encPayload || !voteObj.encIv || !pollEncKey) return null;

  const rawCreatorJids = Array.from(new Set([
    normalizeJid(currentSocket?.user?.id),
    currentSocket?.user?.id,
    normalizeJid(currentSocket?.user?.jid),
    currentSocket?.user?.jid,
    normalizeJid(pollCreationKey?.participant),
    pollCreationKey?.participant,
    normalizeJid(pollCreationKey?.remoteJid),
    pollCreationKey?.remoteJid
  ].filter(Boolean)));

  const rawVoterJids = Array.from(new Set([
    normalizeJid(infoKey?.participant),
    infoKey?.participant,
    normalizeJid(infoKey?.remoteJid),
    infoKey?.remoteJid,
    normalizeJid(infoKey?.author),
    infoKey?.author
  ].filter(Boolean)));

  for (const creatorJid of rawCreatorJids) {
    for (const voterJid of rawVoterJids) {
      try {
        const decrypted = decryptPollVote(
          {
            encPayload: Buffer.isBuffer(voteObj.encPayload) ? voteObj.encPayload : Buffer.from(voteObj.encPayload),
            encIv: Buffer.isBuffer(voteObj.encIv) ? voteObj.encIv : Buffer.from(voteObj.encIv)
          },
          {
            pollCreatorJid: creatorJid,
            pollMsgId: pollId,
            pollEncKey: Buffer.isBuffer(pollEncKey) ? pollEncKey : Buffer.from(pollEncKey),
            voterJid: voterJid
          }
        );
        if (decrypted) {
          return decrypted;
        }
      } catch (err) {
        // Tenta a próxima combinação sem lançar erro
      }
    }
  }

  return null;
}

/**
 * Registra e decodifica o voto vindo do evento de pollUpdateMessage
 */
export function registerPollVote(pollUpdateMessage, infoKey = null) {
  if (!pollUpdateMessage || !pollUpdateMessage.pollCreationMessageKey) return;
  const pollId = pollUpdateMessage.pollCreationMessageKey.id;

  if (activePolls.has(pollId)) {
    const pollObj = activePolls.get(pollId);
    
    // Obter segredo para decodificação
    const pollMessage = pollObj.pollMessage;
    const pollEncKey = pollMessage?.messageContextInfo?.messageSecret;

    const voterJid = infoKey?.participant 
      ? normalizeJid(infoKey.participant) 
      : (infoKey?.remoteJid ? normalizeJid(infoKey.remoteJid) : '');

    let voteObj = pollUpdateMessage.vote;

    // Se estiver criptografado (encPayload + encIv), decodifica via safeDecryptPollVote!
    if (voteObj && voteObj.encPayload && voteObj.encIv && pollEncKey) {
      const decrypted = safeDecryptPollVote(
        voteObj,
        pollId,
        pollEncKey,
        infoKey,
        pollUpdateMessage.pollCreationMessageKey
      );
      if (decrypted) {
        voteObj = decrypted;
      }
    }

    const effectiveKey = infoKey || {
      remoteJid: pollObj.groupId,
      participant: voterJid,
      fromMe: false,
      id: pollId
    };

    // Substituir voto anterior do mesmo votante para contabilizar apenas a última escolha
    pollObj.pollUpdates = pollObj.pollUpdates.filter(u => {
      const existingVoter = u.pollUpdateMessageKey?.participant || u.pollUpdateMessageKey?.remoteJid;
      return normalizeJid(existingVoter) !== voterJid;
    });

    pollObj.pollUpdates.push({
      pollUpdateMessageKey: {
        ...effectiveKey,
        participant: voterJid
      },
      vote: voteObj
    });
  }
}

/**
 * Resolve e encerra a pergunta da enquete após 2 minutos
 */
export async function finishPoll(pollId, sockOverride = null) {
  if (!activePolls.has(pollId)) return;

  const sock = sockOverride || currentSocket;
  const pollData = activePolls.get(pollId);
  activePolls.delete(pollId);

  if (pollData.timeoutRef) {
    clearTimeout(pollData.timeoutRef);
  }

  if (!sock) return;

  const { groupId, pollMessage, pollUpdates, questionObj, topicName, difficulty } = pollData;

  // Passe de segurança: tentar decodificar votos pendentes em pollUpdates
  const pollEncKey = pollMessage?.messageContextInfo?.messageSecret;

  pollUpdates.forEach(update => {
    if (update.vote && update.vote.encPayload && update.vote.encIv && pollEncKey) {
      const decrypted = safeDecryptPollVote(
        update.vote,
        pollId,
        pollEncKey,
        update.pollUpdateMessageKey,
        null
      );
      if (decrypted) {
        update.vote = decrypted;
      }
    }
  });

  let aggregatedVotes = [];
  try {
    aggregatedVotes = getAggregateVotesInPollMessage({
      message: pollMessage,
      pollUpdates: pollUpdates
    });
  } catch (err) {
    console.error('❌ Erro ao calcular votos agregados da enquete:', err.message);
  }

  const correctLetter = questionObj.answer;
  const optionsMap = questionObj.options;

  const pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20);
  const pointsLoss = 5;

  const correctVoters = new Set();
  const wrongVoters = new Set();

  aggregatedVotes.forEach(opt => {
    const optionName = opt.name || '';
    const isCorrectOption = optionName.startsWith(`${correctLetter})`);
    
    if (Array.isArray(opt.voters)) {
      opt.voters.forEach(voterJid => {
        if (!voterJid) return;
        if (isCorrectOption) {
          correctVoters.add(voterJid);
        } else {
          wrongVoters.add(voterJid);
        }
      });
    }
  });

  wrongVoters.forEach(voter => {
    if (correctVoters.has(voter)) {
      wrongVoters.delete(voter);
    }
  });

  const scoresData = getQuizScoresData();
  const users = scoresData.users || {};

  correctVoters.forEach(voterJid => {
    if (!users[voterJid]) {
      users[voterJid] = { name: 'Jogador', totalPoints: 0, correctCount: 0, wrongCount: 0, groups: {}, categories: {} };
    }
    const u = users[voterJid];
    u.totalPoints = (u.totalPoints || 0) + pointsWin;
    u.correctCount = (u.correctCount || 0) + 1;

    if (!u.groups[groupId]) u.groups[groupId] = { points: 0, correctCount: 0, wrongCount: 0 };
    u.groups[groupId].points += pointsWin;
    u.groups[groupId].correctCount += 1;

    const cat = questionObj.game || 'geral';
    u.categories[cat] = (u.categories[cat] || 0) + pointsWin;
  });

  wrongVoters.forEach(voterJid => {
    if (!users[voterJid]) {
      users[voterJid] = { name: 'Jogador', totalPoints: 0, correctCount: 0, wrongCount: 0, groups: {}, categories: {} };
    }
    const u = users[voterJid];
    u.totalPoints = Math.max(0, (u.totalPoints || 0) - pointsLoss);
    u.wrongCount = (u.wrongCount || 0) + 1;

    if (!u.groups[groupId]) u.groups[groupId] = { points: 0, correctCount: 0, wrongCount: 0 };
    u.groups[groupId].points = Math.max(0, u.groups[groupId].points - pointsLoss);
    u.groups[groupId].wrongCount += 1;
  });

  scoresData.users = users;
  saveQuizScoresData(scoresData);

  const groupsData = getQuizGroupsData();
  const groupConfig = groupsData[groupId] || { currentDifficulty: 'facil' };
  let newDifficulty = groupConfig.currentDifficulty || 'facil';
  let diffNote = '';

  const correctCount = correctVoters.size;
  const wrongCount = wrongVoters.size;

  if (correctCount > wrongCount) {
    if (newDifficulty === 'facil') {
      newDifficulty = 'medio';
      diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *MÉDIO*! 🟡';
    } else if (newDifficulty === 'medio') {
      newDifficulty = 'dificil';
      diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *DIFÍCIL*! 🔴';
    } else {
      diffNote = '🔥 *Dificuldade Mantida no Nível MÁXIMO (DIFÍCIL)*! A maioria acertou!';
    }
  } else if (wrongCount > correctCount) {
    if (newDifficulty === 'dificil') {
      newDifficulty = 'medio';
      diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *MÉDIO*! 🟡';
    } else if (newDifficulty === 'medio') {
      newDifficulty = 'facil';
      diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *FÁCIL*! 🟢';
    } else {
      diffNote = '❄️ *Dificuldade Mantida no Nível FÁCIL*!';
    }
  } else {
    diffNote = '⚖️ *Dificuldade mantida!* Empate na votação.';
  }

  groupConfig.currentDifficulty = newDifficulty;
  groupConfig.totalQuestions = (groupConfig.totalQuestions || 0) + 1;
  groupConfig.totalCorrect = (groupConfig.totalCorrect || 0) + correctCount;
  groupConfig.totalWrong = (groupConfig.totalWrong || 0) + wrongCount;
  groupsData[groupId] = groupConfig;
  saveQuizGroupsData(groupsData);

  const mentions = [];
  let resultMsg = `🏁 *RESULTADO DO QUIZ GAME* 🏁\n`;
  resultMsg += `─────────────────────────────\n`;
  resultMsg += `📌 *Tópico:* ${topicName}\n`;
  resultMsg += `❓ *Pergunta:* ${questionObj.question}\n\n`;
  resultMsg += `✅ *Resposta Correta:* Opção ${correctLetter}) ${optionsMap[correctLetter]}\n`;
  resultMsg += `💡 *Explicação:* ${questionObj.explanation}\n`;
  resultMsg += `─────────────────────────────\n\n`;

  resultMsg += `🎯 *ACERTARAM (+${pointsWin} pts):*\n`;
  if (correctVoters.size === 0) {
    resultMsg += `  _Ninguém acertou esta pergunta._\n`;
  } else {
    Array.from(correctVoters).forEach(v => {
      const cleanJid = normalizeJid(v);
      const num = cleanJid.split('@')[0];
      const uName = users[cleanJid]?.name || users[v]?.name || 'Jogador';
      resultMsg += `  • @${num} (${uName}) ── +${pointsWin} pts\n`;
      mentions.push(cleanJid);
    });
  }

  resultMsg += `\n❌ *ERRARAM (-${pointsLoss} pts):*\n`;
  if (wrongVoters.size === 0) {
    resultMsg += `  _Ninguém errou!_\n`;
  } else {
    Array.from(wrongVoters).forEach(v => {
      const cleanJid = normalizeJid(v);
      const num = cleanJid.split('@')[0];
      const uName = users[cleanJid]?.name || users[v]?.name || 'Jogador';
      resultMsg += `  • @${num} (${uName}) ── -${pointsLoss} pts\n`;
      mentions.push(cleanJid);
    });
  }

  resultMsg += `\n─────────────────────────────\n`;
  resultMsg += `${diffNote}\n`;
  resultMsg += `⏱️ *Próximo Quiz automático em 15 minutos!*`;

  try {
    await sock.sendMessage(groupId, { text: resultMsg, mentions });
  } catch (err) {
    console.error(`❌ Erro ao enviar resultado do quiz para ${groupId}:`, err.message);
  }
}

/**
 * Spawna uma pergunta de enquete no grupo
 */
export async function spawnQuizQuestion(groupId, sockOverride = null, isManual = false) {
  const sock = sockOverride || currentSocket;
  if (!sock) return { success: false, reason: 'Socket do bot não disponível' };

  const normId = normalizeGroupId(groupId);
  const groupsData = getQuizGroupsData();
  const groupConfig = groupsData[normId] || { enabled: true, topic: 'sortido', currentDifficulty: 'facil' };

  let selectedTopicKey = groupConfig.topic || 'sortido';
  let resolvedKey = selectedTopicKey;

  const topicDef = TOPICS_MAP[selectedTopicKey];

  if (selectedTopicKey === 'sortido' || (topicDef && topicDef.isCategory)) {
    if (selectedTopicKey === 'sortido') {
      const allTopicKeys = Object.keys(TOPICS_MAP).filter(k => !TOPICS_MAP[k].isCategory);
      resolvedKey = allTopicKeys[Math.floor(Math.random() * allTopicKeys.length)];
    } else if (Array.isArray(topicDef.subKeys) && topicDef.subKeys.length > 0) {
      resolvedKey = topicDef.subKeys[Math.floor(Math.random() * topicDef.subKeys.length)];
    }
  }

  const difficulty = groupConfig.currentDifficulty || 'facil';
  groupConfig.usedQuestions = Array.isArray(groupConfig.usedQuestions) ? groupConfig.usedQuestions : [];

  // Callback para resetar apenas as perguntas do tópico quando 100% do acervo daquele tópico for exibido no grupo
  const handleResetTopic = (resetKey) => {
    groupConfig.usedQuestions = groupConfig.usedQuestions.filter(qId => typeof qId === 'string' && !qId.startsWith(`${resetKey}_`));
  };

  const questionObj = getRandomQuizQuestion(resolvedKey, difficulty, groupConfig.usedQuestions, handleResetTopic);

  if (!questionObj) {
    return { success: false, reason: `Não foram encontradas questões para o tópico '${resolvedKey}'.` };
  }

  // Registra a pergunta no histórico do grupo para garantir zero repetições até esgotar o acervo
  const qIdentifier = questionObj.id || questionObj.question;
  if (!groupConfig.usedQuestions.includes(qIdentifier)) {
    groupConfig.usedQuestions.push(qIdentifier);
  }

  const diffEmoji = difficulty === 'facil' ? '🟢 FÁCIL' : (difficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL');
  const pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20);

  const pollName = `🧠 QUIZ GAME • 🏆 ${questionObj.game}\n\n❓ ${questionObj.question}\n\n📊 Dificuldade: ${diffEmoji} (+${pointsWin} pts)\n⏱️ Responda na enquete em 2 Minutos!`;

  const values = [
    `A) ${questionObj.options.A}`,
    `B) ${questionObj.options.B}`,
    `C) ${questionObj.options.C}`,
    `D) ${questionObj.options.D}`
  ];

  try {
    const sentMsg = await sendPollMessage(sock, normId, {
      name: pollName,
      values: values,
      selectableCount: 1
    });

    const pollId = sentMsg.key.id;

    groupConfig.lastSpawn = Date.now();
    groupsData[normId] = groupConfig;
    saveQuizGroupsData(groupsData);

    const timeoutRef = setTimeout(() => {
      finishPoll(pollId, sock);
    }, 120000);

    activePolls.set(pollId, {
      groupId: normId,
      pollMessage: sentMsg.message,
      pollUpdates: [],
      questionObj,
      topicName: questionObj.game,
      difficulty,
      startTime: Date.now(),
      timeoutRef
    });

    return { success: true, pollId, game: questionObj.game, question: questionObj.question };
  } catch (err) {
    console.error(`❌ Erro ao enviar pergunta do Quiz no grupo ${normId}:`, err.message);
    return { success: false, reason: err.message };
  }
}

/**
 * Loop de spawn automático a cada 15 minutos
 */
export function startQuizSpawnInterval(sock) {
  setQuizSocket(sock);

  if (intervalTimer) {
    clearInterval(intervalTimer);
  }

  console.log('⏰ Sistema de Spawns Automáticos do Quiz ativado (Intervalo: 15min)...');

  intervalTimer = setInterval(async () => {
    if (!currentSocket) return;

    const groupsData = getQuizGroupsData();
    const now = Date.now();
    const FIFTEEN_MINUTES = 15 * 60 * 1000;

    for (const [gId, config] of Object.entries(groupsData)) {
      if (config.enabled) {
        const last = config.lastSpawn || 0;
        if (now - last >= FIFTEEN_MINUTES) {
          await spawnQuizQuestion(gId, currentSocket, false);
        }
      }
    }
  }, 60000);
}

/**
 * Ativa o Quiz em um grupo com um determinado tópico ou categoria
 */
export function setGroupQuizStatus(groupId, enabled, topicKey = 'sortido') {
  const normId = normalizeGroupId(groupId);
  const groupsData = getQuizGroupsData();

  if (!groupsData[normId]) {
    groupsData[normId] = { enabled: false, topic: 'sortido', currentDifficulty: 'facil', lastSpawn: 0 };
  }

  groupsData[normId].enabled = enabled;
  if (topicKey && TOPICS_MAP[topicKey]) {
    groupsData[normId].topic = topicKey;
  }
  if (enabled) {
    groupsData[normId].lastSpawn = Date.now();
  }

  saveQuizGroupsData(groupsData);
  return groupsData[normId];
}

/**
 * Atualiza o nome do usuário nas estatísticas
 */
export function updateUserQuizName(userJid, userName) {
  if (!userJid || !userName) return;
  const scoresData = getQuizScoresData();
  if (!scoresData.users[userJid]) {
    scoresData.users[userJid] = { name: userName, totalPoints: 0, correctCount: 0, wrongCount: 0, groups: {}, categories: {} };
  } else {
    scoresData.users[userJid].name = userName;
  }
  saveQuizScoresData(scoresData);
}
