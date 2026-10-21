import path from 'path';
import { fileURLToPath } from 'url';
import { loadJsonFileSafe } from './helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const QUIZ_DIR = path.join(__dirname, '..', '..', 'database', 'quiz');
const INDEX_FILE = path.join(QUIZ_DIR, 'index.json');

/**
 * Carrega a lista indexada de jogos disponíveis no quiz
 */
export function getQuizGamesIndex() {
  return loadJsonFileSafe(INDEX_FILE, { games: [] });
}

/**
 * Carrega o banco de questões de um jogo específico
 * @param {string} gameKey 
 */
export function loadGameQuizData(gameKey) {
  const filePath = path.join(QUIZ_DIR, `${gameKey}.json`);
  return loadJsonFileSafe(filePath, null);
}

/**
 * Obtém uma questão aleatória filtrada por jogo, dificuldade opcional e histórico de perguntas já usadas
 * @param {string} gameKey 
 * @param {'facil'|'medio'|'dificil'} [difficulty] 
 * @param {Array<string>|Set<string>} [usedQuestions] Histórico de perguntas já exibidas para evitar repetição
 * @param {Function} [onResetUsed] Callback acionado quando todas as perguntas do tópico foram exibidas
 */
export function getRandomQuizQuestion(gameKey, difficulty = null, usedQuestions = [], onResetUsed = null) {
  const gameData = loadGameQuizData(gameKey);
  if (!gameData || !Array.isArray(gameData.questions) || gameData.questions.length === 0) {
    return null;
  }

  const allQuestions = gameData.questions;
  const usedSet = new Set(Array.isArray(usedQuestions) ? usedQuestions : Array.from(usedQuestions || []));

  // 1. Filtrar todas as perguntas do tópico que ainda NÃO foram exibidas para este grupo
  let unusedPool = allQuestions.filter(q => !usedSet.has(q.id) && !usedSet.has(q.question));

  // 2. Se TODAS as perguntas deste tópico já foram exibidas, reseta o histórico do tópico ("voltando novamente")
  if (unusedPool.length === 0) {
    if (typeof onResetUsed === 'function') {
      onResetUsed(gameKey);
    }
    unusedPool = allQuestions;
  }

  // 3. Tentar filtrar pela dificuldade desejada entre as perguntas não usadas
  let pool = unusedPool;
  if (difficulty && ['facil', 'medio', 'dificil'].includes(difficulty)) {
    const diffFiltered = unusedPool.filter(q => q.difficulty === difficulty);
    if (diffFiltered.length > 0) {
      pool = diffFiltered;
    }
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

