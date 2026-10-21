import fs from 'fs';
import path from 'path';
import { execSync, spawn } from 'child_process';
import https from 'https';
import http from 'http';
import readline from 'readline';
import { syncR2Assets } from './scripts/sync-r2-assets.js';

// 🔗 Link Padrão do Google Drive pré-configurado
let GDRIVE_FILE_ID = process.env.GDRIVE_ID || 'https://drive.google.com/file/d/1Jm5kMdT3uZrgvSgs5squEKvblVl-_by6/view?usp=sharing';
const ZIP_FILENAME = 'gameverse.zip';

console.log(`
================================================================
 🚀 GAMEVERSE BOT - LOADER & DEPLOYER (GOOGLE DRIVE)
================================================================
`);

function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise(resolve => rl.question(query, ans => {
    rl.close();
    resolve(ans.trim());
  }));
}

function extractFileId(input) {
  if (!input) return '';
  if (input.includes('drive.google.com')) {
    const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/) || input.match(/id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) return match[1];
  }
  return input.trim();
}

async function getDirectDownloadUrl(fileId) {
  const cleanId = extractFileId(fileId);
  const initialUrl = `https://drive.usercontent.google.com/download?id=${cleanId}&export=download`;

  return new Promise((resolve, reject) => {
    https.get(initialUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let cookies = res.headers['set-cookie'] || [];
      let html = '';

      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve({ url: res.headers.location, cookies });
      }

      res.on('data', chunk => html += chunk.toString());
      res.on('end', () => {
        // Verificar se é a página de aviso de vírus para arquivos grandes (>100MB)
        if (html.includes('Virus scan warning') || html.includes('confirm=')) {
          const uuidMatch = html.match(/name="uuid"\s+value="([^"]+)"/);
          const confirmMatch = html.match(/name="confirm"\s+value="([^"]+)"/) || [null, 't'];

          const uuid = uuidMatch ? uuidMatch[1] : '';
          const confirm = confirmMatch[1];

          let downloadUrl = `https://drive.usercontent.google.com/download?id=${cleanId}&export=download&confirm=${confirm}`;
          if (uuid) downloadUrl += `&uuid=${uuid}`;

          resolve({ url: downloadUrl, cookies });
        } else {
          resolve({ url: initialUrl, cookies });
        }
      });
    }).on('error', reject);
  });
}

function downloadFile(urlInfo, targetPath) {
  return new Promise((resolve, reject) => {
    const urlStr = typeof urlInfo === 'string' ? urlInfo : urlInfo.url;
    const cookies = typeof urlInfo === 'object' && urlInfo.cookies ? urlInfo.cookies.map(c => c.split(';')[0]).join('; ') : '';

    console.log('📦 Baixando arquivo gameverse.zip do Google Drive...');
    
    const client = urlStr.startsWith('https') ? https : http;
    const req = client.get(urlStr, { headers: { 'Cookie': cookies, 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile({ url: res.headers.location, cookies: typeof urlInfo === 'object' ? urlInfo.cookies : [] }, targetPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Falha no download (HTTP ${res.statusCode})`));
      }

      const fileStream = fs.createWriteStream(targetPath);
      let downloadedBytes = 0;
      const totalBytes = parseInt(res.headers['content-length'] || 0, 10);
      let lastLoggedPercent = -1;

      res.on('data', (chunk) => {
        downloadedBytes += chunk.length;
        if (totalBytes > 0) {
          const percent = Math.floor((downloadedBytes / totalBytes) * 100);
          if (percent !== lastLoggedPercent && percent % 5 === 0) {
            lastLoggedPercent = percent;
            const barLength = 20;
            const filled = Math.round((percent / 100) * barLength);
            const bar = '█'.repeat(filled) + '░'.repeat(barLength - filled);
            const mbDownloaded = (downloadedBytes / (1024 * 1024)).toFixed(1);
            const mbTotal = (totalBytes / (1024 * 1024)).toFixed(1);
            console.log(`📦 [${bar}] ${percent}% (${mbDownloaded} MB / ${mbTotal} MB)`);
          }
        } else {
          const mbDownloaded = (downloadedBytes / (1024 * 1024)).toFixed(1);
          const currentStep = Math.floor(downloadedBytes / (50 * 1024 * 1024));
          if (currentStep !== lastLoggedPercent) {
            lastLoggedPercent = currentStep;
            console.log(`⏳ Baixando... ${mbDownloaded} MB concluídos`);
          }
        }
      });

      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log('\n✅ Download concluído com sucesso!');
        resolve();
      });
    });

    req.on('error', (err) => {
      fs.unlink(targetPath, () => {});
      reject(err);
    });
  });
}

function unzipFile(zipPath, targetDir) {
  console.log('📂 Extraindo gameverse.zip...');
  try {
    if (process.platform === 'win32') {
      execSync(`powershell -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${targetDir}' -Force"`, { stdio: 'inherit' });
    } else {
      let extracted = false;
      // Tentar unzip
      try {
        execSync(`unzip -o "${zipPath}" -d "${targetDir}"`, { stdio: 'inherit' });
        extracted = true;
      } catch (e) {}

      // Tentar python3 zipfile se unzip não existir
      if (!extracted) {
        try {
          execSync(`python3 -c "import zipfile; zipfile.ZipFile('${zipPath}').extractall('${targetDir}')"`, { stdio: 'inherit' });
          extracted = true;
        } catch (e) {}
      }

      // Tentar python zipfile
      if (!extracted) {
        try {
          execSync(`python -c "import zipfile; zipfile.ZipFile('${zipPath}').extractall('${targetDir}')"`, { stdio: 'inherit' });
          extracted = true;
        } catch (e) {}
      }

      if (!extracted) {
        throw new Error('Nenhuma ferramenta de descompactação (unzip ou python3) foi encontrada no container.');
      }
    }
    console.log('✅ Arquivos extraídos com sucesso!');
  } catch (err) {
    console.error('❌ Erro ao extrair arquivo ZIP:', err.message);
    throw err;
  }
}

async function main() {
  await syncR2Assets();

  const isInstalled = fs.existsSync(path.join(process.cwd(), 'dados', 'src', 'connect.js')) || fs.existsSync(path.join(process.cwd(), 'dados'));

  if (!isInstalled) {
    GDRIVE_FILE_ID = extractFileId(GDRIVE_FILE_ID);
    if (!GDRIVE_FILE_ID) {
      console.log('💡 O arquivo gameverse.zip não foi encontrado localmente.');
      const answer = await askQuestion('🔗 Insira o Link ou ID do arquivo gameverse.zip do Google Drive: ');
      GDRIVE_FILE_ID = extractFileId(answer);
      if (!GDRIVE_FILE_ID) {
        console.error('❌ Nenhuma URL ou ID fornecido. Operação cancelada.');
        process.exit(1);
      }
    }

    try {
      const downloadTarget = path.join(process.cwd(), ZIP_FILENAME);
      const urlInfo = await getDirectDownloadUrl(GDRIVE_FILE_ID);
      await downloadFile(urlInfo, downloadTarget);
      unzipFile(downloadTarget, process.cwd());
      
      try { fs.unlinkSync(downloadTarget); } catch (e) {}
    } catch (err) {
      console.error('❌ Falha ao baixar/extrair do Google Drive:', err.message);
      process.exit(1);
    }

    console.log('📦 Instalando dependências do Node.js (npm install)...');
    try {
      execSync('npm install --production=false', { stdio: 'inherit', cwd: process.cwd() });
      console.log('✅ Dependências instaladas com sucesso!');
    } catch (e) {
      console.error('⚠️ Aviso durante npm install:', e.message);
    }
  } else {
    console.log('✅ Projeto Gameverse pronto para execução!');
  }

  console.log('🚀 Iniciando o Gameverse Bot...');
  const startScript = path.join(process.cwd(), 'dados', 'src', '.scripts', 'start.js');
  if (fs.existsSync(startScript)) {
    const child = spawn('node', [startScript], { stdio: 'inherit', cwd: process.cwd() });
    child.on('exit', (code) => process.exit(code || 0));
  } else {
    const connectScript = path.join(process.cwd(), 'dados', 'src', 'connect.js');
    const child = spawn('node', [connectScript], { stdio: 'inherit', cwd: process.cwd() });
    child.on('exit', (code) => process.exit(code || 0));
  }
}

main();
