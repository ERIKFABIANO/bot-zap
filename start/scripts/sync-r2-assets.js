import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import { S3Client, GetObjectCommand, ListObjectsV2Command, HeadObjectCommand } from '@aws-sdk/client-s3';

const MEDIA_PREFIX = 'legacy-media/';
const DATA_PREFIX = 'legacy-data/';
const POKEAPI_KEY = 'bootstrap/gameverse-legado/pokeapi.db';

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

async function downloadIfNeeded(client, bucket, key, destination, expectedSize) {
  if (fs.existsSync(destination) && fs.statSync(destination).size === expectedSize) return false;
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const temporary = `${destination}.download`;
  const response = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  await pipeline(response.Body, fs.createWriteStream(temporary));
  fs.renameSync(temporary, destination);
  return true;
}

export async function syncR2Assets() {
  const configured = makeClient();
  if (!configured) {
    console.warn('⚠️ R2 nao configurado; mantendo somente os assets locais existentes.');
    return;
  }

  const { client, bucket } = configured;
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
      }));
      for (const object of page.Contents || []) {
        if (!object.Key || object.Size == null) continue;
        const relativePath = object.Key.slice(prefix.length);
        if (!relativePath) continue;
        const destination = safeDestination(repositoryRoot, relativePath);
        if (await downloadIfNeeded(client, bucket, object.Key, destination, object.Size)) downloaded += 1;
      }
      continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
    } while (continuationToken);
  }

  console.log('☁️ Verificando midias do Gameverse no Cloudflare R2...');
  await restorePrefix(MEDIA_PREFIX);
  await restorePrefix(DATA_PREFIX);

  const pokeapiDestination = safeDestination(repositoryRoot, 'start/dadospokeapi/database/pokeapi.db');
  const pokeapi = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: POKEAPI_KEY }));
  if (await downloadIfNeeded(client, bucket, POKEAPI_KEY, pokeapiDestination, pokeapi.ContentLength)) downloaded += 1;

  console.log(`✅ Assets R2 verificados; ${downloaded} arquivo(s) restaurado(s).`);
}
