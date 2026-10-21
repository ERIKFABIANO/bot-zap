/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE ELO RANQUEADO V2           ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
import { getDB } from './database.js';

// ═══════════════════════════════════════════════════
// DIVISÕES ELO
// ═══════════════════════════════════════════════════
const ELO_DIVISIONS = [
  { name: 'Bronze',    min: 0,    max: 1199, emoji: '🥉' },
  { name: 'Prata',     min: 1200, max: 1399, emoji: '🥈' },
  { name: 'Ouro',      min: 1400, max: 1599, emoji: '🥇' },
  { name: 'Platina',   min: 1600, max: 1799, emoji: '💎' },
  { name: 'Diamante',  min: 1800, max: 1999, emoji: '💠' },
  { name: 'Mestre',    min: 2000, max: 2199, emoji: '🏆' },
  { name: 'GrandMestre', min: 2200, max: 2499, emoji: '👑' },
  { name: 'Lendário',  min: 2500, max: 9999, emoji: '⭐' },
];

/**
 * Retorna a divisão ELO de um jogador
 */
function getEloDivision(elo) {
  for (const div of ELO_DIVISIONS) {
    if (elo >= div.min && elo <= div.max) return div;
  }
  return ELO_DIVISIONS[0];
}

/**
 * Calcula a mudança de ELO após uma batalha (fórmula K-factor)
 */
function calculateEloChange(winnerElo, loserElo, kFactor = 32) {
  const expectedWin = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  const expectedLoss = 1 - expectedWin;
  const winnerChange = Math.round(kFactor * (1 - expectedWin));
  const loserChange = Math.round(kFactor * (0 - expectedLoss));
  return { winnerChange, loserChange };
}

/**
 * Atualiza o ELO após uma batalha PvP
 */
function updateEloAfterBattle(winnerId, loserId) {
  const db = getDB();
  const winner = db.prepare('SELECT * FROM trainers WHERE id = ?').get(winnerId);
  const loser = db.prepare('SELECT * FROM trainers WHERE id = ?').get(loserId);
  if (!winner || !loser) return null;

  const winnerElo = winner.elo || 1000;
  const loserElo = loser.elo || 1000;
  const { winnerChange, loserChange } = calculateEloChange(winnerElo, loserElo);

  const newWinnerElo = Math.max(0, winnerElo + winnerChange);
  const newLoserElo = Math.max(0, loserElo + loserChange);

  const winnerDiv = getEloDivision(newWinnerElo);
  const loserDiv = getEloDivision(newLoserElo);

  db.prepare(`UPDATE trainers SET
    elo = ?, elo_division = ?, elo_peak = MAX(elo_peak, ?),
    pvp_wins = pvp_wins + 1, pvp_rating = pvp_rating + ?,
    ranked_wins = ranked_wins + 1, ranked_season_points = ranked_season_points + ?,
    updated_at = ? WHERE id = ?`).run(
    newWinnerElo, winnerDiv.name, newWinnerElo,
    winnerChange, winnerChange,
    Date.now(), winnerId
  );

  db.prepare(`UPDATE trainers SET
    elo = ?, elo_division = ?,
    pvp_losses = pvp_losses + 1, pvp_rating = pvp_rating + ?,
    ranked_losses = ranked_losses + 1,
    updated_at = ? WHERE id = ?`).run(
    newLoserElo, loserDiv.name,
    loserChange,
    Date.now(), loserId
  );

  return {
    winner: { id: winnerId, oldElo: winnerElo, newElo: newWinnerElo, change: winnerChange, division: winnerDiv },
    loser: { id: loserId, oldElo: loserElo, newElo: newLoserElo, change: loserChange, division: loserDiv }
  };
}

/**
 * Formata o ranking global de ELO
 */
function formatGlobalRanking(limit = 10) {
  const db = getDB();
  const top = db.prepare('SELECT * FROM trainers ORDER BY elo DESC LIMIT ?').all(limit);
  const medals = ['🥇','🥈','🥉','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟'];
  let text = `🏆 *RANKING GLOBAL ELO*\n\n`;
  top.forEach((t, i) => {
    const div = getEloDivision(t.elo || 1000);
    const name = t.name || t.id.split('@')[0];
    text += `${medals[i] || `${i+1}.`} ${div.emoji} *${name}*\n   ELO: ${t.elo || 1000} (${div.name})\n`;
  });
  return text;
}

/**
 * Reseta a temporada ranqueada
 */
function resetRankedSeason(newSeason) {
  const db = getDB();
  db.prepare(`UPDATE trainers SET
    ranked_wins = 0, ranked_losses = 0, ranked_season_points = 0,
    pvp_season = ?, updated_at = ?`).run(newSeason, Date.now());
  console.log(`[ELO] Temporada ${newSeason} iniciada!`);
}

export { getEloDivision, calculateEloChange, updateEloAfterBattle, formatGlobalRanking, resetRankedSeason, ELO_DIVISIONS };
