import { getDB } from '../funcs/pokemon/core/database.js';

let isTableInitialized = false;

export function initBotMessageTrackerTable() {
  if (isTableInitialized) return;
  try {
    const db = getDB();
    db.exec(`
      CREATE TABLE IF NOT EXISTS bot_sent_messages (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL,
        timestamp INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_bot_sent_messages_group_time ON bot_sent_messages(group_id, timestamp);
    `);
    isTableInitialized = true;
  } catch (e) {
    console.error('❌ Erro ao inicializar tabela bot_sent_messages:', e.message);
  }
}

export function recordBotMessage(groupId, messageId, timestamp = Date.now()) {
  if (!groupId || !messageId) return;
  try {
    initBotMessageTrackerTable();
    const db = getDB();
    const stmt = db.prepare('INSERT OR IGNORE INTO bot_sent_messages (id, group_id, timestamp) VALUES (?, ?, ?)');
    stmt.run(String(messageId), String(groupId), Number(timestamp));
  } catch (e) {
    // Silencioso
  }
}

export function getBotMessagesInLastMinutes(groupId, minutes) {
  try {
    initBotMessageTrackerTable();
    const db = getDB();
    const cutoff = Date.now() - (minutes * 60 * 1000);
    const rows = db.prepare('SELECT id, timestamp FROM bot_sent_messages WHERE group_id = ? AND timestamp >= ? ORDER BY timestamp DESC').all(String(groupId), cutoff);
    return rows;
  } catch (e) {
    console.error('❌ Erro ao buscar mensagens do bot:', e.message);
    return [];
  }
}

export function removeBotMessageRecord(messageId) {
  try {
    initBotMessageTrackerTable();
    const db = getDB();
    db.prepare('DELETE FROM bot_sent_messages WHERE id = ?').run(String(messageId));
  } catch (e) {}
}

export function removeBotMessageRecordsBatch(messageIds) {
  if (!Array.isArray(messageIds) || messageIds.length === 0) return;
  try {
    initBotMessageTrackerTable();
    const db = getDB();
    // Exclusão em lotes de no máximo 500 parâmetros para evitar limite do SQLite
    for (let i = 0; i < messageIds.length; i += 500) {
      const chunk = messageIds.slice(i, i + 500);
      const placeholders = chunk.map(() => '?').join(',');
      db.prepare(`DELETE FROM bot_sent_messages WHERE id IN (${placeholders})`).run(...chunk.map(String));
    }
  } catch (e) {}
}

export function cleanOldBotMessages(hours = 24) {
  try {
    initBotMessageTrackerTable();
    const db = getDB();
    const cutoff = Date.now() - (hours * 60 * 60 * 1000);
    db.prepare('DELETE FROM bot_sent_messages WHERE timestamp < ?').run(cutoff);
  } catch (e) {}
}
