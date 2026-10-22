import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { syncR2Assets } from './scripts/sync-r2-assets.js';

console.log(`
================================================================
 🚀 GAMEVERSE BOT - LOADER & DEPLOYER (CLOUDFLARE R2)
================================================================
`);

async function main() {
  try {
    await syncR2Assets();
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
  console.log('🚀 Iniciando o Gameverse Bot...');
  const startScript = path.join(process.cwd(), 'dados', 'src', '.scripts', 'start.js');
  const target = fs.existsSync(startScript) ? startScript : connectScript;
  const child = spawn('node', [target], { stdio: 'inherit', cwd: process.cwd() });
  child.on('exit', (code) => process.exit(code || 0));
}

main().catch((error) => {
  console.error('❌ Falha ao preparar o Gameverse:', error.message);
  process.exit(1);
});
