import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { syncR2Assets } from './scripts/sync-r2-assets.js';

console.log(`
================================================================
 🚀 GAMEVERSE BOT - LOADER & DEPLOYER (CLOUDFLARE R2)
================================================================
`);

function copyMissingFiles(sourceDir, destinationDir) {
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const source = path.join(sourceDir, entry.name);
    const destination = path.join(destinationDir, entry.name);

    if (entry.isDirectory()) {
      fs.mkdirSync(destination, { recursive: true });
      copyMissingFiles(source, destination);
    } else if (entry.isFile() && !fs.existsSync(destination)) {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(source, destination);
    }
  }
}

function persistLegacyDatabase() {
  const persistentDatabase = process.env.DATABASE_PATH;
  const releaseDatabase = path.join(process.cwd(), 'dados', 'database');

  if (!persistentDatabase || path.resolve(persistentDatabase) === path.resolve(releaseDatabase)) {
    return;
  }

  fs.mkdirSync(persistentDatabase, { recursive: true });
  if (fs.existsSync(releaseDatabase) && fs.lstatSync(releaseDatabase).isSymbolicLink()) {
    return;
  }

  // Releases are disposable. Preserve preloaded defaults only when the
  // persistent counterpart does not exist; never overwrite live bot data.
  if (fs.existsSync(releaseDatabase)) {
    copyMissingFiles(releaseDatabase, persistentDatabase);
    fs.rmSync(releaseDatabase, { recursive: true, force: true });
  }
  fs.symlinkSync(persistentDatabase, releaseDatabase, 'dir');
  console.log('✅ Banco legado redirecionado para o armazenamento persistente.');
}

async function main() {
  const bootStarted = Date.now();
  let r2SyncResult = null;
  try {
    persistLegacyDatabase();
    // O bot não deve ficar indisponível aguardando uma restauração grande de
    // mídia. O primeiro passe recupera o que for rápido; o restante continua
    // depois que a conexão WhatsApp já estiver iniciando.
    const r2Started = Date.now();
    r2SyncResult = await syncR2Assets({ timeoutMs: Number(process.env.R2_BOOT_TIMEOUT_MS || 2500) });
    console.log(`⏱️ BOOT R2 inicial: ${Date.now() - r2Started}ms`);
  } catch (error) {
    // Assets are restored from R2 opportunistically. A transient R2 failure
    // must never prevent the command gateway from coming online.
    console.warn(`⚠️ Não foi possível sincronizar o R2 agora: ${error.message}`);
  }

  const connectScript = path.join(process.cwd(), 'dados', 'src', 'connect.js');
  if (!fs.existsSync(connectScript)) {
    console.error('❌ Projeto Gameverse ausente. O deploy deve vir do repositório Git e os assets do Cloudflare R2.');
    process.exit(1);
  }

  console.log('✅ Projeto Gameverse pronto para execução!');
  console.log(`🚀 Iniciando o Gameverse Bot após ${Date.now() - bootStarted}ms...`);
  const startScript = path.join(process.cwd(), 'dados', 'src', '.scripts', 'start.js');
  const target = fs.existsSync(startScript) ? startScript : connectScript;
  const child = spawn('node', [target], { stdio: 'inherit', cwd: process.cwd() });
  child.on('exit', (code) => process.exit(code || 0));

  if (r2SyncResult && !r2SyncResult.complete) {
    console.log('☁️ Continuando a restauração de mídias em segundo plano.');
    void syncR2Assets({ timeoutMs: 300000 })
      .then(result => console.log(`✅ Restauração R2 em segundo plano concluída (${result.downloaded} arquivo(s)).`))
      .catch(error => console.warn(`⚠️ Restauração R2 em segundo plano falhou: ${error.message}`));
  }
}

main().catch((error) => {
  console.error('❌ Falha ao preparar o Gameverse:', error.message);
  process.exit(1);
});
