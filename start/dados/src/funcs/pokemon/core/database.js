/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        POKÉMON MMORPG - BANCO DE DADOS SQLite V2               ║
 * ║  Schema atualizado com conta global, ELO, títulos, eventos     ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
import Database from 'better-sqlite3';
import { existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
// Banco dentro de dados/database/pokemon/
const DB_DIR = join(__dirname, '../../../../database/pokemon');
const DB_PATH = process.env.POKEMON_DB_PATH || join(DB_DIR, 'pokemon.db');

if (!existsSync(DB_DIR)) mkdirSync(DB_DIR, { recursive: true });

let db = null;

function initDatabase() {
  if (db) return db;
  db = new Database(DB_PATH, { verbose: null, timeout: 10000 });
  db.pragma('journal_mode = WAL');
  db.pragma('busy_timeout = 10000');
  db.pragma('foreign_keys = ON');
  db.pragma('synchronous = NORMAL');
  db.pragma('cache_size = -64000');
  db.pragma('temp_store = MEMORY');
  db.pragma('mmap_size = 268435456');
  db.pragma('locking_mode = NORMAL');

  db.exec(`
    CREATE TABLE IF NOT EXISTS trainers (
      id TEXT PRIMARY KEY,
      name TEXT,
      level INTEGER DEFAULT 1,
      exp INTEGER DEFAULT 0,
      pokecoins INTEGER DEFAULT 500,
      tickets INTEGER DEFAULT 0,
      gems INTEGER DEFAULT 0,
      badges TEXT DEFAULT '[]',
      region TEXT DEFAULT 'kanto',
      biome TEXT DEFAULT 'floresta',
      gym_progress INTEGER DEFAULT 0,
      elite_progress INTEGER DEFAULT 0,
      is_champion INTEGER DEFAULT 0,
      clan_id TEXT,
      friend_list TEXT DEFAULT '[]',
      active_party TEXT DEFAULT '[]',
      last_daily INTEGER DEFAULT 0,
      last_weekly INTEGER DEFAULT 0,
      last_heal INTEGER DEFAULT 0,
      streak_count INTEGER DEFAULT 0,
      total_catches INTEGER DEFAULT 0,
      total_battles INTEGER DEFAULT 0,
      battles_won INTEGER DEFAULT 0,
      total_shinies INTEGER DEFAULT 0,
      total_legendaries INTEGER DEFAULT 0,
      elo INTEGER DEFAULT 1000,
      elo_division TEXT DEFAULT 'Bronze',
      elo_stars INTEGER DEFAULT 0,
      elo_peak INTEGER DEFAULT 1000,
      pvp_rating INTEGER DEFAULT 1000,
      pvp_wins INTEGER DEFAULT 0,
      pvp_losses INTEGER DEFAULT 0,
      pvp_season INTEGER DEFAULT 1,
      ranked_wins INTEGER DEFAULT 0,
      ranked_losses INTEGER DEFAULT 0,
      ranked_season_points INTEGER DEFAULT 0,
      title TEXT DEFAULT 'Treinador Novato',
      titles_unlocked TEXT DEFAULT '[]',
      achievements TEXT DEFAULT '{}',
      quests TEXT DEFAULT '{}',
      settings TEXT DEFAULT '{}',
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      updated_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );
    CREATE INDEX IF NOT EXISTS idx_trainers_elo ON trainers(elo DESC);
    CREATE INDEX IF NOT EXISTS idx_trainers_exp ON trainers(exp DESC);
    CREATE INDEX IF NOT EXISTS idx_trainers_catches ON trainers(total_catches DESC);
    CREATE INDEX IF NOT EXISTS idx_trainers_ranked ON trainers(ranked_season_points DESC);

    CREATE TABLE IF NOT EXISTS pokemon (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_id TEXT NOT NULL,
      species_id INTEGER NOT NULL,
      species_name TEXT NOT NULL,
      nickname TEXT,
      level INTEGER DEFAULT 1,
      exp INTEGER DEFAULT 0,
      gender TEXT DEFAULT 'unknown',
      nature TEXT NOT NULL,
      ability TEXT NOT NULL,
      hidden_ability INTEGER DEFAULT 0,
      is_shiny INTEGER DEFAULT 0,
      is_alpha INTEGER DEFAULT 0,
      is_mega INTEGER DEFAULT 0,
      is_gigantamax INTEGER DEFAULT 0,
      is_tera INTEGER DEFAULT 0,
      tera_type TEXT,
      form TEXT DEFAULT 'default',
      rarity TEXT DEFAULT 'comum',
      type1 TEXT,
      type2 TEXT,
      iv_hp INTEGER DEFAULT 0,
      iv_atk INTEGER DEFAULT 0,
      iv_def INTEGER DEFAULT 0,
      iv_spa INTEGER DEFAULT 0,
      iv_spd INTEGER DEFAULT 0,
      iv_spe INTEGER DEFAULT 0,
      ev_hp INTEGER DEFAULT 0,
      ev_atk INTEGER DEFAULT 0,
      ev_def INTEGER DEFAULT 0,
      ev_spa INTEGER DEFAULT 0,
      ev_spd INTEGER DEFAULT 0,
      ev_spe INTEGER DEFAULT 0,
      stat_hp INTEGER DEFAULT 0,
      stat_atk INTEGER DEFAULT 0,
      stat_def INTEGER DEFAULT 0,
      stat_spa INTEGER DEFAULT 0,
      stat_spd INTEGER DEFAULT 0,
      stat_spe INTEGER DEFAULT 0,
      current_hp INTEGER DEFAULT 0,
      happiness INTEGER DEFAULT 70,
      friendship INTEGER DEFAULT 70,
      moves TEXT DEFAULT '[]',
      held_item TEXT,
      in_party INTEGER DEFAULT 0,
      party_slot INTEGER DEFAULT -1,
      in_box INTEGER DEFAULT 1,
      box_slot INTEGER DEFAULT 0,
      status_condition TEXT DEFAULT 'none',
      caught_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      caught_in TEXT DEFAULT 'pokeball',
      caught_biome TEXT DEFAULT 'floresta',
      caught_weather TEXT DEFAULT 'limpo',
      caught_group TEXT,
      original_trainer TEXT,
      times_traded INTEGER DEFAULT 0,
      is_favorite INTEGER DEFAULT 0,
      FOREIGN KEY (owner_id) REFERENCES trainers(id)
    );
    CREATE INDEX IF NOT EXISTS idx_pokemon_owner ON pokemon(owner_id);
    CREATE INDEX IF NOT EXISTS idx_pokemon_species ON pokemon(species_id);
    CREATE INDEX IF NOT EXISTS idx_pokemon_shiny ON pokemon(is_shiny);
    CREATE INDEX IF NOT EXISTS idx_pokemon_party ON pokemon(owner_id, in_party);

    CREATE TABLE IF NOT EXISTS active_spawns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id TEXT NOT NULL UNIQUE,
      species_id INTEGER NOT NULL,
      species_name TEXT NOT NULL,
      level INTEGER NOT NULL,
      rarity TEXT NOT NULL,
      is_shiny INTEGER DEFAULT 0,
      is_alpha INTEGER DEFAULT 0,
      is_legendary INTEGER DEFAULT 0,
      is_mythical INTEGER DEFAULT 0,
      current_hp INTEGER NOT NULL,
      max_hp INTEGER NOT NULL,
      status TEXT DEFAULT 'none',
      biome TEXT DEFAULT 'floresta',
      weather TEXT DEFAULT 'limpo',
      spawn_time INTEGER DEFAULT (strftime('%s','now') * 1000),
      flee_time INTEGER NOT NULL,
      attempts INTEGER DEFAULT 0,
      data TEXT DEFAULT '{}'
    );

    CREATE TABLE IF NOT EXISTS inventory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trainer_id TEXT NOT NULL,
      item_id TEXT NOT NULL,
      item_name TEXT NOT NULL,
      quantity INTEGER DEFAULT 1,
      item_data TEXT DEFAULT '{}',
      UNIQUE(trainer_id, item_id),
      FOREIGN KEY (trainer_id) REFERENCES trainers(id)
    );
    CREATE INDEX IF NOT EXISTS idx_inventory_trainer ON inventory(trainer_id);

    CREATE TABLE IF NOT EXISTS group_settings (
      group_id TEXT PRIMARY KEY,
      pokemon_enabled INTEGER DEFAULT 0,
      spawn_rate REAL DEFAULT 0.15,
      spawn_interval INTEGER DEFAULT 180000,
      biome TEXT DEFAULT 'floresta',
      weather TEXT DEFAULT 'limpo',
      weather_updated INTEGER DEFAULT 0,
      last_spawn INTEGER DEFAULT 0,
      message_count INTEGER DEFAULT 0,
      last_biome_change INTEGER DEFAULT 0,
      active_event TEXT,
      event_data TEXT DEFAULT '{}',
      settings TEXT DEFAULT '{}',
      last_spawned_species TEXT DEFAULT '[]',
      spawn_cooldown_until INTEGER DEFAULT 0,
      spawn_timer_minutes INTEGER DEFAULT 15
    );

    CREATE TABLE IF NOT EXISTS global_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      event_type TEXT NOT NULL,
      params TEXT DEFAULT '{}',
      active INTEGER DEFAULT 1,
      starts_at INTEGER NOT NULL,
      ends_at INTEGER NOT NULL,
      created_by TEXT NOT NULL,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );
    CREATE INDEX IF NOT EXISTS idx_events_active ON global_events(active, ends_at);

    CREATE TABLE IF NOT EXISTS admin_shop (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_type TEXT NOT NULL,
      item_id TEXT NOT NULL,
      item_name TEXT NOT NULL,
      price INTEGER NOT NULL,
      stock INTEGER DEFAULT -1,
      data TEXT DEFAULT '{}',
      added_by TEXT NOT NULL,
      active INTEGER DEFAULT 1,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );

    CREATE TABLE IF NOT EXISTS battles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id TEXT NOT NULL,
      type TEXT NOT NULL,
      challenger_id TEXT NOT NULL,
      defender_id TEXT,
      challenger_pokemon TEXT NOT NULL,
      defender_pokemon TEXT NOT NULL,
      turn INTEGER DEFAULT 1,
      current_turn TEXT NOT NULL,
      weather TEXT DEFAULT 'none',
      terrain TEXT DEFAULT 'none',
      challenger_buffs TEXT DEFAULT '{}',
      defender_buffs TEXT DEFAULT '{}',
      battle_log TEXT DEFAULT '[]',
      status TEXT DEFAULT 'active',
      winner_id TEXT,
      is_ranked INTEGER DEFAULT 0,
      started_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      last_action INTEGER DEFAULT (strftime('%s','now') * 1000),
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS raids (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id TEXT NOT NULL,
      boss_species_id INTEGER NOT NULL,
      boss_species_name TEXT NOT NULL,
      boss_level INTEGER NOT NULL,
      boss_max_hp INTEGER NOT NULL,
      boss_current_hp INTEGER NOT NULL,
      boss_is_shiny INTEGER DEFAULT 0,
      participants TEXT DEFAULT '[]',
      damage_log TEXT DEFAULT '[]',
      status TEXT DEFAULT 'waiting',
      min_players INTEGER DEFAULT 2,
      max_players INTEGER DEFAULT 10,
      reward_pokemon INTEGER DEFAULT 0,
      reward_coins INTEGER DEFAULT 0,
      reward_exp INTEGER DEFAULT 0,
      started_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS market_listings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      seller_id TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'pokemon',
      item_id TEXT,
      pokemon_id INTEGER,
      price INTEGER NOT NULL,
      is_auction INTEGER DEFAULT 0,
      auction_end INTEGER,
      highest_bidder TEXT,
      highest_bid INTEGER DEFAULT 0,
      description TEXT,
      status TEXT DEFAULT 'active',
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      sold_at INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_market_active ON market_listings(status, created_at);

    CREATE TABLE IF NOT EXISTS trade_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id TEXT NOT NULL,
      proposer_id TEXT NOT NULL,
      recipient_id TEXT NOT NULL,
      proposer_pokemon_id INTEGER NOT NULL,
      recipient_pokemon_id INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      accepted_at INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_trade_pending ON trade_sessions(status, recipient_id, expires_at);

    CREATE TABLE IF NOT EXISTS clans (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      leader_id TEXT NOT NULL,
      members TEXT DEFAULT '[]',
      level INTEGER DEFAULT 1,
      exp INTEGER DEFAULT 0,
      coins INTEGER DEFAULT 0,
      vault TEXT DEFAULT '{}',
      wins INTEGER DEFAULT 0,
      losses INTEGER DEFAULT 0,
      emblem TEXT DEFAULT '⚔️',
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );

    CREATE TABLE IF NOT EXISTS gyms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      badge_name TEXT NOT NULL,
      leader_name TEXT NOT NULL,
      leader_pokemon TEXT NOT NULL,
      difficulty INTEGER DEFAULT 1,
      region TEXT DEFAULT 'kanto',
      reward_coins INTEGER DEFAULT 500,
      reward_exp INTEGER DEFAULT 200
    );

    CREATE TABLE IF NOT EXISTS pokedex (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trainer_id TEXT NOT NULL,
      species_id INTEGER NOT NULL,
      species_name TEXT NOT NULL,
      first_caught_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      times_caught INTEGER DEFAULT 1,
      UNIQUE(trainer_id, species_id)
    );
    CREATE INDEX IF NOT EXISTS idx_pokedex_trainer ON pokedex(trainer_id);

    CREATE TABLE IF NOT EXISTS pokeapi_cache (
      key TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      cached_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pokemon_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      group_id TEXT,
      user_id TEXT,
      data TEXT DEFAULT '{}',
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );
    CREATE INDEX IF NOT EXISTS idx_logs_type ON pokemon_logs(type, created_at);
    CREATE INDEX IF NOT EXISTS idx_logs_user ON pokemon_logs(user_id, created_at);

    CREATE TABLE IF NOT EXISTS elo_seasons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      season_number INTEGER NOT NULL,
      started_at INTEGER NOT NULL,
      ended_at INTEGER,
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS biome_images (
      biome_key TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      image_path TEXT NOT NULL,
      updated_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    );
  `);

  runMigrations();
  repairPokemonRarities().catch(err => console.error('[DB Repair Error]:', err.message));

  // Correção pontual pro apagão de 2026-10-18 (mesmo fix do apagão de 2026-10-06,
  // key nova porque a antiga já disparou e não roda de novo): zera last_tick de
  // todo PokéPet pro momento do restart, pra ninguém levar decaimento retroativo
  // das horas offline (updatePetState calcula dano com base em "agora -
  // last_tick", então sem isso o primeiro !pkpet de cada dono depois do restart
  // aplicaria o tempo todo off de uma vez — com perma-death real, é DELETE, não
  // tem "reviver" depois). Roda só uma vez (travado via system_settings) —
  // seguro deixar no código; na próxima queda, só trocar a key/data de novo.
  db.exec("CREATE TABLE IF NOT EXISTS system_settings (key TEXT PRIMARY KEY, value TEXT)");
  const petClockFixDone = db.prepare("SELECT value FROM system_settings WHERE key = ?").get('pet_clock_fix_2026_10_18');
  if (!petClockFixDone) {
    const nowFix = Date.now();
    const fixResult = db.prepare('UPDATE pokemon_pets SET last_tick = ?').run(nowFix);
    db.prepare("INSERT INTO system_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .run('pet_clock_fix_2026_10_18', String(nowFix));
    console.log(`[PetClockFix] last_tick resetado para ${fixResult.changes} PokéPet(s) ativo(s) — correção do apagão de 2026-10-18.`);
  }

  // Shedinja (#292) sempre tem 1 de HP máximo. Registros antigos foram criados com a fórmula
  // regular. UPDATE idempotente: só toca linhas divergentes e preserva o HP atual quando já é 0.
  try {
    const shedinjaFix = db.prepare(
      "UPDATE pokemon SET stat_hp = 1, current_hp = MIN(COALESCE(current_hp, 1), 1) WHERE species_id = 292 AND stat_hp <> 1"
    ).run();
    if (shedinjaFix.changes > 0) console.log(`[ShedinjaFix] HP máximo corrigido para 1 em ${shedinjaFix.changes} Shedinja(s).`);
  } catch (e) {
    console.warn('[ShedinjaFix] não aplicado:', e.message);
  }

  const gymCount = db.prepare('SELECT COUNT(*) as c FROM gyms').get();
  if (gymCount.c === 0) insertDefaultGyms();

  const seasonCount = db.prepare('SELECT COUNT(*) as c FROM elo_seasons').get();
  if (seasonCount.c === 0) {
    db.prepare('INSERT INTO elo_seasons (season_number, started_at, is_active) VALUES (1, ?, 1)').run(Date.now());
  }

  seedBiomeImages();

  console.log('✅ [Pokémon] Banco de dados SQLite V2 inicializado!');
  return db;
}

function seedBiomeImages() {
  const db = getDB();
  const midiasDir = join(process.cwd(), 'dados', 'midias', 'pokemon', 'biomapokemon');
  const fallbackDir = join(process.cwd(), 'biomapokemon');
  const baseDir = existsSync(midiasDir) ? midiasDir : fallbackDir;
  const biomes = [
    { key: 'floresta', name: 'Floresta', filename: 'floresta.png' },
    { key: 'montanha', name: 'Montanha', filename: 'montanha.png' },
    { key: 'mar', name: 'Mar / Oceano', filename: 'oceano.png' },
    { key: 'oceano', name: 'Oceano', filename: 'oceano.png' },
    { key: 'caverna', name: 'Caverna', filename: 'caverna.png' },
    { key: 'cidade', name: 'Cidade', filename: 'cidade.png' },
    { key: 'deserto', name: 'Deserto', filename: 'deserto.png' },
    { key: 'tundra', name: 'Tundra Gelada', filename: 'tundra.png' },
    { key: 'vulcao', name: 'Vulcão', filename: 'vulcão.png' },
    { key: 'vulcão', name: 'Vulcão', filename: 'vulcão.png' },
    { key: 'safari', name: 'Zona Safari', filename: 'safari.png' },
    { key: 'arena', name: 'Arena de Batalha', filename: 'arena.png' },
    { key: 'arenacampeonato', name: 'Arena Campeonato', filename: 'arenacampeonato.png' }
  ];

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO biome_images (biome_key, name, image_path, updated_at)
    VALUES (?, ?, ?, ?)
  `);

  for (const b of biomes) {
    const fullPath = join(baseDir, b.filename);
    stmt.run(b.key, b.name, fullPath, Date.now());
  }
}

export function getBiomeImagePath(biomeKey) {
  const db = getDB();
  if (!biomeKey) return null;
  const key = String(biomeKey).toLowerCase();
  const row = db.prepare('SELECT image_path FROM biome_images WHERE biome_key = ?').get(key);
  if (row && existsSync(row.image_path)) {
    return row.image_path;
  }
  const altKey = key === 'mar' ? 'oceano' : key === 'oceano' ? 'mar' : key === 'vulcao' ? 'vulcão' : key === 'vulcão' ? 'vulcao' : key;
  const altRow = db.prepare('SELECT image_path FROM biome_images WHERE biome_key = ?').get(altKey);
  if (altRow && existsSync(altRow.image_path)) {
    return altRow.image_path;
  }

  // Fallback para buscar diretamente no disco se o arquivo existir nas pastas de bioma
  const midiasDir = join(process.cwd(), 'dados', 'midias', 'pokemon', 'biomapokemon');
  const fallbackDir = join(process.cwd(), 'biomapokemon');
  for (const dir of [midiasDir, fallbackDir]) {
    for (const ext of ['.png', '.jpg', '.jpeg', '.webp']) {
      const directPath = join(dir, `${key}${ext}`);
      if (existsSync(directPath)) return directPath;
    }
  }

  return null;
}

function runMigrations() {
  const migrations = [
    `ALTER TABLE trainers ADD COLUMN elo INTEGER DEFAULT 1000`,
    `ALTER TABLE trainers ADD COLUMN elo_division TEXT DEFAULT 'Bronze'`,
    `ALTER TABLE trainers ADD COLUMN elo_stars INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN elo_peak INTEGER DEFAULT 1000`,
    `ALTER TABLE trainers ADD COLUMN ranked_wins INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN ranked_losses INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN ranked_season_points INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN title TEXT DEFAULT 'Treinador Novato'`,
    `ALTER TABLE trainers ADD COLUMN titles_unlocked TEXT DEFAULT '[]'`,
    `ALTER TABLE group_settings ADD COLUMN last_biome_change INTEGER DEFAULT 0`,
    `ALTER TABLE group_settings ADD COLUMN last_spawned_species TEXT DEFAULT '[]'`,
    `ALTER TABLE group_settings ADD COLUMN spawn_cooldown_until INTEGER DEFAULT 0`,
    `ALTER TABLE group_settings ADD COLUMN safari_until INTEGER DEFAULT 0`,
    `ALTER TABLE group_settings ADD COLUMN championship_mode INTEGER DEFAULT 0`,
    `ALTER TABLE group_settings ADD COLUMN championship_turn_time INTEGER DEFAULT 30`,
    `ALTER TABLE group_settings ADD COLUMN championship_max_switches INTEGER DEFAULT 2`,
    `ALTER TABLE pokemon ADD COLUMN caught_group TEXT`,
    `ALTER TABLE pokemon ADD COLUMN type1 TEXT`,
    `ALTER TABLE pokemon ADD COLUMN type2 TEXT`,
    `ALTER TABLE battles ADD COLUMN is_ranked INTEGER DEFAULT 0`,
    `ALTER TABLE battles ADD COLUMN is_championship INTEGER DEFAULT 0`,
    `ALTER TABLE battles ADD COLUMN challenger_switches INTEGER DEFAULT 0`,
    `ALTER TABLE battles ADD COLUMN defender_switches INTEGER DEFAULT 0`,
    `CREATE INDEX IF NOT EXISTS idx_trainers_elo ON trainers(elo DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_trainers_exp ON trainers(exp DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_trainers_catches ON trainers(total_catches DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_trainers_ranked ON trainers(ranked_season_points DESC)`,
    `CREATE TABLE IF NOT EXISTS global_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL, description TEXT,
      event_type TEXT NOT NULL, params TEXT DEFAULT '{}',
      active INTEGER DEFAULT 1, starts_at INTEGER NOT NULL,
      ends_at INTEGER NOT NULL, created_by TEXT NOT NULL,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    )`,
    `CREATE TABLE IF NOT EXISTS admin_shop (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_type TEXT NOT NULL, item_id TEXT NOT NULL,
      item_name TEXT NOT NULL, price INTEGER NOT NULL,
      stock INTEGER DEFAULT -1, data TEXT DEFAULT '{}',
      added_by TEXT NOT NULL, active INTEGER DEFAULT 1,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000)
    )`,
    `CREATE TABLE IF NOT EXISTS elo_seasons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      season_number INTEGER NOT NULL, started_at INTEGER NOT NULL,
      ended_at INTEGER, is_active INTEGER DEFAULT 1
    )`,
    `ALTER TABLE raids ADD COLUMN reward_exp INTEGER DEFAULT 0`,
    `ALTER TABLE raids ADD COLUMN is_mega INTEGER DEFAULT 0`,
    `CREATE TABLE IF NOT EXISTS inventory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trainer_id TEXT NOT NULL, item_id TEXT NOT NULL,
      item_name TEXT NOT NULL, quantity INTEGER DEFAULT 1,
      item_data TEXT DEFAULT '{}',
      UNIQUE(trainer_id, item_id)
    )`,
    `CREATE TABLE IF NOT EXISTS trade_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT, group_id TEXT NOT NULL,
      proposer_id TEXT NOT NULL, recipient_id TEXT NOT NULL,
      proposer_pokemon_id INTEGER NOT NULL, recipient_pokemon_id INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending', expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, accepted_at INTEGER
    )`,
    `CREATE INDEX IF NOT EXISTS idx_trade_pending ON trade_sessions(status, recipient_id, expires_at)`,
    `ALTER TABLE trainers ADD COLUMN avatar_url TEXT`,
    `ALTER TABLE trainers ADD COLUMN last_heal INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN last_raid INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN last_elite_loss INTEGER DEFAULT 0`,
    `ALTER TABLE trainers ADD COLUMN last_gym_loss INTEGER DEFAULT 0`,
    `CREATE TABLE IF NOT EXISTS pokemon_farms (
      trainer_id TEXT PRIMARY KEY,
      level INTEGER DEFAULT 1,
      plots TEXT DEFAULT '[]',
      inventory TEXT DEFAULT '{}',
      beehive_last_harvest INTEGER DEFAULT 0,
      fishing_last_harvest INTEGER DEFAULT 0,
      mining_last_harvest INTEGER DEFAULT 0,
      generator_last_harvest INTEGER DEFAULT 0,
      spirit_last_harvest INTEGER DEFAULT 0,
      livestock_last_harvest INTEGER DEFAULT 0,
      updated_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      FOREIGN KEY (trainer_id) REFERENCES trainers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS pokemon_pets (
      trainer_id TEXT PRIMARY KEY,
      pokemon_id INTEGER UNIQUE NOT NULL,
      health INTEGER DEFAULT 100,
      hunger INTEGER DEFAULT 100,
      thirst INTEGER DEFAULT 100,
      happiness INTEGER DEFAULT 100,
      last_interaction INTEGER DEFAULT (strftime('%s','now') * 1000),
      last_tick INTEGER DEFAULT (strftime('%s','now') * 1000),
      total_xp_generated INTEGER DEFAULT 0,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      FOREIGN KEY (trainer_id) REFERENCES trainers(id),
      FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS profile_jid_aliases (
      jid TEXT PRIMARY KEY,
      peer_id TEXT NOT NULL UNIQUE,
      CHECK(jid <> peer_id)
    )`,
    `CREATE TABLE IF NOT EXISTS profile_likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      target_id TEXT NOT NULL,
      liker_id TEXT NOT NULL,
      created_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      UNIQUE(target_id, liker_id)
    )`,
    `ALTER TABLE group_settings ADD COLUMN spawn_timer_minutes INTEGER DEFAULT 15`,
    // Combate Ginásio/Elite Four/Champion 2.0 (batalha interativa de equipe
    // contra NPC). Tabela própria e separada de `battles` (PvP) para que uma
    // falha ou troca de regra aqui nunca arrisque o fluxo de PvP existente.
    `CREATE TABLE IF NOT EXISTS npc_battles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      group_id TEXT NOT NULL,
      mode TEXT NOT NULL,
      context_id TEXT,
      arena_theme TEXT DEFAULT 'default',
      battle_mode TEXT DEFAULT 'gym',
      npc_label TEXT,
      player_party_ids TEXT NOT NULL DEFAULT '[]',
      player_moves_cache TEXT NOT NULL DEFAULT '{}',
      player_types_cache TEXT NOT NULL DEFAULT '{}',
      player_active_id INTEGER,
      npc_team TEXT NOT NULL DEFAULT '[]',
      npc_active_index INTEGER DEFAULT 0,
      turn INTEGER DEFAULT 1,
      current_turn TEXT NOT NULL DEFAULT 'player',
      status TEXT NOT NULL DEFAULT 'active',
      reward_payload TEXT NOT NULL DEFAULT '{}',
      reward_granted INTEGER DEFAULT 0,
      battle_log TEXT NOT NULL DEFAULT '[]',
      started_at INTEGER DEFAULT (strftime('%s','now') * 1000),
      last_action INTEGER DEFAULT (strftime('%s','now') * 1000),
      expires_at INTEGER NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_npc_battles_active ON npc_battles(user_id, group_id, status)`,
    // Correção de integridade (snapshot real da equipe): `player_snapshot`
    // guarda o estado COMPLETO e congelado de cada Pokémon do jogador no
    // início da sessão (stats, HP atual, status, golpes com PP/PP máximo,
    // tipos, slot original). A partir deste snapshot, qualquer comando fora
    // da batalha (!curar, !lider, box, venda, troca, síntese, evolução etc.)
    // deixa de poder interferir no combate em andamento — ver npcBattle.js e
    // docs/COMBATE_GINASIO_2_0.md (seção "Isolamento da Sessão").
    `ALTER TABLE npc_battles ADD COLUMN player_snapshot TEXT NOT NULL DEFAULT '[]'`,
    // Garante que o estado final (HP/status/PP) do snapshot só seja aplicado
    // de volta aos Pokémon reais do jogador exatamente uma vez por sessão,
    // mesmo em caso de retry/reconexão/expiração processada mais de uma vez.
    `ALTER TABLE npc_battles ADD COLUMN snapshot_applied INTEGER DEFAULT 0`
  ];
  for (const sql of migrations) {
    try { db.exec(sql); } catch (e) { /* ignorar duplicatas */ }
  }
}

async function repairPokemonRarities() {
  try {
    const pokemons = db.prepare("SELECT id, species_id, rarity FROM pokemon WHERE rarity IS NULL OR rarity = ''").all();
    if (!pokemons || pokemons.length === 0) return;

    const { getPokemonRarity } = await import('./pokeapi.js');
    const updateStmt = db.prepare('UPDATE pokemon SET rarity = ? WHERE id = ?');

    let repaired = 0;
    db.transaction(() => {
      for (const p of pokemons) {
        const correctRarity = getPokemonRarity(p.species_id);
        if (correctRarity && p.rarity !== correctRarity) {
          updateStmt.run(correctRarity, p.id);
          repaired++;
        }
      }
    })();
    if (repaired > 0) {
      console.log(`🛠️ [DB Migration] Corrigida raridade de ${repaired} Pokémon no banco de dados!`);
    }
  } catch (e) {
    console.error('[DB Repair] Erro ao reparar raridades:', e.message);
  }
}

function insertDefaultGyms() {
  const insertGym = db.prepare(`INSERT INTO gyms (name, type, badge_name, leader_name, leader_pokemon, difficulty, region, reward_coins, reward_exp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const gyms = [
    ['Ginásio de Pewter City','rock','Boulder Badge','Brock','[{"id":74,"name":"geodude","level":12},{"id":95,"name":"onix","level":14}]',1,'kanto',500,200],
    ['Ginásio de Cerulean City','water','Cascade Badge','Misty','[{"id":120,"name":"staryu","level":18},{"id":121,"name":"starmie","level":21}]',2,'kanto',800,350],
    ['Ginásio de Vermilion City','electric','Thunder Badge','Lt. Surge','[{"id":100,"name":"voltorb","level":21},{"id":26,"name":"raichu","level":24}]',3,'kanto',1200,500],
    ['Ginásio de Celadon City','grass','Rainbow Badge','Erika','[{"id":71,"name":"victreebel","level":29},{"id":114,"name":"tangela","level":24},{"id":45,"name":"vileplume","level":29}]',4,'kanto',1600,700],
    ['Ginásio de Fuchsia City','poison','Soul Badge','Koga','[{"id":109,"name":"koffing","level":37},{"id":110,"name":"weezing","level":39},{"id":89,"name":"muk","level":43}]',5,'kanto',2000,900],
    ['Ginásio de Saffron City','psychic','Marsh Badge','Sabrina','[{"id":64,"name":"kadabra","level":38},{"id":122,"name":"mr-mime","level":37},{"id":65,"name":"alakazam","level":43}]',6,'kanto',2500,1100],
    ['Ginásio de Cinnabar Island','fire','Volcano Badge','Blaine','[{"id":58,"name":"growlithe","level":42},{"id":77,"name":"ponyta","level":40},{"id":78,"name":"rapidash","level":42},{"id":59,"name":"arcanine","level":47}]',7,'kanto',3000,1400],
    ['Ginásio de Viridian City','ground','Earth Badge','Giovanni','[{"id":111,"name":"rhyhorn","level":45},{"id":51,"name":"dugtrio","level":42},{"id":112,"name":"rhydon","level":50}]',8,'kanto',4000,1800],
  ];
  db.transaction((gyms) => { for (const g of gyms) insertGym.run(...g); })(gyms);
}

function getSystemSetting(key, defaultValue = null) {
  const db = getDB();
  db.exec("CREATE TABLE IF NOT EXISTS system_settings (key TEXT PRIMARY KEY, value TEXT)");
  const row = db.prepare("SELECT value FROM system_settings WHERE key = ?").get(key);
  return row ? row.value : defaultValue;
}

function setSystemSetting(key, value) {
  const db = getDB();
  db.exec("CREATE TABLE IF NOT EXISTS system_settings (key TEXT PRIMARY KEY, value TEXT)");
  db.prepare("INSERT INTO system_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(key, String(value));
}

export function getGroupChampionshipSettings(groupId) {
  const db = getDB();
  if (!groupId) return { championship_mode: 0, championship_turn_time: 30, championship_max_switches: 2 };
  db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
  const row = db.prepare('SELECT championship_mode, championship_turn_time, championship_max_switches FROM group_settings WHERE group_id = ?').get(groupId);
  return {
    championship_mode: row?.championship_mode || 0,
    championship_turn_time: row?.championship_turn_time ?? 30,
    championship_max_switches: row?.championship_max_switches ?? 2
  };
}

export function updateGroupChampionshipSettings(groupId, updates = {}) {
  const db = getDB();
  if (!groupId) return;
  db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
  
  const current = getGroupChampionshipSettings(groupId);
  const newMode = updates.championship_mode !== undefined ? updates.championship_mode : current.championship_mode;
  const newTurnTime = updates.championship_turn_time !== undefined ? updates.championship_turn_time : current.championship_turn_time;
  const newMaxSwitches = updates.championship_max_switches !== undefined ? updates.championship_max_switches : current.championship_max_switches;

  db.prepare(`
    UPDATE group_settings 
    SET championship_mode = ?, championship_turn_time = ?, championship_max_switches = ?
    WHERE group_id = ?
  `).run(newMode, newTurnTime, newMaxSwitches, groupId);
}

function getDB() {
  if (!db) return initDatabase();
  return db;
}

function checkpointPokemonDatabase() {
  if (!db) return false;
  try {
    db.pragma('wal_checkpoint(TRUNCATE)');
    return true;
  } catch (error) {
    console.error(`[POKEMON DB] Falha ao consolidar WAL no desligamento: ${error.message}`);
    return false;
  }
}

function resetPokemonDatabase() {
  const dbInstance = getDB();
  dbInstance.pragma('foreign_keys = OFF');
  const tables = [
    'pokemon_pets',
    'pokemon_farms',
    'inventory',
    'pokedex',
    'market_listings',
    'pokemon',
    'trainers',
    'battles',
    'raids',
    'active_spawns',
    'clans',
    'pokemon_logs'
  ];

  dbInstance.transaction(() => {
    for (const table of tables) {
      try {
        dbInstance.prepare(`DELETE FROM ${table}`).run();
      } catch (e) {
        console.error(`[DB RESET] Erro ao deletar tabela ${table}:`, e);
      }
    }
  })();

  dbInstance.pragma('foreign_keys = ON');
  return true;
}

export { initDatabase, initDatabase as initPokemonDB, getDB, getSystemSetting, setSystemSetting, resetPokemonDatabase, checkpointPokemonDatabase };
export default getDB;

