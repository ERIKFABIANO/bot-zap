/**
 * Trocas diretas de Pokémon.
 *
 * O estado fica no SQLite para que uma proposta sobreviva a reinícios e a
 * confirmação seja atômica. Pokémon envolvidos nunca saem da conta até o
 * destinatário aceitar a proposta.
 */
import { getDB } from './database.js';

const TRADE_TTL_MS = 10 * 60 * 1000;

function getEligiblePokemon(db, ownerId, pokemonId) {
  const pokemon = db.prepare('SELECT * FROM pokemon WHERE id = ? AND owner_id = ?').get(pokemonId, ownerId);
  if (!pokemon) return { error: '❌ Este Pokémon não pertence ao treinador informado.' };
  if (pokemon.is_favorite) return { error: '❌ Pokémon favoritados não podem ser oferecidos em troca. Remova dos favoritos primeiro.' };
  const listed = db.prepare('SELECT 1 FROM market_listings WHERE pokemon_id = ? AND status = ?').get(pokemon.id, 'active');
  if (listed) return { error: '❌ Este Pokémon está anunciado no mercado e não pode ser trocado agora.' };
  const pet = db.prepare('SELECT 1 FROM pokemon_pets WHERE pokemon_id = ?').get(pokemon.id);
  if (pet) return { error: '❌ Este Pokémon está equipado como PokéPet. Desequipe-o antes de trocar.' };
  return { pokemon };
}

export function createTradeProposal(proposerId, recipientId, groupId, proposerPokemonId, recipientPokemonId) {
  const db = getDB();
  const own = getEligiblePokemon(db, proposerId, proposerPokemonId);
  if (own.error) return { success: false, message: own.error };
  const target = getEligiblePokemon(db, recipientId, recipientPokemonId);
  if (target.error) return { success: false, message: target.error };
  if (own.pokemon.id === target.pokemon.id) return { success: false, message: '❌ Escolha dois Pokémon diferentes para a troca.' };

  const now = Date.now();
  const expiresAt = now + TRADE_TTL_MS;
  const trade = db.transaction(() => {
    db.prepare(`UPDATE trade_sessions SET status = 'cancelled', updated_at = ?
      WHERE status = 'pending' AND (proposer_id = ? OR recipient_id = ?)`).run(now, proposerId, proposerId);
    const result = db.prepare(`INSERT INTO trade_sessions
      (group_id, proposer_id, recipient_id, proposer_pokemon_id, recipient_pokemon_id, status, expires_at, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?)`)
      .run(groupId, proposerId, recipientId, own.pokemon.id, target.pokemon.id, expiresAt, now, now);
    return db.prepare('SELECT * FROM trade_sessions WHERE id = ?').get(result.lastInsertRowid);
  })();
  return { success: true, trade, proposerPokemon: own.pokemon, recipientPokemon: target.pokemon };
}

export function acceptTrade(tradeId, recipientId, groupId) {
  const db = getDB();
  const now = Date.now();
  try {
    return db.transaction(() => {
      const trade = db.prepare('SELECT * FROM trade_sessions WHERE id = ?').get(tradeId);
      if (!trade || trade.group_id !== groupId) return { success: false, message: '❌ Proposta de troca não encontrada neste grupo.' };
      if (trade.recipient_id !== recipientId) return { success: false, message: '❌ Apenas o treinador marcado pode aceitar esta troca.' };
      if (trade.status !== 'pending') return { success: false, message: '❌ Esta proposta já foi encerrada.' };
      if (trade.expires_at <= now) {
        db.prepare("UPDATE trade_sessions SET status = 'expired', updated_at = ? WHERE id = ?").run(now, trade.id);
        return { success: false, message: '⌛ Esta proposta expirou. Crie uma nova troca.' };
      }

      const offered = getEligiblePokemon(db, trade.proposer_id, trade.proposer_pokemon_id);
      const requested = getEligiblePokemon(db, trade.recipient_id, trade.recipient_pokemon_id);
      if (offered.error || requested.error) {
        db.prepare("UPDATE trade_sessions SET status = 'cancelled', updated_at = ? WHERE id = ?").run(now, trade.id);
        return { success: false, message: offered.error || requested.error || '❌ Um dos Pokémon não está mais disponível.' };
      }

      db.prepare(`UPDATE pokemon
        SET owner_id = ?, original_trainer = COALESCE(original_trainer, ?), in_party = 0, party_slot = -1, in_box = 1, times_traded = times_traded + 1
        WHERE id = ? AND owner_id = ?`).run(trade.recipient_id, trade.proposer_id, offered.pokemon.id, trade.proposer_id);
      db.prepare(`UPDATE pokemon
        SET owner_id = ?, original_trainer = COALESCE(original_trainer, ?), in_party = 0, party_slot = -1, in_box = 1, times_traded = times_traded + 1
        WHERE id = ? AND owner_id = ?`).run(trade.proposer_id, trade.recipient_id, requested.pokemon.id, trade.recipient_id);
      db.prepare("UPDATE trade_sessions SET status = 'accepted', accepted_at = ?, updated_at = ? WHERE id = ?")
        .run(now, now, trade.id);
      return { success: true, trade, proposerPokemon: offered.pokemon, recipientPokemon: requested.pokemon };
    })();
  } catch (error) {
    console.error('[PokemonTrade] Falha ao aceitar troca:', error);
    return { success: false, message: '⚠️ Não foi possível concluir a troca agora. Nenhum Pokémon foi movido.' };
  }
}

export function cancelTrade(tradeId, requesterId, groupId) {
  const db = getDB();
  const trade = db.prepare('SELECT * FROM trade_sessions WHERE id = ? AND group_id = ?').get(tradeId, groupId);
  if (!trade) return { success: false, message: '❌ Proposta de troca não encontrada neste grupo.' };
  if (trade.proposer_id !== requesterId && trade.recipient_id !== requesterId) return { success: false, message: '❌ Você não participa desta troca.' };
  if (trade.status !== 'pending') return { success: false, message: '❌ Esta proposta já foi encerrada.' };
  db.prepare("UPDATE trade_sessions SET status = 'cancelled', updated_at = ? WHERE id = ?").run(Date.now(), trade.id);
  return { success: true, trade };
}

export { TRADE_TTL_MS };
