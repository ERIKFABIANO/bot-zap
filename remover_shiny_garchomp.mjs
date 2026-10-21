// Tira o shiny do Garchomp presente que foi dado pro Sleep (restaurar_pets_13out.mjs).
// Acha o Pokémon pela combinação exata que só ele tem (dono + espécie + os
// IVs/natureza do presente), não por ID — mais seguro caso o ID tenha saído
// diferente do que eu previ.
//
// Uso: coloque ao lado do package.json e rode
//   node remover_shiny_garchomp.mjs
// Se já não for shiny (por já ter rodado antes), não faz nada.
import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';

const DB_PATH = process.env.POKEMON_DB_PATH || './dados/database/pokemon/pokemon.db';
if (!existsSync(DB_PATH)) { console.error('Banco não encontrado em', DB_PATH); process.exit(1); }

const db = new Database(DB_PATH, { timeout: 10000 });
try {
  const match = db.prepare(`
    SELECT id, is_shiny FROM pokemon
    WHERE owner_id = ? AND species_id = 445 AND level = 90 AND nature = 'adamant'
      AND iv_atk = 31 AND iv_hp = 31 AND ability = 'sand-veil' AND hidden_ability = 1
  `).all('160588944679117@lid');

  if (match.length === 0) {
    console.error('Não achei o Garchomp presente do Sleep com essa combinação. Nada foi alterado.');
    process.exitCode = 1;
  } else if (match.length > 1) {
    console.error('Achei mais de um (' + match.map(m => '#' + m.id).join(', ') + '). Nada foi alterado — me avise pra eu resolver manualmente.');
    process.exitCode = 1;
  } else {
    const { id, is_shiny } = match[0];
    if (!is_shiny) {
      console.log('O Garchomp #' + id + ' já não é shiny. Nada foi alterado.');
    } else {
      db.prepare('UPDATE pokemon SET is_shiny = 0 WHERE id = ?').run(id);
      console.log('Pronto: Garchomp #' + id + ' não é mais shiny.');
    }
  }
} finally {
  db.close();
}
