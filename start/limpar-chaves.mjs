// Limpa as chaves de criptografia (E2EE) do WhatsApp de TODOS os grupos de uma vez,
// sem precisar estar nos grupos. Faz o mesmo que o comando !limparchaves, mas direto
// nos arquivos de sessão: use com o bot PARADO e depois suba o bot de novo.
//
//   node limpar-chaves.mjs            -> só mostra o que seria apagado
//   node limpar-chaves.mjs --apply    -> apaga
//
// Usa DATABASE_PATH se existir; senão dados/database. O login (creds.json) é preservado.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const database = process.env.DATABASE_PATH || path.join(root, 'dados', 'database');
const authDir = path.join(database, 'qr-code');
const apply = process.argv.includes('--apply');
const PREFIXES = ['sender-key-', 'pre-key-', 'session-', 'app-state-sync-'];

if (!fs.existsSync(authDir)) {
  console.error(`Pasta de sessão não encontrada: ${authDir}\nDefina DATABASE_PATH apontando para a pasta database do bot.`);
  process.exit(1);
}

const targets = fs.readdirSync(authDir).filter(file => file !== 'creds.json' && PREFIXES.some(prefix => file.startsWith(prefix)));
console.log(`Pasta: ${authDir}`);
console.log(`${targets.length} arquivo(s) de chave ${apply ? 'a apagar' : 'encontrado(s)'}; creds.json preservado.`);

if (!apply) {
  console.log('Nada foi apagado. Pare o bot e rode com --apply para limpar.');
  process.exit(0);
}

let removed = 0;
for (const file of targets) {
  try { fs.unlinkSync(path.join(authDir, file)); removed++; } catch (error) { console.error(`Falha ao apagar ${file}: ${error.message}`); }
}
console.log(`Pronto: ${removed} arquivo(s) apagado(s). Suba o bot de novo para renegociar as chaves.`);
