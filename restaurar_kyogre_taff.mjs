// Restaura o Kyogre #6417 do Taff, caso tenha sumido do banco de novo.
// Dados reais (IVs, natureza, habilidade, golpes, captura original) vieram
// da cópia de produção que o Taff mandou -- não é invenção. Só nível e
// status (HP/ATK/DEF/SPA/SPD/SPE) foram recalculados pra 100, com a fórmula
// oficial do bot (calculateStats, pokeapi.js).
//
// Uso: coloque ao lado do package.json e rode
//   node restaurar_kyogre_taff.mjs
// Se o #6417 ainda existir, não faz nada.
import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';

const DB_PATH = process.env.POKEMON_DB_PATH || './dados/database/pokemon/pokemon.db';
if (!existsSync(DB_PATH)) { console.error('Banco não encontrado em', DB_PATH); process.exit(1); }

const OWNER_ID = '88854870679699@lid'; // Taff
const LEVEL = 100;

const kyogre = {
  owner_id: OWNER_ID,
  species_id: 382,
  species_name: 'kyogre',
  nickname: null,
  level: LEVEL,
  exp: 4851495,
  gender: 'male',
  nature: 'timid',
  ability: 'overgrow',
  hidden_ability: 0,
  is_shiny: 0,
  is_alpha: 0,
  is_mega: 0,
  is_gigantamax: 0,
  is_tera: 0,
  tera_type: null,
  form: 'default',
  rarity: 'ultra_raro',
  iv_hp: 10, iv_atk: 24, iv_def: 0, iv_spa: 11, iv_spd: 30, iv_spe: 30,
  ev_hp: 0, ev_atk: 0, ev_def: 0, ev_spa: 0, ev_spd: 0, ev_spe: 0,
  stat_hp: 320, stat_atk: 206, stat_def: 185, stat_spa: 316, stat_spd: 315, stat_spe: 236,
  current_hp: 320,
  happiness: 70,
  friendship: 70,
  moves: '[{"name":"surf","pp":20,"maxPp":20},{"name":"hydro-pump","pp":20,"maxPp":20},{"name":"headbutt","pp":20,"maxPp":20},{"name":"body-slam","pp":20,"maxPp":20}]',
  held_item: null,
  in_party: 0,
  party_slot: -1,
  in_box: 1,
  box_slot: 0,
  status_condition: 'none',
  caught_at: 1788447033563,
  caught_in: 'quickball',
  caught_biome: 'deserto',
  caught_weather: 'limpo',
  caught_group: '120363430429502417@g.us',
  original_trainer: '154103611150461@lid',
  times_traded: 1,
  is_favorite: 0,
};

const db = new Database(DB_PATH, { timeout: 10000 });
try {
  const existing = db.prepare('SELECT id, owner_id, species_name FROM pokemon WHERE id = ?').get(6417);
  if (existing && existing.species_name === 'kyogre') {
    console.log('O #6417 ainda existe (dono atual: ' + existing.owner_id + '). Nada foi alterado.');
  } else {
    if (!db.prepare('SELECT 1 FROM trainers WHERE id = ?').get(OWNER_ID)) {
      console.error('Treinador do Taff não encontrado (' + OWNER_ID + '). Nada foi alterado.');
      process.exitCode = 1;
    } else {
      const already = db.prepare(`
        SELECT id FROM pokemon
        WHERE owner_id = ? AND species_id = 382 AND level = ? AND nature = 'timid'
          AND iv_hp = 10 AND iv_atk = 24 AND iv_spd = 30 AND iv_spe = 30
      `).get(OWNER_ID, LEVEL);
      if (already) {
        console.log('Já restaurei esse Kyogre antes, pulei: #' + already.id);
      } else {
        const nextId = (db.prepare('SELECT MAX(id) AS id FROM pokemon').get().id || 0) + 1;
        const row = { ...kyogre, id: nextId };
        const columns = Object.keys(row);
        db.prepare(`INSERT INTO pokemon (${columns.join(', ')}) VALUES (${columns.map(c => '@' + c).join(', ')})`).run(row);
        console.log('Restaurado:', db.prepare('SELECT id, owner_id, species_name, level, nature, is_shiny, in_box FROM pokemon WHERE id = ?').get(nextId));
      }
    }
  }
} finally {
  db.close();
}
