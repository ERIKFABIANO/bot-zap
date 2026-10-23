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
const BACKUP_PREFIX = 'backups/gameverse/';
if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });

export function getBackupConfig() {
  return {
    maxLocalBackups: Math.max(1, Number(process.env.BACKUP_MAX_LOCAL || 24)),
    maxR2Backups: Math.max(1, Number(process.env.BACKUP_MAX_R2 || 168)),
    r2Enabled: process.env.BACKUP_R2_ENABLED !== 'false'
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

async function rotateR2Backups(client, bucket, maxKeep) {
  const listed = await client.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: BACKUP_PREFIX }));
  const oldObjects = (listed.Contents || [])
    .sort((a, b) => new Date(b.LastModified) - new Date(a.LastModified))
    .slice(maxKeep);
  if (oldObjects.length) {
    await client.send(new DeleteObjectsCommand({
      Bucket: bucket,
      Delete: { Objects: oldObjects.map(item => ({ Key: item.Key })), Quiet: true }
    }));
  }
}

async function uploadToR2(filePath, fileName) {
  const config = getBackupConfig();
  if (!config.r2Enabled) return { success: false, reason: 'Upload R2 desativado por BACKUP_R2_ENABLED.' };
  const r2 = getR2Client();
  if (!r2) return { success: false, reason: 'Credenciais R2 ausentes. O backup foi mantido localmente.' };
  const key = `${BACKUP_PREFIX}${fileName}`;
  try {
    await r2.client.send(new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: fs.createReadStream(filePath),
      ContentType: 'application/gzip',
      Metadata: { source: 'gameverse', backup: 'database' }
    }));
    await rotateR2Backups(r2.client, r2.bucket, config.maxR2Backups);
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
  console.log('⏰ [BACKUP] Agendador horário inicializado (local + R2).');
  cron.schedule('0 * * * *', () => performDatabaseBackup());
}
