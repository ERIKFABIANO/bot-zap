// Restaura o Ho-Oh #11009 do jogador YANG 777, apagado pela morte permanente de pet.
// IVs, natureza, golpes e demais dados recuperados do próprio arquivo do banco (último
// estado gravado: nível 67). A pedido do dono, como desculpas, volta no NÍVEL 90, com os
// stats recalculados pela fórmula do bot. Volta pra BOX, com HP cheio.
//
// Uso: coloque este arquivo na pasta do bot (ao lado do package.json) e rode
//   node restaurar_hooh.mjs
// Não faz nada se o registro já existir. Rode uma vez só.
import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';

const DB_PATH = process.env.POKEMON_DB_PATH || './dados/database/pokemon/pokemon.db';
if (!existsSync(DB_PATH)) { console.error('Banco não encontrado em', DB_PATH); process.exit(1); }

const pokemon = {
  "id": 11009,
  "owner_id": "40652284891223@lid",
  "species_id": 250,
  "species_name": "ho-oh",
  "nickname": null,
  "level": 90,
  "exp": 3524845,
  "gender": "male",
  "nature": "serious",
  "ability": "overgrow",
  "hidden_ability": 0,
  "is_shiny": 0,
  "is_alpha": 0,
  "is_mega": 0,
  "is_gigantamax": 0,
  "is_tera": 0,
  "tera_type": null,
  "form": "default",
  "rarity": "lendario",
  "iv_hp": 5,
  "iv_atk": 11,
  "iv_def": 2,
  "iv_spa": 8,
  "iv_spd": 25,
  "iv_spe": 29,
  "ev_hp": 0,
  "ev_atk": 0,
  "ev_def": 0,
  "ev_spa": 0,
  "ev_spd": 0,
  "ev_spe": 0,
  "stat_hp": 295,
  "stat_atk": 248,
  "stat_def": 168,
  "stat_spa": 210,
  "stat_spd": 304,
  "stat_spe": 193,
  "current_hp": 295,
  "happiness": 70,
  "friendship": 70,
  "moves": "[{\"name\":\"flamethrower\",\"pp\":20,\"maxPp\":20},{\"name\":\"fire-blast\",\"pp\":20,\"maxPp\":20},{\"name\":\"air-slash\",\"pp\":20,\"maxPp\":20},{\"name\":\"gust\",\"pp\":20,\"maxPp\":20}]",
  "held_item": null,
  "in_party": 0,
  "party_slot": -1,
  "in_box": 1,
  "box_slot": 0,
  "status_condition": "none",
  "caught_at": 1789820115901,
  "caught_in": "quickball",
  "caught_biome": "mar",
  "caught_weather": "limpo",
  "caught_group": "120363433490451743@g.us",
  "original_trainer": "247909991899164@lid",
  "times_traded": 1,
  "is_favorite": 0
};

const db = new Database(DB_PATH, { timeout: 10000 });
try {
  if (db.prepare('SELECT 1 FROM pokemon WHERE id = ?').get(pokemon.id)) {
    console.log('O registro #' + pokemon.id + ' já existe. Nada foi alterado.');
  } else if (!db.prepare('SELECT 1 FROM trainers WHERE id = ?').get(pokemon.owner_id)) {
    console.error('Treinador ' + pokemon.owner_id + ' não encontrado. Nada foi alterado.');
    process.exitCode = 1;
  } else {
    const columns = Object.keys(pokemon);
    db.prepare('INSERT INTO pokemon (' + columns.join(', ') + ') VALUES (' + columns.map(c => '@' + c).join(', ') + ')').run(pokemon);
    const row = db.prepare('SELECT id, species_name, level, nature, in_box FROM pokemon WHERE id = ?').get(pokemon.id);
    console.log('Restaurado:', row);
  }
} finally {
  db.close();
}
