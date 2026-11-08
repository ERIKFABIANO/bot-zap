import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import { S3Client, GetObjectCommand, ListObjectsV2Command, HeadObjectCommand } from '@aws-sdk/client-s3';

const MEDIA_PREFIX = 'legacy-media/';
const DATA_PREFIX = 'legacy-data/';
const POKEAPI_KEY = 'bootstrap/gameverse-legado/pokeapi.db';

function isObjectMissing(error) {
  return error?.$metadata?.httpStatusCode === 404 || error?.name === 'NotFound' || error?.name === 'NoSuchKey';
}

function makeClient() {
  const endpoint = process.env.R2_ENDPOINT_URL;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) return null;
  return {
    bucket,
    client: new S3Client({
      endpoint,
      region: 'auto',
      credentials: { accessKeyId, secretAccessKey },
    }),
  };
}

function safeDestination(root, relativePath) {
  const destination = path.resolve(root, relativePath);
  const normalizedRoot = `${path.resolve(root)}${path.sep}`;
  if (!destination.startsWith(normalizedRoot)) {
    throw new Error(`Caminho R2 invalido: ${relativePath}`);
  }
  return destination;
}

async function downloadIfNeeded(client, bucket, key, destination, expectedSize, signal) {
  if (fs.existsSync(destination) && fs.statSync(destination).size === expectedSize) return false;
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const temporary = `${destination}.download`;
  const response = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }), { abortSignal: signal });
  await pipeline(response.Body, fs.createWriteStream(temporary), { signal });
  fs.renameSync(temporary, destination);
  return true;
}

/**
 * Garante um único asset estático no disco, buscando-o do R2 se ainda não
 * foi restaurado (ex.: o boot não terminou a sincronização ou o R2 estava fora).
 * `relativePath` é relativo à raiz do repositório (ex.: `start/dados/...`).
 * Nunca cria URL pública; usa as mesmas credenciais privadas do boot.
 */
export async function ensureR2Asset(relativePath, { repositoryRoot = path.resolve(process.cwd(), '..'), timeoutMs = 15_000, prefixes = [MEDIA_PREFIX, DATA_PREFIX], makeR2 = makeClient } = {}) {
  const destination = safeDestination(repositoryRoot, relativePath);
  if (fs.existsSync(destination) && fs.statSync(destination).size > 0) return destination;
  const configured = makeR2();
  if (!configured) throw new Error(`Asset ${relativePath} ausente e R2 não configurado.`);
  const { client, bucket } = configured;
  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), timeoutMs);
  try {
    for (const prefix of prefixes) {
      const key = `${prefix}${relativePath}`;
      try {
        const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }), { abortSignal: abortController.signal });
        await downloadIfNeeded(client, bucket, key, destination, head.ContentLength, abortController.signal);
        return destination;
      } catch (error) {
        if (!isObjectMissing(error)) throw error;
      }
    }
    throw new Error(`Asset ${relativePath} não encontrado no R2.`);
  } finally {
    clearTimeout(timeout);
  }
}

export async function syncR2Assets({ timeoutMs = 45_000 } = {}) {
  const configured = makeClient();
  if (!configured) {
    console.warn('⚠️ R2 nao configurado; mantendo somente os assets locais existentes.');
    return;
  }

  const { client, bucket } = configured;
  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), timeoutMs);
  const repositoryRoot = path.resolve(process.cwd(), '..');
  let downloaded = 0;
  let continuationToken;

  async function restorePrefix(prefix) {
    continuationToken = undefined;
    do {
      const page = await client.send(new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      }), { abortSignal: abortController.signal });
      for (const object of page.Contents || []) {
        if (!object.Key || object.Size == null) continue;
        const relativePath = object.Key.slice(prefix.length);
        if (!relativePath) continue;
        const destination = safeDestination(repositoryRoot, relativePath);
        if (await downloadIfNeeded(client, bucket, object.Key, destination, object.Size, abortController.signal)) downloaded += 1;
      }
      continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
    } while (continuationToken);
  }

  try {
    console.log('☁️ Verificando midias do Gameverse no Cloudflare R2...');
    // The Pokémon catalogue is required by command handlers at startup, while
    // artwork can be restored progressively. Fetch it before the large media
    // prefixes so an 8s boot deadline never leaves the game without its data.
    const pokeapiDestination = safeDestination(repositoryRoot, 'start/dadospokeapi/database/pokeapi.db');
    try {
      const pokeapi = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: POKEAPI_KEY }), { abortSignal: abortController.signal });
      if (await downloadIfNeeded(client, bucket, POKEAPI_KEY, pokeapiDestination, pokeapi.ContentLength, abortController.signal)) downloaded += 1;
    } catch (error) {
      if (!isObjectMissing(error)) throw error;
      console.warn('⚠️ Catálogo PokéAPI ainda não está no R2; mantendo a cópia local disponível.');
    }

    await restorePrefix(MEDIA_PREFIX);
    await restorePrefix(DATA_PREFIX);

    console.log(`✅ Assets R2 verificados; ${downloaded} arquivo(s) restaurado(s).`);
    return { complete: true, downloaded };
  } catch (error) {
    if (abortController.signal.aborted) {
      console.warn(`⚠️ Sincronização R2 limitada a ${Math.round(timeoutMs / 1000)}s; o bot continuará e a mídia restante será buscada depois.`);
      return { complete: false, downloaded };
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
