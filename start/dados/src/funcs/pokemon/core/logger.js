/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE LOGS                      ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from './database.js';

const LOG_TYPES = {
  CAPTURE: 'capture',
  TRADE: 'trade',
  PVP: 'pvp',
  ECONOMY: 'economy',
  RAID: 'raid',
  EVOLUTION: 'evolution',
  SPAWN: 'spawn',
  BATTLE: 'battle',
  ERROR: 'error',
  ADMIN: 'admin'
};

/**
 * Adiciona um log ao banco de dados
 */
function addLog(type, data = {}, groupId = null, userId = null) {
  try {
    const db = getDB();
    db.prepare('INSERT INTO pokemon_logs (type, group_id, user_id, data) VALUES (?, ?, ?, ?)')
      .run(type, groupId, userId, JSON.stringify(data));
  } catch (err) {
    console.error(`[Pokémon Logger] Erro ao salvar log: ${err.message}`);
  }
}

/**
 * Obtém logs recentes por tipo
 */
function getLogs(type, limit = 50, groupId = null) {
  const db = getDB();
  if (groupId) {
    return db.prepare('SELECT * FROM pokemon_logs WHERE type = ? AND group_id = ? ORDER BY created_at DESC LIMIT ?')
      .all(type, groupId, limit);
  }
  return db.prepare('SELECT * FROM pokemon_logs WHERE type = ? ORDER BY created_at DESC LIMIT ?')
    .all(type, limit);
}

/**
 * Limpa logs antigos (mais de 30 dias)
 */
function cleanOldLogs() {
  const db = getDB();
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const result = db.prepare('DELETE FROM pokemon_logs WHERE created_at < ?').run(cutoff);
  return result.changes;
}

export { addLog, getLogs, cleanOldLogs, LOG_TYPES };
