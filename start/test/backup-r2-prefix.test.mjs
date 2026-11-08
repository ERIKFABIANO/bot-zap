import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// backup.js importa o módulo SQLite; isola o banco antes do import.
const sandbox = mkdtempSync(join(tmpdir(), 'gameverse-backup-test-'));
process.env.POKEMON_DB_PATH = join(sandbox, 'pokemon.db');

const {
  DEFAULT_BACKUP_PREFIX, normalizeBackupPrefix, resolveBackupTarget,
  selectR2BackupsToRotate, rotateR2Backups, getBackupConfig
} = await import('../dados/src/funcs/pokemon/core/backup.js');

const snap = (prefix, hour) => ({
  Key: `${prefix}bot_full_backup_2026-11-08_${String(hour).padStart(2, '0')}-00-00.tar.gz`,
  LastModified: new Date(Date.UTC(2026, 10, 8, hour))
});

test('prefixo é normalizado com barra final e sem barra inicial', () => {
  assert.equal(normalizeBackupPrefix('backups/gameverse-oficial'), 'backups/gameverse-oficial/');
  assert.equal(normalizeBackupPrefix('/backups//gameverse-oficial/'), 'backups/gameverse-oficial/');
  assert.equal(normalizeBackupPrefix(' backups\\gameverse-teste '), 'backups/gameverse-teste/');
});

test('prefixo vazio, com "..", "." ou caracteres de controle é rejeitado', () => {
  for (const bad of ['', '   ', '/', '//', 'backups/../gameverse', '..', 'backups/./x', 'backups/\u0000x']) {
    assert.throws(() => normalizeBackupPrefix(bad), /BACKUP_R2_PREFIX inválido/, JSON.stringify(bad));
  }
});

test('sem BACKUP_R2_PREFIX mantém o prefixo legado por compatibilidade', () => {
  assert.equal(resolveBackupTarget({}).prefix, DEFAULT_BACKUP_PREFIX);
  assert.equal(resolveBackupTarget({ BACKUP_R2_PREFIX: 'backups/gameverse-teste/', BACKUP_ENVIRONMENT: 'teste' }).prefix, 'backups/gameverse-teste/');
});

test('ambiente oficial exige explicitamente backups/gameverse-oficial/', () => {
  assert.throws(() => resolveBackupTarget({ BACKUP_ENVIRONMENT: 'official' }), /gameverse-oficial/);
  assert.throws(() => resolveBackupTarget({ BACKUP_ENVIRONMENT: 'official', BACKUP_R2_PREFIX: 'backups/gameverse/' }), /gameverse-oficial/);
  assert.throws(() => resolveBackupTarget({ BACKUP_ENVIRONMENT: 'official', BACKUP_R2_PREFIX: 'backups/gameverse-teste/' }), /gameverse-oficial/);
  const target = resolveBackupTarget({ BACKUP_ENVIRONMENT: 'official', BACKUP_R2_PREFIX: 'backups/gameverse-oficial' });
  assert.deepEqual(target, { prefix: 'backups/gameverse-oficial/', environment: 'official' });
});

test('seleção da rotação ignora objetos de outros prefixos e subpastas', () => {
  const own = 'backups/gameverse-oficial/';
  const objects = [
    ...[1, 2, 3, 4].map(h => snap(own, h)),
    ...[5, 6, 7].map(h => snap('backups/gameverse/', h)),
    ...[8, 9].map(h => snap('backups/gameverse-teste/', h)),
    snap('backups/gameverse-oficial-old/', 10),
    { Key: `${own}manual/bot_full_backup_2026-11-08_00-00-00.tar.gz`, LastModified: new Date(0) },
    { Key: `${own}outro-arquivo.txt`, LastModified: new Date(0) }
  ];
  const removed = selectR2BackupsToRotate(objects, own, 2).map(o => o.Key);
  assert.deepEqual(removed, [snap(own, 2).Key, snap(own, 1).Key]);
});

test('rotação lista só o prefixo configurado, pagina e nunca apaga fora dele', async () => {
  const own = 'backups/gameverse-oficial/';
  const sent = [];
  // Simula uma listagem que (por erro) devolvesse chaves de outros ambientes.
  const pages = [
    { Contents: [snap(own, 1), snap(own, 2), snap('backups/gameverse/', 3)], IsTruncated: true, NextContinuationToken: 't1' },
    { Contents: [snap(own, 4), snap('backups/gameverse-teste/', 5), snap(own, 6)], IsTruncated: false }
  ];
  const client = {
    async send(command) {
      sent.push(command);
      if (command.constructor.name === 'ListObjectsV2Command') return pages.shift();
      return {};
    }
  };
  const removed = await rotateR2Backups(client, 'bucket', 2, 'backups/gameverse-oficial');
  const lists = sent.filter(c => c.constructor.name === 'ListObjectsV2Command');
  const deletes = sent.filter(c => c.constructor.name === 'DeleteObjectsCommand');
  assert.equal(lists.length, 2);
  assert.ok(lists.every(c => c.input.Prefix === own));
  assert.equal(lists[1].input.ContinuationToken, 't1');
  assert.deepEqual(removed, [snap(own, 2).Key, snap(own, 1).Key]);
  const deletedKeys = deletes.flatMap(c => c.input.Delete.Objects.map(o => o.Key));
  assert.deepEqual(deletedKeys, removed);
  assert.ok(deletedKeys.every(k => k.startsWith(own)));
});

test('rotação recusa prefixo inválido antes de qualquer chamada ao R2', async () => {
  let calls = 0;
  const client = { async send() { calls++; return {}; } };
  await assert.rejects(rotateR2Backups(client, 'bucket', 2, ''), /inválido/);
  await assert.rejects(rotateR2Backups(client, 'bucket', 2, 'backups/../x'), /inválido/);
  assert.equal(calls, 0);
});

test('flags de configuração: R2 e agendador desligáveis', () => {
  const cfg = getBackupConfig({ BACKUP_R2_ENABLED: 'false', BACKUP_SCHEDULER_ENABLED: 'false', BACKUP_MAX_R2: '72', BACKUP_MAX_LOCAL: '24' });
  assert.deepEqual(cfg, { maxLocalBackups: 24, maxR2Backups: 72, r2Enabled: false, schedulerEnabled: false });
  assert.equal(getBackupConfig({}).schedulerEnabled, true);
});
