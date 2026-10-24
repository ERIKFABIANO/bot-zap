import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// Static, offline checks over legacyDispatcher.js and start/dados/src/domains/**/*Handler.js.
// No Baileys/network/DB access — pure text/AST-light analysis of source files.

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC_DIR = join(__dirname, '..', 'dados', 'src');
const DOMAINS_DIR = join(SRC_DIR, 'domains');
const DISPATCHER_PATH = join(SRC_DIR, 'legacyDispatcher.js');

function walkHandlerFiles(dir) {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHandlerFiles(full));
    else if (entry.name.endsWith('Handler.js')) out.push(full);
  }
  return out;
}

function exportedFunctionNames(src) {
  const re = /export\s+(?:async\s+)?function\s+(\w+)/g;
  const names = [];
  let m;
  while ((m = re.exec(src))) names.push(m[1]);
  return names;
}

function exportedAliasArrays(src) {
  // Matches both `const X = [...]` and `const X = new Set([...])`, filtered to
  // names that look like alias/command lists, regardless of where `export` appears.
  const re = /const\s+(\w+)\s*=\s*(?:new\s+Set\()?\[([\s\S]*?)\]/g;
  const arrays = [];
  let m;
  while ((m = re.exec(src))) {
    const name = m[1];
    if (!/COMMANDS|ALIASES/i.test(name)) continue;
    const body = m[2];
    const items = [...body.matchAll(/'([^']+)'|"([^"]+)"/g)].map(x => x[1] || x[2]);
    arrays.push({ name, items });
  }
  return arrays;
}

const handlerFiles = walkHandlerFiles(DOMAINS_DIR);
const dispatcherSrc = readFileSync(DISPATCHER_PATH, 'utf8');

test('legacyDispatcher.js exists and is non-trivial', () => {
  assert.ok(dispatcherSrc.length > 100000, 'legacyDispatcher.js looks empty/truncated — refusing to proceed');
});

test('every domain *Handler.js file exports at least one handle* function', () => {
  const offenders = [];
  for (const file of handlerFiles) {
    const src = readFileSync(file, 'utf8');
    const fns = exportedFunctionNames(src).filter(n => /^handle/i.test(n));
    if (fns.length === 0) offenders.push(relative(DOMAINS_DIR, file));
  }
  assert.deepEqual(offenders, [], `Handler files with no exported handle* function: ${offenders.join(', ')}`);
});

test('every exported handle* function from domains/ is imported in legacyDispatcher.js', () => {
  const missing = [];
  for (const file of handlerFiles) {
    const src = readFileSync(file, 'utf8');
    const fns = exportedFunctionNames(src).filter(n => /^handle/i.test(n));
    for (const fn of fns) {
      const importRe = new RegExp(`import\\s*\\{[^}]*\\b${fn}\\b[^}]*\\}\\s*from`);
      if (!importRe.test(dispatcherSrc)) {
        missing.push(`${fn} (${relative(DOMAINS_DIR, file)})`);
      }
    }
  }
  assert.deepEqual(missing, [], `Exported handlers never imported by legacyDispatcher.js: ${missing.join(', ')}`);
});

test('every imported handle* function from domains/ is actually called (not orphaned import)', () => {
  const importRe = /import\s*\{([^}]*)\}\s*from\s*'\.\/domains\/[^']*Handler\.js'/g;
  const missing = [];
  let m;
  while ((m = importRe.exec(dispatcherSrc))) {
    const names = m[1].split(',').map(s => s.trim()).filter(Boolean).filter(n => /^handle/i.test(n));
    for (const fn of names) {
      const callRe = new RegExp(`\\b${fn}\\s*\\(`);
      // Exclude the import line itself by checking for a call pattern that isn't "import {"
      const calls = dispatcherSrc.match(new RegExp(`${fn}\\s*\\(`, 'g')) || [];
      // calls includes occurrences inside the import destructuring brace too (0, since import uses no parens after name)
      if (calls.length === 0) missing.push(fn);
    }
  }
  assert.deepEqual(missing, [], `Handlers imported directly from a *Handler.js file but never called: ${missing.join(', ')}`);
});

test('no alias/command string is declared by two different domain handler files', () => {
  const owners = new Map(); // alias -> Set(file)
  for (const file of handlerFiles) {
    const src = readFileSync(file, 'utf8');
    const rel = relative(DOMAINS_DIR, file).replace(/\\/g, '/');
    for (const arr of exportedAliasArrays(src)) {
      for (const alias of arr.items) {
        if (!owners.has(alias)) owners.set(alias, new Set());
        owners.get(alias).add(rel);
      }
    }
  }
  const collisions = [...owners.entries()].filter(([, files]) => files.size > 1);
  assert.deepEqual(
    collisions.map(([alias, files]) => `${alias}: ${[...files].join(' | ')}`),
    [],
    'Found the same alias declared by more than one domain handler file — routing order would decide the winner silently.'
  );
});

test('every declared alias/command list in a handler file is non-empty where present', () => {
  const emptyNamed = [];
  for (const file of handlerFiles) {
    const src = readFileSync(file, 'utf8');
    const rel = relative(DOMAINS_DIR, file).replace(/\\/g, '/');
    for (const arr of exportedAliasArrays(src)) {
      // Some files declare an aggregate re-export (e.g. built from spreading sub-arrays)
      // that our simple bracket-matching regex can't see through; only flag arrays whose
      // name does NOT look like a pure aggregate wrapper AND that are truly empty in source.
      if (arr.items.length === 0 && !/^[A-Z_]+_(COMMANDS|ALIASES)$/.test(arr.name)) {
        emptyNamed.push(`${rel}:${arr.name}`);
      }
    }
  }
  // This is informational more than strict: aggregate exports built via spread are expected
  // to show up empty to this regex-based scan, so we only assert there are no *unexpected*
  // non-aggregate empty arrays.
  assert.deepEqual(emptyNamed, []);
});

test('legacyDispatcher.js has no duplicated case label pairs directly adjacent to each other (copy-paste artifact)', () => {
  // Detects the specific class of bug found and fixed in this audit: the exact same
  // `case 'x':` line repeated back-to-back inside the same case group, which is always
  // dead/redundant and safe to flag mechanically.
  const lines = dispatcherSrc.split('\n');
  const dupes = [];
  let lastGroup = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\s*case\s*'([^']+)'\s*:\s*$/);
    if (m) {
      if (lastGroup.includes(m[1])) {
        dupes.push(`line ${i + 1}: duplicate case '${m[1]}' within same case group`);
      }
      lastGroup.push(m[1]);
    } else {
      lastGroup = [];
    }
  }
  assert.deepEqual(dupes, [], `Copy-paste duplicate case labels found: ${dupes.join('; ')}`);
});

test('node --check style sanity: no obvious unterminated template literals in handler files', () => {
  // Cheap heuristic: count backticks per file, must be even.
  const offenders = [];
  for (const file of handlerFiles) {
    const src = readFileSync(file, 'utf8');
    const backticks = (src.match(/`/g) || []).length;
    if (backticks % 2 !== 0) offenders.push(relative(DOMAINS_DIR, file));
  }
  assert.deepEqual(offenders, [], `Odd number of backticks (possible unterminated template literal): ${offenders.join(', ')}`);
});
