// Fronteira do domínio de quiz e enquetes.
export { default as menuQuiz } from '../../menus/menuQuiz.js';
export { default as menuQuizDono } from '../../menus/menuQuizDono.js';
export {
  TOPICS_MAP,
  spawnQuizQuestion,
  setGroupQuizStatus,
  getQuizGroupsData,
  saveQuizGroupsData,
  getQuizScoresData,
  saveQuizScoresData,
  updateUserQuizName,
  registerPollVote
} from '../../utils/quizGameManager.js';
export { sendPollMessage } from '../../utils/pollHelper.js';
