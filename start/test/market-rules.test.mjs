import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Banco isolado: nunca abre o banco de produção, sem rede nem WhatsApp.
process.env.POKEMON_DB_PATH = join(mkdtempSync(join(tmpdir(), 'gameverse-market-test-')), 'pokemon.db');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const { getOrCreateTrainer, createPokemon } = await import('../dados/src/funcs/pokemon/core/trainer.js');
const market = await import('../dados/src/funcs/pokemon/economy/market.js');

const GROUP = 'mercado@g.us';
const coins = (id) => getDB().prepare('SELECT pokecoins FROM trainers WHERE id = ?').get(id).pokecoins;
const setCoins = (id, value) => getDB().prepare('UPDATE trainers SET pokecoins = ? WHERE id = ?').run(value, id);

async function sellerWithListings(sellerId, species, price = 5000, extra = {}) {
  getOrCreateTrainer(sellerId, GROUP);
  const listingIds = [];
  for (const speciesId of species) {
    const pokemon = await createPokemon(sellerId, GROUP, speciesId, { level: 10 });
    const result = market.listPokemon(sellerId, GROUP, pokemon.id, price, extra.auction === true);
    assert.equal(result.success, true, result.message);
    listingIds.push(Number(result.listingId));
  }
  return listingIds;
}

test('mercado: não existe taxa, o vendedor recebe o valor integral da venda', async () => {
  assert.equal(market.MARKET_TAX, 0);
  const seller = 'vendedor@s.whatsapp.net';
  const buyer = 'comprador@s.whatsapp.net';
  const [listingId] = await sellerWithListings(seller, [25], 10000);
  getOrCreateTrainer(buyer, GROUP);
  setCoins(seller, 0);
  setCoins(buyer, 25000);
  const result = await market.buyPokemon(buyer, GROUP, listingId);
  assert.equal(result.success, true, result.message);
  assert.equal(coins(buyer), 15000, 'comprador paga exatamente o preço');
  assert.equal(coins(seller), 10000, 'vendedor recebe 100% do preço, sem desconto');
  assert.equal(getDB().prepare('SELECT owner_id FROM pokemon WHERE id = ?').get(result.pokemon.id).owner_id, buyer);
});

test('mercado: leilão encerrado paga o lance vencedor integral ao vendedor', async () => {
  const seller = 'leiloeiro@s.whatsapp.net';
  const bidder = 'arrematante@s.whatsapp.net';
  const [listingId] = await sellerWithListings(seller, [133], 3000, { auction: true });
  getOrCreateTrainer(bidder, GROUP);
  setCoins(seller, 0);
  setCoins(bidder, 20000);
  assert.equal(market.placeBid(bidder, GROUP, listingId, 8000).success, true);
  getDB().prepare('UPDATE market_listings SET auction_end = ? WHERE id = ?').run(Date.now() - 1000, listingId);
  await market.processExpiredAuctions(GROUP);
  assert.equal(coins(seller), 8000, 'vendedor recebe o lance vencedor inteiro');
  assert.equal(coins(bidder), 12000);
});

test('mercado: lista todos os anúncios (sem limite de 20) e divide em páginas', async () => {
  // 3 vendedores x 9 anúncios = 27 ativos (limite de 10 por vendedor).
  const species = [1, 4, 7, 10, 13, 16, 19, 21, 23];
  const sellers = ['paginacao-a@s.whatsapp.net', 'paginacao-b@s.whatsapp.net', 'paginacao-c@s.whatsapp.net'];
  for (const seller of sellers) await sellerWithListings(seller, species, 2000);
  const activeTotal = getDB().prepare("SELECT COUNT(*) c FROM market_listings WHERE status = 'active'").get().c;
  assert.ok(activeTotal >= 27, `esperava 27+ anúncios ativos, tem ${activeTotal}`);

  assert.equal(market.getMarketListings({}).length, activeTotal, 'a lista completa não pode ser cortada em 20');

  const pageSize = market.MARKET_PAGE_SIZE;
  const first = market.getMarketListingsPage({}, 1);
  assert.equal(first.total, activeTotal);
  assert.equal(first.pages, Math.ceil(activeTotal / pageSize));
  assert.equal(first.listings.length, pageSize);

  // Percorre todas as páginas: cada anúncio aparece uma única vez e nenhum some.
  const seen = [];
  for (let page = 1; page <= first.pages; page++) seen.push(...market.getMarketListingsPage({}, page).listings.map((l) => l.id));
  assert.equal(seen.length, activeTotal);
  assert.equal(new Set(seen).size, activeTotal);

  // Mais recente primeiro, e páginas fora do intervalo são ajustadas.
  assert.ok(first.listings[0].id > first.listings[1].id);
  assert.equal(market.getMarketListingsPage({}, 999).page, first.pages);
  assert.equal(market.getMarketListingsPage({}, 0).page, 1);
  assert.equal(market.getMarketListingsPage({}, 'abc').page, 1);
});

test('mercado: filtro de leilão e shiny continua funcionando com paginação', () => {
  const auctions = market.getMarketListingsPage({ isAuction: true }, 1);
  assert.ok(auctions.listings.every((l) => l.is_auction === 1));
  const shinies = market.getMarketListingsPage({ isShiny: true }, 1);
  assert.ok(shinies.listings.every((l) => l.is_shiny === 1));
  assert.equal(market.getMarketListingsPage({ isShiny: true }, 1).pages >= 1, true);
});

test('mercado: preço inválido (NaN, zero, negativo, decimal) não cria anúncio', async () => {
  const seller = 'preco-invalido@s.whatsapp.net';
  getOrCreateTrainer(seller, GROUP);
  const pokemon = await createPokemon(seller, GROUP, 25, { level: 5 });
  for (const price of [NaN, 0, -50, 99.5, Infinity]) {
    assert.equal(market.listPokemon(seller, GROUP, pokemon.id, price).success, false, String(price));
  }
  assert.equal(getDB().prepare("SELECT COUNT(*) c FROM market_listings WHERE pokemon_id = ?").get(pokemon.id).c, 0);
});
