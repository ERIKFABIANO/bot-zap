import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, lstatSync, readlinkSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Testa ptero_official_entry.mjs numa raiz falsa (GAMEVERSE_CONTAINER_HOME). O
// "bootstrap.js" do release falso só registra o ambiente e sai: nada conecta ao
// WhatsApp. Depende de symlinks e /proc, por isso roda apenas em Linux.
const ENTRY = new URL('../../ptero_official_entry.mjs', import.meta.url).pathname;
const linuxOnly = { skip: process.platform !== 'linux' && 'entrypoint usa symlinks e /proc (Linux)' };
const SHA = 'a'.repeat(40);

function fakeContainer({ db = true, creds = true, config = true, env = true } = {}) {
  const home = mkdtempSync(join(tmpdir(), 'gv-entry-'));
  const state = join(home, '.gameverse-node-production');
  const app = join(state, 'releases', SHA, 'start');
  for (const dir of ['dados/src/.scripts', 'node_modules/better-sqlite3']) mkdirSync(join(app, dir), { recursive: true });
  writeFileSync(join(app, 'package.json'), '{}');
  writeFileSync(join(app, 'dados/src/connect.js'), '');
  writeFileSync(join(app, 'dados/src/.scripts/start.js'), '');
  writeFileSync(join(app, 'node_modules/better-sqlite3/package.json'), '{}');
  writeFileSync(join(app, 'bootstrap.js'), `require('fs').writeFileSync(${JSON.stringify(join(home, 'boot.json'))}, JSON.stringify({ db: process.env.DATABASE_PATH, sha: process.env.GAMEVERSE_DEPLOY_SHA, r2: process.env.R2_BUCKET }));`);
  writeFileSync(join(state, 'current-release'), `${SHA}\n`);
  if (env) writeFileSync(join(state, '.env'), 'R2_BUCKET=teste\n');
  mkdirSync(join(home, 'dados/src'), { recursive: true });
  if (config) writeFileSync(join(home, 'dados/src/config.json'), '{"prefixo":"!"}');
  if (db) { mkdirSync(join(home, 'dados/database/pokemon'), { recursive: true }); writeFileSync(join(home, 'dados/database/pokemon/pokemon.db'), 'x'); }
  mkdirSync(join(home, 'dados/database/qr-code'), { recursive: true });
  if (creds) writeFileSync(join(home, 'dados/database/qr-code/creds.json'), '{}');
  return { home, state, app };
}

const run = home => spawnSync(process.execPath, [ENTRY], { env: { ...process.env, GAMEVERSE_CONTAINER_HOME: home }, encoding: 'utf8', timeout: 30000 });

test('entrypoint liga o release ao banco e config oficiais e inicia com DATABASE_PATH e .env', linuxOnly, () => {
  const { home, app } = fakeContainer();
  const out = run(home);
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, new RegExp(`DEPLOY ACTIVE: ${SHA}`));
  assert.ok(lstatSync(join(app, 'dados/database')).isSymbolicLink());
  assert.equal(readlinkSync(join(app, 'dados/database')), join(home, 'dados/database'));
  assert.equal(readlinkSync(join(app, 'dados/src/config.json')), join(home, 'dados/src/config.json'));
  const boot = JSON.parse(readFileSync(join(home, 'boot.json'), 'utf8'));
  assert.deepEqual(boot, { db: join(home, 'dados/database'), sha: SHA, r2: 'teste' });
  assert.ok(!existsSync(join(home, '.gameverse-node-production/runtime.lock')), 'trava liberada ao sair');
  // Segundo boot reaproveita os links sem mexer no banco.
  assert.equal(run(home).status, 0);
  assert.deepEqual(readdirSync(join(home, 'dados/database')).sort(), ['pokemon', 'qr-code']);
});

for (const [name, opts, reason] of [
  ['banco ausente', { db: false }, /banco de produção não encontrado/],
  ['creds.json ausente', { creds: false }, /sessão WhatsApp ausente/],
  ['config.json ausente', { config: false }, /config.json de produção ausente/],
  ['.env ausente', { env: false }, /\.env persistente ausente/],
]) {
  test(`entrypoint aborta sem iniciar o bot: ${name}`, linuxOnly, () => {
    const { home } = fakeContainer(opts);
    const out = run(home);
    assert.equal(out.status, 0);
    assert.match(out.stderr, reason);
    assert.ok(!existsSync(join(home, 'boot.json')), 'bootstrap não pode ter rodado');
  });
}

test('entrypoint recusa sobrescrever um dados/database real dentro do release', linuxOnly, () => {
  const { home, app } = fakeContainer();
  mkdirSync(join(app, 'dados/database'), { recursive: true });
  writeFileSync(join(app, 'dados/database/economy.json'), '{}');
  const out = run(home);
  assert.match(out.stderr, /existe e não é link/);
  assert.ok(existsSync(join(app, 'dados/database/economy.json')));
  assert.ok(!existsSync(join(home, 'boot.json')));
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  test(`entrypoint espera o bot encerrar com ${signal} (sinal no grupo, como o tini)`, linuxOnly, async () => {
    const { home, app } = fakeContainer();
    // Bot falso: ao receber o sinal, leva 500 ms "gravando" e só então sai.
    writeFileSync(join(app, 'bootstrap.js'), `
      const fs = require('fs');
      fs.writeFileSync(${JSON.stringify(join(home, 'ready'))}, '1');
      process.on('${signal}', () => setTimeout(() => { fs.writeFileSync(${JSON.stringify(join(home, 'graceful'))}, '1'); process.exit(0); }, 500));
      setInterval(() => {}, 1000);`);
    const { spawn } = await import('node:child_process');
    const child = spawn(process.execPath, [ENTRY], { env: { ...process.env, GAMEVERSE_CONTAINER_HOME: home }, detached: true, stdio: 'ignore' });
    for (let i = 0; i < 100 && !existsSync(join(home, 'ready')); i++) await new Promise(r => setTimeout(r, 100));
    assert.ok(existsSync(join(home, 'ready')), 'bot falso iniciou');
    process.kill(-child.pid, signal);
    const code = await new Promise(r => child.on('exit', r));
    assert.equal(code, 0);
    assert.ok(existsSync(join(home, 'graceful')), 'o entrypoint saiu antes do bot terminar');
    assert.ok(!existsSync(join(home, '.gameverse-node-production/runtime.lock')));
  });
}

test('entrypoint não inicia segunda instância enquanto a primeira está viva', linuxOnly, () => {
  const { home, state } = fakeContainer();
  // Simula a trava de uma instância viva com o próprio entrypoint em execução.
  // bash (o sh do Debian é dash, que não tem `exec -a`).
  // A saída do processo em segundo plano vai para /dev/null; senão o spawnSync espera ele terminar.
  const holder = spawnSync('bash', ['-c', `(exec -a ptero_official_entry.mjs sleep 30 >/dev/null 2>&1 </dev/null) & echo $!`], { encoding: 'utf8' });
  const pid = Number(holder.stdout.trim());
  writeFileSync(join(state, 'runtime.lock'), String(pid));
  try {
    const out = run(home);
    assert.match(out.stderr, /outra instância já está rodando/);
    assert.ok(!existsSync(join(home, 'boot.json')));
  } finally { try { process.kill(pid); } catch {} }
});
