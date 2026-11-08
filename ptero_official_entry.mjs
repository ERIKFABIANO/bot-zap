// Entrypoint do Gameverse oficial (Pterodactyl c08e8c22).
//
// Roda um release imutável de .gameverse-node-production/releases/<sha> usando
// o estado que já está em produção, sem mover nem copiar nada:
//   banco   -> /home/container/dados/database   (inclui qr-code)
//   config  -> /home/container/dados/src/config.json
//   env     -> /home/container/.gameverse-node-production/.env
// O release recebe links para esses caminhos. Qualquer divergência aborta antes
// de iniciar o Node do bot, para nunca subir com banco vazio ou sessão nova.
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

// GAMEVERSE_CONTAINER_HOME existe só para o teste offline do entrypoint.
const HOME = process.env.GAMEVERSE_CONTAINER_HOME || '/home/container';
const STATE = `${HOME}/.gameverse-node-production`;
const DATABASE = `${HOME}/dados/database`;
const CONFIG = `${HOME}/dados/src/config.json`;
const ENV_FILE = `${STATE}/.env`;

function fail(message) {
  console.error(`DEPLOY ABORTADO: ${message}`);
  // Sai com 0 para o Wings não entrar em loop de restart com um estado inválido.
  process.exit(0);
}

function ensureLink(linkPath, target) {
  const stat = fs.lstatSync(linkPath, { throwIfNoEntry: false });
  if (!stat) {
    fs.symlinkSync(target, linkPath);
    return 'criado';
  }
  if (stat.isSymbolicLink()) {
    if (path.resolve(path.dirname(linkPath), fs.readlinkSync(linkPath)) !== target) fail(`${linkPath} aponta para outro destino`);
    return 'ok';
  }
  // Um diretório vazio vindo do checkout pode ser trocado pelo link; nada com conteúdo é removido.
  if (stat.isDirectory() && fs.readdirSync(linkPath).length === 0) {
    fs.rmdirSync(linkPath);
    fs.symlinkSync(target, linkPath);
    return 'criado (diretório vazio substituído)';
  }
  fail(`${linkPath} existe e não é link; recusando sobrescrever`);
}

const sha = fs.readFileSync(`${STATE}/current-release`, 'utf8').trim();
if (!/^[0-9a-f]{40}$/.test(sha)) fail('current-release inválido');
const app = `${STATE}/releases/${sha}/start`;
for (const file of ['package.json', 'bootstrap.js', 'dados/src/connect.js', 'dados/src/.scripts/start.js']) {
  if (!fs.existsSync(`${app}/${file}`)) fail(`release incompleto: falta ${file}`);
}
if (!fs.existsSync(`${app}/node_modules/better-sqlite3/package.json`)) fail('dependências do release ausentes');
if (!fs.existsSync(`${DATABASE}/pokemon/pokemon.db`)) fail('banco de produção não encontrado');
const sessionFiles = fs.existsSync(`${DATABASE}/qr-code`) ? fs.readdirSync(`${DATABASE}/qr-code`).length : 0;
if (sessionFiles === 0 || !fs.existsSync(`${DATABASE}/qr-code/creds.json`)) fail('sessão WhatsApp ausente; não será feito novo pareamento');
if (!fs.existsSync(CONFIG)) fail('config.json de produção ausente');
if (!fs.existsSync(ENV_FILE)) fail('.env persistente ausente');
fs.chmodSync(ENV_FILE, 0o600);

// Uma única instância por servidor: duas conexões com a mesma sessão quebram o WhatsApp.
const LOCK = `${STATE}/runtime.lock`;
// Num container novo o PID antigo pode ter sido reaproveitado por outro processo;
// só conta como instância viva se for de fato este entrypoint.
function isAlive(pid) {
  try { process.kill(pid, 0); } catch (error) { if (error.code !== 'EPERM') return false; }
  try { return fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').includes(path.basename(process.argv[1])); } catch { return true; }
}
try {
  fs.writeFileSync(LOCK, String(process.pid), { flag: 'wx' });
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  const holder = Number(fs.readFileSync(LOCK, 'utf8'));
  if (holder && holder !== process.pid && isAlive(holder)) fail(`outra instância já está rodando (pid ${holder})`);
  fs.writeFileSync(LOCK, String(process.pid)); // trava órfã de um processo que já morreu
}
const releaseLock = () => { try { if (Number(fs.readFileSync(LOCK, 'utf8')) === process.pid) fs.unlinkSync(LOCK); } catch {} };
process.on('exit', releaseLock);

const databaseLink = ensureLink(`${app}/dados/database`, DATABASE);
const configLink = ensureLink(`${app}/dados/src/config.json`, CONFIG);
console.log(`DEPLOY ACTIVE: ${sha}; banco=${DATABASE} (${databaseLink}); config (${configLink}); sessão com ${sessionFiles} arquivo(s)`);

const child = spawn('node', [`--env-file=${ENV_FILE}`, 'bootstrap.js'], {
  cwd: app,
  stdio: 'inherit',
  env: { ...process.env, DATABASE_PATH: DATABASE, GAMEVERSE_DEPLOY_SHA: sha },
});

// O tini do container repassa SIGINT/SIGTERM ao grupo inteiro; aqui só se
// espera o bot terminar o desligamento gracioso antes de sair.
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {});

// Processos do bot = processos node rodando dentro do release (bootstrap e start.js).
function botProcesses() {
  try {
    return fs.readdirSync('/proc').filter(pid => /^\d+$/.test(pid) && Number(pid) !== process.pid).filter(pid => {
      try {
        return fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').startsWith('node') && fs.readlinkSync(`/proc/${pid}/cwd`).startsWith(app);
      } catch { return false; }
    });
  } catch { return []; }
}

child.on('exit', async code => {
  // bootstrap.js pode sair antes do processo do bot terminar de gravar; aguarda até 90s.
  for (let i = 0; i < 90 && botProcesses().length; i++) await new Promise(r => setTimeout(r, 1000));
  process.exit(code ?? 0);
});
