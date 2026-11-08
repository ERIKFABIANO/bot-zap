import nodeTest from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas, loadImage } from 'canvas';
import { existsSync } from 'node:fs';
import { loadCatalog, normalize, searchPerfumes } from '../dados/src/funcs/perfume/catalog.js';
import { renderPerfumeCard, downloadPhoto } from '../dados/src/funcs/perfume/card.js';
import { handlePerfumeCommand } from '../dados/src/funcs/perfume/index.js';

// Testes portados do bot oficial (funcs/perfume/perfume.test.js). O catálogo e o logo
// vêm do R2 e não estão no Git; sem eles no disco, os casos dependentes são pulados.
const hasCatalog = existsSync(new URL('../dados/src/funcs/perfume/data/catalog.json.gz', import.meta.url));
const hasLogo = existsSync(new URL('../dados/src/funcs/perfume/assets/gameverse.png', import.meta.url));
const test = (name, fn) => nodeTest(name, { skip: !hasCatalog && 'catálogo R2 ausente' }, fn);

test('catalog loads, merges additions, and finds a perfume regardless of brand order', async () => {
  assert.ok((await loadCatalog()).length > 24000);
  assert.equal((await searchPerfumes('Monarch Orientica'))[0].id, '124215');
  assert.equal((await searchPerfumes('Dior Sauvage'))[0].id, '31861');
  assert.equal((await searchPerfumes('Sauvage Dior'))[0].id, '31861');
  assert.equal(normalize('Éclat-d’Árpège'), 'eclat d arpege');
});

test('exact names prefer the original and keep versions distinct', async () => {
  assert.equal((await searchPerfumes('Sauvage'))[0].id, '31861');
  assert.equal((await searchPerfumes('Dior Sauvage Elixir'))[0].id, '68415');
  assert.equal((await searchPerfumes('#31861'))[0].id, '31861');
  assert.equal((await searchPerfumes('31861'))[0].id, '31861');
});

test('numeric perfume names remain searchable; unrelated terms never get a random match', async () => {
  const matches = await searchPerfumes('212');
  assert.ok(matches.length > 0);
  assert.ok(matches.every(row => row.searchName.includes('212')));
  assert.deepEqual(await searchPerfumes('zzzz perfume inexistente'), []);
  assert.deepEqual(await searchPerfumes('###'), []);
});

test('a broad name yields a bounded list with distinct source IDs', async () => {
  const matches = await searchPerfumes('Chanel');
  assert.ok(matches.length > 1 && matches.length <= 8);
  assert.equal(new Set(matches.map(row => row.id)).size, matches.length);
});

test('empty, missing, and ambiguous queries reply without sending media', async () => {
  const replies = [];
  const context = { from: 'test-chat', info: {}, prefix: '?', reply: async text => replies.push(text),
    nazu: { sendMessage: async () => assert.fail('must not send an image') } };
  await handlePerfumeCommand({ ...context, q: '' });
  assert.match(replies.pop(), /\?perfume/);
  await handlePerfumeCommand({ ...context, q: 'zzzz perfume inexistente' });
  assert.match(replies.pop(), /Não encontrei/);
  await handlePerfumeCommand({ ...context, q: 'Chanel' });
  assert.match(replies.pop(), /\?perfume #\d+/);
  await handlePerfumeCommand({ ...context, q: 'x'.repeat(121) });
  assert.match(replies.pop(), /120 caracteres/);
});

nodeTest('card is a valid 1200 x 1120 PNG with a product photo and the actual logo', { skip: (!hasCatalog || !hasLogo) && 'catálogo/logo R2 ausente' }, async () => {
  const perfume = (await searchPerfumes('Monarch Orientica'))[0];
  const fixture = createCanvas(60, 100); const ctx = fixture.getContext('2d');
  ctx.fillStyle = '#00ff00'; ctx.fillRect(0, 0, 60, 100);
  const buffer = await renderPerfumeCard(perfume, { photo: fixture.toBuffer() });
  assert.equal(buffer.subarray(1, 4).toString(), 'PNG');
  const image = await loadImage(buffer);
  assert.equal(image.width, 1200); assert.equal(image.height, 1120);
  const result = createCanvas(1200, 1120); const resultCtx = result.getContext('2d'); resultCtx.drawImage(image, 0, 0);
  assert.deepEqual([...resultCtx.getImageData(200, 450, 1, 1).data], [0, 255, 0, 255]);
  // Detect the colorful logo across the header, instead of allowing the text fallback to go unnoticed.
  const pixels = resultCtx.getImageData(880, 30, 270, 170).data;
  let magentaPixels = 0;
  for (let i = 0; i < pixels.length; i += 4) if (pixels[i] > 140 && pixels[i + 2] > 130 && pixels[i + 1] < 100) magentaPixels++;
  assert.ok(magentaPixels > 300, 'the GameVerse logo should be visible');
});

nodeTest('missing or corrupt photos and long text still produce a card', async () => {
  const perfume = { id: '0', name: 'Perfume com um nome muito comprido '.repeat(5), brand: 'Marca '.repeat(30),
    accords: [], top: Array(50).fill('Bergamota'), middle: [], base: [] };
  for (const photo of [null, Buffer.from('invalid image')]) {
    const image = await loadImage(await renderPerfumeCard(perfume, { photo }));
    assert.equal(image.height, 1120);
  }
  assert.equal(await downloadPhoto('http://localhost'), null);
});
