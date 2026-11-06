/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - MERCADO GLOBAL DE JOGADORES          ║
 * ║  Compra, venda, leilão e troca de Pokémon e itens              ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { getDB } from '../core/database.js';
import { getOrCreateTrainer, removeCoins, addCoins, getPokemonById, updatePokemon } from '../core/trainer.js';
import { formatPokemonName, RARITY_EMOJI } from '../core/pokeapi.js';
import { addLog, LOG_TYPES } from '../core/logger.js';

const MAX_LISTINGS_PER_USER = 10;
// O vendedor recebe o valor integral da venda: não há taxa nem desconto no mercado.
const MARKET_TAX = 0;
const MARKET_PAGE_SIZE = 8;

/**
 * Lista um Pokémon no mercado
 */
function listPokemon(sellerId, groupId, pokemonId, price, isAuction = false, auctionHours = 24) {
  const db = getDB();

  // Verificar se o Pokémon pertence ao vendedor
  const pokemon = getPokemonById(pokemonId);
  if (!pokemon || pokemon.owner_id !== sellerId) {
    return { success: false, message: '❌ Pokémon não encontrado ou não pertence a você!' };
  }

  // Verificar se o Pokémon já possui um anúncio ativo no mercado
  const alreadyListed = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE pokemon_id = ? AND status = ?')
    .get(pokemonId, 'active').c > 0;
  if (alreadyListed) {
    return { success: false, message: '❌ Este Pokémon já possui um anúncio ativo no mercado!' };
  }

  if (pokemon.is_favorite) {
    return { success: false, message: '❌ Você não pode vender um Pokémon favorito!' };
  }

  // Verificar limite de anúncios
  const activeListings = db.prepare('SELECT COUNT(*) as c FROM market_listings WHERE seller_id = ? AND status = ?')
    .get(sellerId, 'active').c;
  if (activeListings >= MAX_LISTINGS_PER_USER) {
    return { success: false, message: `❌ Você já tem ${MAX_LISTINGS_PER_USER} anúncios ativos!` };
  }

  if (!Number.isSafeInteger(price) || price <= 0) {
    return { success: false, message: '❌ Informe um preço válido (número inteiro positivo).' };
  }

  // Verificar preço mínimo
  const minPrice = getMinPrice(pokemon.rarity);
  if (price < minPrice) {
    return { success: false, message: `❌ Preço mínimo para ${pokemon.rarity}: *${minPrice} PokéCoins*!` };
  }

  const auctionEnd = isAuction ? Date.now() + auctionHours * 60 * 60 * 1000 : null;

  const result = db.prepare(`
    INSERT INTO market_listings (seller_id, type, pokemon_id, price, is_auction, auction_end, description, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    sellerId, 'pokemon', pokemonId, price,
    isAuction ? 1 : 0, auctionEnd,
    `${formatPokemonName(pokemon.species_name)} Nv.${pokemon.level} ${pokemon.is_shiny ? '✨' : ''}`,
    'active'
  );

  // Marcar Pokémon como listado
  updatePokemon(pokemonId, { in_party: 0, in_box: 0 });

  addLog(LOG_TYPES.ECONOMY, { type: 'list', pokemonId, price, isAuction }, groupId, sellerId);

  return {
    success: true,
    listingId: result.lastInsertRowid,
    message: `✅ *${formatPokemonName(pokemon.species_name)}* listado no mercado!\n🆔 ID: ${result.lastInsertRowid}\n💰 Preço: *${price.toLocaleString()} PokéCoins*${isAuction ? `\n⏱️ Leilão: ${auctionHours}h` : ''}`
  };
}

/**
 * Compra um Pokémon do mercado
 */
async function buyPokemon(buyerId, groupId, listingId) {
  const db = getDB();
  const listing = db.prepare('SELECT * FROM market_listings WHERE id = ? AND status = ?')
    .get(listingId, 'active');

  if (!listing) return { success: false, message: '❌ Anúncio não encontrado!' };
  if (listing.seller_id === buyerId) return { success: false, message: '❌ Você não pode comprar seu próprio Pokémon!' };
  if (listing.is_auction) return { success: false, message: '❌ Este é um leilão! Use *!bid* para dar um lance.' };

  const price = listing.price;
  const sellerReceives = price - Math.floor(price * MARKET_TAX);

  // Verificar se tem dinheiro
  if (!removeCoins(buyerId, groupId, price)) {
    return { success: false, message: `❌ Você não tem *${price.toLocaleString()} PokéCoins*!` };
  }

  // Transferir Pokémon
  const pokemon = getPokemonById(listing.pokemon_id);
  if (!pokemon) {
    addCoins(buyerId, groupId, price); // Reembolso
    return { success: false, message: '❌ Pokémon não encontrado! Reembolso efetuado.' };
  }

  db.prepare('UPDATE pokemon SET owner_id = ?, in_box = 1, times_traded = times_traded + 1 WHERE id = ?')
    .run(buyerId, listing.pokemon_id);

  // Pagar vendedor
  addCoins(listing.seller_id, groupId, sellerReceives);

  // Fechar anúncio
  db.prepare('UPDATE market_listings SET status = ?, sold_at = ? WHERE id = ?').run('sold', Date.now(), listingId);

  addLog(LOG_TYPES.ECONOMY, { type: 'buy', listingId, buyerId, sellerId: listing.seller_id, price }, groupId, buyerId);

  return {
    success: true,
    pokemon,
    message: `✅ Você comprou *${formatPokemonName(pokemon.species_name)}* por *${price.toLocaleString()} PokéCoins*!\n📦 Pokémon enviado para seu Box.`
  };
}

/**
 * Dá um lance em um leilão
 */
function placeBid(bidderId, groupId, listingId, bidAmount) {
  const db = getDB();
  const listing = db.prepare('SELECT * FROM market_listings WHERE id = ? AND status = ?')
    .get(listingId, 'active');

  if (!listing) return { success: false, message: '❌ Leilão não encontrado!' };
  if (!listing.is_auction) return { success: false, message: '❌ Este não é um leilão!' };
  if (listing.seller_id === bidderId) return { success: false, message: '❌ Você não pode dar lance no seu próprio leilão!' };
  if (Date.now() > listing.auction_end) return { success: false, message: '❌ Este leilão já encerrou!' };

  const minBid = Math.max(listing.price, (listing.highest_bid || 0) + 100);
  if (bidAmount < minBid) {
    return { success: false, message: `❌ Lance mínimo: *${minBid.toLocaleString()} PokéCoins*!` };
  }

  const trainer = getOrCreateTrainer(bidderId, groupId);
  if (trainer.pokecoins < bidAmount) {
    return { success: false, message: `❌ Você não tem *${bidAmount.toLocaleString()} PokéCoins*!` };
  }

  // Reembolsar lance anterior (seja do mesmo comprador ou de outro)
  if (listing.highest_bidder) {
    addCoins(listing.highest_bidder, groupId, listing.highest_bid || 0);
  }

  // Reservar o novo lance
  removeCoins(bidderId, groupId, bidAmount);

  db.prepare('UPDATE market_listings SET highest_bidder = ?, highest_bid = ? WHERE id = ?')
    .run(bidderId, bidAmount, listingId);

  return {
    success: true,
    message: `✅ Lance de *${bidAmount.toLocaleString()} PokéCoins* registrado!\n⏱️ Leilão encerra em: ${new Date(listing.auction_end).toLocaleString('pt-BR')}`
  };
}

/**
 * Cancela um anúncio do mercado
 */
function cancelListing(sellerId, groupId, listingId) {
  const db = getDB();
  const listing = db.prepare('SELECT * FROM market_listings WHERE id = ? AND seller_id = ? AND status = ?')
    .get(listingId, sellerId, 'active');

  if (!listing) return { success: false, message: '❌ Anúncio não encontrado!' };

  // Reembolsar lance se for leilão
  if (listing.is_auction && listing.highest_bidder) {
    addCoins(listing.highest_bidder, groupId, listing.highest_bid || 0);
  }

  db.prepare('UPDATE market_listings SET status = ? WHERE id = ?').run('cancelled', listingId);

  // Devolver Pokémon ao box
  if (listing.pokemon_id) {
    updatePokemon(listing.pokemon_id, { in_box: 1 });
  }

  return { success: true, message: '✅ Anúncio cancelado! Pokémon devolvido ao Box.' };
}

/**
 * Lista os anúncios ativos do mercado
 */
function getMarketListings(arg1, arg2 = {}) {
  const filter = (typeof arg1 === 'object' && arg1 !== null) ? arg1 : arg2;
  const db = getDB();
  let query = 'SELECT ml.*, p.species_name, p.level, p.is_shiny, p.rarity FROM market_listings ml LEFT JOIN pokemon p ON ml.pokemon_id = p.id WHERE ml.status = ?';
  const params = ['active'];

  if (filter.isAuction !== undefined) {
    query += ` AND ml.is_auction = ?`;
    params.push(filter.isAuction ? 1 : 0);
  }
  if (filter.rarity) {
    query += ` AND p.rarity = ?`;
    params.push(filter.rarity);
  }
  if (filter.isShiny) {
    query += ` AND p.is_shiny = 1`;
  }

  // Sem LIMIT: o mercado mostra todos os anúncios ativos (a página divide a lista).
  query += ' ORDER BY ml.created_at DESC, ml.id DESC';
  return db.prepare(query).all(...params);
}

/**
 * Anúncios do mercado em páginas. A página é ajustada ao intervalo válido.
 */
function getMarketListingsPage(filter = {}, page = 1, pageSize = MARKET_PAGE_SIZE) {
  const all = getMarketListings(filter);
  const pages = Math.max(1, Math.ceil(all.length / pageSize));
  const current = Math.min(pages, Math.max(1, Math.trunc(Number(page)) || 1));
  return { listings: all.slice((current - 1) * pageSize, current * pageSize), total: all.length, page: current, pages, pageSize };
}

/**
 * Formata a listagem do mercado
 */
function formatMarketListing(listing) {
  const rarityEmoji = RARITY_EMOJI[listing.rarity] || '⚪';
  const shinyTag = listing.is_shiny ? '✨' : '';
  const auctionTag = listing.is_auction ? '🔨' : '💰';

  return `${auctionTag} #${listing.id} | ${rarityEmoji} *${formatPokemonName(listing.species_name)}* ${shinyTag} Nv.${listing.level}\n   💰 ${listing.is_auction ? `Lance atual: ${(listing.highest_bid || listing.price).toLocaleString()}` : listing.price.toLocaleString()} PokéCoins`;
}

/**
 * Preço mínimo por raridade
 */
function getMinPrice(rarity) {
  const prices = {
    comum: 100, incomum: 300, raro: 800, epico: 2000,
    ultra_raro: 5000, lendario: 20000, mitico: 50000
  };
  return prices[rarity] || 100;
}

/**
 * Processa leilões encerrados
 */
async function processExpiredAuctions(groupId = null) {
  const db = getDB();
  const expired = db.prepare('SELECT * FROM market_listings WHERE status = ? AND is_auction = 1 AND auction_end < ?')
    .all('active', Date.now());

  for (const listing of expired) {
    if (listing.highest_bidder) {
      // Transferir Pokémon ao vencedor
      const sellerReceives = listing.highest_bid - Math.floor(listing.highest_bid * MARKET_TAX);
      db.prepare('UPDATE pokemon SET owner_id = ?, in_box = 1, times_traded = times_traded + 1 WHERE id = ?')
        .run(listing.highest_bidder, listing.pokemon_id);
      addCoins(listing.seller_id, groupId, sellerReceives);
    } else {
      // Sem lances - devolver ao vendedor
      if (listing.pokemon_id) updatePokemon(listing.pokemon_id, { in_box: 1 });
    }
    db.prepare('UPDATE market_listings SET status = ?, sold_at = ? WHERE id = ?').run('sold', Date.now(), listing.id);
  }

  return expired.length;
}

export {
  MAX_LISTINGS_PER_USER, MARKET_TAX, listPokemon, buyPokemon, placeBid,
  MARKET_PAGE_SIZE, cancelListing, getMarketListings, getMarketListingsPage, formatMarketListing, getMinPrice, processExpiredAuctions
};
