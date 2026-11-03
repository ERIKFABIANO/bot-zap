import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// Banco isolado: nunca abre o banco de produção, sem rede nem WhatsApp.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-ranked-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '../dados/src');
const rankedAssets = join(src, 'funcs/pokemon/ranked/assets');

const { getDB } = await import('../dados/src/funcs/pokemon/core/database.js');
const rules = await import('../dados/src/funcs/pokemon/ranked/rules.js');
const progression = await import('../dados/src/funcs/pokemon/ranked/progression.js');
const store = await import('../dados/src/funcs/pokemon/ranked/store.js');
const { getCosmeticRegistry } = await import('../dados/src/funcs/pokemon/core/cosmetics.js');
const { renderReferralCard } = await import('../dados/src/utils/referral/cards.js');
const { buildRankTutorial } = await import('../dados/src/funcs/pokemon/ranked/tutorial.js');
const previews = await import('../dados/src/utils/linkPreviews.js');
const { POKEMON_COMMAND_ALIASES } = await import('../dados/src/domains/pokemon/router.js');

test('todos os módulos novos de ranked, indicações e transmissão carregam sem erro de import', async () => {
  const modules = [
    'funcs/pokemon/ranked/battle.js', 'funcs/pokemon/ranked/cards.js', 'funcs/pokemon/ranked/identity.js',
    'funcs/pokemon/ranked/resultCard.js', 'funcs/pokemon/ranked/rewardCatalog.js', 'funcs/pokemon/ranked/rewardGrants.js',
    'funcs/pokemon/ranked/ui.js', 'utils/referral/events.js', 'utils/referral/ui.js', 'utils/referralManager.js',
    'funcs/pokemon/core/profileIdentity.js', 'funcs/pokemon/core/transmissionStickers.js',
    'funcs/pokemon/canvas/teamCard.js', 'funcs/pokemon/canvas/farmCard.js', 'funcs/pokemon/battle/combatPresentation.js',
  ];
  for (const file of modules) {
    await assert.doesNotReject(import('../dados/src/' + file), file);
  }
});

test('assets: cada elo tem emblema e borda, e os recursos referenciados existem', () => {
  for (const rank of rules.RANKS) {
    assert.ok(existsSync(join(rankedAssets, `elo-${rank.id}.png`)), `elo-${rank.id}.png`);
    assert.ok(existsSync(join(rankedAssets, `borda-${rank.id}.png`)), `borda-${rank.id}.png`);
  }
  for (const file of ['card-desafio-base.png', 'menu-rank-base.png', 'gameverse-logo.png', 'fundogameverse.png',
    'tutorial-gameverse-logo.png', 'tutorial-ranqueada.html']) {
    assert.ok(existsSync(join(rankedAssets, file)), file);
  }
  assert.ok(existsSync(join(src, 'funcs/pokemon/assets/pokebola-transmissao.webp')));
  assert.ok(existsSync(join(src, 'funcs/pokemon/canvas/assets/fazenda-gameverse.png')));
  assert.ok(existsSync(join(src, 'utils/referral/assets/gameverse-logo.png')));
});

test('cosméticos: bordas de elo e fundo Gameverse entram no catálogo com arquivo existente', () => {
  const registry = getCosmeticRegistry();
  for (const rank of rules.RANKS) {
    const item = registry.get('rank_borda_' + rank.id.replaceAll('-', '_'));
    assert.ok(item, rank.id);
    assert.equal(item.type, 'borda');
    assert.ok(existsSync(item.filePath));
  }
  assert.equal(registry.get('rank_fundogameverse')?.type, 'fundo');
});

test('roteador: comandos novos da ranqueada e da transmissão estão mapeados', () => {
  assert.equal(POKEMON_COMMAND_ALIASES.get('modorankeado'), 'modorankeado');
  for (const alias of ['menurank', 'pkrank', 'rankpokemon']) assert.equal(POKEMON_COMMAND_ALIASES.get(alias), 'rank', alias);
  assert.equal(POKEMON_COMMAND_ALIASES.get('pktransmissao'), 'transmissao');
  assert.equal(POKEMON_COMMAND_ALIASES.get('testemsg'), 'testemsg');
});

test('elos: limites de RP e níveis máximos crescentes', () => {
  assert.equal(rules.RANKS.length, 10);
  assert.equal(rules.rankFor(0).id, 'novato');
  assert.equal(rules.rankFor(199).id, 'novato');
  assert.equal(rules.rankFor(200).id, 'aprendiz');
  assert.equal(rules.rankFor(3600).id, 'mestre-pokemon');
  assert.equal(rules.rankFor(999999).id, 'mestre-pokemon');
  for (let i = 1; i < rules.RANKS.length; i++) {
    assert.ok(rules.RANKS[i].minRP > rules.RANKS[i - 1].minRP);
    assert.ok(rules.RANKS[i].maxLevel > rules.RANKS[i - 1].maxLevel);
  }
});

test('RP nunca fica negativo: perda limitada ao saldo e delta efetivo registrado', () => {
  assert.deepEqual(rules.settleRankPoints(5, -20), { rp: 0, delta: -5 });
  assert.deepEqual(rules.settleRankPoints(100, -20), { rp: 80, delta: -20 });
  assert.deepEqual(rules.settleRankPoints(0, -20), { rp: 0, delta: 0 });
  assert.deepEqual(rules.settleRankPoints(0, 30), { rp: 30, delta: 30 });
});

test('janelas: exatamente três, parse da entrada e estado aberto/próximo em Brasília', () => {
  assert.throws(() => rules.validateWindows(['12:00-14:00']), { code: 'RANK_INVALID' });
  assert.deepEqual(rules.parseRankWindows('12:00-14:00 18:00-20:00 21:00-00:00'), rules.DEFAULT_WINDOWS);
  const noonBrt = Date.UTC(2026, 10, 3, 15, 0, 0); // 12:00 em Brasília (UTC-3)
  const open = rules.windowState(noonBrt);
  assert.equal(open.open, true);
  assert.equal(open.current.text, '12:00-14:00');
  assert.equal(open.next.text, '18:00-20:00');
  const closed = rules.windowState(Date.UTC(2026, 10, 3, 17, 0, 0)); // 14:00 em Brasília
  assert.equal(closed.open, false);
});

test('progressão: bônus e escala por dupla decrescem e zeram', () => {
  assert.deepEqual([0, 2, 3, 4, 5, 7, 8].map(progression.victoryBonus), [20, 20, 10, 10, 5, 5, 0]);
  assert.deepEqual([1, 3, 4, 6, 7].map(progression.pairScale), [100, 100, 50, 50, 0]);
  const a = progression.rankPairKey('1@s.whatsapp.net', '2@s.whatsapp.net');
  const b = progression.rankPairKey('2@s.whatsapp.net', '1@s.whatsapp.net');
  assert.equal(a, b, 'a chave da dupla não depende da ordem');
});

test('ranqueada: grupo ativado, temporada criada e jogador novo começa em Novato com 0 RP', () => {
  const userId = 'rank-user@s.whatsapp.net';
  getDB().prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run(userId, 'Rank User');
  const set = store.setRankGroup(userId, 'rank-group@g.us', true, 'Grupo');
  assert.equal(set.enabled, true);
  assert.equal(store.isRankGroupEnabled('rank-group@g.us'), true);
  const player = store.player(userId, store.season());
  assert.equal(player.rp, 0);
  assert.equal(player.rank.id, 'novato');
  assert.equal(store.lockFor(userId), null);
});

test('ranqueada é bloqueada durante batalha de Ginásio/Liga ativa e liberada ao terminar', () => {
  const db = getDB();
  const userId = 'rank-npc@s.whatsapp.net';
  db.prepare('INSERT INTO trainers (id, name) VALUES (?, ?)').run(userId, 'Rank NPC');
  store.requireNoOtherBattle(userId);
  const now = Date.now();
  db.prepare(`INSERT INTO npc_battles (user_id, group_id, mode, status, started_at, last_action, expires_at)
    VALUES (?, 'g@g.us', 'gym', 'active', ?, ?, ?)`).run(userId, now, now, now + 60_000);
  assert.throws(() => store.requireNoOtherBattle(userId), { message: /ginásio\/liga/ });
  db.prepare("UPDATE npc_battles SET status = 'fled' WHERE user_id = ?").run(userId);
  store.requireNoOtherBattle(userId);
});

test('cartões de indicação são PNG 2000×1500 para todos os tipos', async () => {
  for (const type of ['code', 'ranking', 'stats', 'pending']) {
    const png = await renderReferralCard(type, { code: 'ABC123', name: 'Treinador', groupName: 'Grupo', rows: [], items: [], prefix: '!' });
    assert.equal(png.subarray(1, 4).toString(), 'PNG', type);
    assert.equal(png.readUInt32BE(16), 2000, type);
    assert.equal(png.readUInt32BE(20), 1500, type);
  }
});

test('cartão de indicação neutraliza caracteres de controle no nome', async () => {
  const png = await renderReferralCard('code', { code: 'X1', name: 'Nome\u0000\u0007Perigoso\n', groupName: 'G', prefix: '!' });
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
});

test('tutorial da ranqueada é HTML com as janelas e o prefixo informados', () => {
  const built = buildRankTutorial({ prefix: '#', windows: ['08:00-09:00', '10:00-11:00', '22:00-23:00'] });
  assert.ok(Buffer.isBuffer(built) || typeof built === 'string');
  const html = built.toString('utf8');
  assert.match(html, /<html/i);
  assert.ok(html.includes('08:00') && html.includes('22:00'));
  assert.ok(html.includes('#'));
});

test('prévias de links: URL e convite extraídos; SSRF bloqueia endereços privados/locais', () => {
  const text = 'veja https://chat.whatsapp.com/ABCdef123456789012345 agora';
  assert.equal(previews.firstPreviewUrl(text), 'https://chat.whatsapp.com/ABCdef123456789012345');
  assert.equal(previews.inviteCode('https://chat.whatsapp.com/ABCdef123456789012345'), 'ABCdef123456789012345');
  for (const address of ['127.0.0.1', '10.0.0.5', '192.168.1.1', '169.254.169.254', '::1']) {
    assert.equal(previews.publicAddress(address), false, address);
  }
  for (const address of ['8.8.8.8', '2606:4700::1111']) assert.equal(previews.publicAddress(address), true, address);
});

test('pacote não contém sobras de depuração conhecidas nos módulos novos', () => {
  for (const file of ['utils/referral/cards.js', 'utils/linkPreviews.js', 'funcs/pokemon/ranked/store.js']) {
    const code = readFileSync(join(src, file), 'utf8');
    assert.ok(!/\bdebugger\b/.test(code), file);
    assert.ok(!code.includes('\r'), `${file}: terminações de linha CRLF`);
  }
});
