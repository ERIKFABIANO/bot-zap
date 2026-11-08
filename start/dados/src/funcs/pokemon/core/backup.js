/**
 * Backup completo do Gameverse.
 * Google Drive não é usado: a cópia remota é Cloudflare R2.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import cron from 'node-cron';
import { S3Client, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand } from '@aws-sdk/client-s3';
import { create as createTar } from 'tar';
import { getDB } from './database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MAIN_DB_DIR = path.resolve(__dirname, '../../../../database');
const BACKUPS_DIR = path.resolve(MAIN_DB_DIR, 'backups');
// Padrão mantido só por compatibilidade com instalações que ainda não definem
// BACKUP_R2_PREFIX. Cada ambiente deve ter o seu prefixo exclusivo.
export const DEFAULT_BACKUP_PREFIX = 'backups/gameverse/';
// O oficial nunca pode cair no prefixo padrão, compartilhado com outros ambientes.
const REQUIRED_PREFIX_BY_ENVIRONMENT = { official: 'backups/gameverse-oficial/' };
const BACKUP_FILE_PATTERN = /^bot_full_backup_[0-9A-Za-z_-]+\.tar\.gz$/;
if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });

/**
 * Normaliza o prefixo R2 dos backups: barras normalizadas, sem barra inicial
 * e sempre com barra final. Rejeita vazio, `.`/`..` e caracteres de controle.
 */
export function normalizeBackupPrefix(raw) {
  if (typeof raw !== 'string') throw new Error('BACKUP_R2_PREFIX inválido: precisa ser texto.');
  if (/[\u0000-\u001f\u007f]/.test(raw)) throw new Error('BACKUP_R2_PREFIX inválido: contém caracteres de controle.');
  const segments = raw.trim().replace(/\\/g, '/').split('/').filter(Boolean);
  if (!segments.length) throw new Error('BACKUP_R2_PREFIX inválido: prefixo vazio.');
  if (segments.some(segment => segment === '..' || segment === '.')) throw new Error('BACKUP_R2_PREFIX inválido: não pode conter "." ou "..".');
  return `${segments.join('/')}/`;
}

/** Resolve prefixo e ambiente; o oficial exige explicitamente o seu prefixo. */
export function resolveBackupTarget(env = process.env) {
  const environment = (env.BACKUP_ENVIRONMENT || 'unspecified').trim().toLowerCase();
  const explicit = env.BACKUP_R2_PREFIX !== undefined && env.BACKUP_R2_PREFIX !== '';
  const prefix = normalizeBackupPrefix(explicit ? env.BACKUP_R2_PREFIX : DEFAULT_BACKUP_PREFIX);
  const required = REQUIRED_PREFIX_BY_ENVIRONMENT[environment];
  if (required && (!explicit || prefix !== required)) {
    throw new Error(`BACKUP_R2_PREFIX deve ser exatamente "${required}" no ambiente ${environment}.`);
  }
  return { prefix, environment };
}

export function getBackupConfig(env = process.env) {
  return {
    maxLocalBackups: Math.max(1, Number(env.BACKUP_MAX_LOCAL || 24)),
    maxR2Backups: Math.max(1, Number(env.BACKUP_MAX_R2 || 168)),
    r2Enabled: env.BACKUP_R2_ENABLED !== 'false',
    schedulerEnabled: env.BACKUP_SCHEDULER_ENABLED !== 'false'
  };
}

function getR2Client() {
  const { R2_ENDPOINT_URL: endpoint, R2_ACCESS_KEY_ID: accessKeyId, R2_SECRET_ACCESS_KEY: secretAccessKey, R2_BUCKET: bucket } = process.env;
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) return null;
  return {
    bucket,
    client: new S3Client({ region: 'auto', endpoint, credentials: { accessKeyId, secretAccessKey } })
  };
}

function rotateLocalBackups(maxKeep) {
  try {
    const files = fs.readdirSync(BACKUPS_DIR)
      .filter(name => name.startsWith('bot_full_backup_') && name.endsWith('.tar.gz'))
      .map(name => ({ name, path: path.join(BACKUPS_DIR, name), mtime: fs.statSync(path.join(BACKUPS_DIR, name)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime);
    for (const file of files.slice(maxKeep)) fs.unlinkSync(file.path);
  } catch (error) {
    console.error('[BACKUP] Falha na rotação local:', error.message);
  }
}

/**
 * Escolhe os objetos a apagar na rotação. Considera somente snapshots diretos
 * do prefixo configurado (sem subpastas), mesmo que a listagem traga outros.
 */
export function selectR2BackupsToRotate(objects, prefix, maxKeep) {
  return (objects || [])
    .filter(item => typeof item?.Key === 'string' && item.Key.startsWith(prefix)
      && BACKUP_FILE_PATTERN.test(item.Key.slice(prefix.length)))
    .sort((a, b) => new Date(b.LastModified) - new Date(a.LastModified))
    .slice(maxKeep);
}

export async function rotateR2Backups(client, bucket, maxKeep, prefix) {
  const normalized = normalizeBackupPrefix(prefix);
  const objects = [];
  let continuationToken;
  do {
    const listed = await client.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: normalized, ContinuationToken: continuationToken }));
    objects.push(...(listed.Contents || []));
    continuationToken = listed.IsTruncated ? listed.NextContinuationToken : undefined;
  } while (continuationToken);
  const oldObjects = selectR2BackupsToRotate(objects, normalized, maxKeep);
  for (let i = 0; i < oldObjects.length; i += 1000) {
    await client.send(new DeleteObjectsCommand({
      Bucket: bucket,
      Delete: { Objects: oldObjects.slice(i, i + 1000).map(item => ({ Key: item.Key })), Quiet: true }
    }));
  }
  return oldObjects.map(item => item.Key);
}

async function uploadToR2(filePath, fileName) {
  const config = getBackupConfig();
  if (!config.r2Enabled) return { success: false, reason: 'Upload R2 desativado por BACKUP_R2_ENABLED.' };
  let target;
  try { target = resolveBackupTarget(); } catch (error) {
    console.error('[BACKUP] Upload R2 bloqueado:', error.message);
    return { success: false, reason: error.message };
  }
  const r2 = getR2Client();
  if (!r2) return { success: false, reason: 'Credenciais R2 ausentes. O backup foi mantido localmente.' };
  const key = `${target.prefix}${fileName}`;
  try {
    await r2.client.send(new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: fs.createReadStream(filePath),
      ContentType: 'application/gzip',
      // Nunca sobrescreve um snapshot existente com o mesmo nome.
      IfNoneMatch: '*',
      Metadata: { source: 'gameverse', backup: 'database', environment: target.environment }
    }));
    await rotateR2Backups(r2.client, r2.bucket, config.maxR2Backups, target.prefix);
    console.log(`[BACKUP] Upload R2 concluído: ${key}`);
    return { success: true, key };
  } catch (error) {
    console.error('[BACKUP] Falha no upload R2:', error.message);
    return { success: false, reason: error.message };
  }
}

/** Cria um snapshot consistente do SQLite e dos JSONs operacionais do bot. */
export async function performDatabaseBackup() {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
  const fileName = `bot_full_backup_${timestamp}.tar.gz`;
  const filePath = path.join(BACKUPS_DIR, fileName);
  try {
    try { getDB().pragma('wal_checkpoint(PASSIVE)'); } catch (error) {
      console.warn('[BACKUP] Checkpoint SQLite não executado:', error.message);
    }
    // A sessão Baileys é uma credencial de acesso ao WhatsApp, não dado de
    // negócio. Ela nunca deve seguir para snapshots R2 nem para restore.
    const excludedEntries = new Set(['backups', 'tmp', 'qr-code']);
    const entries = fs.readdirSync(MAIN_DB_DIR).filter(entry => (
      !excludedEntries.has(entry) && !entry.endsWith('.bak') && !entry.endsWith('.tmp')
    ));
    await createTar({ gzip: true, file: filePath, cwd: MAIN_DB_DIR }, entries);
    const sizeMb = (fs.statSync(filePath).size / (1024 * 1024)).toFixed(2);
    rotateLocalBackups(getBackupConfig().maxLocalBackups);
    const r2Result = await uploadToR2(filePath, fileName);
    return { success: true, fileName, filePath, sizeMb, timestamp: now, r2Result };
  } catch (error) {
    console.error('[BACKUP] Erro durante a geração:', error.message);
    return { success: false, error: error.message };
  }
}

let isSchedulerInitialized = false;
export function initBackupScheduler() {
  if (isSchedulerInitialized) return;
  isSchedulerInitialized = true;
  if (!getBackupConfig().schedulerEnabled) {
    console.log('⏸️ [BACKUP] Agendador horário desativado por BACKUP_SCHEDULER_ENABLED=false.');
    return;
  }
  console.log('⏰ [BACKUP] Agendador horário inicializado (local + R2).');
  cron.schedule('0 * * * *', () => performDatabaseBackup());
}
