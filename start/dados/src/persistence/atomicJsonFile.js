import fs from 'fs';
import path from 'path';

const temporaryPath = (filePath) => `${filePath}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}.tmp`;

function replaceSync(tempPath, filePath) {
  try { fs.renameSync(tempPath, filePath); }
  catch (error) {
    if (!['EPERM', 'EEXIST', 'EBUSY'].includes(error.code)) throw error;
    fs.rmSync(filePath, { force: true });
    fs.renameSync(tempPath, filePath);
  }
}

async function replaceAsync(tempPath, filePath) {
  try { await fs.promises.rename(tempPath, filePath); }
  catch (error) {
    if (!['EPERM', 'EEXIST', 'EBUSY'].includes(error.code)) throw error;
    await fs.promises.rm(filePath, { force: true });
    await fs.promises.rename(tempPath, filePath);
  }
}

export function writeJsonFile(filePath, data) {
  let tempPath;
  try {
    if (data === undefined || data === null) { console.error(`❌ writeJsonFile: Tentativa de salvar dados nulos em ${filePath}`); return false; }
    let json;
    try { json = JSON.stringify(data, null, 2); JSON.parse(json); }
    catch (error) { console.error(`❌ writeJsonFile: Dados não serializáveis para ${filePath}:`, error.message); return false; }
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    tempPath = temporaryPath(filePath);
    fs.writeFileSync(tempPath, json, 'utf8');
    JSON.parse(fs.readFileSync(tempPath, 'utf8'));
    replaceSync(tempPath, filePath);
    return true;
  } catch (error) {
    console.error(`❌ Erro ao escrever JSON em ${filePath}:`, error.message);
    if (tempPath) { try { fs.unlinkSync(tempPath); } catch {} }
    return false;
  }
}

export async function writeJsonFileAsync(filePath, data) {
  let tempPath;
  try {
    if (data === undefined || data === null) { console.error(`❌ writeJsonFileAsync: Tentativa de salvar dados nulos em ${filePath}`); return false; }
    let json;
    try { json = JSON.stringify(data, null, 2); JSON.parse(json); }
    catch (error) { console.error(`❌ writeJsonFileAsync: Dados não serializáveis para ${filePath}:`, error.message); return false; }
    await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
    tempPath = temporaryPath(filePath);
    await fs.promises.writeFile(tempPath, json, 'utf8');
    JSON.parse(await fs.promises.readFile(tempPath, 'utf8'));
    await replaceAsync(tempPath, filePath);
    return true;
  } catch (error) {
    console.error(`❌ Erro ao escrever JSON async em ${filePath}:`, error.message);
    if (tempPath) await fs.promises.unlink(tempPath).catch(() => {});
    return false;
  }
}
