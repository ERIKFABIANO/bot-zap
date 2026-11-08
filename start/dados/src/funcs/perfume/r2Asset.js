import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ensureR2Asset } from '../../../../scripts/sync-r2-assets.js';

const REPOSITORY_ROOT = fileURLToPath(new URL('../../../../../', import.meta.url));

/**
 * Lê um binário do Perfumes (catálogo/logo). Esses arquivos ficam no R2, não no
 * Git; se o boot ainda não os restaurou, busca só o arquivo pedido.
 */
export async function readPerfumeAsset(url, { ensureAsset = ensureR2Asset, encoding } = {}) {
  try {
    return await readFile(url, encoding);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    const relative = fileURLToPath(url).slice(REPOSITORY_ROOT.length).split('\\').join('/');
    await ensureAsset(relative, { repositoryRoot: REPOSITORY_ROOT });
    return readFile(url, encoding);
  }
}
