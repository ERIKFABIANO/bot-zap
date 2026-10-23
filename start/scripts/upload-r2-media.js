/**
 * Envia os assets estáticos do Gameverse ao Cloudflare R2.
 *
 * Não inclui banco de jogadores, sessão do WhatsApp, logs ou arquivos .env.
 * É seguro executar mais de uma vez: por padrão, arquivos cujo tamanho já
 * corresponde ao R2 são ignorados.
 *
 * Uso:
 *   node scripts/upload-r2-media.js --dry-run
 *   node scripts/upload-r2-media.js
 *   node scripts/upload-r2-media.js --force
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { S3Client, HeadObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const startRoot = path.resolve(__dirname, '..');
const repositoryRoot = path.resolve(startRoot, '..');
const r2Prefix = 'legacy-media/';
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const pokeapiOnly = process.argv.includes('--pokeapi-only');

const assetRoots = [
  path.join(startRoot, 'dados', 'midias'),
  path.join(startRoot, 'biomapokemon'),
  path.join(startRoot, 'dadospokeapi', 'images')
];
const pokeapiDatabase = path.join(startRoot, 'dadospokeapi', 'database', 'pokeapi.db');
const POKEAPI_R2_KEY = 'bootstrap/gameverse-legado/pokeapi.db';

const contentTypes = new Map([
  ['.gif', 'image/gif'], ['.jpg', 'image/jpeg'], ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'], ['.webp', 'image/webp'], ['.svg', 'image/svg+xml'],
  ['.mp3', 'audio/mpeg'], ['.ogg', 'audio/ogg'], ['.wav', 'audio/wav'],
  ['.mp4', 'video/mp4'], ['.webm', 'video/webm'], ['.zip', 'application/zip']
]);

function getClient() {
  const endpoint = process.env.R2_ENDPOINT_URL;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) {
    throw new Error('R2 não configurado. Defina R2_ENDPOINT_URL, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY e R2_BUCKET.');
  }
  return {
    bucket,
    client: new S3Client({
      endpoint,
      region: 'auto',
      credentials: { accessKeyId, secretAccessKey }
    })
  };
}

function collectFiles(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collectFiles(entryPath, files);
    else if (entry.isFile()) files.push(entryPath);
  }
  return files;
}

function getR2Key(filePath) {
  const relativePath = path.relative(repositoryRoot, filePath).split(path.sep).join('/');
  if (!relativePath || relativePath.startsWith('../') || path.isAbsolute(relativePath)) {
    throw new Error(`Arquivo fora do repositório: ${filePath}`);
  }
  return `${r2Prefix}${relativePath}`;
}

async function alreadyUploaded(client, bucket, key, size) {
  if (force) return false;
  try {
    const remote = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return Number(remote.ContentLength) === size;
  } catch (error) {
    if (error?.$metadata?.httpStatusCode === 404 || error?.name === 'NotFound') return false;
    throw error;
  }
}

async function runPool(items, worker, concurrency = 4) {
  let cursor = 0;
  const results = [];
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  const assets = pokeapiOnly ? [] : assetRoots.flatMap(root => collectFiles(root)).map(filePath => ({
    filePath,
    key: getR2Key(filePath),
    contentType: contentTypes.get(path.extname(filePath).toLowerCase()) || 'application/octet-stream',
    cacheControl: 'public, max-age=31536000, immutable'
  }));
  // This is the static Pokémon catalogue, never player state or a WhatsApp
  // session. The boot loader restores it before the local PokéAPI is opened.
  if (fs.existsSync(pokeapiDatabase)) {
    assets.push({
      filePath: pokeapiDatabase,
      key: POKEAPI_R2_KEY,
      contentType: 'application/vnd.sqlite3',
      cacheControl: 'private, max-age=86400'
    });
  }
  if (pokeapiOnly && !fs.existsSync(pokeapiDatabase)) {
    throw new Error('Catálogo local PokéAPI não encontrado para envio.');
  }
  const totalBytes = assets.reduce((total, asset) => total + fs.statSync(asset.filePath).size, 0);
  console.log(`☁️ R2: ${assets.length} asset(s) encontrados (${(totalBytes / 1024 / 1024).toFixed(1)} MiB).`);

  if (dryRun) {
    for (const asset of assets) console.log(`[dry-run] ${asset.key}`);
    return;
  }

  const { client, bucket } = getClient();
  let uploaded = 0;
  let skipped = 0;
  await runPool(assets, async asset => {
    const stat = fs.statSync(asset.filePath);
    if (await alreadyUploaded(client, bucket, asset.key, stat.size)) {
      skipped += 1;
      return;
    }

    await client.send(new PutObjectCommand({
      Bucket: bucket,
      Key: asset.key,
      Body: fs.createReadStream(asset.filePath),
      ContentType: asset.contentType,
      CacheControl: asset.cacheControl
    }));
    uploaded += 1;
    console.log(`↑ ${asset.key}`);
  });

  console.log(`✅ R2 concluído: ${uploaded} enviado(s), ${skipped} já sincronizado(s).`);
}

main().catch(error => {
  console.error(`❌ Falha ao enviar assets ao R2: ${error.message}`);
  process.exit(1);
});
