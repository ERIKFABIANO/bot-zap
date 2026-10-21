/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        SISTEMA DE BACKUP COMPLETO E GOOGLE DRIVE (BOT & POKÉMON)  ║
 * ║  Backup de TODO o banco de dados do Bot (SQLite + JSONs + Pastas) ║
 * ║  Compactação .tar.gz, rotação automática local e no Google Drive ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import cron from 'node-cron';
import { google } from 'googleapis';
import { create as createTar } from 'tar';
import { getDB } from './database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Diretórios da Base de Dados do Bot
const MAIN_DB_DIR = path.resolve(__dirname, '../../../../database');
const POKEMON_DB_DIR = path.resolve(MAIN_DB_DIR, 'pokemon');
const BACKUPS_DIR = path.resolve(MAIN_DB_DIR, 'backups');
const ROOT_DIR = path.resolve(__dirname, '../../../../..');

if (!fs.existsSync(BACKUPS_DIR)) {
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}

// Configuração Padrão
const defaultConfig = {
  apiKey: "AIzaSyCg1P9NdQoizpWwaWeVNmby4Vf5GNO0trk",
  folderId: "", // ID da pasta de destino no Google Drive (se vazio, envia para a raiz do Drive)
  enabled: true,
  maxLocalBackups: 24, // Mantém as últimas 24h salvas localmente
  maxDriveBackups: 24  // Mantém as últimas 24h salvas no Google Drive
};

/**
 * Localiza o arquivo de configuração do Google Drive
 */
export function getDriveConfig() {
  const possiblePaths = [
    path.join(MAIN_DB_DIR, 'google_drive_config.json'),
    path.join(POKEMON_DB_DIR, 'google_drive_config.json'),
    path.join(ROOT_DIR, 'google_drive_config.json')
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      try {
        const data = JSON.parse(fs.readFileSync(p, 'utf8'));
        return { ...defaultConfig, ...data };
      } catch (e) {
        console.error('[BACKUP] Erro ao ler google_drive_config.json em:', p, e.message);
      }
    }
  }

  // Se não existir, salvar default em MAIN_DB_DIR
  const mainConfigPath = path.join(MAIN_DB_DIR, 'google_drive_config.json');
  try {
    fs.writeFileSync(mainConfigPath, JSON.stringify(defaultConfig, null, 2));
  } catch (e) { /* ignore */ }

  return defaultConfig;
}

/**
 * Localiza arquivo de credenciais (Service Account ou Client Secret OAuth2)
 */
function findCredentialsFile() {
  const candidatePaths = [
    path.join(MAIN_DB_DIR, 'google_credentials.json'),
    path.join(MAIN_DB_DIR, 'credentials.json'),
    path.join(POKEMON_DB_DIR, 'google_credentials.json'),
    path.join(POKEMON_DB_DIR, 'credentials.json'),
    path.join(ROOT_DIR, 'google_credentials.json'),
    path.join(ROOT_DIR, 'credentials.json')
  ];

  for (const p of candidatePaths) {
    if (fs.existsSync(p)) return p;
  }

  // Buscar por arquivos client_secret_*.json ou credentials_*.json na raiz ou em MAIN_DB_DIR
  try {
    const searchDirs = [MAIN_DB_DIR, path.resolve(__dirname, '../..'), ROOT_DIR];
    for (const dir of searchDirs) {
      if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir);
        const secretFile = files.find(f => (f.startsWith('client_secret') || f.startsWith('credentials')) && f.endsWith('.json'));
        if (secretFile) {
          return path.join(dir, secretFile);
        }
      }
    }
  } catch (e) { /* ignore */ }

  return null;
}

/**
 * Localiza arquivo token.json (para OAuth2)
 */
function findTokenFile() {
  const candidatePaths = [
    path.join(MAIN_DB_DIR, 'token.json'),
    path.join(POKEMON_DB_DIR, 'token.json'),
    path.join(ROOT_DIR, 'token.json')
  ];

  for (const p of candidatePaths) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

/**
 * Limpeza de backups locais antigos
 */
function rotateLocalBackups(maxKeep = 24) {
  try {
    const files = fs.readdirSync(BACKUPS_DIR)
      .filter(f => (f.startsWith('bot_full_backup_') || f.startsWith('pokemon_backup_')) && (f.endsWith('.tar.gz') || f.endsWith('.db')))
      .map(f => ({
        name: f,
        path: path.join(BACKUPS_DIR, f),
        time: fs.statSync(path.join(BACKUPS_DIR, f)).mtimeMs
      }))
      .sort((a, b) => b.time - a.time);

    if (files.length > maxKeep) {
      const toRemove = files.slice(maxKeep);
      toRemove.forEach(file => {
        try {
          fs.unlinkSync(file.path);
          console.log(`[BACKUP] 🗑️ Backup local antigo removido: ${file.name}`);
        } catch (err) { /* ignore */ }
      });
    }
  } catch (e) {
    console.error('[BACKUP] Erro na rotação de backups locais:', e.message);
  }
}

/**
 * Rotação de backups antigos no Google Drive
 */
async function rotateDriveBackups(drive, folderId, maxKeep = 24) {
  try {
    let q = "trashed = false";
    if (folderId && folderId.trim() !== '') {
      q += ` and '${folderId.trim()}' in parents`;
    }

    const listRes = await drive.files.list({
      q: q,
      fields: 'files(id, name, createdTime)',
      orderBy: 'createdTime desc',
      pageSize: 100
    });

    const rawFiles = listRes.data.files || [];
    const files = rawFiles.filter(f => f.name && (f.name.startsWith('bot_full_backup_') || f.name.startsWith('pokemon_backup_')));

    if (files.length > maxKeep) {
      const toDelete = files.slice(maxKeep);
      for (const file of toDelete) {
        try {
          await drive.files.delete({ fileId: file.id });
          console.log(`[BACKUP] 🗑️ Backup antigo removido do Google Drive: ${file.name}`);
        } catch (err) { /* ignore */ }
      }
    }
  } catch (e) {
    console.error('[BACKUP] Erro na rotação de backups do Google Drive:', e.message);
  }
}

/**
 * Envia o arquivo de backup para o Google Drive
 */
async function uploadToGoogleDrive(filePath, fileName) {
  const config = getDriveConfig();
  if (!config.enabled) {
    return { success: false, reason: 'Envio ao Google Drive desativado nas configurações.' };
  }

  try {
    let auth = null;
    const credPath = findCredentialsFile();
    const tokenPath = findTokenFile();

    if (credPath && fs.existsSync(credPath)) {
      const credData = JSON.parse(fs.readFileSync(credPath, 'utf8'));

      // 1. Tipo: Service Account (Conta de Serviço - Ideal para VPS!)
      if (credData.type === 'service_account') {
        auth = new google.auth.GoogleAuth({
          keyFile: credPath,
          scopes: ['https://www.googleapis.com/auth/drive.file', 'https://www.googleapis.com/auth/drive']
        });
      } 
      // 2. Tipo: OAuth2 Client (Client ID + Secret + token.json)
      else if (credData.installed || credData.web) {
        const client = credData.installed || credData.web;
        const oauth2Client = new google.auth.OAuth2(
          client.client_id,
          client.client_secret,
          client.redirect_uris?.[0] || 'http://localhost'
        );

        if (tokenPath && fs.existsSync(tokenPath)) {
          const token = JSON.parse(fs.readFileSync(tokenPath, 'utf8'));
          oauth2Client.setCredentials(token);
          auth = oauth2Client;
        } else {
          return {
            success: false,
            reason: `Arquivo de credenciais detectado em ${credPath}, mas é necessário o 'token.json' para autorizar o OAuth2.`
          };
        }
      }
    }

    if (!auth) {
      return {
        success: false,
        reason: `Credenciais do Google Drive não encontradas em 'dados/database/credentials.json'. Coloque o arquivo JSON da Conta de Serviço ou OAuth2 na pasta do banco!`
      };
    }

    const drive = google.drive({ version: 'v3', auth });

    const mimeType = fileName.endsWith('.tar.gz') ? 'application/gzip' : 'application/vnd.sqlite3';
    const fileMetadata = {
      name: fileName,
      mimeType: mimeType
    };

    if (config.folderId && config.folderId.trim() !== '') {
      fileMetadata.parents = [config.folderId.trim()];
    }

    const media = {
      mimeType: 'application/octet-stream',
      body: fs.createReadStream(filePath)
    };

    const res = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: 'id, name, webViewLink'
    });

    console.log(`[BACKUP] ☁️ Upload concluído no Google Drive! File ID: ${res.data.id}`);

    // Executar rotação no Google Drive
    await rotateDriveBackups(drive, config.folderId, config.maxDriveBackups || 24);

    return {
      success: true,
      fileId: res.data.id,
      link: res.data.webViewLink
    };

  } catch (e) {
    console.error('[BACKUP] ⚠️ Falha ao subir para o Google Drive:', e.message);
    return { success: false, reason: e.message };
  }
}

/**
 * Executa o Backup COMPLETO do Banco de Dados do Bot (SQLite Hot Backup + JSONs + Pastas em .tar.gz)
 */
export async function performDatabaseBackup(options = {}) {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
  const backupFileName = `bot_full_backup_${timestamp}.tar.gz`;
  const backupFilePath = path.join(BACKUPS_DIR, backupFileName);

  console.log(`\n📦 [BACKUP] Iniciando backup COMPLETO do Bot (${now.toLocaleString('pt-BR')})...`);

  try {
    // 1. Hot Backup seguro do SQLite com WAL checkpoint sem travar a escrita
    try {
      const db = getDB();
      db.pragma('wal_checkpoint(PASSIVE)');
      console.log('✅ [BACKUP] SQLite pokemon.db WAL checkpoint (PASSIVE) executado com sucesso!');
    } catch (dbErr) {
      console.warn('⚠️ [BACKUP] Aviso ao fazer checkpoint do SQLite:', dbErr.message);
    }

    // 2. Listar todos os arquivos e pastas em dados/database ignorando temporários e backups
    const entries = fs.readdirSync(MAIN_DB_DIR).filter(e => {
      return e !== 'backups' &&
             e !== 'tmp' &&
             !e.endsWith('.bak') &&
             !e.endsWith('.tmp') &&
             !e.endsWith('.tar.gz') &&
             !e.endsWith('.zip');
    });

    // 3. Compactar toda a pasta dados/database em .tar.gz
    await createTar({
      gzip: true,
      file: backupFilePath,
      cwd: MAIN_DB_DIR
    }, entries);

    const stats = fs.statSync(backupFilePath);
    const sizeMb = (stats.size / (1024 * 1024)).toFixed(2);

    console.log(`✅ [BACKUP] Backup completo em .tar.gz criado! Arquivo: ${backupFileName} (${sizeMb} MB)`);

    // 4. Rotação de backups locais
    rotateLocalBackups(getDriveConfig().maxLocalBackups || 24);

    // 5. Upload para o Google Drive
    const driveResult = await uploadToGoogleDrive(backupFilePath, backupFileName);

    return {
      success: true,
      fileName: backupFileName,
      filePath: backupFilePath,
      sizeMb,
      timestamp: now,
      driveResult
    };

  } catch (e) {
    console.error('❌ [BACKUP] Erro durante a geração do backup completo:', e.message);
    return {
      success: false,
      error: e.message
    };
  }
}

let isSchedulerInitialized = false;

/**
 * Inicializa o agendador de backup automático de 1 em 1 hora
 */
export function initBackupScheduler() {
  if (isSchedulerInitialized) return;
  isSchedulerInitialized = true;

  console.log('⏰ [BACKUP] Agendador de Backup de 1 em 1 hora inicializado (Cron: 0 * * * *)');

  cron.schedule('0 * * * *', async () => {
    console.log('⏰ [BACKUP CRON] Executando rotina horária de backup...');
    await performDatabaseBackup();
  });
}
