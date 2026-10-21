/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE TÍTULOS E XP V2            ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
import { getDB } from './database.js';

// ═══════════════════════════════════════════════════
// RECOMPENSAS DE XP
// ═══════════════════════════════════════════════════
const XP_REWARDS = {
  CAPTURE:        50,
  CAPTURE_SHINY:  500,
  CAPTURE_LEGEND: 1000,
  BATTLE_WIN:     100,
  BATTLE_LOSS:    20,
  DAILY:          200,
  GYM_WIN:        300,
  RAID_WIN:       400,
  EVOLUTION:      150,
};

// ═══════════════════════════════════════════════════
// LISTA DE TÍTULOS
// ═══════════════════════════════════════════════════
const ALL_TITLES = [
  { id: 'novato',        name: 'Treinador Novato',       check: (t) => true },
  { id: 'cacador50',     name: 'Caçador de Pokémon',     check: (t) => (t.total_catches || 0) >= 50 },
  { id: 'mestre200',     name: 'Mestre das Pokébolas',   check: (t) => (t.total_catches || 0) >= 200 },
  { id: 'shiny10',       name: 'Colecionador de Shinies',check: (t) => (t.total_shinies || 0) >= 10 },
  { id: 'lendario5',     name: 'Lendário Caçador',       check: (t) => (t.total_legendaries || 0) >= 5 },
  { id: 'campeao',       name: 'Campeão da Liga',        check: (t) => Boolean(t.is_champion) },
  { id: 'nivel50',       name: 'Mestre Pokémon',         check: (t) => (t.level || 1) >= 50 },
  { id: 'pvp100',        name: 'Rei do PvP',             check: (t) => (t.pvp_wins || 0) >= 100 },
  { id: 'elo2000',       name: 'Mestre ELO',             check: (t) => (t.elo || 1000) >= 2000 },
  { id: 'pokedex100',    name: 'Explorador Pokédex',     check: (t) => (t.pokedex_count || 0) >= 100 },
  { id: 'pokedex500',    name: 'Enciclopédia Viva',      check: (t) => (t.pokedex_count || 0) >= 500 },
  { id: 'streak30',      name: 'Treinador Dedicado',     check: (t) => (t.streak_count || 0) >= 30 },
  { id: 'nivel100',      name: 'Lenda Suprema',          check: (t) => (t.level || 1) >= 100 },
];

/**
 * Verifica e concede títulos desbloqueados
 */
function checkAndGrantTitles(userId) {
  const db = getDB();
  const trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(userId);
  if (!trainer) return [];

  let titlesUnlocked;
  try { titlesUnlocked = JSON.parse(trainer.titles_unlocked || '[]'); } catch { titlesUnlocked = []; }

  const newTitles = [];
  for (const title of ALL_TITLES) {
    if (!titlesUnlocked.includes(title.name) && title.check(trainer)) {
      titlesUnlocked.push(title.name);
      newTitles.push(title.name);
    }
  }

  if (newTitles.length > 0) {
    db.prepare('UPDATE trainers SET titles_unlocked = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(titlesUnlocked), Date.now(), userId);
  }

  return newTitles;
}

/**
 * Define o título ativo do treinador
 */
function setActiveTitle(userId, titleName) {
  const db = getDB();
  const trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(userId);
  if (!trainer) return false;

  let titlesUnlocked;
  try { titlesUnlocked = JSON.parse(trainer.titles_unlocked || '[]'); } catch { titlesUnlocked = []; }

  if (!titlesUnlocked.includes(titleName) && titleName !== 'Treinador Novato') return false;

  db.prepare('UPDATE trainers SET title = ?, updated_at = ? WHERE id = ?')
    .run(titleName, Date.now(), userId);
  return true;
}

/**
 * Obtém os títulos de um treinador
 */
function getTrainerTitles(userId) {
  const db = getDB();
  const trainer = db.prepare('SELECT titles_unlocked, title FROM trainers WHERE id = ?').get(userId);
  if (!trainer) return { current: 'Treinador Novato', unlocked: [] };
  let unlocked;
  try { unlocked = JSON.parse(trainer.titles_unlocked || '[]'); } catch { unlocked = []; }
  return { current: trainer.title || 'Treinador Novato', unlocked };
}

/**
 * Adiciona XP ao treinador e verifica level up + títulos
 */
function addTrainerXp(userId, amount, reason = '') {
  const db = getDB();
  const trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(userId);
  if (!trainer) return null;

  const newExp = (trainer.exp || 0) + amount;
  const newLevel = Math.min(1000, Math.floor(1 + Math.sqrt(newExp / 50)));
  const leveledUp = newLevel > (trainer.level || 1);

  db.prepare('UPDATE trainers SET exp = ?, level = ?, updated_at = ? WHERE id = ?')
    .run(newExp, newLevel, Date.now(), userId);

  // Verificar novos títulos
  const newTitles = checkAndGrantTitles(userId);

  return { leveledUp, oldLevel: trainer.level, newLevel, newExp, newTitles };
}

export { XP_REWARDS, ALL_TITLES, checkAndGrantTitles, setActiveTitle, getTrainerTitles, addTrainerXp };
