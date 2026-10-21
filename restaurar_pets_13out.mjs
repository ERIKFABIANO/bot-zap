// Apagao de 13/10/2026: restaura os 3 pets confirmados mortos (IVs/natureza/
// golpes reais, de uma copia do banco de 10/10, antes deste apagao -- nao e
// reconstrucao) e da um Garchomp novo de presente pro Sleep, que perdeu o
// dele sem deixar rastro (capturado depois de 10/10, sem copia em lugar
// nenhum). A pedido do dono: os 3 restaurados voltam no NIVEL 100: o
// Garchomp do Sleep, por ser presente e nao original, volta no NIVEL 90.
//
// O Kyogre do Taff (#6417) e o Suicune da Irika (#15300), que o dono
// tambem perguntou, NAO entram aqui: os dois continuam no banco normalmente
// hoje, nunca foram apagados -- nada a fazer.
//
// Uso: coloque ao lado do package.json e rode
//   node restaurar_pets_13out.mjs
// Pet ja existente (por id) e pulado. Pode rodar mais de uma vez.
import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';

const DB_PATH = process.env.POKEMON_DB_PATH || './dados/database/pokemon/pokemon.db';
if (!existsSync(DB_PATH)) { console.error('Banco nao encontrado em', DB_PATH); process.exit(1); }

// Os 3 com id fixo (identidade original real) e o presente do Sleep, sem id
// (ganha o proximo id livre na hora de rodar, pra nunca colidir com uma
// captura real que tenha acontecido nesse meio tempo).
const restored = [
  {
    "id": 12380,
    "owner_id": "162852291792919@lid",
    "species_id": 903,
    "species_name": "sneasler",
    "nickname": null,
    "level": 100,
    "exp": 4851495,
    "gender": "male",
    "nature": "careful",
    "ability": "overgrow",
    "hidden_ability": 0,
    "is_shiny": 1,
    "is_alpha": 0,
    "is_mega": 0,
    "is_gigantamax": 0,
    "is_tera": 0,
    "tera_type": null,
    "form": "default",
    "rarity": "epico",
    "iv_hp": 11,
    "iv_atk": 22,
    "iv_def": 3,
    "iv_spa": 23,
    "iv_spd": 30,
    "iv_spe": 17,
    "ev_hp": 0,
    "ev_atk": 0,
    "ev_def": 0,
    "ev_spa": 0,
    "ev_spd": 0,
    "ev_spe": 0,
    "stat_hp": 281,
    "stat_atk": 287,
    "stat_def": 128,
    "stat_spa": 97,
    "stat_spd": 214,
    "stat_spe": 262,
    "current_hp": 281,
    "happiness": 70,
    "friendship": 70,
    "moves": "[{\"name\":\"close-combat\",\"pp\":20,\"maxPp\":20},{\"name\":\"brick-break\",\"pp\":20,\"maxPp\":20},{\"name\":\"sludge-bomb\",\"pp\":20,\"maxPp\":20},{\"name\":\"fire-punch\",\"pp\":20,\"maxPp\":20}]",
    "held_item": null,
    "in_party": 0,
    "party_slot": -1,
    "in_box": 1,
    "box_slot": 0,
    "status_condition": "none",
    "caught_at": 1790000388538,
    "caught_in": "quickball",
    "caught_biome": "montanha",
    "caught_weather": "limpo",
    "caught_group": "120363413076709562@g.us",
    "original_trainer": "236348191559729@lid",
    "times_traded": 1,
    "is_favorite": 0
  },
  {
    "id": 8199,
    "owner_id": "152729104212128@lid",
    "species_id": 643,
    "species_name": "reshiram",
    "nickname": null,
    "level": 100,
    "exp": 4851495,
    "gender": "male",
    "nature": "brave",
    "ability": "overgrow",
    "hidden_ability": 0,
    "is_shiny": 0,
    "is_alpha": 1,
    "is_mega": 0,
    "is_gigantamax": 0,
    "is_tera": 0,
    "tera_type": null,
    "form": "default",
    "rarity": "lendario_raro",
    "iv_hp": 22,
    "iv_atk": 1,
    "iv_def": 31,
    "iv_spa": 31,
    "iv_spd": 17,
    "iv_spe": 31,
    "ev_hp": 0,
    "ev_atk": 0,
    "ev_def": 0,
    "ev_spa": 0,
    "ev_spd": 0,
    "ev_spe": 0,
    "stat_hp": 332,
    "stat_atk": 270,
    "stat_def": 236,
    "stat_spa": 336,
    "stat_spd": 262,
    "stat_spe": 194,
    "current_hp": 332,
    "happiness": 70,
    "friendship": 70,
    "moves": "[{\"name\":\"dragon-claw\",\"pp\":20,\"maxPp\":20},{\"name\":\"dragon-pulse\",\"pp\":20,\"maxPp\":20},{\"name\":\"flamethrower\",\"pp\":20,\"maxPp\":20},{\"name\":\"fly\",\"pp\":20,\"maxPp\":20}]",
    "held_item": null,
    "in_party": 0,
    "party_slot": -1,
    "in_box": 1,
    "box_slot": 0,
    "status_condition": "none",
    "caught_at": 1789231673883,
    "caught_in": "timerball",
    "caught_biome": "caverna",
    "caught_weather": "limpo",
    "caught_group": "120363413076709562@g.us",
    "original_trainer": "82163512954940@lid",
    "times_traded": 2,
    "is_favorite": 0
  },
  {
    "id": 9501,
    "owner_id": "1623799689381@lid",
    "species_id": 245,
    "species_name": "suicune",
    "nickname": null,
    "level": 100,
    "exp": 4851495,
    "gender": "genderless",
    "nature": "relaxed",
    "ability": "pressure",
    "hidden_ability": 0,
    "is_shiny": 1,
    "is_alpha": 0,
    "is_mega": 0,
    "is_gigantamax": 0,
    "is_tera": 0,
    "tera_type": null,
    "form": "default",
    "rarity": "lendario_raro",
    "iv_hp": 31,
    "iv_atk": 31,
    "iv_def": 30,
    "iv_spa": 31,
    "iv_spd": 27,
    "iv_spe": 21,
    "ev_hp": 0,
    "ev_atk": 0,
    "ev_def": 0,
    "ev_spa": 0,
    "ev_spd": 0,
    "ev_spe": 0,
    "stat_hp": 341,
    "stat_atk": 186,
    "stat_def": 291,
    "stat_spa": 216,
    "stat_spd": 262,
    "stat_spe": 176,
    "current_hp": 341,
    "happiness": 100,
    "friendship": 100,
    "moves": "[{\"name\":\"surf\",\"pp\":20,\"maxPp\":20},{\"name\":\"hydro-pump\",\"pp\":20,\"maxPp\":20},{\"name\":\"headbutt\",\"pp\":20,\"maxPp\":20},{\"name\":\"body-slam\",\"pp\":20,\"maxPp\":20}]",
    "held_item": null,
    "in_party": 0,
    "party_slot": -1,
    "in_box": 1,
    "box_slot": 0,
    "status_condition": "none",
    "caught_at": 1789616374441,
    "caught_in": "masterball",
    "caught_biome": "montanha",
    "caught_weather": "limpo",
    "caught_group": null,
    "original_trainer": "1623799689381@lid",
    "times_traded": 0,
    "is_favorite": 0
  }
];
const giftTemplate = {
  "owner_id": "160588944679117@lid",
  "species_id": 445,
  "species_name": "garchomp",
  "nickname": null,
  "level": 90,
  "exp": 3524845,
  "gender": "male",
  "nature": "adamant",
  "ability": "sand-veil",
  "hidden_ability": 1,
  "is_shiny": 1,
  "is_alpha": 0,
  "is_mega": 0,
  "is_gigantamax": 0,
  "is_tera": 0,
  "tera_type": null,
  "form": "default",
  "rarity": "epico",
  "iv_hp": 31,
  "iv_atk": 31,
  "iv_def": 31,
  "iv_spa": 31,
  "iv_spd": 31,
  "iv_spe": 31,
  "ev_hp": 0,
  "ev_atk": 0,
  "ev_def": 0,
  "ev_spa": 0,
  "ev_spd": 0,
  "ev_spe": 0,
  "stat_hp": 322,
  "stat_atk": 292,
  "stat_def": 203,
  "stat_spa": 158,
  "stat_spd": 185,
  "stat_spe": 216,
  "current_hp": 322,
  "happiness": 100,
  "friendship": 100,
  "moves": "[{\"name\": \"dragon-claw\", \"pp\": 15, \"maxPp\": 15}, {\"name\": \"earthquake\", \"pp\": 10, \"maxPp\": 10}, {\"name\": \"stone-edge\", \"pp\": 5, \"maxPp\": 5}, {\"name\": \"swords-dance\", \"pp\": 20, \"maxPp\": 20}]",
  "held_item": null,
  "in_party": 0,
  "party_slot": -1,
  "in_box": 1,
  "box_slot": 0,
  "status_condition": "none",
  "caught_at": null,
  "caught_in": "masterball",
  "caught_biome": "montanha",
  "caught_weather": "limpo",
  "caught_group": "120363420530725296@g.us",
  "original_trainer": "160588944679117@lid",
  "times_traded": 0,
  "is_favorite": 0
};

const db = new Database(DB_PATH, { timeout: 10000 });
try {
  for (const pokemon of restored) {
    if (db.prepare('SELECT 1 FROM pokemon WHERE id = ?').get(pokemon.id)) {
      console.log('Ja existe, pulei: #' + pokemon.id + ' ' + pokemon.species_name);
      continue;
    }
    if (!db.prepare('SELECT 1 FROM trainers WHERE id = ?').get(pokemon.owner_id)) {
      console.error('Treinador nao encontrado, pulei: #' + pokemon.id + ' dono=' + pokemon.owner_id);
      continue;
    }
    const columns = Object.keys(pokemon);
    db.prepare('INSERT INTO pokemon (' + columns.join(', ') + ') VALUES (' + columns.map(c => '@' + c).join(', ') + ')').run(pokemon);
    console.log('Restaurado:', db.prepare('SELECT id, owner_id, species_name, level, nature, is_shiny, in_box FROM pokemon WHERE id = ?').get(pokemon.id));
  }

  if (!db.prepare('SELECT 1 FROM trainers WHERE id = ?').get(giftTemplate.owner_id)) {
    console.error('Treinador do presente nao encontrado (' + giftTemplate.owner_id + '); Garchomp do Sleep NAO foi criado.');
  } else {
    const already = db.prepare("SELECT id FROM pokemon WHERE owner_id = ? AND species_id = 445 AND is_favorite = 0 AND caught_in = 'masterball' AND caught_biome = 'montanha' AND level = ?").get(giftTemplate.owner_id, giftTemplate.level);
    if (already) {
      console.log('Presente ja foi dado antes, pulei: #' + already.id);
    } else {
      const nextId = (db.prepare('SELECT MAX(id) AS id FROM pokemon').get().id || 0) + 1;
      const gift = { ...giftTemplate, id: nextId, caught_at: Date.now() };
      const columns = Object.keys(gift);
      db.prepare('INSERT INTO pokemon (' + columns.join(', ') + ') VALUES (' + columns.map(c => '@' + c).join(', ') + ')').run(gift);
      console.log('Presente criado:', db.prepare('SELECT id, owner_id, species_name, level, nature, is_shiny, in_box FROM pokemon WHERE id = ?').get(nextId));
    }
  }
} finally {
  db.close();
}
