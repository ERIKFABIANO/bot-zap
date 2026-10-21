/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - SISTEMA DE CLÃS                      ║
 * ║  Clãs com guerra, cofre e ranking                               ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getOrCreateTrainer, updateTrainer, addCoins, removeCoins } from '../core/trainer.js';
import { addLog, LOG_TYPES } from '../core/logger.js';
import crypto from 'crypto';

const MAX_CLAN_MEMBERS = 30;
const CLAN_CREATION_COST = 5000;

/**
 * Cria um novo clã
 */
function createClan(leaderId, groupId, name, emblem = '⚔️') {
  const db = getDB();

  // Verificar se já está em um clã
  const trainer = getOrCreateTrainer(leaderId, groupId);
  if (trainer.clan_id) return { success: false, message: '❌ Você já está em um clã! Saia primeiro.' };

  // Verificar se o nome já existe
  const existing = db.prepare('SELECT id FROM clans WHERE name = ?').get(name);
  if (existing) return { success: false, message: '❌ Já existe um clã com este nome!' };

  // Cobrar custo de criação
  if (!removeCoins(leaderId, groupId, CLAN_CREATION_COST)) {
    return { success: false, message: `❌ Você precisa de *${CLAN_CREATION_COST} PokéCoins* para criar um clã!` };
  }

  const clanId = crypto.randomBytes(4).toString('hex');

  db.prepare(`
    INSERT INTO clans (id, name, leader_id, members, emblem, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(clanId, name, leaderId, JSON.stringify([{ userId: leaderId, role: 'leader', joined_at: Date.now() }]), emblem, Date.now());

  // Atualizar clan_id do líder
  db.prepare('UPDATE trainers SET clan_id = ?, updated_at = ? WHERE id = ?')
    .run(clanId, Date.now(), leaderId);

  return {
    success: true, clanId,
    message: `🎉 Clã *${name}* ${emblem} criado com sucesso!\n🆔 ID: \`${clanId}\`\n\nConvide membros com *!clan convidar @user*`
  };
}

/**
 * Entra em um clã
 */
function joinClan(userId, groupId, clanId) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);

  if (trainer.clan_id) return { success: false, message: '❌ Você já está em um clã! Saia primeiro.' };

  const clan = db.prepare('SELECT * FROM clans WHERE id = ?').get(clanId);
  if (!clan) return { success: false, message: '❌ Clã não encontrado!' };

  const members = JSON.parse(clan.members || '[]');
  if (members.length >= MAX_CLAN_MEMBERS) return { success: false, message: '❌ Este clã está cheio!' };
  if (members.some(m => m.userId === userId)) return { success: false, message: '❌ Você já está neste clã!' };

  members.push({ userId, role: 'member', joined_at: Date.now() });
  db.prepare('UPDATE clans SET members = ? WHERE id = ?').run(JSON.stringify(members), clanId);
  db.prepare('UPDATE trainers SET clan_id = ?, updated_at = ? WHERE id = ?')
    .run(clanId, Date.now(), userId);

  return {
    success: true,
    message: `✅ Você entrou no clã *${clan.name}* ${clan.emblem}!\n👥 Membros: ${members.length}/${MAX_CLAN_MEMBERS}`
  };
}

/**
 * Sai de um clã
 */
function leaveClan(userId, groupId) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  if (!trainer.clan_id) return { success: false, message: '❌ Você não está em nenhum clã!' };

  const clan = db.prepare('SELECT * FROM clans WHERE id = ?').get(trainer.clan_id);
  if (!clan) {
    db.prepare('UPDATE trainers SET clan_id = NULL WHERE id = ?').run(userId);
    return { success: true, message: '✅ Você saiu do clã.' };
  }

  // Líder não pode sair (deve transferir liderança ou dissolver)
  if (clan.leader_id === userId) {
    return { success: false, message: '❌ Você é o líder! Transfira a liderança antes de sair ou dissolva o clã.' };
  }

  const members = JSON.parse(clan.members || '[]').filter(m => m.userId !== userId);
  db.prepare('UPDATE clans SET members = ? WHERE id = ?').run(JSON.stringify(members), clan.id);
  db.prepare('UPDATE trainers SET clan_id = NULL, updated_at = ? WHERE id = ?')
    .run(Date.now(), userId);

  return { success: true, message: `✅ Você saiu do clã *${clan.name}*!` };
}

/**
 * Obtém informações de um clã
 */
function getClanInfo(clanId) {
  const db = getDB();
  const clan = db.prepare('SELECT * FROM clans WHERE id = ?').get(clanId);
  if (!clan) return null;
  return {
    ...clan,
    members: JSON.parse(clan.members || '[]'),
    vault: JSON.parse(clan.vault || '{}')
  };
}

/**
 * Obtém o clã de um usuário
 */
function getUserClan(userId, groupId) {
  const db = getDB();
  const trainer = getOrCreateTrainer(userId, groupId);
  if (!trainer.clan_id) return null;
  return getClanInfo(trainer.clan_id);
}

/**
 * Declara guerra a outro clã
 */
function declareWar(attackerClanId, defenderClanId) {
  const db = getDB();
  const attackerClan = db.prepare('SELECT * FROM clans WHERE id = ?').get(attackerClanId);
  const defenderClan = db.prepare('SELECT * FROM clans WHERE id = ?').get(defenderClanId);

  if (!attackerClan || !defenderClan) return { success: false, message: '❌ Clã não encontrado!' };
  if (attackerClan.war_status !== 'none') return { success: false, message: '❌ Seu clã já está em guerra!' };
  if (defenderClan.war_status !== 'none') return { success: false, message: '❌ O clã alvo já está em guerra!' };

  db.prepare('UPDATE clans SET war_target = ?, war_status = ? WHERE id = ?').run(defenderClanId, 'war', attackerClanId);
  db.prepare('UPDATE clans SET war_target = ?, war_status = ? WHERE id = ?').run(attackerClanId, 'war', defenderClanId);

  return {
    success: true,
    message: `⚔️ *GUERRA DE CLÃS DECLARADA!*\n\n🔴 *${attackerClan.name}* vs 🔵 *${defenderClan.name}*\n\nA guerra dura 24 horas! O clã com mais vitórias PvP vence!`
  };
}

/**
 * Ranking de clãs
 */
function getClanRanking(limit = 10) {
  const db = getDB();
  return db.prepare('SELECT * FROM clans ORDER BY wins DESC, level DESC LIMIT ?').all(limit).map(c => ({
    ...c, members: JSON.parse(c.members || '[]')
  }));
}

/**
 * Formata informações do clã para exibição
 */
function formatClanInfo(clan) {
  const memberCount = clan.members?.length || 0;
  return `${clan.emblem} *${clan.name}*
🆔 ID: \`${clan.id}\`
👑 Líder: @${clan.leader_id?.split('@')[0]}
👥 Membros: ${memberCount}/${MAX_CLAN_MEMBERS}
⭐ Nível: ${clan.level} | XP: ${clan.exp}
⚔️ Vitórias: ${clan.wins} | Derrotas: ${clan.losses}
💰 Cofre: ${clan.coins} PokéCoins`;
}

export {
  MAX_CLAN_MEMBERS, CLAN_CREATION_COST,
  createClan, joinClan, leaveClan, getClanInfo, getUserClan,
  declareWar, getClanRanking, formatClanInfo
};
