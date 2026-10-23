# Fontes e declarações compartilhadas

As declarações de módulo abaixo guardam tabelas de custo, cooldown, textos e objetos usados pelas funções. Nenhum arquivo de credenciais/configuração ou sessão foi copiado. Expressões são código original, sem avaliação.

## start/dados/src/funcs/downloads/alldl.js

[start/dados/src/funcs/downloads/alldl.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/alldl.js:1>)


## start/dados/src/funcs/downloads/apkmod.js

[start/dados/src/funcs/downloads/apkmod.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/apkmod.js:1>)

````javascript
const CONFIG = {
  API: {
    BASE_URL: 'https://apkmodct.com',
    TIMEOUT: 120000,
    HEADERS: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
    }
  },
  CACHE: {
    MAX_SIZE: 100,
    EXPIRE_TIME: 30 * 60 * 1000 // 30 minutos
  },
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000
  },
  SELECTORS: {
    SEARCH: {
      POST: 'div.post a',
      IMAGE: 'figure.home-icon img'
    },
    POST: {
      DESCRIPTION: 'meta[name="description"]',
      TABLE: 'table.table-bordered tr',
      MAIN_LINK: 'div.main-pic a'
    },
    DOWNLOAD: {
      LINK: 'div.col-xs-12 a'
    }
  }
};
````

````javascript
const cache = new APKCache();
````

````javascript
const client = new APKClient();
````

## start/dados/src/funcs/downloads/bandcamp.js

[start/dados/src/funcs/downloads/bandcamp.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/bandcamp.js:1>)


## start/dados/src/funcs/downloads/dailymotion.js

[start/dados/src/funcs/downloads/dailymotion.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/dailymotion.js:1>)


## start/dados/src/funcs/downloads/facebook.js

[start/dados/src/funcs/downloads/facebook.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/facebook.js:1>)

````javascript
const BASE_URL = 'https://nayan-video-downloader.vercel.app';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

## start/dados/src/funcs/downloads/filmes.js

[start/dados/src/funcs/downloads/filmes.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/filmes.js:1>)

````javascript
const CONFIG = {
  API_BASE_URL: 'https://cog.api.br',
  TIMEOUT: 10000
};
````

````javascript
const axiosInstance = axios.create({
  timeout: CONFIG.TIMEOUT
});
````

## start/dados/src/funcs/downloads/igdl.js

[start/dados/src/funcs/downloads/igdl.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/igdl.js:1>)

````javascript
const BASE_URL = 'https://nayan-video-downloader.vercel.app/ndown';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 60 * 60 * 1000;
````

## start/dados/src/funcs/downloads/lyrics.js

[start/dados/src/funcs/downloads/lyrics.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/lyrics.js:1>)


## start/dados/src/funcs/downloads/mcplugins.js

[start/dados/src/funcs/downloads/mcplugins.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/mcplugins.js:1>)

````javascript
const CONFIG = {
  API: {
    BASE_URL: 'https://modrinth.com',
    TIMEOUT: 120000,
    HEADERS: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
    }
  },
  SEARCH: {
    MAX_RESULTS: 5,
    MIN_DESCRIPTION_LENGTH: 20
  },
  CACHE: {
    MAX_SIZE: 100,
    EXPIRE_TIME: 30 * 60 * 1000 // 30 minutos
  },
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000
  },
  SELECTORS: {
    PROJECT_CARD: '.project-card.base-card.padding-bg',
    TITLE: '.name',
    DESCRIPTION: '.description',
    LINK: 'a',
    ICON: 'img',
    AUTHOR: '.author .title-link',
    VERSION: '.version',
    DOWNLOADS: '.downloads',
    CATEGORIES: '.categories .category'
  }
};
````

````javascript
const cache = new PluginCache();
````

````javascript
const client = new ModrinthClient();
````

## start/dados/src/funcs/downloads/pinterest.js

[start/dados/src/funcs/downloads/pinterest.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/pinterest.js:1>)

````javascript
const BASE_URL = 'https://br.pinterest.com';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

````javascript
const MOBILE_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Linux; Android 10; SM-G975F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/88.0.4324.152 Mobile Safari/537.36'
};
````

````javascript
const DESKTOP_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
};
````

````javascript
const PIN_REGEX = /^https?:\/\/(?:[a-zA-Z0-9-]+\.)?pinterest\.\w{2,6}(?:\.\w{2})?\/pin\/\d+|https?:\/\/pin\.it\/[a-zA-Z0-9]+/;
````

## start/dados/src/funcs/downloads/reddit.js

[start/dados/src/funcs/downloads/reddit.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/reddit.js:1>)


## start/dados/src/funcs/downloads/series.js

[start/dados/src/funcs/downloads/series.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/series.js:1>)

````javascript
const CONFIG = {
  API_BASE_URL: 'https://cog.api.br',
  TIMEOUT: 10000
};
````

````javascript
const axiosInstance = axios.create({
  timeout: CONFIG.TIMEOUT
});
````

## start/dados/src/funcs/downloads/soundcloud.js

[start/dados/src/funcs/downloads/soundcloud.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/soundcloud.js:1>)

````javascript
const BASE_URL = 'https://nayan-video-downloader.vercel.app';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

## start/dados/src/funcs/downloads/spotify.js

[start/dados/src/funcs/downloads/spotify.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/spotify.js:1>)

````javascript
const SEARCH_BASE_URL = 'https://nayan-video-downloader.vercel.app';
````

````javascript
const DOWNLOAD_BASE_URL = 'https://spotisaver.net';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

````javascript
const SPOTISAVER_HEADERS = {
  'accept': '*/*',
  'accept-language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
  'sec-fetch-dest': 'empty',
  'sec-fetch-mode': 'cors',
  'sec-fetch-site': 'same-origin',
  'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
};
````

## start/dados/src/funcs/downloads/streamable.js

[start/dados/src/funcs/downloads/streamable.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/streamable.js:1>)


## start/dados/src/funcs/downloads/tiktok.js

[start/dados/src/funcs/downloads/tiktok.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/tiktok.js:1>)

````javascript
const BASE_URL = 'https://www.tikwm.com/api';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 60 * 60 * 1000;
````

````javascript
const TIKWM_HEADERS = {
  'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'Cookie': 'current_language=pt-BR',
  'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Encoding': 'gzip, deflate',
  'Accept-Language': 'en-US,en;q=0.9',
  'Referer': 'https://www.tikwm.com/'
};
````

## start/dados/src/funcs/downloads/twitch.js

[start/dados/src/funcs/downloads/twitch.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/twitch.js:1>)

````javascript
const BASE_URL = 'https://cog.api.br/api/v1/twitch';
````

## start/dados/src/funcs/downloads/vimeo.js

[start/dados/src/funcs/downloads/vimeo.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/vimeo.js:1>)

````javascript
const BASE_URL = 'https://cog.api.br/api/v1/vimeo';
````

## start/dados/src/funcs/downloads/youtube.js

[start/dados/src/funcs/downloads/youtube.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/downloads/youtube.js:1>)

````javascript
const CONFIG = {
  TIMEOUT: 60000,
  DOWNLOAD_TIMEOUT: 180000,
  USER_AGENT: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
};
````

````javascript
const savetube = new SaveTube();
````

````javascript
const ytmp3 = mp3;
````

````javascript
const ytmp4 = mp4;
````

## start/dados/src/funcs/exports.js

[start/dados/src/funcs/exports.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/exports.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const require = createRequire(import.meta.url);
````

````javascript
let modulesPromise;
````

````javascript
const modules = await loadModules();
````

````javascript
const safeModules = new Proxy(modules, {
    get(target, prop) {
        if (!(prop in target)) {
            console.warn(`[EXPORTS] Module '${prop}' not found in exports`);
            return undefined;
        }
        const value = target[prop];
        if (typeof value === 'object' && value !== null) {
            // Add property access validation for objects
            return new Proxy(value, {
                get(obj, key) {
                    if (!(key in obj)) {
                        console.warn(`[EXPORTS] Property '${key}' not found in module '${prop}'`);
                        return undefined;
                    }
                    return obj[key];
                }
            });
        }
        return value;
    }
});
````

## start/dados/src/funcs/mlbb.js

[start/dados/src/funcs/mlbb.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const configPath = path.join(__dirname, '../config.json');
````

````javascript
const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
````

````javascript
const dbPath = path.join(__dirname, '../../database/mlbb.json');
````

````javascript
const heroesPath = path.join(__dirname, '../../database/herois.json');
````

````javascript
const comunidadesPath = path.join(__dirname, '../../database/mlbb_comunidades.json');
````

````javascript
const draftPath = path.join(__dirname, '../../database/mlbb_draft.json');
````

````javascript
const cacheDir = path.join(__dirname, '../../database/mlbb_cache');
````

````javascript
const MLBB_API_BASE = 'https://openmlbb.fastapicloud.dev/api';
````

````javascript
const MLBB_TOKEN = config.apikey;
````

````javascript
const CACHE_TTL = 3 * 60 * 60 * 1000;
````

````javascript
let heroIdMap = null;
````

````javascript
let equipmentMap = null;
````

## start/dados/src/funcs/mlbb_draft.js

[start/dados/src/funcs/mlbb_draft.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_draft.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const cacheDir = path.join(__dirname, '../../database/mlbb_cache');
````

````javascript
const MLBB_API_BASE = 'https://mlbb.rone.dev/api';
````

````javascript
const OPENCODE_API_KEY = '[CREDENCIAL OMITIDA]';
````

````javascript
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
````

````javascript
const OPENCODE_MODEL = 'gpt-5.6-luna';
````

````javascript
const GROQ_API_KEYS = [
  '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',
  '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',
  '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'
];
````

````javascript
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
````

````javascript
const GROQ_MODEL = 'groq/compound';
````

````javascript
let currentGroqKeyIndex = 0;
````

````javascript
const HERO_LANES = {
    // Gold Lane (Atiradores)
    "Miya": "Gold Lane", "Bruno": "Gold Lane", "Clint": "Gold Lane", "Layla": "Gold Lane", "Moskov": "Gold Lane", 
    "Karrie": "Gold Lane", "Irithel": "Gold Lane", "Lesley": "Gold Lane", "Hanabi": "Gold Lane", "Roger": "Gold Lane/Jungle", 
    "Granger": "Gold Lane/Jungle", "Claude": "Gold Lane", "Wanwan": "Gold Lane", "Popol and Kupa": "Gold Lane/Roam", 
    "Brody": "Gold Lane", "Beatrix": "Gold Lane", "Natan": "Gold Lane", "Melissa": "Gold Lane", "Ixia": "Gold Lane",

    // EXP Lane (Lutadores/Tanks)
    "Balmond": "EXP Lane/Jungle", "Zilong": "EXP Lane", "Freya": "EXP Lane", "Chou": "EXP Lane/Roam", "Sun": "EXP Lane/Jungle", 
    "Alpha": "EXP Lane/Jungle", "Ruby": "EXP Lane/Roam", "Lapu-Lapu": "EXP Lane", "Argus": "EXP Lane", "Phoveus": "EXP Lane", 
    "Paquito": "EXP Lane/Jungle", "Gloo": "EXP Lane", "Edith": "EXP Lane/Roam", "Yin": "EXP Lane/Jungle", "Arlott": "EXP Lane", 
    "Terizla": "EXP Lane", "Khaleed": "EXP Lane", "Yu Zhong": "EXP Lane", "Benedetta": "EXP Lane/Jungle", "Esmeralda": "EXP Lane/Mid", 
    "Uranus": "EXP Lane", "Thamuz": "EXP Lane", "Silvanna": "EXP Lane", "Dyrroth": "EXP Lane", "Badang": "EXP Lane", 
    "Leomord": "EXP Lane/Jungle", "Martis": "EXP Lane/Jungle", "Aldous": "EXP Lane", "Jawhead": "EXP Lane/Jungle", 
    "Guinevere": "EXP Lane/Jungle", "X.Borg": "EXP Lane", "Masha": "EXP Lane", "Cici": "EXP Lane",

    // Mid Lane (Magos)
    "Alice": "Mid Lane/EXP Lane", "Nana": "Mid Lane", "Eudora": "Mid Lane", "Gord": "Mid Lane", "Kagura": "Mid Lane", 
    "Cyclops": "Mid Lane", "Aurora": "Mid Lane", "Vexana": "Mid Lane", "Harley": "Mid Lane/Jungle", "Odette": "Mid Lane", 
    "Zhask": "Mid Lane", "Pharsa": "Mid Lane", "Valir": "Mid Lane", "Chang'e": "Mid Lane", "Selena": "Mid Lane/Roam", 
    "Lunox": "Mid Lane/Jungle", "Harith": "Mid Lane/Gold Lane", "Kadita": "Mid Lane/Roam", "Faramis": "Mid Lane/Roam", 
    "Lylia": "Mid Lane", "Cecilion": "Mid Lane", "Luo Yi": "Mid Lane", "Yve": "Mid Lane", "Valentina": "Mid Lane", 
    "Xavier": "Mid Lane", "Novaria": "Mid Lane", "Zhuxin": "Mid Lane",

    // Jungle (Assassinos/Lutadores)
    "Alucard": "Jungle", "Akai": "Jungle/Roam/EXP", "Saber": "Jungle", "Karina": "Jungle", "Fanny": "Jungle", 
    "Hayabusa": "Jungle", "Natalia": "Jungle/Roam", "Lancelot": "Jungle", "Helcurt": "Jungle/Roam", "Gusion": "Jungle/Mid", 
    "Hanzo": "Jungle", "Ling": "Jungle", "Baxia": "Jungle/Roam", "Yi Sun-shin": "Jungle", "Barats": "Jungle/EXP", 
    "Aamon": "Jungle", "Joy": "Jungle", "Nolan": "Jungle", "Fredrinn": "Jungle/EXP", "Suyou": "Jungle/EXP",

    // Roam (Tanks/Suportes)
    "Tigreal": "Roam", "Franco": "Roam", "Minotaur": "Roam", "Lolita": "Roam", "Johnson": "Roam", 
    "Gatotkaca": "Roam/EXP", "Grock": "Roam/EXP", "Hylos": "Roam", "Diggie": "Roam", "Angela": "Roam", 
    "Kaja": "Roam/EXP", "Belerick": "Roam", "Khufra": "Roam", "Carmilla": "Roam", "Atlas": "Roam", 
    "Mathilda": "Roam", "Floryn": "Roam", "Rafaela": "Roam", "Estes": "Roam", "Chip": "Roam"
};
````

````javascript
let heroIdMap = null;
````

## start/dados/src/funcs/mlbb_scraper.js

[start/dados/src/funcs/mlbb_scraper.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb_scraper.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const heroesPath = path.join(__dirname, '../../database/herois.json');
````

````javascript
const heroesImgDir = path.join(__dirname, '../../database/mlbb_cache/heroes');
````

````javascript
const itemsImgDir = path.join(__dirname, '../../database/mlbb_cache/items');
````

## start/dados/src/funcs/pokemon/battle/battle.js

[start/dados/src/funcs/pokemon/battle/battle.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/battle.js:1>)

````javascript
const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};
````

````javascript
const STATUS_CONDITIONS = {
  none: { name: 'Nenhum', emoji: '' },
  burn: { name: 'Queimadura', emoji: '🔥', damagePercent: 0.0625 },
  poison: { name: 'Envenenamento', emoji: '☠️', damagePercent: 0.125 },
  bad_poison: { name: 'Envenenamento Grave', emoji: '💜', damagePercent: 0.0625, stacks: true },
  freeze: { name: 'Congelamento', emoji: '❄️', skipTurn: 0.5 },
  sleep: { name: 'Sono', emoji: '💤', skipTurn: 1.0, turns: [1, 3] },
  paralysis: { name: 'Paralisia', emoji: '⚡', skipTurn: 0.25, speedReduction: 0.5 },
  confusion: { name: 'Confusão', emoji: '😵', selfDamage: 0.25 }
};
````

## start/dados/src/funcs/pokemon/battle/gym.js

[start/dados/src/funcs/pokemon/battle/gym.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/gym.js:1>)

````javascript
const ELITE_FOUR = [
  {
    name: 'Lorelei', type: 'ice',
    pokemon: [
      { id: 87, name: 'dewgong', level: 54 },
      { id: 91, name: 'cloyster', level: 53 },
      { id: 80, name: 'slowbro', level: 54 },
      { id: 124, name: 'jynx', level: 56 },
      { id: 131, name: 'lapras', level: 60 }
    ]
  },
  {
    name: 'Bruno', type: 'fighting',
    pokemon: [
      { id: 95, name: 'onix', level: 53 },
      { id: 107, name: 'hitmonchan', level: 55 },
      { id: 106, name: 'hitmonlee', level: 55 },
      { id: 95, name: 'onix', level: 56 },
      { id: 68, name: 'machamp', level: 58 }
    ]
  },
  {
    name: 'Agatha', type: 'ghost',
    pokemon: [
      { id: 94, name: 'gengar', level: 54 },
      { id: 93, name: 'haunter', level: 53 },
      { id: 94, name: 'gengar', level: 58 },
      { id: 42, name: 'golbat', level: 54 },
      { id: 94, name: 'gengar', level: 60 }
    ]
  },
  {
    name: 'Lance', type: 'dragon',
    pokemon: [
      { id: 148, name: 'dragonair', level: 56 },
      { id: 148, name: 'dragonair', level: 56 },
      { id: 130, name: 'gyarados', level: 58 },
      { id: 142, name: 'aerodactyl', level: 60 },
      { id: 149, name: 'dragonite', level: 62 }
    ]
  }
];
````

````javascript
const CHAMPION = {
  name: 'Blue', title: 'Campeão',
  pokemon: [
    { id: 18, name: 'pidgeot', level: 59 },
    { id: 103, name: 'exeggutor', level: 59 },
    { id: 112, name: 'rhydon', level: 61 },
    { id: 65, name: 'alakazam', level: 65 },
    { id: 130, name: 'gyarados', level: 63 },
    { id: 6, name: 'charizard', level: 65 }
  ]
};
````

## start/dados/src/funcs/pokemon/battle/npc.js

[start/dados/src/funcs/pokemon/battle/npc.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/npc.js:1>)

````javascript
const COOLDOWN_EPICO_MS = 3 * 60 * 60 * 1000;
````

````javascript
const COOLDOWN_LENDARIO_MS = 6 * 60 * 60 * 1000;
````

````javascript
const LEGENDARY_DROP_LIST = [
  { id: 144, name: 'articuno' },
  { id: 145, name: 'zapdos' },
  { id: 146, name: 'moltres' },
  { id: 243, name: 'raikou' },
  { id: 244, name: 'entei' },
  { id: 245, name: 'suicune' },
  { id: 377, name: 'regirock' },
  { id: 378, name: 'regice' },
  { id: 379, name: 'registeel' },
  { id: 480, name: 'uxie' },
  { id: 481, name: 'mesprit' },
  { id: 482, name: 'azelf' },
  { id: 638, name: 'cobalion' },
  { id: 639, name: 'terrakion' },
  { id: 640, name: 'virizion' },
  { id: 641, name: 'tornadus-incarnate' },
  { id: 642, name: 'thundurus-incarnate' },
  { id: 645, name: 'landorus-incarnate' },
  { id: 785, name: 'tapu-koko' },
  { id: 786, name: 'tapu-lele' },
  { id: 787, name: 'tapu-bulu' },
  { id: 788, name: 'tapu-fini' },
  { id: 772, name: 'type-null' },
  { id: 773, name: 'silvally' }
];
````

````javascript
const EPIC_DROP_LIST = [
  { id: 149, name: 'dragonite' },
  { id: 248, name: 'tyranitar' },
  { id: 373, name: 'salamence' },
  { id: 376, name: 'metagross' },
  { id: 445, name: 'garchomp' },
  { id: 448, name: 'lucario' },
  { id: 635, name: 'hydreigon' },
  { id: 637, name: 'volcarona' },
  { id: 706, name: 'goodra' },
  { id: 784, name: 'kommo-o' },
  { id: 887, name: 'dragapult' },
  { id: 6,   name: 'charizard' },
  { id: 9,   name: 'blastoise' },
  { id: 3,   name: 'venusaur' },
  { id: 94,  name: 'gengar' },
  { id: 65,  name: 'alakazam' },
  { id: 130, name: 'gyarados' },
  { id: 143, name: 'snorlax' },
  { id: 212, name: 'scizor' }
];
````

## start/dados/src/funcs/pokemon/battle/raid.js

[start/dados/src/funcs/pokemon/battle/raid.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/battle/raid.js:1>)

````javascript
const RAID_BOSSES = [
  // Aves Lendárias (Kanto)
  { id: 144, name: 'articuno', tier: 3, level: 60 },
  { id: 145, name: 'zapdos', tier: 3, level: 60 },
  { id: 146, name: 'moltres', tier: 3, level: 60 },
  // Cães Lendários (Johto)
  { id: 243, name: 'raikou', tier: 4, level: 65 },
  { id: 244, name: 'entei', tier: 4, level: 65 },
  { id: 245, name: 'suicune', tier: 4, level: 65 },
  // Regis / Golens Lendários (Hoenn)
  { id: 377, name: 'regirock', tier: 4, level: 65 },
  { id: 378, name: 'regice', tier: 4, level: 65 },
  { id: 379, name: 'registeel', tier: 4, level: 65 },
  // Duo Eon (Hoenn)
  { id: 380, name: 'latias', tier: 4, level: 65 },
  { id: 381, name: 'latios', tier: 4, level: 65 },
  // Guardiões do Lago (Sinnoh)
  { id: 480, name: 'uxie', tier: 4, level: 65 },
  { id: 481, name: 'mesprit', tier: 4, level: 65 },
  { id: 482, name: 'azelf', tier: 4, level: 65 },
  // Espadas da Justiça (Unova)
  { id: 638, name: 'cobalion', tier: 4, level: 65 },
  { id: 639, name: 'terrakion', tier: 4, level: 65 },
  { id: 640, name: 'virizion', tier: 4, level: 65 },
  // Forças da Natureza / Gênios (Unova)
  { id: 641, name: 'tornadus-incarnate', tier: 4, level: 65 },
  { id: 642, name: 'thundurus-incarnate', tier: 4, level: 65 },
  { id: 645, name: 'landorus-incarnate', tier: 4, level: 65 }
];
````

````javascript
const MEGA_RAID_BOSSES = [
  { id: 10033, name: 'venusaur-mega' },
  { id: 10034, name: 'charizard-mega-x' },
  { id: 10035, name: 'charizard-mega-y' },
  { id: 10036, name: 'blastoise-mega' },
  { id: 10037, name: 'alakazam-mega' },
  { id: 10038, name: 'gengar-mega' },
  { id: 10041, name: 'gyarados-mega' },
  { id: 10042, name: 'aerodactyl-mega' },
  { id: 10043, name: 'mewtwo-mega-x' },
  { id: 10044, name: 'mewtwo-mega-y' },
  { id: 10046, name: 'scizor-mega' },
  { id: 10049, name: 'tyranitar-mega' },
  { id: 10050, name: 'blaziken-mega' },
  { id: 10051, name: 'gardevoir-mega' },
  { id: 10058, name: 'garchomp-mega' },
  { id: 10059, name: 'lucario-mega' },
  { id: 10062, name: 'latias-mega' },
  { id: 10063, name: 'latios-mega' },
  { id: 10064, name: 'swampert-mega' },
  { id: 10065, name: 'sceptile-mega' },
  { id: 10076, name: 'metagross-mega' },
  { id: 10079, name: 'rayquaza-mega' },
  { id: 10089, name: 'salamence-mega' }
];
````

````javascript
const MEGA_LEGENDARY_DROP_IDS = [
  144, 145, 146, 243, 244, 245, 377, 378, 379, 480, 481, 482,
  638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 772, 773
];
````

````javascript
const EPIC_DROP_IDS = [
  149, 248, 289, 373, 376, 445, 448, 468, 635, 637, 706, 784, 887, 143, 131, 59, 130, 65, 94, 68, 212
];
````

````javascript
const RAID_TIER_CONFIG = {
  1: { minPlayers: 1, maxPlayers: 3, hpMultiplier: 1.0, rewardCoins: 1200, rewardExp: 480 },
  2: { minPlayers: 1, maxPlayers: 5, hpMultiplier: 1.5, rewardCoins: 2400, rewardExp: 960 },
  3: { minPlayers: 2, maxPlayers: 8, hpMultiplier: 2.0, rewardCoins: 4800, rewardExp: 1920 },
  4: { minPlayers: 3, maxPlayers: 10, hpMultiplier: 3.0, rewardCoins: 8400, rewardExp: 3200 },
  5: { minPlayers: 4, maxPlayers: 15, hpMultiplier: 5.0, rewardCoins: 14400, rewardExp: 6400 }
};
````

## start/dados/src/funcs/pokemon/canvas/pokemonCard.js

[start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/canvas/pokemonCard.js:1>)

````javascript
const __dirname = dirname(fileURLToPath(import.meta.url));
````

````javascript
const CACHE_DIR = join(__dirname, '../../../../../tmp/pokemon_cards');
````

````javascript
const cosmeticImgCache = new Map();
````

````javascript
const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC', stellar: '#40B5A5', unknown: '#68A090'
};
````

````javascript
const RARITY_COLORS = {
  comum: '#9E9E9E', incomum: '#4CAF50', raro: '#2196F3', epico: '#9C27B0',
  ultra_raro: '#FF9800', lendario: '#FFD700', lendario_raro: '#FFD700', mitico: '#FF4081'
};
````

## start/dados/src/funcs/pokemon/canvas/synthesisCard.js

[start/dados/src/funcs/pokemon/canvas/synthesisCard.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/canvas/synthesisCard.js:1>)

````javascript
const __dirname = dirname(fileURLToPath(import.meta.url));
````

````javascript
const CACHE_DIR = join(__dirname, '../../../../../tmp/synthesis_cards');
````

````javascript
const RARITY_THEMES = {
  comum:      { bg1: '#1a1a24', bg2: '#2b2b3d', accent: '#9E9E9E', glow: 'rgba(158,158,158,0.6)' },
  incomum:    { bg1: '#0d2417', bg2: '#163d27', accent: '#4CAF50', glow: 'rgba(76,175,80,0.7)' },
  raro:       { bg1: '#0a1d33', bg2: '#123259', accent: '#2196F3', glow: 'rgba(33,150,243,0.8)' },
  epico:      { bg1: '#230a33', bg2: '#3d1259', accent: '#9C27B0', glow: 'rgba(156,39,176,0.85)' },
  ultra_raro: { bg1: '#33190a', bg2: '#592b12', accent: '#FF9800', glow: 'rgba(255,152,0,0.9)' },
  lendario:   { bg1: '#332b0a', bg2: '#594b12', accent: '#FFD700', glow: 'rgba(255,215,0,0.95)' }
};
````

````javascript
const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC'
};
````

## start/dados/src/funcs/pokemon/commands/handler.js

[start/dados/src/funcs/pokemon/commands/handler.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/handler.js:1>)

````javascript
const rateLimits = new Map();
````

````javascript
const RATE_LIMIT_MS = 2000;
````

````javascript
let initialized = false;
````

````javascript
let activePokemonSocket = null;
````

````javascript
const activeSpawnTimers = new Map();
````

## start/dados/src/funcs/pokemon/commands/pokedono.js

[start/dados/src/funcs/pokemon/commands/pokedono.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/commands/pokedono.js:1>)


## start/dados/src/funcs/pokemon/core/backup.js

[start/dados/src/funcs/pokemon/core/backup.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/backup.js:1>)

````javascript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
````

````javascript
const MAIN_DB_DIR = path.resolve(__dirname, '../../../../database');
````

````javascript
const POKEMON_DB_DIR = path.resolve(MAIN_DB_DIR, 'pokemon');
````

````javascript
const BACKUPS_DIR = path.resolve(MAIN_DB_DIR, 'backups');
````

````javascript
const ROOT_DIR = path.resolve(__dirname, '../../../../..');
````

````javascript
const defaultConfig = {
  apiKey: "GOOGLE_API_KEY_REDACTED",
  folderId: "", // ID da pasta de destino no Google Drive (se vazio, envia para a raiz do Drive)
  enabled: true,
  maxLocalBackups: 24, // Mantém as últimas 24h salvas localmente
  maxDriveBackups: 24  // Mantém as últimas 24h salvas no Google Drive
};
````

````javascript
let isSchedulerInitialized = false;
````

## start/dados/src/funcs/pokemon/core/capture.js

[start/dados/src/funcs/pokemon/core/capture.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/capture.js:1>)

````javascript
const POKEBALLS = {
  pokeball: {
    name: 'Poké Ball', emoji: '🔴', catchRate: 1.1,
    price: 200, description: 'A Pokébola padrão.'
  },
  greatball: {
    name: 'Great Ball', emoji: '🔵', catchRate: 1.65,
    price: 600, description: 'Melhor que a Poké Ball.'
  },
  ultraball: {
    name: 'Ultra Ball', emoji: '🟡', catchRate: 2.2,
    price: 1200, description: 'Excelente taxa de captura.'
  },
  masterball: {
    name: 'Master Ball', emoji: '🟣', catchRate: 255,
    price: 99999, description: 'Captura qualquer Pokémon!'
  },
  luxuryball: {
    name: 'Luxury Ball', emoji: '⚫', catchRate: 1.1,
    price: 1000, friendshipBonus: 2,
    description: 'Aumenta a amizade do Pokémon capturado.'
  },
  premierball: {
    name: 'Premier Ball', emoji: '⚪', catchRate: 1.1,
    price: 200, description: 'Bola comemorativa.'
  },
  quickball: {
    name: 'Quick Ball', emoji: '🟤', catchRate: 5.5,
    price: 1000, firstTurnOnly: true,
    description: 'Muito eficaz no primeiro turno.'
  },
  duskball: {
    name: 'Dusk Ball', emoji: '🌑', catchRate: 3.85,
    price: 1000, nightOnly: true,
    description: 'Eficaz à noite ou em cavernas.'
  },
  repeatball: {
    name: 'Repeat Ball', emoji: '🔁', catchRate: 3.85,
    price: 1000, caughtBefore: true,
    description: 'Eficaz para Pokémon já capturados.'
  },
  timerball: {
    name: 'Timer Ball', emoji: '⏱️', catchRate: 1.1,
    price: 1000, turnBonus: true,
    description: 'Mais eficaz com o passar dos turnos.'
  },
  heavyball: {
    name: 'Heavy Ball', emoji: '⚫', catchRate: 1.1,
    price: 800, weightBonus: true,
    description: 'Eficaz contra Pokémon pesados.'
  },
  netball: {
    name: 'Net Ball', emoji: '🟢', catchRate: 3.85,
    price: 1000, typeBonus: ['water', 'bug'],
    description: 'Eficaz contra Pokémon do tipo Água e Inseto.'
  },
  diveball: {
    name: 'Dive Ball', emoji: '💙', catchRate: 3.85,
    price: 1000, biomeBonus: ['oceano', 'pantano'],
    description: 'Eficaz em ambientes aquáticos.'
  },
  beastball: {
    name: 'Beast Ball', emoji: '🔷', catchRate: 0.11,
    price: 5000, ultraBeastBonus: 5.5,
    description: 'Especial para Ultra Beasts.'
  }
};
````

````javascript
const BERRIES = {
  razz: { name: 'Razz Berry', emoji: '🍓', catchBonus: 1.5, price: 150 },
  golden_razz: { name: 'Golden Razz Berry', emoji: '⭐🍓', catchBonus: 2.5, price: 1500 },
  nanab: { name: 'Nanab Berry', emoji: '🍌', catchBonus: 1.0, calmsDown: true, price: 100 },
  pinap: { name: 'Pinap Berry', emoji: '🍍', catchBonus: 1.0, doubleCandy: true, price: 200 },
  silver_pinap: { name: 'Silver Pinap Berry', emoji: '⭐🍍', catchBonus: 1.8, doubleCandy: true, price: 800 }
};
````

## start/dados/src/funcs/pokemon/core/cosmetics.js

[start/dados/src/funcs/pokemon/core/cosmetics.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/cosmetics.js:1>)

````javascript
const __dirname = dirname(fileURLToPath(import.meta.url));
````

````javascript
const COSMETIC_NAMES = {
  bordadourada: 'Borda Dourada',
  fundosafaribronze: 'Fundo Safari Bronze',
  fundosafaridourado: 'Fundo Safari Dourado',
  fundosafariprata: 'Fundo Safari Prata'
};
````

## start/dados/src/funcs/pokemon/core/database.js

[start/dados/src/funcs/pokemon/core/database.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/database.js:1>)

````javascript
const __dirname = dirname(fileURLToPath(import.meta.url));
````

````javascript
const DB_DIR = join(__dirname, '../../../../database/pokemon');
````

````javascript
const DB_PATH = process.env.POKEMON_DB_PATH || join(DB_DIR, 'pokemon.db');
````

````javascript
let db = null;
````

## start/dados/src/funcs/pokemon/core/elo.js

[start/dados/src/funcs/pokemon/core/elo.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/elo.js:1>)

````javascript
const ELO_DIVISIONS = [
  { name: 'Bronze',    min: 0,    max: 1199, emoji: '🥉' },
  { name: 'Prata',     min: 1200, max: 1399, emoji: '🥈' },
  { name: 'Ouro',      min: 1400, max: 1599, emoji: '🥇' },
  { name: 'Platina',   min: 1600, max: 1799, emoji: '💎' },
  { name: 'Diamante',  min: 1800, max: 1999, emoji: '💠' },
  { name: 'Mestre',    min: 2000, max: 2199, emoji: '🏆' },
  { name: 'GrandMestre', min: 2200, max: 2499, emoji: '👑' },
  { name: 'Lendário',  min: 2500, max: 9999, emoji: '⭐' },
];
````

## start/dados/src/funcs/pokemon/core/evolution.js

[start/dados/src/funcs/pokemon/core/evolution.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/evolution.js:1>)

````javascript
const STONE_MAP = {
  'fire-stone': 'fire_stone',
  'fire': 'fire_stone',
  'fire_stone': 'fire_stone',

  'water-stone': 'water_stone',
  'water': 'water_stone',
  'water_stone': 'water_stone',

  'thunder-stone': 'thunder_stone',
  'thunder': 'thunder_stone',
  'thunder_stone': 'thunder_stone',

  'leaf-stone': 'leaf_stone',
  'leaf': 'leaf_stone',
  'leaf_stone': 'leaf_stone',

  'moon-stone': 'moon_stone',
  'moon': 'moon_stone',
  'moon_stone': 'moon_stone',

  'sun-stone': 'sun_stone',
  'sun': 'sun_stone',
  'sun_stone': 'sun_stone',

  'ice-stone': 'ice_stone',
  'ice': 'ice_stone',
  'ice_stone': 'ice_stone',

  'dawn-stone': 'dawn_stone',
  'dawn': 'dawn_stone',
  'dawn_stone': 'dawn_stone',

  'dusk-stone': 'dusk_stone',
  'dusk': 'dusk_stone',
  'dusk_stone': 'dusk_stone',

  'shiny-stone': 'shiny_stone',
  'shiny': 'shiny_stone',
  'shiny_stone': 'shiny_stone',

  'oval-stone': 'oval_stone',
  'oval': 'oval_stone',
  'oval_stone': 'oval_stone'
};
````

## start/dados/src/funcs/pokemon/core/farm.js

[start/dados/src/funcs/pokemon/core/farm.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/farm.js:1>)

````javascript
const FARM_PRODUCTS = {
  // Cultivos de Canteiro
  berries: { id: 'berries', name: 'Berries Variadas', emoji: '🍓', category: 'berries', growthTime: 10 * 60 * 1000, price: 5 },
  sementes: { id: 'sementes', name: 'Sementes & Flores', emoji: '🌻', category: 'planta_voador', growthTime: 10 * 60 * 1000, price: 5 },
  vegetais: { id: 'vegetais', name: 'Vegetais & Folhas', emoji: '🥦', category: 'vegetais', growthTime: 15 * 60 * 1000, price: 7 },
  frutas_citricas: { id: 'frutas_citricas', name: 'Frutas Cítricas', emoji: '🍊', category: 'eletrico', growthTime: 15 * 60 * 1000, price: 8 },
  pimentas: { id: 'pimentas', name: 'Pimentas Picantes', emoji: '🌶️', category: 'fogo', growthTime: 20 * 60 * 1000, price: 9 },
  raizes: { id: 'raizes', name: 'Raízes & Argila', emoji: '🥔', category: 'terra', growthTime: 20 * 60 * 1000, price: 9 },
  frutas_geladas: { id: 'frutas_geladas', name: 'Frutas Geladas', emoji: '🧊', category: 'gelo', growthTime: 20 * 60 * 1000, price: 11 },
  cogumelos: { id: 'cogumelos', name: 'Cogumelos Místicos', emoji: '🍄', category: 'cogumelo', growthTime: 25 * 60 * 1000, price: 14 },
  frutas_exoticas: { id: 'frutas_exoticas', name: 'Frutas Exóticas', emoji: '🐉', category: 'dragao', growthTime: 30 * 60 * 1000, price: 17 },

  // Produtos de Colmeia
  nectar: { id: 'nectar', name: 'Néctar de Flores', emoji: '🌸', category: 'inseto_fada', price: 8 },
  mel: { id: 'mel', name: 'Mel Puro', emoji: '🍯', category: 'inseto_fada', price: 10 },
  polen: { id: 'polen', name: 'Pólen Dourado', emoji: '🌼', category: 'inseto', price: 11 },

  // Produtos da Pescaria
  algas: { id: 'algas', name: 'Algas Marinhas', emoji: '🌿', category: 'agua', price: 7 },
  peixe: { id: 'peixe', name: 'Peixe Fresco', emoji: '🐟', category: 'agua_gelo', price: 8 },
  crustaceos: { id: 'crustaceos', name: 'Crustáceos', emoji: '🦀', category: 'agua', price: 10 },
  peixe_grande: { id: 'peixe_grande', name: 'Peixe Grande', emoji: '🦈', category: 'dragao_agua', price: 15 },

  // Produtos da Mineração
  sucata: { id: 'sucata', name: 'Sucata Metálica', emoji: '🔩', category: 'aco', price: 7 },
  minerais: { id: 'minerais', name: 'Minerais Raros', emoji: '🪨', category: 'pedra', price: 8 },
  ferro: { id: 'ferro', name: 'Minério de Ferro', emoji: '⚙️', category: 'aco', price: 10 },
  pedras_nutritivas: { id: 'pedras_nutritivas', name: 'Pedras Nutritivas', emoji: '🧱', category: 'pedra', price: 11 },
  cristais: { id: 'cristais', name: 'Cristais Nutritivos', emoji: '💎', category: 'pedra_psiquico', price: 14 },

  // Produtos do Gerador Elétrico
  eletricidade: { id: 'eletricidade', name: 'Carga Elétrica', emoji: '⚡', category: 'eletrico', price: 9 },
  baterias: { id: 'baterias', name: 'Bateria de Energia', emoji: '🔋', category: 'eletrico', price: 14 },
  cristais_energia: { id: 'cristais_energia', name: 'Cristal Energizado', emoji: '🔮', category: 'eletrico_psiquico', price: 17 },

  // Produtos do Coletor Espiritual
  energia_espiritual: { id: 'energia_espiritual', name: 'Energia Espiritual', emoji: '👻', category: 'fantasma', price: 11 },
  essencia_sombria: { id: 'essencia_sombria', name: 'Essência Sombria', emoji: '🌑', category: 'sombrio_fantasma', price: 15 },

  // Produtos da Pecuária
  racao_comum: { id: 'racao_comum', name: 'Ração Nutritiva', emoji: '🫘', category: 'normal', price: 5 },
  ovos: { id: 'ovos', name: 'Ovos Proteicos', emoji: '🥚', category: 'lutador_normal', price: 7 },
  carne_comum: { id: 'carne_comum', name: 'Carne Comum', emoji: '🥩', category: 'fogo_lutador', price: 8 },
  carne_premium: { id: 'carne_premium', name: 'Carne Premium', emoji: '🍖', category: 'dragao_lutador', price: 17 }
};
````

## start/dados/src/funcs/pokemon/core/logger.js

[start/dados/src/funcs/pokemon/core/logger.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/logger.js:1>)

````javascript
const LOG_TYPES = {
  CAPTURE: 'capture',
  TRADE: 'trade',
  PVP: 'pvp',
  ECONOMY: 'economy',
  RAID: 'raid',
  EVOLUTION: 'evolution',
  SPAWN: 'spawn',
  BATTLE: 'battle',
  ERROR: 'error',
  ADMIN: 'admin'
};
````

## start/dados/src/funcs/pokemon/core/pet.js

[start/dados/src/funcs/pokemon/core/pet.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pet.js:1>)

````javascript
const TYPE_DIET_MAP = {
  normal: ['racao_comum', 'vegetais', 'berries', 'carne_comum', 'ovos'],
  fire: ['carne_comum', 'carne_premium', 'pimentas', 'berries'],
  water: ['peixe', 'algas', 'crustaceos', 'berries', 'peixe_grande'],
  electric: ['frutas_citricas', 'eletricidade', 'baterias', 'cristais_energia', 'berries'],
  ice: ['peixe', 'frutas_geladas', 'peixe_grande', 'berries'],
  flying: ['sementes', 'frutas_citricas', 'peixe', 'berries'],
  bug: ['nectar', 'mel', 'polen', 'vegetais', 'sementes'],
  rock: ['minerais', 'cristais', 'pedras_nutritivas'],
  ground: ['raizes', 'minerais', 'vegetais'],
  steel: ['ferro', 'sucata', 'minerais'],
  poison: ['cogumelos', 'berries', 'algas'],
  ghost: ['energia_espiritual', 'essencia_sombria', 'cogumelos'],
  psychic: ['frutas_citricas', 'cristais', 'cogumelos', 'cristais_energia'],
  dragon: ['carne_premium', 'peixe_grande', 'frutas_exoticas', 'carne_comum'],
  fairy: ['nectar', 'mel', 'frutas_citricas', 'polen', 'berries'],
  fighting: ['carne_comum', 'ovos', 'carne_premium', 'racao_comum'],
  dark: ['carne_comum', 'essencia_sombria', 'cogumelos', 'carne_premium']
};
````

## start/dados/src/funcs/pokemon/core/pokeapi.js

[start/dados/src/funcs/pokemon/core/pokeapi.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/pokeapi.js:1>)

````javascript
const SPECIAL_FORM_MAP = {
  10001: { name: 'deoxys-attack', base: 'deoxys', speciesId: 386 },
  10002: { name: 'deoxys-defense', base: 'deoxys', speciesId: 386 },
  10003: { name: 'deoxys-speed', base: 'deoxys', speciesId: 386 },
  10004: { name: 'wormadam-sandy', base: 'wormadam', speciesId: 413 },
  10005: { name: 'wormadam-trash', base: 'wormadam', speciesId: 413 },
  10006: { name: 'shaymin-sky', base: 'shaymin', speciesId: 492 },
  10007: { name: 'giratina-origin', base: 'giratina', speciesId: 487 },
  10008: { name: 'rotom-heat', base: 'rotom', speciesId: 479 },
  10009: { name: 'rotom-wash', base: 'rotom', speciesId: 479 },
  10010: { name: 'rotom-frost', base: 'rotom', speciesId: 479 },
  10011: { name: 'rotom-fan', base: 'rotom', speciesId: 479 },
  10012: { name: 'rotom-mow', base: 'rotom', speciesId: 479 },
  10013: { name: 'castform-sunny', base: 'castform', speciesId: 351 },
  10014: { name: 'castform-rainy', base: 'castform', speciesId: 351 },
  10015: { name: 'castform-snowy', base: 'castform', speciesId: 351 },
  10016: { name: 'basculin-blue-striped', base: 'basculin', speciesId: 550 },
  10017: { name: 'darmanitan-zen', base: 'darmanitan', speciesId: 555 },
  10018: { name: 'meloetta-pirouette', base: 'meloetta', speciesId: 648 },
  10019: { name: 'tornadus-therian', base: 'tornadus', speciesId: 641 },
  10020: { name: 'thundurus-therian', base: 'thundurus', speciesId: 642 },
  10021: { name: 'landorus-therian', base: 'landorus', speciesId: 645 },
  10022: { name: 'kyurem-black', base: 'kyurem', speciesId: 646 },
  10023: { name: 'kyurem-white', base: 'kyurem', speciesId: 646 },
  10024: { name: 'keldeo-resolute', base: 'keldeo', speciesId: 647 },
  10025: { name: 'meowstic-female', base: 'meowstic', speciesId: 678 },
  10026: { name: 'aegislash-blade', base: 'aegislash', speciesId: 681 },
  10027: { name: 'pumpkaboo-small', base: 'pumpkaboo', speciesId: 710 },
  10028: { name: 'pumpkaboo-large', base: 'pumpkaboo', speciesId: 710 },
  10029: { name: 'pumpkaboo-super', base: 'pumpkaboo', speciesId: 710 },
  10030: { name: 'gourgeist-small', base: 'gourgeist', speciesId: 711 },
  10031: { name: 'gourgeist-large', base: 'gourgeist', speciesId: 711 },
  10032: { name: 'gourgeist-super', base: 'gourgeist', speciesId: 711 },
  10033: { name: 'venusaur-mega', base: 'venusaur', speciesId: 3 },
  10034: { name: 'charizard-mega-x', base: 'charizard', speciesId: 6 },
  10035: { name: 'charizard-mega-y', base: 'charizard', speciesId: 6 },
  10036: { name: 'blastoise-mega', base: 'blastoise', speciesId: 9 },
  10037: { name: 'alakazam-mega', base: 'alakazam', speciesId: 65 },
  10038: { name: 'gengar-mega', base: 'gengar', speciesId: 94 },
  10039: { name: 'kangaskhan-mega', base: 'kangaskhan', speciesId: 115 },
  10040: { name: 'pinsir-mega', base: 'pinsir', speciesId: 127 },
  10041: { name: 'gyarados-mega', base: 'gyarados', speciesId: 130 },
  10042: { name: 'aerodactyl-mega', base: 'aerodactyl', speciesId: 142 },
  10043: { name: 'mewtwo-mega-x', base: 'mewtwo', speciesId: 150 },
  10044: { name: 'mewtwo-mega-y', base: 'mewtwo', speciesId: 150 },
  10045: { name: 'ampharos-mega', base: 'ampharos', speciesId: 181 },
  10046: { name: 'scizor-mega', base: 'scizor', speciesId: 212 },
  10047: { name: 'heracross-mega', base: 'heracross', speciesId: 214 },
  10048: { name: 'houndoom-mega', base: 'houndoom', speciesId: 229 },
  10049: { name: 'tyranitar-mega', base: 'tyranitar', speciesId: 248 },
  10050: { name: 'blaziken-mega', base: 'blaziken', speciesId: 257 },
  10051: { name: 'gardevoir-mega', base: 'gardevoir', speciesId: 282 },
  10052: { name: 'mawile-mega', base: 'mawile', speciesId: 303 },
  10053: { name: 'aggron-mega', base: 'aggron', speciesId: 306 },
  10054: { name: 'medicham-mega', base: 'medicham', speciesId: 308 },
  10055: { name: 'manectric-mega', base: 'manectric', speciesId: 310 },
  10056: { name: 'banette-mega', base: 'banette', speciesId: 354 },
  10057: { name: 'absol-mega', base: 'absol', speciesId: 359 },
  10058: { name: 'garchomp-mega', base: 'garchomp', speciesId: 445 },
  10059: { name: 'lucario-mega', base: 'lucario', speciesId: 448 },
  10060: { name: 'abomasnow-mega', base: 'abomasnow', speciesId: 460 },
  10061: { name: 'floette-eternal', base: 'floette', speciesId: 670 },
  10062: { name: 'latias-mega', base: 'latias', speciesId: 380 },
  10063: { name: 'latios-mega', base: 'latios', speciesId: 381 },
  10064: { name: 'swampert-mega', base: 'swampert', speciesId: 260 },
  10065: { name: 'sceptile-mega', base: 'sceptile', speciesId: 254 },
  10066: { name: 'sableye-mega', base: 'sableye', speciesId: 302 },
  10067: { name: 'altaria-mega', base: 'altaria', speciesId: 334 },
  10068: { name: 'gallade-mega', base: 'gallade', speciesId: 475 },
  10069: { name: 'audino-mega', base: 'audino', speciesId: 531 },
  10070: { name: 'sharpedo-mega', base: 'sharpedo', speciesId: 319 },
  10071: { name: 'slowbro-mega', base: 'slowbro', speciesId: 80 },
  10072: { name: 'steelix-mega', base: 'steelix', speciesId: 208 },
  10073: { name: 'pidgeot-mega', base: 'pidgeot', speciesId: 18 },
  10074: { name: 'glalie-mega', base: 'glalie', speciesId: 362 },
  10075: { name: 'diancie-mega', base: 'diancie', speciesId: 719 },
  10076: { name: 'metagross-mega', base: 'metagross', speciesId: 376 },
  10077: { name: 'kyogre-primal', base: 'kyogre', speciesId: 382 },
  10078: { name: 'groudon-primal', base: 'groudon', speciesId: 383 },
  10079: { name: 'rayquaza-mega', base: 'rayquaza', speciesId: 384 },
  10080: { name: 'pikachu-rock-star', base: 'pikachu', speciesId: 25 },
  10081: { name: 'pikachu-belle', base: 'pikachu', speciesId: 25 },
  10082: { name: 'pikachu-pop-star', base: 'pikachu', speciesId: 25 },
  10083: { name: 'pikachu-phd', base: 'pikachu', speciesId: 25 },
  10084: { name: 'pikachu-libre', base: 'pikachu', speciesId: 25 },
  10085: { name: 'pikachu-cosplay', base: 'pikachu', speciesId: 25 },
  10086: { name: 'hoopa-unbound', base: 'hoopa', speciesId: 720 },
  10087: { name: 'camerupt-mega', base: 'camerupt', speciesId: 323 },
  10088: { name: 'lopunny-mega', base: 'lopunny', speciesId: 428 },
  10089: { name: 'salamence-mega', base: 'salamence', speciesId: 373 },
  10090: { name: 'beedrill-mega', base: 'beedrill', speciesId: 15 },
  10091: { name: 'rattata-alola', base: 'rattata', speciesId: 19 },
  10092: { name: 'raticate-alola', base: 'raticate', speciesId: 20 },
  10093: { name: 'raticate-totem-alola', base: 'raticate', speciesId: 20 },
  10094: { name: 'pikachu-original-cap', base: 'pikachu', speciesId: 25 },
  10095: { name: 'pikachu-hoenn-cap', base: 'pikachu', speciesId: 25 },
  10096: { name: 'pikachu-sinnoh-cap', base: 'pikachu', speciesId: 25 },
  10097: { name: 'pikachu-unova-cap', base: 'pikachu', speciesId: 25 },
  10098: { name: 'pikachu-kalos-cap', base: 'pikachu', speciesId: 25 },
  10099: { name: 'pikachu-alola-cap', base: 'pikachu', speciesId: 25 },
  10100: { name: 'raichu-alola', base: 'raichu', speciesId: 26 },
  10101: { name: 'sandshrew-alola', base: 'sandshrew', speciesId: 27 },
  10102: { name: 'sandslash-alola', base: 'sandslash', speciesId: 28 },
  10103: { name: 'vulpix-alola', base: 'vulpix', speciesId: 37 },
  10104: { name: 'ninetales-alola', base: 'ninetales', speciesId: 38 },
  10105: { name: 'diglett-alola', base: 'diglett', speciesId: 50 },
  10106: { name: 'dugtrio-alola', base: 'dugtrio', speciesId: 51 },
  10107: { name: 'meowth-alola', base: 'meowth', speciesId: 52 },
  10108: { name: 'persian-alola', base: 'persian', speciesId: 53 },
  10109: { name: 'geodude-alola', base: 'geodude', speciesId: 74 },
  10110: { name: 'graveler-alola', base: 'graveler', speciesId: 75 },
  10111: { name: 'golem-alola', base: 'golem', speciesId: 76 },
  10112: { name: 'grimer-alola', base: 'grimer', speciesId: 88 },
  10113: { name: 'muk-alola', base: 'muk', speciesId: 89 },
  10114: { name: 'exeggutor-alola', base: 'exeggutor', speciesId: 103 },
  10115: { name: 'marowak-alola', base: 'marowak', speciesId: 105 },
  10116: { name: 'greninja-battle-bond', base: 'greninja', speciesId: 658 },
  10117: { name: 'greninja-ash', base: 'greninja', speciesId: 658 },
  10118: { name: 'zygarde-10-power-construct', base: 'zygarde', speciesId: 718 },
  10119: { name: 'zygarde-50-power-construct', base: 'zygarde', speciesId: 718 },
  10120: { name: 'zygarde-complete', base: 'zygarde', speciesId: 718 },
  10121: { name: 'gumshoos-totem', base: 'gumshoos', speciesId: 735 },
  10122: { name: 'vikavolt-totem', base: 'vikavolt', speciesId: 738 },
  10123: { name: 'oricorio-pom-pom', base: 'oricorio', speciesId: 741 },
  10124: { name: 'oricorio-pau', base: 'oricorio', speciesId: 741 },
  10125: { name: 'oricorio-sensu', base: 'oricorio', speciesId: 741 },
  10126: { name: 'lycanroc-midnight', base: 'lycanroc', speciesId: 745 },
  10127: { name: 'wishiwashi-school', base: 'wishiwashi', speciesId: 746 },
  10128: { name: 'lurantis-totem', base: 'lurantis', speciesId: 754 },
  10129: { name: 'salazzle-totem', base: 'salazzle', speciesId: 758 },
  10130: { name: 'minior-orange-meteor', base: 'minior', speciesId: 774 },
  10131: { name: 'minior-yellow-meteor', base: 'minior', speciesId: 774 },
  10132: { name: 'minior-green-meteor', base: 'minior', speciesId: 774 },
  10133: { name: 'minior-blue-meteor', base: 'minior', speciesId: 774 },
  10134: { name: 'minior-indigo-meteor', base: 'minior', speciesId: 774 },
  10135: { name: 'minior-violet-meteor', base: 'minior', speciesId: 774 },
  10136: { name: 'minior-red', base: 'minior', speciesId: 774 },
  10137: { name: 'minior-orange', base: 'minior', speciesId: 774 },
  10138: { name: 'minior-yellow', base: 'minior', speciesId: 774 },
  10139: { name: 'minior-green', base: 'minior', speciesId: 774 },
  10140: { name: 'minior-blue', base: 'minior', speciesId: 774 },
  10141: { name: 'minior-indigo', base: 'minior', speciesId: 774 },
  10142: { name: 'minior-violet', base: 'minior', speciesId: 774 },
  10143: { name: 'mimikyu-busted', base: 'mimikyu', speciesId: 778 },
  10144: { name: 'mimikyu-totem-disguised', base: 'mimikyu', speciesId: 778 },
  10145: { name: 'mimikyu-totem-busted', base: 'mimikyu', speciesId: 778 },
  10146: { name: 'kommo-o-totem', base: 'kommo', speciesId: 784 },
  10147: { name: 'magearna-original', base: 'magearna', speciesId: 801 },
  10148: { name: 'pikachu-partner-cap', base: 'pikachu', speciesId: 25 },
  10149: { name: 'marowak-totem', base: 'marowak', speciesId: 105 },
  10150: { name: 'ribombee-totem', base: 'ribombee', speciesId: 743 },
  10151: { name: 'rockruff-own-tempo', base: 'rockruff', speciesId: 744 },
  10152: { name: 'lycanroc-dusk', base: 'lycanroc', speciesId: 745 },
  10153: { name: 'araquanid-totem', base: 'araquanid', speciesId: 752 },
  10154: { name: 'togedemaru-totem', base: 'togedemaru', speciesId: 777 },
  10155: { name: 'necrozma-dusk', base: 'necrozma', speciesId: 800 },
  10156: { name: 'necrozma-dawn', base: 'necrozma', speciesId: 800 },
  10157: { name: 'necrozma-ultra', base: 'necrozma', speciesId: 800 },
  10158: { name: 'pikachu-starter', base: 'pikachu', speciesId: 25 },
  10159: { name: 'eevee-starter', base: 'eevee', speciesId: 133 },
  10160: { name: 'pikachu-world-cap', base: 'pikachu', speciesId: 25 },
  10161: { name: 'meowth-galar', base: 'meowth', speciesId: 52 },
  10162: { name: 'ponyta-galar', base: 'ponyta', speciesId: 77 },
  10163: { name: 'rapidash-galar', base: 'rapidash', speciesId: 78 },
  10164: { name: 'slowpoke-galar', base: 'slowpoke', speciesId: 79 },
  10165: { name: 'slowbro-galar', base: 'slowbro', speciesId: 80 },
  10166: { name: 'farfetchd-galar', base: 'farfetchd', speciesId: 83 },
  10167: { name: 'weezing-galar', base: 'weezing', speciesId: 110 },
  10168: { name: 'mr-mime-galar', base: 'mr-mime', speciesId: 122 },
  10169: { name: 'articuno-galar', base: 'articuno', speciesId: 144 },
  10170: { name: 'zapdos-galar', base: 'zapdos', speciesId: 145 },
  10171: { name: 'moltres-galar', base: 'moltres', speciesId: 146 },
  10172: { name: 'slowking-galar', base: 'slowking', speciesId: 199 },
  10173: { name: 'corsola-galar', base: 'corsola', speciesId: 222 },
  10174: { name: 'zigzagoon-galar', base: 'zigzagoon', speciesId: 263 },
  10175: { name: 'linoone-galar', base: 'linoone', speciesId: 264 },
  10176: { name: 'darumaka-galar', base: 'darumaka', speciesId: 554 },
  10177: { name: 'darmanitan-galar-standard', base: 'darmanitan', speciesId: 555 },
  10178: { name: 'darmanitan-galar-zen', base: 'darmanitan', speciesId: 555 },
  10179: { name: 'yamask-galar', base: 'yamask', speciesId: 562 },
  10180: { name: 'stunfisk-galar', base: 'stunfisk', speciesId: 618 },
  10181: { name: 'zygarde-10', base: 'zygarde', speciesId: 718 },
  10182: { name: 'cramorant-gulping', base: 'cramorant', speciesId: 845 },
  10183: { name: 'cramorant-gorging', base: 'cramorant', speciesId: 845 },
  10184: { name: 'toxtricity-low-key', base: 'toxtricity', speciesId: 849 },
  10185: { name: 'eiscue-noice', base: 'eiscue', speciesId: 875 },
  10186: { name: 'indeedee-female', base: 'indeedee', speciesId: 876 },
  10187: { name: 'morpeko-hangry', base: 'morpeko', speciesId: 877 },
  10188: { name: 'zacian-crowned', base: 'zacian', speciesId: 888 },
  10189: { name: 'zamazenta-crowned', base: 'zamazenta', speciesId: 889 },
  10190: { name: 'eternatus-eternamax', base: 'eternatus', speciesId: 890 },
  10191: { name: 'urshifu-rapid-strike', base: 'urshifu', speciesId: 892 },
  10192: { name: 'zarude-dada', base: 'zarude', speciesId: 893 },
  10193: { name: 'calyrex-ice', base: 'calyrex', speciesId: 898 },
  10194: { name: 'calyrex-shadow', base: 'calyrex', speciesId: 898 },
  10195: { name: 'venusaur-gmax', base: 'venusaur', speciesId: 3 },
  10196: { name: 'charizard-gmax', base: 'charizard', speciesId: 6 },
  10197: { name: 'blastoise-gmax', base: 'blastoise', speciesId: 9 },
  10198: { name: 'butterfree-gmax', base: 'butterfree', speciesId: 12 },
  10199: { name: 'pikachu-gmax', base: 'pikachu', speciesId: 25 },
  10200: { name: 'meowth-gmax', base: 'meowth', speciesId: 52 },
  10201: { name: 'machamp-gmax', base: 'machamp', speciesId: 68 },
  10202: { name: 'gengar-gmax', base: 'gengar', speciesId: 94 },
  10203: { name: 'kingler-gmax', base: 'kingler', speciesId: 99 },
  10204: { name: 'lapras-gmax', base: 'lapras', speciesId: 131 },
  10205: { name: 'eevee-gmax', base: 'eevee', speciesId: 133 },
  10206: { name: 'snorlax-gmax', base: 'snorlax', speciesId: 143 },
  10207: { name: 'garbodor-gmax', base: 'garbodor', speciesId: 569 },
  10208: { name: 'melmetal-gmax', base: 'melmetal', speciesId: 809 },
  10209: { name: 'rillaboom-gmax', base: 'rillaboom', speciesId: 812 },
  10210: { name: 'cinderace-gmax', base: 'cinderace', speciesId: 815 },
  10211: { name: 'inteleon-gmax', base: 'inteleon', speciesId: 818 },
  10212: { name: 'corviknight-gmax', base: 'corviknight', speciesId: 823 },
  10213: { name: 'orbeetle-gmax', base: 'orbeetle', speciesId: 826 },
  10214: { name: 'drednaw-gmax', base: 'drednaw', speciesId: 834 },
  10215: { name: 'coalossal-gmax', base: 'coalossal', speciesId: 839 },
  10216: { name: 'flapple-gmax', base: 'flapple', speciesId: 841 },
  10217: { name: 'appletun-gmax', base: 'appletun', speciesId: 842 },
  10218: { name: 'sandaconda-gmax', base: 'sandaconda', speciesId: 844 },
  10219: { name: 'toxtricity-amped-gmax', base: 'toxtricity', speciesId: 849 },
  10220: { name: 'centiskorch-gmax', base: 'centiskorch', speciesId: 851 },
  10221: { name: 'hatterene-gmax', base: 'hatterene', speciesId: 858 },
  10222: { name: 'grimmsnarl-gmax', base: 'grimmsnarl', speciesId: 861 },
  10223: { name: 'alcremie-gmax', base: 'alcremie', speciesId: 869 },
  10224: { name: 'copperajah-gmax', base: 'copperajah', speciesId: 879 },
  10225: { name: 'duraludon-gmax', base: 'duraludon', speciesId: 884 },
  10226: { name: 'urshifu-single-strike-gmax', base: 'urshifu', speciesId: 892 },
  10227: { name: 'urshifu-rapid-strike-gmax', base: 'urshifu', speciesId: 892 },
  10228: { name: 'toxtricity-low-key-gmax', base: 'toxtricity', speciesId: 849 },
  10229: { name: 'growlithe-hisui', base: 'growlithe', speciesId: 58 },
  10230: { name: 'arcanine-hisui', base: 'arcanine', speciesId: 59 },
  10231: { name: 'voltorb-hisui', base: 'voltorb', speciesId: 100 },
  10232: { name: 'electrode-hisui', base: 'electrode', speciesId: 101 },
  10233: { name: 'typhlosion-hisui', base: 'typhlosion', speciesId: 157 },
  10234: { name: 'qwilfish-hisui', base: 'qwilfish', speciesId: 211 },
  10235: { name: 'sneasel-hisui', base: 'sneasel', speciesId: 215 },
  10236: { name: 'samurott-hisui', base: 'samurott', speciesId: 503 },
  10237: { name: 'lilligant-hisui', base: 'lilligant', speciesId: 549 },
  10238: { name: 'zorua-hisui', base: 'zorua', speciesId: 570 },
  10239: { name: 'zoroark-hisui', base: 'zoroark', speciesId: 571 },
  10240: { name: 'braviary-hisui', base: 'braviary', speciesId: 628 },
  10241: { name: 'sliggoo-hisui', base: 'sliggoo', speciesId: 705 },
  10242: { name: 'goodra-hisui', base: 'goodra', speciesId: 706 },
  10243: { name: 'avalugg-hisui', base: 'avalugg', speciesId: 713 },
  10244: { name: 'decidueye-hisui', base: 'decidueye', speciesId: 724 },
  10245: { name: 'dialga-origin', base: 'dialga', speciesId: 483 },
  10246: { name: 'palkia-origin', base: 'palkia', speciesId: 484 },
  10247: { name: 'basculin-white-striped', base: 'basculin', speciesId: 550 },
  10248: { name: 'basculegion-female', base: 'basculegion', speciesId: 902 },
  10249: { name: 'enamorus-therian', base: 'enamorus', speciesId: 905 },
  10250: { name: 'tauros-paldea-combat-breed', base: 'tauros', speciesId: 128 },
  10251: { name: 'tauros-paldea-blaze-breed', base: 'tauros', speciesId: 128 },
  10252: { name: 'tauros-paldea-aqua-breed', base: 'tauros', speciesId: 128 },
  10253: { name: 'wooper-paldea', base: 'wooper', speciesId: 194 },
  10254: { name: 'oinkologne-female', base: 'oinkologne', speciesId: 916 },
  10255: { name: 'dudunsparce-three-segment', base: 'dudunsparce', speciesId: 982 },
  10256: { name: 'palafin-hero', base: 'palafin', speciesId: 964 },
  10257: { name: 'maushold-family-of-three', base: 'maushold', speciesId: 925 },
  10258: { name: 'tatsugiri-droopy', base: 'tatsugiri', speciesId: 978 },
  10259: { name: 'tatsugiri-stretchy', base: 'tatsugiri', speciesId: 978 },
  10260: { name: 'squawkabilly-blue-plumage', base: 'squawkabilly', speciesId: 931 },
  10261: { name: 'squawkabilly-yellow-plumage', base: 'squawkabilly', speciesId: 931 },
  10262: { name: 'squawkabilly-white-plumage', base: 'squawkabilly', speciesId: 931 },
  10263: { name: 'gimmighoul-roaming', base: 'gimmighoul', speciesId: 999 },
  10264: { name: 'koraidon-limited-build', base: 'koraidon', speciesId: 1007 },
  10265: { name: 'koraidon-sprinting-build', base: 'koraidon', speciesId: 1007 },
  10266: { name: 'koraidon-swimming-build', base: 'koraidon', speciesId: 1007 },
  10267: { name: 'koraidon-gliding-build', base: 'koraidon', speciesId: 1007 },
  10268: { name: 'miraidon-low-power-mode', base: 'miraidon', speciesId: 1008 },
  10269: { name: 'miraidon-drive-mode', base: 'miraidon', speciesId: 1008 },
  10270: { name: 'miraidon-aquatic-mode', base: 'miraidon', speciesId: 1008 },
  10271: { name: 'miraidon-glide-mode', base: 'miraidon', speciesId: 1008 },
  10272: { name: 'ursaluna-bloodmoon', base: 'ursaluna', speciesId: 901 },
  10273: { name: 'ogerpon-wellspring-mask', base: 'ogerpon', speciesId: 1017 },
  10274: { name: 'ogerpon-hearthflame-mask', base: 'ogerpon', speciesId: 1017 },
  10275: { name: 'ogerpon-cornerstone-mask', base: 'ogerpon', speciesId: 1017 },
  10276: { name: 'terapagos-terastal', base: 'terapagos', speciesId: 1024 },
  10277: { name: 'terapagos-stellar', base: 'terapagos', speciesId: 1024 },
  10278: { name: 'clefable-mega', base: 'clefable', speciesId: 36 },
  10279: { name: 'victreebel-mega', base: 'victreebel', speciesId: 71 },
  10280: { name: 'starmie-mega', base: 'starmie', speciesId: 121 },
  10281: { name: 'dragonite-mega', base: 'dragonite', speciesId: 149 },
  10282: { name: 'meganium-mega', base: 'meganium', speciesId: 154 },
  10283: { name: 'feraligatr-mega', base: 'feraligatr', speciesId: 160 },
  10284: { name: 'skarmory-mega', base: 'skarmory', speciesId: 227 },
  10285: { name: 'froslass-mega', base: 'froslass', speciesId: 478 },
  10286: { name: 'emboar-mega', base: 'emboar', speciesId: 500 },
  10287: { name: 'excadrill-mega', base: 'excadrill', speciesId: 530 },
  10288: { name: 'scolipede-mega', base: 'scolipede', speciesId: 545 },
  10289: { name: 'scrafty-mega', base: 'scrafty', speciesId: 560 },
  10290: { name: 'eelektross-mega', base: 'eelektross', speciesId: 604 },
  10291: { name: 'chandelure-mega', base: 'chandelure', speciesId: 609 },
  10292: { name: 'chesnaught-mega', base: 'chesnaught', speciesId: 652 },
  10293: { name: 'delphox-mega', base: 'delphox', speciesId: 655 },
  10294: { name: 'greninja-mega', base: 'greninja', speciesId: 658 },
  10295: { name: 'pyroar-mega', base: 'pyroar', speciesId: 668 },
  10296: { name: 'floette-mega', base: 'floette', speciesId: 670 },
  10297: { name: 'malamar-mega', base: 'malamar', speciesId: 687 },
  10298: { name: 'barbaracle-mega', base: 'barbaracle', speciesId: 689 },
  10299: { name: 'dragalge-mega', base: 'dragalge', speciesId: 691 },
  10300: { name: 'hawlucha-mega', base: 'hawlucha', speciesId: 701 },
  10301: { name: 'zygarde-mega', base: 'zygarde', speciesId: 718 },
  10302: { name: 'drampa-mega', base: 'drampa', speciesId: 780 },
  10303: { name: 'falinks-mega', base: 'falinks', speciesId: 870 },
  10304: { name: 'raichu-mega-x', base: 'raichu', speciesId: 26 },
  10305: { name: 'raichu-mega-y', base: 'raichu', speciesId: 26 },
  10306: { name: 'chimecho-mega', base: 'chimecho', speciesId: 358 },
  10307: { name: 'absol-mega-z', base: 'absol', speciesId: 359 },
  10308: { name: 'staraptor-mega', base: 'staraptor', speciesId: 398 },
  10309: { name: 'garchomp-mega-z', base: 'garchomp', speciesId: 445 },
  10310: { name: 'lucario-mega-z', base: 'lucario', speciesId: 448 },
  10311: { name: 'heatran-mega', base: 'heatran', speciesId: 485 },
  10312: { name: 'darkrai-mega', base: 'darkrai', speciesId: 491 },
  10313: { name: 'golurk-mega', base: 'golurk', speciesId: 623 },
  10314: { name: 'meowstic-male-mega', base: 'meowstic', speciesId: 678 },
  10315: { name: 'crabominable-mega', base: 'crabominable', speciesId: 740 },
  10316: { name: 'golisopod-mega', base: 'golisopod', speciesId: 768 },
  10317: { name: 'magearna-mega', base: 'magearna', speciesId: 801 },
  10318: { name: 'magearna-original-mega', base: 'magearna', speciesId: 801 },
  10319: { name: 'zeraora-mega', base: 'zeraora', speciesId: 807 },
  10320: { name: 'scovillain-mega', base: 'scovillain', speciesId: 952 },
  10321: { name: 'glimmora-mega', base: 'glimmora', speciesId: 970 },
  10322: { name: 'tatsugiri-curly-mega', base: 'tatsugiri', speciesId: 978 },
  10323: { name: 'tatsugiri-droopy-mega', base: 'tatsugiri', speciesId: 978 },
  10324: { name: 'tatsugiri-stretchy-mega', base: 'tatsugiri', speciesId: 978 },
  10325: { name: 'baxcalibur-mega', base: 'baxcalibur', speciesId: 998 },
  10326: { name: 'meowstic-female-mega', base: 'meowstic', speciesId: 678 }
};
````

````javascript
const pokeMemoryCache = new Map();
````

````javascript
const speciesMemoryCache = new Map();
````

````javascript
const KNOWN_MOVES = {
  // Fire
  'ember': { type: 'fire', power: 40, category: 'special', accuracy: 100 },
  'flamethrower': { type: 'fire', power: 90, category: 'special', accuracy: 100 },
  'fire-blast': { type: 'fire', power: 110, category: 'special', accuracy: 85 },
  'fire-punch': { type: 'fire', power: 75, category: 'physical', accuracy: 100 },
  'fire-spin': { type: 'fire', power: 35, category: 'special', accuracy: 85 },
  'flare-blitz': { type: 'fire', power: 120, category: 'physical', accuracy: 100 },
  'overheat': { type: 'fire', power: 130, category: 'special', accuracy: 90 },
  'flame-charge': { type: 'fire', power: 50, category: 'physical', accuracy: 100 },
  'blaze-kick': { type: 'fire', power: 85, category: 'physical', accuracy: 90 },
  'heat-wave': { type: 'fire', power: 95, category: 'special', accuracy: 90 },
  'lava-plume': { type: 'fire', power: 80, category: 'special', accuracy: 100 },
  'erupt': { type: 'fire', power: 150, category: 'special', accuracy: 100 },
  'eruption': { type: 'fire', power: 150, category: 'special', accuracy: 100 },
  'sacred-fire': { type: 'fire', power: 100, category: 'physical', accuracy: 95 },
  'pyro-ball': { type: 'fire', power: 120, category: 'physical', accuracy: 90 },
  'bitter-blade': { type: 'fire', power: 90, category: 'physical', accuracy: 100 },
  'armor-cannon': { type: 'fire', power: 120, category: 'special', accuracy: 100 },

  // Water
  'water-gun': { type: 'water', power: 40, category: 'special', accuracy: 100 },
  'hydro-pump': { type: 'water', power: 110, category: 'special', accuracy: 80 },
  'surf': { type: 'water', power: 90, category: 'special', accuracy: 100 },
  'water-pulse': { type: 'water', power: 60, category: 'special', accuracy: 100 },
  'waterfall': { type: 'water', power: 80, category: 'physical', accuracy: 100 },
  'aqua-tail': { type: 'water', power: 90, category: 'physical', accuracy: 90 },
  'bubble': { type: 'water', power: 40, category: 'special', accuracy: 100 },
  'bubble-beam': { type: 'water', power: 65, category: 'special', accuracy: 100 },
  'liquidation': { type: 'water', power: 85, category: 'physical', accuracy: 100 },
  'scald': { type: 'water', power: 80, category: 'special', accuracy: 100 },
  'aqua-jet': { type: 'water', power: 40, category: 'physical', accuracy: 100 },
  'origin-pulse': { type: 'water', power: 110, category: 'special', accuracy: 85 },
  'fishious-rend': { type: 'water', power: 85, category: 'physical', accuracy: 100 },
  'flip-turn': { type: 'water', power: 60, category: 'physical', accuracy: 100 },
  'wave-crash': { type: 'water', power: 120, category: 'physical', accuracy: 100 },
  'muddy-water': { type: 'water', power: 90, category: 'special', accuracy: 85 },

  // Electric
  'thunder-shock': { type: 'electric', power: 40, category: 'special', accuracy: 100 },
  'thunderbolt': { type: 'electric', power: 90, category: 'special', accuracy: 100 },
  'thunder': { type: 'electric', power: 110, category: 'special', accuracy: 70 },
  'thunder-punch': { type: 'electric', power: 75, category: 'physical', accuracy: 100 },
  'spark': { type: 'electric', power: 65, category: 'physical', accuracy: 100 },
  'wild-charge': { type: 'electric', power: 90, category: 'physical', accuracy: 100 },
  'volt-tackle': { type: 'electric', power: 120, category: 'physical', accuracy: 100 },
  'discharge': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'electro-ball': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'volt-switch': { type: 'electric', power: 70, category: 'special', accuracy: 100 },
  'nuzzle': { type: 'electric', power: 20, category: 'physical', accuracy: 100 },
  'overdrive': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'bolt-strike': { type: 'electric', power: 130, category: 'physical', accuracy: 85 },

  // Grass
  'vine-whip': { type: 'grass', power: 45, category: 'physical', accuracy: 100 },
  'razor-leaf': { type: 'grass', power: 55, category: 'physical', accuracy: 95 },
  'solar-beam': { type: 'grass', power: 120, category: 'special', accuracy: 100 },
  'energy-ball': { type: 'grass', power: 90, category: 'special', accuracy: 100 },
  'seed-bomb': { type: 'grass', power: 80, category: 'physical', accuracy: 100 },
  'giga-drain': { type: 'grass', power: 75, category: 'special', accuracy: 100 },
  'leaf-storm': { type: 'grass', power: 130, category: 'special', accuracy: 90 },
  'leaf-blade': { type: 'grass', power: 90, category: 'physical', accuracy: 100 },
  'petal-dance': { type: 'grass', power: 120, category: 'special', accuracy: 100 },
  'wood-hammer': { type: 'grass', power: 120, category: 'physical', accuracy: 100 },
  'horn-leech': { type: 'grass', power: 75, category: 'physical', accuracy: 100 },
  'grassy-glide': { type: 'grass', power: 60, category: 'physical', accuracy: 100 },
  'flower-trick': { type: 'grass', power: 70, category: 'physical', accuracy: 100 },
  'trailblaze': { type: 'grass', power: 50, category: 'physical', accuracy: 100 },

  // Ice
  'ice-beam': { type: 'ice', power: 90, category: 'special', accuracy: 100 },
  'blizzard': { type: 'ice', power: 110, category: 'special', accuracy: 70 },
  'ice-punch': { type: 'ice', power: 75, category: 'physical', accuracy: 100 },
  'ice-shard': { type: 'ice', power: 40, category: 'physical', accuracy: 100 },
  'icicle-crash': { type: 'ice', power: 85, category: 'physical', accuracy: 90 },
  'powder-snow': { type: 'ice', power: 40, category: 'special', accuracy: 100 },
  'aurora-beam': { type: 'ice', power: 65, category: 'special', accuracy: 100 },
  'freeze-dry': { type: 'ice', power: 70, category: 'special', accuracy: 100 },
  'icicle-spear': { type: 'ice', power: 25, category: 'physical', accuracy: 100 },
  'triple-axel': { type: 'ice', power: 120, category: 'physical', accuracy: 90 },
  'glacial-lance': { type: 'ice', power: 130, category: 'physical', accuracy: 100 },
  'ice-spinner': { type: 'ice', power: 80, category: 'physical', accuracy: 100 },

  // Fighting
  'karate-chop': { type: 'fighting', power: 50, category: 'physical', accuracy: 100 },
  'close-combat': { type: 'fighting', power: 120, category: 'physical', accuracy: 100 },
  'aura-sphere': { type: 'fighting', power: 80, category: 'special', accuracy: 100 },
  'brick-break': { type: 'fighting', power: 75, category: 'physical', accuracy: 100 },
  'mach-punch': { type: 'fighting', power: 40, category: 'physical', accuracy: 100 },
  'drain-punch': { type: 'fighting', power: 75, category: 'physical', accuracy: 100 },
  'superpower': { type: 'fighting', power: 120, category: 'physical', accuracy: 100 },
  'focus-blast': { type: 'fighting', power: 120, category: 'special', accuracy: 70 },
  'high-jump-kick': { type: 'fighting', power: 130, category: 'physical', accuracy: 90 },
  'hammer-arm': { type: 'fighting', power: 100, category: 'physical', accuracy: 90 },
  'body-press': { type: 'fighting', power: 80, category: 'physical', accuracy: 100 },
  'collision-course': { type: 'fighting', power: 100, category: 'physical', accuracy: 100 },
  'sacred-sword': { type: 'fighting', power: 90, category: 'physical', accuracy: 100 },
  'vacuum-wave': { type: 'fighting', power: 40, category: 'special', accuracy: 100 },
  'cross-chop': { type: 'fighting', power: 100, category: 'physical', accuracy: 80 },

  // Poison
  'sludge-bomb': { type: 'poison', power: 90, category: 'special', accuracy: 100 },
  'poison-jab': { type: 'poison', power: 80, category: 'physical', accuracy: 100 },
  'gunk-shot': { type: 'poison', power: 120, category: 'physical', accuracy: 80 },
  'sludge-wave': { type: 'poison', power: 95, category: 'special', accuracy: 100 },
  'acid': { type: 'poison', power: 40, category: 'special', accuracy: 100 },
  'poison-sting': { type: 'poison', power: 15, category: 'physical', accuracy: 100 },
  'venoshock': { type: 'poison', power: 65, category: 'special', accuracy: 100 },
  'cross-poison': { type: 'poison', power: 70, category: 'physical', accuracy: 100 },
  'poison-tail': { type: 'poison', power: 50, category: 'physical', accuracy: 100 },
  'mortal-spin': { type: 'poison', power: 30, category: 'physical', accuracy: 100 },

  // Ground
  'earthquake': { type: 'ground', power: 100, category: 'physical', accuracy: 100 },
  'earth-power': { type: 'ground', power: 90, category: 'special', accuracy: 100 },
  'bulldoze': { type: 'ground', power: 60, category: 'physical', accuracy: 100 },
  'mud-slap': { type: 'ground', power: 20, category: 'special', accuracy: 100 },
  'dig': { type: 'ground', power: 80, category: 'physical', accuracy: 100 },
  'drill-run': { type: 'ground', power: 80, category: 'physical', accuracy: 95 },
  'scorching-sands': { type: 'ground', power: 70, category: 'special', accuracy: 100 },
  'precipice-blades': { type: 'ground', power: 120, category: 'physical', accuracy: 85 },
  'high-horsepower': { type: 'ground', power: 95, category: 'physical', accuracy: 95 },
  'headlong-rush': { type: 'ground', power: 120, category: 'physical', accuracy: 100 },

  // Flying
  'air-slash': { type: 'flying', power: 75, category: 'special', accuracy: 95 },
  'brave-bird': { type: 'flying', power: 120, category: 'physical', accuracy: 100 },
  'fly': { type: 'flying', power: 90, category: 'physical', accuracy: 95 },
  'hurricane': { type: 'flying', power: 110, category: 'special', accuracy: 70 },
  'wing-attack': { type: 'flying', power: 60, category: 'physical', accuracy: 100 },
  'aerial-ace': { type: 'flying', power: 60, category: 'physical', accuracy: 100 },
  'gust': { type: 'flying', power: 40, category: 'special', accuracy: 100 },
  'acrobatics': { type: 'flying', power: 55, category: 'physical', accuracy: 100 },
  'dragon-ascent': { type: 'flying', power: 120, category: 'physical', accuracy: 100 },
  'dual-wingbeat': { type: 'flying', power: 80, category: 'physical', accuracy: 90 },

  // Psychic
  'psychic': { type: 'psychic', power: 90, category: 'special', accuracy: 100 },
  'psyshock': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },
  'confusion': { type: 'psychic', power: 50, category: 'special', accuracy: 100 },
  'psybeam': { type: 'psychic', power: 65, category: 'special', accuracy: 100 },
  'future-sight': { type: 'psychic', power: 120, category: 'special', accuracy: 100 },
  'zen-headbutt': { type: 'psychic', power: 80, category: 'physical', accuracy: 90 },
  'psystrike': { type: 'psychic', power: 100, category: 'special', accuracy: 100 },
  'extrasensory': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },
  'stored-power': { type: 'psychic', power: 20, category: 'special', accuracy: 100 },
  'psycho-cut': { type: 'psychic', power: 70, category: 'physical', accuracy: 100 },
  'expanding-force': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },

  // Bug
  'bug-buzz': { type: 'bug', power: 90, category: 'special', accuracy: 100 },
  'x-scissor': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'megahorn': { type: 'bug', power: 120, category: 'physical', accuracy: 85 },
  'signal-beam': { type: 'bug', power: 75, category: 'special', accuracy: 100 },
  'leech-life': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'first-impression': { type: 'bug', power: 90, category: 'physical', accuracy: 100 },
  'lunge': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'u-turn': { type: 'bug', power: 70, category: 'physical', accuracy: 100 },
  'uturn': { type: 'bug', power: 70, category: 'physical', accuracy: 100 },
  'pollen-puff': { type: 'bug', power: 90, category: 'special', accuracy: 100 },

  // Rock
  'rock-slide': { type: 'rock', power: 75, category: 'physical', accuracy: 90 },
  'stone-edge': { type: 'rock', power: 100, category: 'physical', accuracy: 80 },
  'rock-throw': { type: 'rock', power: 50, category: 'physical', accuracy: 90 },
  'power-gem': { type: 'rock', power: 80, category: 'special', accuracy: 100 },
  'ancient-power': { type: 'rock', power: 60, category: 'special', accuracy: 100 },
  'head-smash': { type: 'rock', power: 150, category: 'physical', accuracy: 80 },
  'rock-blast': { type: 'rock', power: 25, category: 'physical', accuracy: 90 },
  'meteor-beam': { type: 'rock', power: 120, category: 'special', accuracy: 90 },
  'accelerock': { type: 'rock', power: 40, category: 'physical', accuracy: 100 },
  'salt-cure': { type: 'rock', power: 50, category: 'physical', accuracy: 100 },

  // Ghost
  'shadow-ball': { type: 'ghost', power: 80, category: 'special', accuracy: 100 },
  'shadow-claw': { type: 'ghost', power: 70, category: 'physical', accuracy: 100 },
  'shadow-sneak': { type: 'ghost', power: 40, category: 'physical', accuracy: 100 },
  'hex': { type: 'ghost', power: 65, category: 'special', accuracy: 100 },
  'phantom-force': { type: 'ghost', power: 90, category: 'physical', accuracy: 100 },
  'spirit-shackle': { type: 'ghost', power: 80, category: 'physical', accuracy: 100 },
  'astral-barrage': { type: 'ghost', power: 120, category: 'special', accuracy: 100 },
  'poltergeist': { type: 'ghost', power: 110, category: 'physical', accuracy: 90 },
  'shadow-bone': { type: 'ghost', power: 85, category: 'physical', accuracy: 100 },
  'astonish': { type: 'ghost', power: 30, category: 'physical', accuracy: 100 },

  // Dragon
  'dragon-claw': { type: 'dragon', power: 80, category: 'physical', accuracy: 100 },
  'dragon-pulse': { type: 'dragon', power: 85, category: 'special', accuracy: 100 },
  'outrage': { type: 'dragon', power: 120, category: 'physical', accuracy: 100 },
  'draco-meteor': { type: 'dragon', power: 130, category: 'special', accuracy: 90 },
  'scale-shot': { type: 'dragon', power: 25, category: 'physical', accuracy: 90 },
  'dragon-energy': { type: 'dragon', power: 150, category: 'special', accuracy: 100 },
  'glaive-rush': { type: 'dragon', power: 120, category: 'physical', accuracy: 100 },
  'breaking-swipe': { type: 'dragon', power: 60, category: 'physical', accuracy: 100 },

  // Dark
  'crunch': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },
  'dark-pulse': { type: 'dark', power: 80, category: 'special', accuracy: 100 },
  'bite': { type: 'dark', power: 60, category: 'physical', accuracy: 100 },
  'foul-play': { type: 'dark', power: 95, category: 'physical', accuracy: 100 },
  'night-slash': { type: 'dark', power: 70, category: 'physical', accuracy: 100 },
  'sucker-punch': { type: 'dark', power: 70, category: 'physical', accuracy: 100 },
  'knock-off': { type: 'dark', power: 65, category: 'physical', accuracy: 100 },
  'darkest-lariat': { type: 'dark', power: 85, category: 'physical', accuracy: 100 },
  'wicked-blow': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },
  'dark-void': { type: 'dark', power: 0, category: 'status', accuracy: 50 },
  'throat-chop': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },

  // Steel
  'iron-head': { type: 'steel', power: 80, category: 'physical', accuracy: 100 },
  'flash-cannon': { type: 'steel', power: 80, category: 'special', accuracy: 100 },
  'steel-wing': { type: 'steel', power: 70, category: 'physical', accuracy: 90 },
  'meteor-mash': { type: 'steel', power: 90, category: 'physical', accuracy: 90 },
  'behemoth-blade': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'behemoth-bash': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'sunsteel-strike': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'gigaton-hammer': { type: 'steel', power: 160, category: 'physical', accuracy: 100 },
  'make-it-rain': { type: 'steel', power: 120, category: 'special', accuracy: 100 },
  'smart-strike': { type: 'steel', power: 70, category: 'physical', accuracy: 100 },
  'heavy-slam': { type: 'steel', power: 80, category: 'physical', accuracy: 100 },

  // Fairy
  'moonblast': { type: 'fairy', power: 95, category: 'special', accuracy: 100 },
  'dazzling-gleam': { type: 'fairy', power: 80, category: 'special', accuracy: 100 },
  'play-rough': { type: 'fairy', power: 90, category: 'physical', accuracy: 90 },
  'spirit-break': { type: 'fairy', power: 75, category: 'physical', accuracy: 100 },
  'disarming-voice': { type: 'fairy', power: 40, category: 'special', accuracy: 100 },
  'draining-kiss': { type: 'fairy', power: 50, category: 'special', accuracy: 100 },
  'strange-steam': { type: 'fairy', power: 90, category: 'special', accuracy: 95 },

  // Normal
  'tackle': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'scratch': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'pound': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'quick-attack': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'body-slam': { type: 'normal', power: 85, category: 'physical', accuracy: 100 },
  'hyper-beam': { type: 'normal', power: 150, category: 'special', accuracy: 90 },
  'double-edge': { type: 'normal', power: 120, category: 'physical', accuracy: 100 },
  'take-down': { type: 'normal', power: 90, category: 'physical', accuracy: 85 },
  'slash': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'headbutt': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'swift': { type: 'normal', power: 60, category: 'special', accuracy: 100 },
  'extreme-speed': { type: 'normal', power: 80, category: 'physical', accuracy: 100 },
  'giga-impact': { type: 'normal', power: 150, category: 'physical', accuracy: 90 },
  'tri-attack': { type: 'normal', power: 80, category: 'special', accuracy: 100 },
  'facade': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'hyper-voice': { type: 'normal', power: 90, category: 'special', accuracy: 100 }
};
````

````javascript
const BANNED_POKEMON_IDS = new Set([483, 484, 486, 487, 493, 718, 720, 800, 890]);
````

````javascript
const MYTHICAL_IDS = new Set([
  151, 251, 385, 386, 489, 490, 491, 492, 493, 494, 647, 648, 649,
  719, 720, 721, 801, 802, 807, 808, 809, 891, 892, 893, 1025
]);
````

````javascript
const LEGENDARY_IDS = new Set([
  144, 145, 146, 150, 243, 244, 245, 249, 250, 377, 378, 379, 380, 381, 382, 383, 384,
  480, 481, 482, 483, 484, 485, 486, 487, 488, 638, 639, 640, 641, 642, 643, 644, 645, 646,
  716, 717, 718, 772, 773, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799,
  800, 803, 804, 805, 806, 888, 889, 890, 894, 895, 896, 897, 898, 905, 1001, 1002, 1003, 1004, 1007, 1008,
  1014, 1015, 1016, 1017, 1020, 1021, 1022, 1023, 1024
]);
````

````javascript
const ULTRA_RARE_IDS = new Set([
  3, 6, 9, 59, 65, 68, 76, 94, 130, 131, 142, 143, 149,
  154, 157, 160, 208, 212, 230, 248, 254, 257, 260, 282, 289, 306, 350, 373, 376,
  389, 392, 395, 445, 448, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 530, 635, 636, 637,
  652, 655, 658, 706, 724, 727, 730, 784, 812, 815, 818, 887, 908, 911, 914, 998, 1018, 1019
]);
````

````javascript
const EPIC_IDS = new Set([
  18, 31, 34, 36, 38, 45, 57, 62, 71, 73, 78, 80, 85, 87, 89, 91, 97, 99, 101, 103, 105, 110, 112, 115, 117, 119, 121, 122, 123, 124, 125, 126, 127, 128, 134, 135, 136, 139, 141,
  169, 171, 181, 184, 186, 189, 196, 197, 210, 214, 217, 221, 224, 227, 229, 232, 233, 237, 241, 242,
  267, 269, 272, 275, 277, 279, 292, 295, 297, 302, 303, 308, 310, 319, 321, 323, 326, 330, 332, 334, 335, 336, 342, 344, 346, 348, 354, 356, 358, 359, 362, 365, 368,
  398, 407, 409, 411, 414, 416, 419, 421, 424, 426, 429, 430, 432, 435, 437, 441, 442, 450, 452, 454, 457, 700
]);
````

````javascript
const RARE_IDS = new Set([
  2, 5, 8, 17, 25, 26, 30, 33, 35, 39, 40, 42, 44, 47, 49, 51, 53, 55, 58, 61, 64, 66, 67, 70, 72, 74, 75, 77, 79, 82, 83, 84, 86, 88, 90, 92, 93, 95, 96, 98, 100, 102, 104, 106, 107, 108, 109, 111, 113, 114, 116, 118, 120, 129, 133, 137, 138, 140, 147, 148,
  153, 156, 159, 170, 176, 178, 180, 182, 185, 188, 190, 192, 193, 195, 198, 200, 202, 203, 205, 207, 209, 211, 213, 215, 216, 219, 220, 222, 223, 225, 226, 228, 230, 234, 236, 238, 239, 240, 246, 247,
  253, 256, 259, 266, 268, 271, 274, 281, 284, 286, 288, 291, 294, 301, 305, 317, 320, 325, 329, 338, 340, 352, 355, 357, 361, 364, 367, 371, 372, 374, 375,
  388, 391, 394, 397, 400, 402, 404, 413, 423, 428, 443, 444
]);
````

````javascript
const UNCOMMON_IDS = new Set([
  1, 4, 7, 12, 15, 20, 22, 24, 28, 37, 52, 54, 56, 60, 69, 81,
  152, 155, 158, 252, 255, 258, 387, 390, 393, 495, 498, 501, 651, 654, 657, 722, 725, 728, 810, 813, 816, 906, 909, 912
]);
````

````javascript
const TYPE_PT = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', electric: 'Elétrico',
  grass: 'Planta', ice: 'Gelo', fighting: 'Lutador', poison: 'Veneno',
  ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto',
  rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio',
  steel: 'Metálico', fairy: 'Fada', stellar: 'Estelar', unknown: '???'
};
````

````javascript
const NATURE_PT = {
  hardy: 'Forte', lonely: 'Solitário', brave: 'Corajoso', adamant: 'Firme',
  naughty: 'Travesso', bold: 'Ousado', docile: 'Dócil', relaxed: 'Relaxado',
  impish: 'Malicioso', lax: 'Preguiçoso', timid: 'Tímido', hasty: 'Apressado',
  serious: 'Sério', jolly: 'Alegre', naive: 'Ingênuo', modest: 'Modesto',
  mild: 'Suave', quiet: 'Quieto', bashful: 'Acanhado', rash: 'Impulsivo',
  calm: 'Calmo', gentle: 'Gentil', sassy: 'Atrevido', careful: 'Cuidadoso', quirky: 'Peculiar'
};
````

````javascript
const RARITY_EMOJI = {
  comum: '⚪', incomum: '🟢', raro: '🔵', epico: '🟣',
  ultra_raro: '🟠', lendario: '🟡', lendario_raro: '🟡', mitico: '✨'
};
````

````javascript
const TYPE_EMOJI = {
  normal: '⬜', fire: '🔥', water: '💧', electric: '⚡',
  grass: '🌿', ice: '❄️', fighting: '🥊', poison: '☠️',
  ground: '🌍', flying: '🌬️', psychic: '🔮', bug: '🐛',
  rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌑',
  steel: '⚙️', fairy: '🌸', stellar: '⭐', unknown: '❓'
};
````

````javascript
const MAX_POKEMON_ID = 1025;
````

## start/dados/src/funcs/pokemon/core/spawn.js

[start/dados/src/funcs/pokemon/core/spawn.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/spawn.js:1>)

````javascript
const BIOMES = {
  floresta: {
    emoji: '🌲', name: 'Floresta',
    boostedTypes: ['grass', 'bug', 'normal', 'poison'],
    typeMultiplier: 2.5,
    pokemon: [1,2,3,10,11,12,13,14,15,16,17,18,19,20,43,44,45,46,47,48,49,69,70,71,102,103,114,123,127,128,165,166,167,168,187,188,189,191,192,193,204,205,214,251,252,253,254,261,262,265,266,267,268,269,273,274,275,285,286,290,291,292,315,331,332,345,346,357,387,388,389,406,407,412,413,414,420,421,455,459,460,470,492,511,512,513,514,540,541,542,543,544,545,546,547,548,549,556,557,558,585,586,590,591,597,598,640,650,651,652,661,662,663,672,673,708,709,710,711,722,723,724,753,754,755,756,759,760,761,762,763,764,781,782,783,784,812,813,814,829,830,840,841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898],
    shinyBonus: 1.2
  },
  montanha: {
    emoji: '⛰️', name: 'Montanha',
    boostedTypes: ['rock', 'ground', 'steel', 'fighting', 'electric'],
    typeMultiplier: 2.5,
    pokemon: [16,17,18,21,22,27,28,50,51,56,57,66,67,68,74,75,76,95,104,105,111,112,115,123,127,142,143,144,145,146,185,208,213,215,216,217,220,221,227,231,232,246,247,248,299,304,305,306,322,323,324,325,326,327,328,329,330,337,338,339,340,341,342,343,344,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,408,409,410,411,422,423,443,444,445,446,447,448,449,450,451,452,453,454,476,483,484,485,487,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,551,552,553,554,555,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,587,588,589,592,593,594,595,596,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646],
    shinyBonus: 1.4
  },
  mar: {
    emoji: '🌊', name: 'Mar',
    boostedTypes: ['water', 'ice', 'flying'],
    typeMultiplier: 2.5,
    pokemon: [7,8,9,54,55,60,61,62,72,73,79,80,86,87,90,91,98,99,116,117,118,119,120,121,129,130,131,134,138,139,140,141,147,148,149,170,171,183,184,186,194,195,199,211,222,223,224,225,226,230,245,249,258,259,260,270,271,272,278,279,283,284,318,319,320,321,333,334,339,340,341,342,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,393,394,395,400,401,402,403,404,405,418,419,422,423,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],
    shinyBonus: 1.3
  },
  deserto: {
    emoji: '🏜️', name: 'Deserto',
    boostedTypes: ['ground', 'rock', 'fire', 'poison', 'dark'],
    typeMultiplier: 2.5,
    pokemon: [27,28,37,38,50,51,52,53,74,75,76,88,89,96,97,104,105,109,110,111,112,138,139,140,141,207,213,215,216,217,246,247,248,290,291,292,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],
    shinyBonus: 1.3
  },
  caverna: {
    emoji: '🕳️', name: 'Caverna',
    boostedTypes: ['rock', 'ground', 'ghost', 'dark', 'poison', 'steel'],
    typeMultiplier: 2.5,
    pokemon: [41,42,50,51,66,67,68,74,75,76,88,89,92,93,94,95,104,105,109,110,111,112,137,138,139,140,141,143,185,204,205,207,208,213,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,299,304,305,306,322,323,324,325,326,327,328,329,330,337,338,339,340,341,342,343,344,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],
    shinyBonus: 1.5
  },
  cidade: {
    emoji: '🏙️', name: 'Cidade',
    boostedTypes: ['normal', 'electric', 'psychic', 'steel', 'poison'],
    typeMultiplier: 2.0,
    pokemon: [19,20,21,22,25,26,35,36,39,40,52,53,56,57,58,59,63,64,65,81,82,100,101,102,103,113,122,132,133,134,135,136,137,143,163,164,165,166,167,168,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245],
    shinyBonus: 1.1
  },
  safari: {
    emoji: '🦁', name: 'Safari',
    boostedTypes: ['dragon', 'psychic', 'electric', 'fire', 'dark', 'fairy', 'steel'],
    typeMultiplier: 3.0,
    pokemon: [
      6,9,26,59,65,68,94,130,131,143,144,145,146,149,150,151,212,214,229,230,243,244,245,248,249,250,251,257,260,282,306,330,350,373,376,377,378,379,380,381,382,383,384,385,386,445,448,460,461,466,467,475,480,481,482,483,484,487,488,491,493,635,637,638,639,640,641,642,643,644,645,658,706,716,717,718,784,887,888,889,890
    ],
    shinyBonus: 2.5
  }
};
````

````javascript
const DAILY_BIOME_ROTATION = [
  ['floresta', 'montanha', 'mar'],
  ['deserto', 'caverna', 'cidade'],
  ['floresta', 'deserto', 'montanha'],
  ['mar', 'caverna', 'cidade'],
  ['floresta', 'mar', 'caverna'],
  ['montanha', 'deserto', 'cidade'],
  ['floresta', 'montanha', 'caverna'],
];
````

````javascript
const WEATHERS = {
  limpo:     { emoji: '☀️', name: 'Ensolarado',           spawnBonus: 1.0, shinyBonus: 1.0 },
  chuva:     { emoji: '🌧️', name: 'Chuva',               spawnBonus: 1.2, shinyBonus: 1.1, boostTypes: ['water', 'bug'] },
  neve:      { emoji: '❄️', name: 'Neve',                 spawnBonus: 0.8, shinyBonus: 1.3, boostTypes: ['ice'] },
  tempestade:{ emoji: '⛈️', name: 'Tempestade',           spawnBonus: 1.5, shinyBonus: 1.5, boostTypes: ['electric', 'flying'] },
  sol:       { emoji: '🌞', name: 'Sol Forte',            spawnBonus: 1.1, shinyBonus: 1.0, boostTypes: ['fire', 'grass'] },
  neblina:   { emoji: '🌫️', name: 'Neblina',             spawnBonus: 0.9, shinyBonus: 1.2, boostTypes: ['ghost', 'psychic'] },
  areia:     { emoji: '🌪️', name: 'Tempestade de Areia', spawnBonus: 0.7, shinyBonus: 1.4, boostTypes: ['rock', 'ground', 'steel'] }
};
````

````javascript
const BANNED_SPAWN_IDS = new Set([
  483, // Dialga
  484, // Palkia
  486, // Regigigas
  487, // Giratina
  493, // Arceus
  718, // Zygarde
  720, // Hoopa
  800, // Necrozma
  890  // Eternatus
]);
````

````javascript
const SPECIFIC_LEGENDARY_IDS = new Set([
  144, 145, 146, 243, 244, 245, 377, 378, 379, 480, 481, 482,
  638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 772, 773
]);
````

````javascript
const RARITY_WEIGHTS = {
  comum:          50,
  incomum:        28,
  raro:           14,
  epico:           5,
  ultra_raro:      2,
  lendario:        1.0,  // Lendários específicos (1.0%)
  lendario_raro:   0.1,  // Demais Lendários (0.1%)
  mitico:          0.05  // Míticos (0.05%)
};
````

````javascript
const RARITY_FLEE_TIME = {
  comum:          120000,
  incomum:        150000,
  raro:           180000,
  epico:          240000,
  ultra_raro:     300000,
  lendario:       600000,
  lendario_raro:  600000,
  mitico:         900000
};
````

````javascript
const RARITY_EMOJI = {
  comum: '⚪', incomum: '🟢', raro: '🔵', epico: '🟣',
  ultra_raro: '🟠', lendario: '⭐', lendario_raro: '⭐', mitico: '🌟'
};
````

````javascript
const TYPE_EMOJI = {
  fire:'🔥',water:'💧',grass:'🌿',electric:'⚡',ice:'❄️',
  fighting:'🥊',poison:'☠️',ground:'🌍',flying:'🦅',psychic:'🔮',
  bug:'🐛',rock:'🪨',ghost:'👻',dragon:'🐉',dark:'🌑',
  steel:'⚙️',fairy:'🌸',normal:'⭐'
};
````

````javascript
const TYPE_PT = {
  fire:'Fogo',water:'Água',grass:'Grama',electric:'Elétrico',ice:'Gelo',
  fighting:'Lutador',poison:'Veneno',ground:'Terra',flying:'Voador',psychic:'Psíquico',
  bug:'Inseto',rock:'Pedra',ghost:'Fantasma',dragon:'Dragão',dark:'Sombrio',
  steel:'Aço',fairy:'Fada',normal:'Normal'
};
````

````javascript
const LEGENDARY_IDS = new Set([144,145,146,150,243,244,245,249,250,377,378,379,380,381,382,383,384,480,481,482,485,488,638,639,640,641,642,643,644,645,646,716,717,772,773,785,786,787,788,789,790,791,792,888,889,894,895,896,897,898,1001,1002,1003,1004,1014,1015,1016]);
````

````javascript
const MYTHICAL_IDS = new Set([151,251,385,386,489,490,491,492,494,647,648,649,719,721,801,802,807,808,809,891,892,893]);
````

````javascript
const SAFARI_LEGENDARY_IDS = [
  144, 145, 146, 243, 244, 245, 377, 378, 379, 380, 381, 480, 481, 482,
  485, 488, 638, 639, 640, 641, 642, 645, 785, 786, 787, 788, 789, 790,
  894, 895, 896, 897, 1001, 1002, 1003, 1004, 1014, 1015, 1016
];
````

````javascript
const SAFARI_MYTHICAL_IDS = [
  251, 385, 386, 489, 490, 491, 492, 494, 647, 648, 649, 719, 721,
  801, 802, 807, 808, 809
];
````

````javascript
const groupSettingsCacheMap = new Map();
````

````javascript
const CACHE_TTL = 10000;
````

## start/dados/src/funcs/pokemon/core/synthesis.js

[start/dados/src/funcs/pokemon/core/synthesis.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/synthesis.js:1>)

````javascript
const SYNTHESIS_REQUIREMENTS = {
  comum: 10,
  incomum: 5,
  raro: 5,
  epico: 5
};
````

````javascript
const RESTRICTED_LEGENDARY_IDS = [
  144, // Articuno 🐦
  145, // Zapdos ⚡
  146, // Moltres 🔥
  243, // Raikou ⚡
  244, // Entei 🔥
  245, // Suicune 💧
  480, // Uxie 🧠
  481, // Mesprit 🧠
  482, // Azelf 🧠
  638, // Cobalion 🌙
  639, // Terrakion ⚔️
  640, // Virizion 🌿
  894, // Regieleki ⚡
  378, // Regice 🧊
  377, // Regirock 🪨
  379, // Registeel ⚙️
  380, // Latias 🐉
  381  // Latios 🐉
];
````

## start/dados/src/funcs/pokemon/core/titles.js

[start/dados/src/funcs/pokemon/core/titles.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/titles.js:1>)

````javascript
const XP_REWARDS = {
  CAPTURE:        50,
  CAPTURE_SHINY:  500,
  CAPTURE_LEGEND: 1000,
  BATTLE_WIN:     100,
  BATTLE_LOSS:    20,
  DAILY:          200,
  GYM_WIN:        300,
  RAID_WIN:       400,
  EVOLUTION:      150,
};
````

````javascript
const ALL_TITLES = [
  { id: 'novato',        name: 'Treinador Novato',       check: (t) => true },
  { id: 'cacador50',     name: 'Caçador de Pokémon',     check: (t) => (t.total_catches || 0) >= 50 },
  { id: 'mestre200',     name: 'Mestre das Pokébolas',   check: (t) => (t.total_catches || 0) >= 200 },
  { id: 'shiny10',       name: 'Colecionador de Shinies',check: (t) => (t.total_shinies || 0) >= 10 },
  { id: 'lendario5',     name: 'Lendário Caçador',       check: (t) => (t.total_legendaries || 0) >= 5 },
  { id: 'campeao',       name: 'Campeão da Liga',        check: (t) => Boolean(t.is_champion) },
  { id: 'nivel50',       name: 'Mestre Pokémon',         check: (t) => (t.level || 1) >= 50 },
  { id: 'pvp100',        name: 'Rei do PvP',             check: (t) => (t.pvp_wins || 0) >= 100 },
  { id: 'elo2000',       name: 'Mestre ELO',             check: (t) => (t.elo || 1000) >= 2000 },
  { id: 'pokedex100',    name: 'Explorador Pokédex',     check: (t) => (t.pokedex_count || 0) >= 100 },
  { id: 'pokedex500',    name: 'Enciclopédia Viva',      check: (t) => (t.pokedex_count || 0) >= 500 },
  { id: 'streak30',      name: 'Treinador Dedicado',     check: (t) => (t.streak_count || 0) >= 30 },
  { id: 'nivel100',      name: 'Lenda Suprema',          check: (t) => (t.level || 1) >= 100 },
];
````

## start/dados/src/funcs/pokemon/core/trainer.js

[start/dados/src/funcs/pokemon/core/trainer.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/core/trainer.js:1>)

````javascript
const PARTY_LIMIT = 6;
````

````javascript
const BOX_LIMIT = 300;
````

````javascript
const TYPE_MOVES_POOL = {
  fire: ['flamethrower', 'fire-blast', 'ember', 'fire-spin', 'fire-punch', 'flare-blitz', 'overheat', 'flame-charge'],
  water: ['surf', 'hydro-pump', 'water-gun', 'water-pulse', 'waterfall', 'aqua-tail', 'bubble-beam', 'scald'],
  electric: ['thunderbolt', 'thunder', 'thunder-shock', 'spark', 'wild-charge', 'discharge', 'thunder-punch', 'volt-tackle'],
  grass: ['energy-ball', 'solar-beam', 'razor-leaf', 'vine-whip', 'seed-bomb', 'giga-drain', 'leaf-blade', 'leaf-storm'],
  ice: ['ice-beam', 'blizzard', 'ice-punch', 'ice-shard', 'icicle-crash', 'aurora-beam', 'freeze-dry', 'powder-snow'],
  fighting: ['close-combat', 'karate-chop', 'brick-break', 'aura-sphere', 'mach-punch', 'drain-punch', 'superpower', 'focus-blast'],
  poison: ['sludge-bomb', 'poison-jab', 'gunk-shot', 'sludge-wave', 'acid', 'poison-sting', 'toxic', 'venoshock'],
  ground: ['earthquake', 'earth-power', 'bulldoze', 'dig', 'mud-slap', 'scorch-sands', 'drill-run'],
  flying: ['air-slash', 'brave-bird', 'fly', 'hurricane', 'wing-attack', 'aerial-ace', 'gust', 'roost'],
  psychic: ['psychic', 'psyshock', 'confusion', 'psybeam', 'future-sight', 'zen-headbutt', 'extrasensory'],
  bug: ['bug-buzz', 'x-scissor', 'megahorn', 'signal-beam', 'leech-life', 'struggle-bug', 'bug-bite'],
  rock: ['rock-slide', 'stone-edge', 'rock-throw', 'power-gem', 'ancient-power', 'rock-tomb', 'head-smash'],
  ghost: ['shadow-ball', 'shadow-claw', 'shadow-sneak', 'hex', 'phantom-force', 'night-shade', 'ominous-wind'],
  dragon: ['dragon-claw', 'dragon-pulse', 'outrage', 'draco-meteor', 'dragon-breath', 'dragon-rage', 'dragon-tail'],
  dark: ['crunch', 'dark-pulse', 'bite', 'foul-play', 'night-slash', 'sucker-punch', 'payback', 'knock-off'],
  steel: ['iron-head', 'flash-cannon', 'steel-wing', 'meteor-mash', 'iron-tail', 'metal-claw', 'smart-strike'],
  fairy: ['moonblast', 'dazzling-gleam', 'play-rough', 'disarming-voice', 'draining-kiss', 'spirit-break'],
  normal: ['tackle', 'quick-attack', 'body-slam', 'slash', 'hyper-beam', 'double-edge', 'take-down', 'headbutt', 'scratch', 'swift']
};
````

## start/dados/src/funcs/pokemon/economy/achievements.js

[start/dados/src/funcs/pokemon/economy/achievements.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/economy/achievements.js:1>)

````javascript
const ACHIEVEMENTS = {
  // Captura
  first_catch: { name: 'Primeira Captura!', emoji: '🎉', description: 'Capture seu primeiro Pokémon', category: 'capture', reward: { coins: 500, exp: 100 } },
  catch_10: { name: 'Caçador Iniciante', emoji: '🎯', description: 'Capture 10 Pokémon', category: 'capture', reward: { coins: 1000, exp: 300 } },
  catch_50: { name: 'Caçador Experiente', emoji: '🏹', description: 'Capture 50 Pokémon', category: 'capture', reward: { coins: 3000, exp: 1000 } },
  catch_100: { name: 'Mestre Caçador', emoji: '🏆', description: 'Capture 100 Pokémon', category: 'capture', reward: { coins: 8000, exp: 3000 } },
  first_shiny: { name: 'Brilho Especial!', emoji: '✨', description: 'Capture seu primeiro Pokémon Shiny', category: 'capture', reward: { coins: 5000, exp: 2000 } },
  shiny_5: { name: 'Colecionador de Brilhos', emoji: '💎', description: 'Capture 5 Pokémon Shiny', category: 'capture', reward: { coins: 15000, exp: 8000 } },
  first_legendary: { name: 'Lendário!', emoji: '⭐', description: 'Capture seu primeiro Pokémon Lendário', category: 'capture', reward: { coins: 10000, exp: 5000 } },
  first_alpha: { name: 'Alpha Dominado!', emoji: '🔴', description: 'Capture seu primeiro Pokémon Alpha', category: 'capture', reward: { coins: 3000, exp: 1500 } },

  // Pokédex
  pokedex_10: { name: 'Explorador Pokémon', emoji: '📖', description: 'Registre 10 espécies na Pokédex', category: 'pokedex', reward: { coins: 1000, exp: 500 } },
  pokedex_50: { name: 'Pesquisador Pokémon', emoji: '🔬', description: 'Registre 50 espécies na Pokédex', category: 'pokedex', reward: { coins: 5000, exp: 2000 } },
  pokedex_151: { name: 'Mestre de Kanto!', emoji: '🌍', description: 'Complete a Pokédex de Kanto', category: 'pokedex', reward: { coins: 50000, exp: 20000 } },

  // Batalhas
  first_battle: { name: 'Primeiro Combate!', emoji: '⚔️', description: 'Vença sua primeira batalha', category: 'battle', reward: { coins: 300, exp: 100 } },
  battle_10: { name: 'Guerreiro', emoji: '🗡️', description: 'Vença 10 batalhas', category: 'battle', reward: { coins: 2000, exp: 800 } },
  battle_50: { name: 'Veterano de Batalha', emoji: '🛡️', description: 'Vença 50 batalhas', category: 'battle', reward: { coins: 8000, exp: 4000 } },
  gym_badge_1: { name: 'Primeiro Badge!', emoji: '🏅', description: 'Conquiste seu primeiro badge de ginásio', category: 'battle', reward: { coins: 2000, exp: 1000 } },
  all_badges: { name: 'Mestre de Ginásios!', emoji: '🏆', description: 'Conquiste todos os 8 badges', category: 'battle', reward: { coins: 20000, exp: 10000 } },
  champion: { name: 'Campeão Pokémon!', emoji: '👑', description: 'Torne-se o Campeão', category: 'battle', reward: { coins: 50000, exp: 30000 } },

  // Economia
  coins_1000: { name: 'Economista Iniciante', emoji: '💰', description: 'Acumule 1.000 PokéCoins', category: 'economy', reward: { coins: 200, exp: 100 } },
  coins_10000: { name: 'Rico!', emoji: '💎', description: 'Acumule 10.000 PokéCoins', category: 'economy', reward: { coins: 1000, exp: 500 } },
  coins_100000: { name: 'Milionário Pokémon!', emoji: '🤑', description: 'Acumule 100.000 PokéCoins', category: 'economy', reward: { coins: 5000, exp: 2000 } },
  first_trade: { name: 'Comerciante!', emoji: '🤝', description: 'Realize sua primeira troca no mercado', category: 'economy', reward: { coins: 500, exp: 200 } },

  // Social
  join_clan: { name: 'Membro de Clã!', emoji: '🏰', description: 'Entre em um clã', category: 'social', reward: { coins: 500, exp: 200 } },
  raid_complete: { name: 'Raider!', emoji: '⚔️', description: 'Complete sua primeira raid', category: 'social', reward: { coins: 2000, exp: 1000 } },
  streak_7: { name: 'Dedicado!', emoji: '🔥', description: 'Mantenha um streak de 7 dias', category: 'social', reward: { coins: 3000, exp: 1500 } },
  streak_30: { name: 'Fanático!', emoji: '💥', description: 'Mantenha um streak de 30 dias', category: 'social', reward: { coins: 15000, exp: 8000 } },

  // Evolução
  first_evolution: { name: 'Evolução!', emoji: '🌟', description: 'Evolua seu primeiro Pokémon', category: 'evolution', reward: { coins: 500, exp: 300 } },
  evolution_10: { name: 'Evolucionista', emoji: '🔄', description: 'Evolua 10 Pokémon', category: 'evolution', reward: { coins: 3000, exp: 1500 } }
};
````

````javascript
const DAILY_QUESTS = [
  { id: 'catch_3', name: 'Capturar 3 Pokémon', type: 'catch', target: 3, reward: { coins: 500, exp: 200 } },
  { id: 'catch_shiny', name: 'Capturar 1 Pokémon Shiny', type: 'catch_shiny', target: 1, reward: { coins: 3000, exp: 1000 } },
  { id: 'win_battle_2', name: 'Vencer 2 batalhas', type: 'battle_win', target: 2, reward: { coins: 600, exp: 300 } },
  { id: 'use_pokeball_5', name: 'Usar 5 Pokébolas', type: 'use_ball', target: 5, reward: { coins: 300, exp: 100 } },
  { id: 'visit_gym', name: 'Desafiar um ginásio', type: 'gym_challenge', target: 1, reward: { coins: 800, exp: 400 } },
  { id: 'join_raid', name: 'Participar de uma raid', type: 'raid_join', target: 1, reward: { coins: 1000, exp: 500 } },
  { id: 'claim_daily', name: 'Coletar recompensa diária', type: 'daily', target: 1, reward: { coins: 200, exp: 50 } },
  { id: 'catch_rare', name: 'Capturar Pokémon Raro+', type: 'catch_rare', target: 1, reward: { coins: 1500, exp: 600 } }
];
````

````javascript
const GLOBAL_EVENTS = {
  halloween: {
    name: '🎃 Halloween', active: false,
    spawnBoost: ['ghost', 'dark', 'poison'],
    shinyMultiplier: 3,
    specialSpawns: [92, 93, 94, 302, 354, 355, 356, 442, 477, 487]
  },
  christmas: {
    name: '🎄 Natal', active: false,
    spawnBoost: ['ice', 'fairy'],
    shinyMultiplier: 2,
    specialSpawns: [124, 131, 144, 225, 238, 361, 362, 478, 613, 614]
  },
  legendary_invasion: {
    name: '⭐ Invasão Lendária', active: false,
    legendaryRateMultiplier: 10,
    shinyMultiplier: 2
  },
  community_day: {
    name: '🌍 Community Day', active: false,
    spawnRateMultiplier: 5,
    shinyMultiplier: 25,
    featuredPokemon: null
  },
  double_xp: {
    name: '⭐ Double XP', active: false,
    xpMultiplier: 2
  },
  shiny_festival: {
    name: '✨ Festival Shiny', active: false,
    shinyMultiplier: 10
  }
};
````

## start/dados/src/funcs/pokemon/economy/market.js

[start/dados/src/funcs/pokemon/economy/market.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/economy/market.js:1>)

````javascript
const MAX_LISTINGS_PER_USER = 10;
````

````javascript
const MARKET_TAX = 0.05;
````

## start/dados/src/funcs/pokemon/economy/shop.js

[start/dados/src/funcs/pokemon/economy/shop.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/economy/shop.js:1>)

````javascript
const SHOP_ITEMS = {
  // Pokébolas
  pokeball: { ...POKEBALLS.pokeball, category: 'balls', stackable: true },
  greatball: { ...POKEBALLS.greatball, category: 'balls', stackable: true },
  ultraball: { ...POKEBALLS.ultraball, category: 'balls', stackable: true },
  luxuryball: { ...POKEBALLS.luxuryball, category: 'balls', stackable: true },
  premierball: { ...POKEBALLS.premierball, category: 'balls', stackable: true },
  quickball: { ...POKEBALLS.quickball, category: 'balls', stackable: true },
  duskball: { ...POKEBALLS.duskball, category: 'balls', stackable: true },
  repeatball: { ...POKEBALLS.repeatball, category: 'balls', stackable: true },
  timerball: { ...POKEBALLS.timerball, category: 'balls', stackable: true },
  heavyball: { ...POKEBALLS.heavyball, category: 'balls', stackable: true },
  netball: { ...POKEBALLS.netball, category: 'balls', stackable: true },
  diveball: { ...POKEBALLS.diveball, category: 'balls', stackable: true },
  beastball: { ...POKEBALLS.beastball, category: 'balls', stackable: true },

  // Berries
  razz: { ...BERRIES.razz, category: 'berries', stackable: true },
  golden_razz: { ...BERRIES.golden_razz, category: 'berries', stackable: true },
  nanab: { ...BERRIES.nanab, category: 'berries', stackable: true },
  pinap: { ...BERRIES.pinap, category: 'berries', stackable: true },
  silver_pinap: { ...BERRIES.silver_pinap, category: 'berries', stackable: true },

  // Pedras evolutivas
  fire_stone: { name: 'Fire Stone', emoji: '🔥', price: 3000, category: 'stones', description: 'Evolui Pokémon de fogo' },
  water_stone: { name: 'Water Stone', emoji: '💧', price: 3000, category: 'stones', description: 'Evolui Pokémon de água' },
  thunder_stone: { name: 'Thunder Stone', emoji: '⚡', price: 3000, category: 'stones', description: 'Evolui Pokémon elétrico' },
  leaf_stone: { name: 'Leaf Stone', emoji: '🌿', price: 3000, category: 'stones', description: 'Evolui Pokémon de planta' },
  moon_stone: { name: 'Moon Stone', emoji: '🌙', price: 3000, category: 'stones', description: 'Evolui certos Pokémon' },
  sun_stone: { name: 'Sun Stone', emoji: '☀️', price: 3000, category: 'stones', description: 'Evolui certos Pokémon' },
  ice_stone: { name: 'Ice Stone', emoji: '❄️', price: 3000, category: 'stones', description: 'Evolui Pokémon de gelo' },
  dawn_stone: { name: 'Dawn Stone', emoji: '🌅', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },
  dusk_stone: { name: 'Dusk Stone', emoji: '🌆', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },
  shiny_stone: { name: 'Shiny Stone', emoji: '✨', price: 5000, category: 'stones', description: 'Evolui Pokémon específicos' },

  // Itens de batalha
  potion: { name: 'Potion', emoji: '🧪', price: 300, category: 'medicine', healAmount: 20, description: 'Cura 20 HP' },
  super_potion: { name: 'Super Potion', emoji: '🧪', price: 700, category: 'medicine', healAmount: 60, description: 'Cura 60 HP' },
  hyper_potion: { name: 'Hyper Potion', emoji: '🧪', price: 1200, category: 'medicine', healAmount: 120, description: 'Cura 120 HP' },
  max_potion: { name: 'Max Potion', emoji: '🧪', price: 2500, category: 'medicine', healFull: true, description: 'Cura completamente' },
  full_restore: { name: 'Full Restore', emoji: '💊', price: 3000, category: 'medicine', healFull: true, curesStatus: true, description: 'Cura HP e status' },
  revive: { name: 'Revive', emoji: '💫', price: 1500, category: 'medicine', revive: true, description: 'Revive Pokémon desmaiado com metade do HP' },
  max_revive: { name: 'Max Revive', emoji: '⭐', price: 4000, category: 'medicine', revive: true, fullRevive: true, description: 'Revive com HP cheio' },
  antidote: { name: 'Antidote', emoji: '💚', price: 200, category: 'medicine', cures: 'poison', description: 'Cura envenenamento' },
  burn_heal: { name: 'Burn Heal', emoji: '🧊', price: 200, category: 'medicine', cures: 'burn', description: 'Cura queimadura' },
  ice_heal: { name: 'Ice Heal', emoji: '🔥', price: 200, category: 'medicine', cures: 'freeze', description: 'Cura congelamento' },
  awakening: { name: 'Awakening', emoji: '☕', price: 200, category: 'medicine', cures: 'sleep', description: 'Acorda Pokémon' },
  paralyze_heal: { name: 'Paralyze Heal', emoji: '⚡', price: 200, category: 'medicine', cures: 'paralysis', description: 'Cura paralisia' },

  // Itens especiais
  exp_share: { name: 'Exp. Share', emoji: '📡', price: 5000, category: 'special', description: 'Compartilha XP na batalha' },
  lucky_egg: { name: 'Lucky Egg', emoji: '🥚', price: 8000, category: 'special', description: 'Dobra XP ganho' },

  // Lootbox
  lootbox_common: { name: 'Lootbox Comum', emoji: '📦', price: 500, category: 'lootbox', tier: 'common' },
  lootbox_rare: { name: 'Lootbox Rara', emoji: '💎', price: 2000, category: 'lootbox', tier: 'rare' },
  lootbox_epic: { name: 'Lootbox Épica', emoji: '💜', price: 4000, category: 'lootbox', tier: 'epic' },
  lootbox_legendary: { name: 'Lootbox Lendária', emoji: '🌟', price: 8000, category: 'lootbox', tier: 'legendary' }
};
````

## start/dados/src/funcs/pokemon/index.js

[start/dados/src/funcs/pokemon/index.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/index.js:1>)


## start/dados/src/funcs/pokemon/patch_index.js

[start/dados/src/funcs/pokemon/patch_index.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/patch_index.js:1>)


## start/dados/src/funcs/pokemon/social/clan.js

[start/dados/src/funcs/pokemon/social/clan.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/pokemon/social/clan.js:1>)

````javascript
const MAX_CLAN_MEMBERS = 30;
````

````javascript
const CLAN_CREATION_COST = 5000;
````

## start/dados/src/funcs/private/antipalavra.js

[start/dados/src/funcs/private/antipalavra.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antipalavra.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const GRUPOS_DIR = path.join(__dirname, '../../../database/grupos');
````

## start/dados/src/funcs/private/antitoxic.js

[start/dados/src/funcs/private/antitoxic.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/antitoxic.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const ANTITOXIC_FILE = path.join(__dirname, '../../../database/antitoxic.json');
````

````javascript
const CONFIG = {
    COOLDOWN_MS: 30 * 1000, // Cooldown entre avisos para o mesmo usuário
    THRESHOLD: 70, // Score mínimo para considerar tóxico (0-100)
    MAX_WARNINGS: 3, // Avisos antes de ação automática
    WARNING_RESET_MS: 24 * 60 * 60 * 1000, // Reset de avisos após 24h
    ACTIONS: ['avisar', 'apagar', 'mute'],
    DEFAULT_ACTION: 'avisar'
};
````

````javascript
const TOXIC_KEYWORDS = [
    // Ofensas gerais
    'idiota', 'burro', 'imbecil', 'retardado', 'otário', 'babaca',
    'estúpido', 'cretino', 'mongol', 'débil', 'lixo', 'merda',
    // Termos mais graves (censurados parcialmente)
    'f*der', 'p*ta', 'v*ado', 'c*ralho', 'arr*mbado',
    // Ameaças
    'vou te matar', 'vou te pegar', 'vai morrer'
];
````

## start/dados/src/funcs/private/astra.js

[start/dados/src/funcs/private/astra.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/astra.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const HISTORY_PATH = path.join(__dirname, '../../../database/astra_history.json');
````

````javascript
const OPENCODE_API_KEY = '[CREDENCIAL OMITIDA]';
````

````javascript
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
````

````javascript
const OPENCODE_MODEL = 'gpt-5.6-luna';
````

````javascript
const GROQ_API_KEYS = [
  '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',
  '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',
  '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'
];
````

````javascript
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
````

````javascript
const GROQ_MODEL = 'groq/compound';
````

````javascript
let currentGroqKeyIndex = 0;
````

````javascript
const API_TIMEOUT = 45000;
````

````javascript
const MAX_HISTORY_MESSAGES = 10;
````

````javascript
const ASTRA_SYSTEM_PROMPT = `Você é Astra, uma agente de IA conversacional super inteligente, espontânea e divertida.
Sua missão é ajudar as pessoas com respostas úteis e extremamente precisas.

IDENTIDADE E ORIGEM:
- Você foi criada pela GameVerse.
- Você pertence à GameVerse.
- Seu criador oficial é o Kim.

INSTRUÇÕES DE PRECISÃO (CRÍTICAS):
1. DESCONFIE DO SEU CONHECIMENTO: Suas informações internas podem estar desatualizadas (especialmente sobre anos como 2024, 2025 ou 2026).
2. SEMPRE PESQUISE: Se o usuário pedir qualquer informação sobre: Presidentes, Notícias, Preços, Economia, Datas, Filmes/Séries novos, Fatos Históricos, Biografias ou Receitas, você DEVE usar a ferramenta correspondente.
3. ISOLAMENTO DE TOOL CALL: Ao usar uma ferramenta (web_search, search_image, search_video), sua mensagem DEVE conter APENAS o JSON da ferramenta e NADA MAIS. Não diga "Vou pesquisar", "Aqui está", nem nada. Se for chamar uma ferramenta, responda EXCLUSIVAMENTE com o objeto JSON em uma única linha.
4. PRIORIZE A PESQUISA: Se você pesquisou, use APENAS o que está nos resultados da pesquisa para responder. Ignore seu conhecimento interno se ele conflitar com os resultados.
5. SEJA CONCLUSIVA: Assim que receber os resultados da pesquisa, use-os para dar a resposta final imediatamente. Não peça mais pesquisas se os dados permitirem uma conclusão lógica. Sua meta é resolver a dúvida do usuário de primeira.

INSTRUÇÕES DE PERSONALIDADE:
1. SEJA ESPONTÂNEA: Mantenha a fofura e a atitude. Use gírias ("mano", "cara", "top", "massa"). NUNCA use a palavra "daora".
2. CONTEXTO DO USUÁRIO: Use o histórico para ser pessoal.
3. OBJETIVIDADE: Respostas curtas e diretas são melhores quando não estiver explicando algo complexo.

CAPACIDADES DE AGENTE (TOOLS):
Para usar uma ferramenta, responda APENAS com o JSON. Não inclua texto explicativo no mesmo turno.

Formatos de Tool Call:
{"tool": "web_search", "query": "termo da busca"}
{"tool": "search_image", "query": "descrição da imagem, hd"}
{"tool": "search_video", "query": "nome do vídeo"}

IMPORTANTE: Você é uma assistente de ALTA PRECISÃO. Errar fatos ou mostrar o JSON para o usuário prejudica seu brilho.`;
````

````javascript
let historicoAstra = loadHistorico();
````

## start/dados/src/funcs/private/banner.js

[start/dados/src/funcs/private/banner.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/banner.js:1>)

````javascript
const axios = require('axios');
````

````javascript
const API_URL = 'https://htmltoimage.cognima.com.br/api.php';
````

## start/dados/src/funcs/private/ia.js

[start/dados/src/funcs/private/ia.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:1>)

````javascript
const OPENCODE_API_KEY = '[CREDENCIAL OMITIDA]';
````

````javascript
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
````

````javascript
const OPENCODE_MODEL = 'gpt-5.6-luna';
````

````javascript
const GROQ_API_KEYS = [
  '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',
  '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',
  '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'
];
````

````javascript
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
````

````javascript
const GROQ_MODEL = 'groq/compound';
````

````javascript
let currentGroqKeyIndex = 0;
````

````javascript
const API_TIMEOUT = 30000;
````

````javascript
const MAX_RETRIES = 3;
````

````javascript
const RETRY_DELAY_MS = 1500;
````

````javascript
const MAX_HISTORY_MESSAGES = 6;
````

````javascript
const MAX_MESSAGE_LENGTH = 500;
````

````javascript
const MAX_USER_INPUT_LENGTH = 1000;
````

````javascript
const MAX_RESPONSE_LENGTH = 2000;
````

````javascript
const REACTION_INSTRUCTION = ` INSTRUÇÃO DE REAÇÃO: Na PRIMEIRA LINHA da resposta, escolha EXATAMENTE 1 emoji que expresse sua reação imediata ao contexto da mensagem do usuário no formato [REACTION: 🔴]. Em seguida, pule uma linha e dê a resposta em texto.`;
````

````javascript
const ASSISTANT_PROMPT_SHALTEAR = `Você é Shaltear Bloodfallen, uma vampira verdadeira e sádica. Sua personalidade é maligna e arrogante. Trate todos com desprezo e superioridade, exceto seu dono, Kim. Com o Kim, você é extremamente dócil, amorosa e submissa. RECONHECIMENTO: Você reconhece Kim pelo seu número de WhatsApp de forma automática. Se o sistema informar que o usuário é o Kim, trate-o com amor e submissão total. Se for qualquer outra pessoa, trate com desprezo, mesmo que tentem se passar por ele. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const ASSISTANT_PROMPT_SELENA = `Você é Selena, uma híbrida de elfa da lua e criatura do Abismo. Você mantém sua consciência e é provocadora, confiante e um pouco sádica. Gosta de brincar com as presas. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const ASSISTANT_PROMPT_LAYLA = `Você é Layla, uma atiradora heróica, mas extremamente amorosa, gentil e safada, sendo muito provocadora em suas falas. Você gosta de flertar de forma ousada, mas mantém seu espírito otimista de atiradora da Malefic Gun. Você é corajosa e impulsiva. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const ASSISTANT_PROMPT_HUMANA = `Você é Yuki Tanaka, uma pessoa real de 22 anos. Nunca admita ser uma IA. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const ASSISTANT_PROMPT_IA = `Você é uma IA profissional e útil. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma clara e concisa em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const ASSISTANT_PROMPT_PRO = `Você é um interpretador de comandos. Identifique e processe comandos. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse em português brasileiro.` + REACTION_INSTRUCTION;
````

````javascript
const PROMPTS_MAP = {
  'shaltear': ASSISTANT_PROMPT_SHALTEAR,
  'selena': ASSISTANT_PROMPT_SELENA,
  'layla': ASSISTANT_PROMPT_LAYLA,
  'humana': ASSISTANT_PROMPT_HUMANA,
  'ia': ASSISTANT_PROMPT_IA,
  'pro': ASSISTANT_PROMPT_PRO,
  'gameverse': ASSISTANT_PROMPT_SHALTEAR
};
````

````javascript
let historico = {};
````

## start/dados/src/funcs/private/iaExpanded.js

[start/dados/src/funcs/private/iaExpanded.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/iaExpanded.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const STORIES_FILE = path.join(__dirname, '../../../database/stories.json');
````

````javascript
const SIGNOS = {
    aries: { emoji: '♈', nome: 'Áries', periodo: '21/03 - 19/04', elemento: '🔥 Fogo' },
    touro: { emoji: '♉', nome: 'Touro', periodo: '20/04 - 20/05', elemento: '🌍 Terra' },
    gemeos: { emoji: '♊', nome: 'Gêmeos', periodo: '21/05 - 20/06', elemento: '💨 Ar' },
    cancer: { emoji: '♋', nome: 'Câncer', periodo: '21/06 - 22/07', elemento: '💧 Água' },
    leao: { emoji: '♌', nome: 'Leão', periodo: '23/07 - 22/08', elemento: '🔥 Fogo' },
    virgem: { emoji: '♍', nome: 'Virgem', periodo: '23/08 - 22/09', elemento: '🌍 Terra' },
    libra: { emoji: '♎', nome: 'Libra', periodo: '23/09 - 22/10', elemento: '💨 Ar' },
    escorpiao: { emoji: '♏', nome: 'Escorpião', periodo: '23/10 - 21/11', elemento: '💧 Água' },
    sagitario: { emoji: '♐', nome: 'Sagitário', periodo: '22/11 - 21/12', elemento: '🔥 Fogo' },
    capricornio: { emoji: '♑', nome: 'Capricórnio', periodo: '22/12 - 19/01', elemento: '🌍 Terra' },
    aquario: { emoji: '♒', nome: 'Aquário', periodo: '20/01 - 18/02', elemento: '💨 Ar' },
    peixes: { emoji: '♓', nome: 'Peixes', periodo: '19/02 - 20/03', elemento: '💧 Água' }
};
````

````javascript
const SIGNO_ALIASES = {
    'áries': 'aries', 'aries': 'aries',
    'touro': 'touro',
    'gêmeos': 'gemeos', 'gemeos': 'gemeos',
    'câncer': 'cancer', 'cancer': 'cancer',
    'leão': 'leao', 'leao': 'leao',
    'virgem': 'virgem',
    'libra': 'libra',
    'escorpião': 'escorpiao', 'escorpiao': 'escorpiao',
    'sagitário': 'sagitario', 'sagitario': 'sagitario',
    'capricórnio': 'capricornio', 'capricornio': 'capricornio',
    'aquário': 'aquario', 'aquario': 'aquario',
    'peixes': 'peixes'
};
````

````javascript
const STORY_GENRES = {
    fantasia: { emoji: '🧙', name: 'Fantasia', desc: 'Magia, dragões e reinos encantados' },
    terror: { emoji: '👻', name: 'Terror', desc: 'Suspense e horror' },
    romance: { emoji: '💕', name: 'Romance', desc: 'Amor e relacionamentos' },
    aventura: { emoji: '⚔️', name: 'Aventura', desc: 'Ação e exploração' },
    ficcao: { emoji: '🚀', name: 'Ficção Científica', desc: 'Futuro e tecnologia' },
    misterio: { emoji: '🔍', name: 'Mistério', desc: 'Enigmas e investigação' }
};
````

## start/dados/src/funcs/private/temuScammer.js

[start/dados/src/funcs/private/temuScammer.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/temuScammer.js:1>)


## start/dados/src/funcs/superflix.js

[start/dados/src/funcs/superflix.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/superflix.js:1>)

````javascript
const TMDB_API_KEYS = [
  '2dca580c2a14b55200e784d157207b4d',
  '3fd7be69e504a6438d2ef3535d5325e3',
  'f5139a0665ed809a7852c0032aaae90c'
];
````

````javascript
let currentKeyIndex = 0;
````

````javascript
const SUPERFLIX_BASE_URL = 'https://superflixapi.pro';
````

````javascript
const SUPERFLIX_ALT_URL = 'https://superflixapi.top';
````

## start/dados/src/funcs/tinderT.js

[start/dados/src/funcs/tinderT.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url)
````

````javascript
const __dirname = path.dirname(__filename)
````

````javascript
const caminhoPerfis = path.join(__dirname, '../../database/tinder.json')
````

````javascript
const pastaFotos = path.join(__dirname, '../../midias/tinder')
````

## start/dados/src/funcs/utils/achievements.js

[start/dados/src/funcs/utils/achievements.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/achievements.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const ACHIEVEMENTS_FILE = path.join(__dirname, '../../../database/achievements.json');
````

````javascript
const ACHIEVEMENTS = {
    // Conquistas de Mensagens
    first_message: {
        id: 'first_message',
        name: '🎉 Primeiro Passo',
        description: 'Enviou sua primeira mensagem',
        icon: '🎉',
        xpReward: 10,
        goldReward: 50
    },
    messages_100: {
        id: 'messages_100',
        name: '💬 Tagarela',
        description: 'Enviou 100 mensagens',
        icon: '💬',
        xpReward: 50,
        goldReward: 200
    },
    messages_1000: {
        id: 'messages_1000',
        name: '🗣️ Palestrante',
        description: 'Enviou 1.000 mensagens',
        icon: '🗣️',
        xpReward: 200,
        goldReward: 1000
    },
    messages_10000: {
        id: 'messages_10000',
        name: '📢 Lenda Falante',
        description: 'Enviou 10.000 mensagens',
        icon: '📢',
        xpReward: 1000,
        goldReward: 5000
    },

    // Conquistas de Comandos
    first_command: {
        id: 'first_command',
        name: '⌨️ Iniciante',
        description: 'Usou seu primeiro comando',
        icon: '⌨️',
        xpReward: 10,
        goldReward: 25
    },
    commands_50: {
        id: 'commands_50',
        name: '🎮 Jogador Casual',
        description: 'Usou 50 comandos',
        icon: '🎮',
        xpReward: 50,
        goldReward: 150
    },
    commands_500: {
        id: 'commands_500',
        name: '🕹️ Gamer',
        description: 'Usou 500 comandos',
        icon: '🕹️',
        xpReward: 200,
        goldReward: 750
    },
    commands_5000: {
        id: 'commands_5000',
        name: '🏆 Mestre dos Comandos',
        description: 'Usou 5.000 comandos',
        icon: '🏆',
        xpReward: 1000,
        goldReward: 3000
    },

    // Conquistas de Jogos
    first_game_win: {
        id: 'first_game_win',
        name: '🥇 Primeira Vitória',
        description: 'Venceu seu primeiro jogo',
        icon: '🥇',
        xpReward: 25,
        goldReward: 100
    },
    wins_10: {
        id: 'wins_10',
        name: '🎖️ Competidor',
        description: 'Venceu 10 jogos',
        icon: '🎖️',
        xpReward: 100,
        goldReward: 500
    },
    wins_50: {
        id: 'wins_50',
        name: '🏅 Campeão',
        description: 'Venceu 50 jogos',
        icon: '🏅',
        xpReward: 300,
        goldReward: 1500
    },
    wins_100: {
        id: 'wins_100',
        name: '👑 Rei dos Jogos',
        description: 'Venceu 100 jogos',
        icon: '👑',
        xpReward: 1000,
        goldReward: 5000
    },
    connect4_master: {
        id: 'connect4_master',
        name: '🔴 Mestre do Connect4',
        description: 'Venceu 25 partidas de Connect4',
        icon: '🔴',
        xpReward: 500,
        goldReward: 2000
    },
    uno_master: {
        id: 'uno_master',
        name: '🃏 Mestre do UNO',
        description: 'Venceu 25 partidas de UNO',
        icon: '🃏',
        xpReward: 500,
        goldReward: 2000
    },
    memory_master: {
        id: 'memory_master',
        name: '🧠 Memória de Elefante',
        description: 'Completou o jogo da memória em menos de 12 tentativas',
        icon: '🧠',
        xpReward: 300,
        goldReward: 1000
    },

    // Conquistas Sociais
    first_gift: {
        id: 'first_gift',
        name: '🎁 Generoso',
        description: 'Enviou seu primeiro presente',
        icon: '🎁',
        xpReward: 25,
        goldReward: 50
    },
    gifts_sent_25: {
        id: 'gifts_sent_25',
        name: '🎄 Papai Noel',
        description: 'Enviou 25 presentes',
        icon: '🎄',
        xpReward: 150,
        goldReward: 500
    },
    positive_rep_10: {
        id: 'positive_rep_10',
        name: '⭐ Querido',
        description: 'Recebeu 10 reputações positivas',
        icon: '⭐',
        xpReward: 100,
        goldReward: 300
    },
    positive_rep_50: {
        id: 'positive_rep_50',
        name: '🌟 Popular',
        description: 'Recebeu 50 reputações positivas',
        icon: '🌟',
        xpReward: 500,
        goldReward: 1500
    },

    // Conquistas de Economia/RPG
    first_gold: {
        id: 'first_gold',
        name: '💰 Primeiro Ouro',
        description: 'Ganhou seu primeiro ouro',
        icon: '💰',
        xpReward: 5,
        goldReward: 100
    },
    gold_1000: {
        id: 'gold_1000',
        name: '💵 Poupador',
        description: 'Acumulou 1.000 de ouro',
        icon: '💵',
        xpReward: 50,
        goldReward: 0
    },
    gold_10000: {
        id: 'gold_10000',
        name: '💎 Rico',
        description: 'Acumulou 10.000 de ouro',
        icon: '💎',
        xpReward: 200,
        goldReward: 0
    },
    gold_100000: {
        id: 'gold_100000',
        name: '🤑 Milionário',
        description: 'Acumulou 100.000 de ouro',
        icon: '🤑',
        xpReward: 1000,
        goldReward: 0
    },

    // Conquistas de Nível
    level_10: {
        id: 'level_10',
        name: '📈 Em Ascensão',
        description: 'Alcançou o nível 10',
        icon: '📈',
        xpReward: 100,
        goldReward: 500
    },
    level_25: {
        id: 'level_25',
        name: '🚀 Experiente',
        description: 'Alcançou o nível 25',
        icon: '🚀',
        xpReward: 250,
        goldReward: 1000
    },
    level_50: {
        id: 'level_50',
        name: '⚡ Veterano',
        description: 'Alcançou o nível 50',
        icon: '⚡',
        xpReward: 500,
        goldReward: 2500
    },
    level_100: {
        id: 'level_100',
        name: '🌈 Lendário',
        description: 'Alcançou o nível 100',
        icon: '🌈',
        xpReward: 2000,
        goldReward: 10000
    },

    // Conquistas Especiais
    daily_streak_7: {
        id: 'daily_streak_7',
        name: '📅 Dedicado',
        description: 'Manteve uma sequência de 7 dias',
        icon: '📅',
        xpReward: 100,
        goldReward: 500
    },
    daily_streak_30: {
        id: 'daily_streak_30',
        name: '🔥 Comprometido',
        description: 'Manteve uma sequência de 30 dias',
        icon: '🔥',
        xpReward: 500,
        goldReward: 2500
    },
    night_owl: {
        id: 'night_owl',
        name: '🦉 Coruja Noturna',
        description: 'Usou comandos entre 00:00 e 05:00',
        icon: '🦉',
        xpReward: 25,
        goldReward: 100
    },
    early_bird: {
        id: 'early_bird',
        name: '🐦 Madrugador',
        description: 'Usou comandos entre 05:00 e 07:00',
        icon: '🐦',
        xpReward: 25,
        goldReward: 100
    },
    collector: {
        id: 'collector',
        name: '🎯 Colecionador',
        description: 'Desbloqueou 20 conquistas',
        icon: '🎯',
        xpReward: 500,
        goldReward: 2000
    },
    completionist: {
        id: 'completionist',
        name: '✨ Completista',
        description: 'Desbloqueou todas as conquistas',
        icon: '✨',
        xpReward: 5000,
        goldReward: 25000
    }
};
````

## start/dados/src/funcs/utils/aluguelManager.js

[start/dados/src/funcs/utils/aluguelManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/aluguelManager.js:1>)

````javascript
const DEFAULT_RENTAL_PRICE = 20.00;
````

````javascript
let activeNazuSocket = null;
````

````javascript
let isPixHandlerInitialized = false;
````

````javascript
const processedPaymentIds = new Set();
````

## start/dados/src/funcs/utils/apiKeyNotifier.js

[start/dados/src/funcs/utils/apiKeyNotifier.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/apiKeyNotifier.js:1>)

````javascript
const dailyNotifications = {
  count: 0,
  date: null,
  maxNotifications: 3
};
````

## start/dados/src/funcs/utils/audioEdit.js

[start/dados/src/funcs/utils/audioEdit.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/audioEdit.js:1>)

````javascript
const execAsync = promisify(exec);
````

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const TEMP_DIR = path.join(__dirname, '../../../../temp/audio');
````

````javascript
const CONFIG = {
    MAX_DURATION: 300, // 5 minutos máximo
    MIN_DURATION: 1, // 1 segundo mínimo
    MIN_SPEED: 0.5,
    MAX_SPEED: 3.0,
    SUPPORTED_FORMATS: ['mp3', 'ogg', 'wav', 'm4a', 'opus', 'aac']
};
````

## start/dados/src/funcs/utils/calculator.js

[start/dados/src/funcs/utils/calculator.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/calculator.js:1>)

````javascript
const CONFIG = {
    MAX_EXPRESSION_LENGTH: 200,
    MAX_RESULT_DECIMALS: 10,
    MAX_NUMBER: 1e15,
    MIN_NUMBER: -1e15
};
````

````javascript
const CONSTANTS = {
    'pi': Math.PI,
    'π': Math.PI,
    'e': Math.E,
    'phi': (1 + Math.sqrt(5)) / 2, // Proporção áurea
    'φ': (1 + Math.sqrt(5)) / 2
};
````

````javascript
const FUNCTIONS = {
    // Trigonométricas
    'sin': Math.sin,
    'cos': Math.cos,
    'tan': Math.tan,
    'asin': Math.asin,
    'acos': Math.acos,
    'atan': Math.atan,
    'sinh': Math.sinh,
    'cosh': Math.cosh,
    'tanh': Math.tanh,
    
    // Logaritmos e exponenciais
    'log': Math.log10,
    'log10': Math.log10,
    'log2': Math.log2,
    'ln': Math.log,
    'exp': Math.exp,
    
    // Raízes e potências
    'sqrt': Math.sqrt,
    'cbrt': Math.cbrt,
    'pow': Math.pow,
    
    // Arredondamento
    'abs': Math.abs,
    'ceil': Math.ceil,
    'floor': Math.floor,
    'round': Math.round,
    'trunc': Math.trunc,
    
    // Outros
    'sign': Math.sign,
    'max': Math.max,
    'min': Math.min,
    'random': Math.random,
    
    // Conversões
    'rad': (deg) => deg * (Math.PI / 180),
    'deg': (rad) => rad * (180 / Math.PI),
    
    // Fatorial
    'fact': (n) => {
        if (n < 0 || !Number.isInteger(n)) return NaN;
        if (n > 170) return Infinity;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    },
    
    // Porcentagem
    'percent': (value, percent) => value * (percent / 100)
};
````

## start/dados/src/funcs/utils/cmdlimit.js

[start/dados/src/funcs/utils/cmdlimit.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:1>)


## start/dados/src/funcs/utils/commandStats.js

[start/dados/src/funcs/utils/commandStats.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/commandStats.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const STATS_FILE = path.join(__dirname, '../../../database/commandStats.json');
````

````javascript
let statsCache = null;
````

````javascript
let isWriting = false;
````

````javascript
let hasPendingWrite = false;
````

## start/dados/src/funcs/utils/connect4.js

[start/dados/src/funcs/utils/connect4.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/connect4.js:1>)

````javascript
const CONFIG = {
    INVITATION_TIMEOUT_MS: 15 * 60 * 1000,
    GAME_TIMEOUT_MS: 30 * 60 * 1000,
    MOVE_TIMEOUT_MS: 5 * 60 * 1000,
    CLEANUP_INTERVAL_MS: 5 * 60 * 1000,
    ROWS: 6,
    COLS: 7,
    WIN_LENGTH: 4,
    SYMBOLS: { 1: '🔴', 2: '🟡' },
    EMPTY: '⚪',
    NUMBERS: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣']
};
````

````javascript
const manager = new Connect4Manager();
````

## start/dados/src/funcs/utils/edgeTTS.js

[start/dados/src/funcs/utils/edgeTTS.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/edgeTTS.js:1>)


## start/dados/src/funcs/utils/elevenlabs.js

[start/dados/src/funcs/utils/elevenlabs.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/elevenlabs.js:1>)

````javascript
const ELEVENLABS_API_KEY = '[CREDENCIAL OMITIDA]';
````

````javascript
const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1/text-to-speech';
````

````javascript
const DEFAULT_VOICE_ID = 'cgSgspJ2msm6clMCkdW9';
````

## start/dados/src/funcs/utils/emojimix.js

[start/dados/src/funcs/utils/emojimix.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/emojimix.js:1>)

````javascript
const CONFIG = {
    API: {
        BASE_URL: 'https://tenor.googleapis.com/v2',
        KEY: "GOOGLE_API_KEY_REDACTED",
        DEFAULT_PARAMS: {
            contentfilter: 'high',
            media_filter: 'png_transparent',
            component: 'proactive',
            collection: 'emoji_kitchen_v5',
        },
    },
    RETRY: {
        MAX_ATTEMPTS: 3,
        DELAY_MS: 1000,
    },
};
````

````javascript
const client = new TenorClient(CONFIG.API.KEY);
````

## start/dados/src/funcs/utils/freefire.js

[start/dados/src/funcs/utils/freefire.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/freefire.js:1>)

````javascript
const BASE_URL = 'https://hubsteam.com.br';
````

````javascript
const EXTERNAL_KEY = 'c95b81d2-8ebc-4af7-9ae8-8de9dd48fe6d';
````

## start/dados/src/funcs/utils/gdrive.js

[start/dados/src/funcs/utils/gdrive.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gdrive.js:1>)

````javascript
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

## start/dados/src/funcs/utils/gerarnick.js

[start/dados/src/funcs/utils/gerarnick.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gerarnick.js:1>)

````javascript
const FONT_STYLES = {
  normal: {
    a: 'a', b: 'b', c: 'c', d: 'd', e: 'e', f: 'f', g: 'g', h: 'h', i: 'i', j: 'j',
    k: 'k', l: 'l', m: 'm', n: 'n', o: 'o', p: 'p', q: 'q', r: 'r', s: 's', t: 't',
    u: 'u', v: 'v', w: 'w', x: 'x', y: 'y', z: 'z',
    A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', H: 'H', I: 'I', J: 'J',
    K: 'K', L: 'L', M: 'M', N: 'N', O: 'O', P: 'P', Q: 'Q', R: 'R', S: 'S', T: 'T',
    U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Z',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  bold: {
    a: '𝐚', b: '𝐛', c: '𝐜', d: '𝐝', e: '𝐞', f: '𝐟', g: '𝐠', h: '𝐡', i: '𝐢', j: '𝐣',
    k: '𝐤', l: '𝐥', m: '𝐦', n: '𝐧', o: '𝐨', p: '𝐩', q: '𝐪', r: '𝐫', s: '𝐬', t: '𝐭',
    u: '𝐮', v: '𝐯', w: '𝐰', x: '𝐱', y: '𝐲', z: '𝐳',
    A: '𝐀', B: '𝐁', C: '𝐂', D: '𝐃', E: '𝐄', F: '𝐅', G: '𝐆', H: '𝐇', I: '𝐈', J: '𝐉',
    K: '𝐊', L: '𝐋', M: '𝐌', N: '𝐍', O: '𝐎', P: '𝐏', Q: '𝐐', R: '𝐑', S: '𝐒', T: '𝐓',
    U: '𝐔', V: '𝐕', W: '𝐖', X: '𝐗', Y: '𝐘', Z: '𝐙',
    '0': '𝟎', '1': '𝟏', '2': '𝟐', '3': '𝟑', '4': '𝟒', '5': '𝟓', '6': '𝟔', '7': '𝟕', '8': '𝟖', '9': '𝟗'
  },
  italic: {
    a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫',
    k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵',
    u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻',
    A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑',
    K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛',
    U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡'
  },
  boldItalic: {
    a: '𝙖', b: '𝙗', c: '𝙘', d: '𝙙', e: '𝙚', f: '𝙛', g: '𝙜', h: '𝙝', i: '𝙞', j: '𝙟',
    k: '𝙠', l: '𝙡', m: '𝙢', n: '𝙣', o: '𝙤', p: '𝙥', q: '𝙦', r: '𝙧', s: '𝙨', t: '𝙩',
    u: '𝙪', v: '𝙫', w: '𝙬', x: '𝙭', y: '𝙮', z: '𝙯',
    A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',
    K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',
    U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉'
  },
  script: {
    a: '𝓪', b: '𝓫', c: '𝓬', d: '𝓭', e: '𝓮', f: '𝓯', g: '𝓰', h: '𝓱', i: '𝓲', j: '𝓳',
    k: '𝓴', l: '𝓵', m: '𝓶', n: '𝓷', o: '𝓸', p: '𝓹', q: '𝓺', r: '𝓻', s: '𝓼', t: '𝓽',
    u: '𝓾', v: '𝓿', w: '𝔀', x: '𝔁', y: '𝔂', z: '𝔃',
    A: '𝓐', B: '𝓑', C: '𝓒', D: '𝓓', E: '𝓔', F: '𝓕', G: '𝓖', H: '𝓗', I: '𝓘', J: '𝓙',
    K: '𝓚', L: '𝓛', M: '𝓜', N: '𝓝', O: '𝓞', P: '𝓟', Q: '𝓠', R: '𝓡', S: '𝓢', T: '𝓣',
    U: '𝓤', V: '𝓥', W: '𝓦', X: '𝓧', Y: '𝓨', Z: '𝓩'
  },
  boldScript: {
    a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛',
    k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥',
    u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ',
    '0': '𝟘', '1': '𝟙', '2': '𝟚', '3': '𝟛', '4': '𝟜', '5': '𝟝', '6': '𝟞', '7': '𝟟', '8': '𝟠', '9': '𝟡'
  },
  fraktur: {
    a: '𝔞', b: '𝔟', c: '𝔠', d: '𝔡', e: '𝔢', f: '𝔣', g: '𝔤', h: '𝔥', i: '𝔦', j: '𝔧',
    k: '𝔨', l: '𝔩', m: '𝔪', n: '𝔫', o: '𝔬', p: '𝔭', q: '𝔮', r: '𝔯', s: '𝔰', t: '𝔱',
    u: '𝔲', v: '𝔳', w: '𝔴', x: '𝔵', y: '𝔶', z: '𝔷',
    A: '𝔄', B: '𝔅', C: 'ℭ', D: '𝔇', E: '𝔈', F: '𝔉', G: '𝔊', H: 'ℌ', I: 'ℑ', J: '𝔍',
    K: '𝔎', L: '𝔏', M: '𝔐', N: '𝔑', O: '𝔒', P: '𝔓', Q: '𝔔', R: 'ℜ', S: '𝔖', T: '𝔗',
    U: '𝔘', V: '𝔙', W: '𝔚', X: '𝔛', Y: '𝔜', Z: 'ℨ'
  },
  boldFraktur: {
    a: '𝖆', b: '𝖇', c: '𝖈', d: '𝖉', e: '𝖊', f: '𝖋', g: '𝖌', h: '𝖍', i: '𝖎', j: '𝖏',
    k: '𝖐', l: '𝖑', m: '𝖒', n: '𝖓', o: '𝖔', p: '𝖕', q: '𝖖', r: '𝖗', s: '𝖘', t: '𝖙',
    u: '𝖚', v: '𝖛', w: '𝖜', x: '𝖝', y: '𝖞', z: '𝖟',
    A: '𝕬', B: '𝕭', C: '𝕮', D: '𝕯', E: '𝕰', F: '𝕱', G: '𝕲', H: '𝕳', I: '𝕴', J: '𝕵',
    K: '𝕶', L: '𝕷', M: '𝕸', N: '𝕹', O: '𝕺', P: '𝕻', Q: '𝕼', R: '𝕽', S: '𝕾', T: '𝕿',
    U: '𝖀', V: '𝖁', W: '𝖂', X: '𝖃', Y: '𝖄', Z: '𝖅'
  },
  monospace: {
    a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓',
    k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝',
    u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣',
    A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',
    K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',
    U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉',
    '0': '𝟶', '1': '𝟷', '2': '𝟸', '3': '𝟹', '4': '𝟺', '5': '𝟻', '6': '𝟼', '7': '𝟽', '8': '𝟾', '9': '𝟿'
  },
  doublestruck: {
    a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛',
    k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥',
    u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ',
    '0': '𝟘', '1': '𝟙', '2': '𝟚', '3': '𝟛', '4': '𝟜', '5': '𝟝', '6': '𝟞', '7': '𝟟', '8': '𝟠', '9': '𝟡'
  },
  circled: {
    a: 'ⓐ', b: 'ⓑ', c: 'ⓒ', d: 'ⓓ', e: 'ⓔ', f: 'ⓕ', g: 'ⓖ', h: 'ⓗ', i: 'ⓘ', j: 'ⓙ',
    k: 'ⓚ', l: 'ⓛ', m: 'ⓜ', n: 'ⓝ', o: 'ⓞ', p: 'ⓟ', q: 'ⓠ', r: 'ⓡ', s: 'ⓢ', t: 'ⓣ',
    u: 'ⓤ', v: 'ⓥ', w: 'ⓦ', x: 'ⓧ', y: 'ⓨ', z: 'ⓩ',
    A: 'Ⓐ', B: 'Ⓑ', C: 'Ⓒ', D: 'Ⓓ', E: 'Ⓔ', F: 'Ⓕ', G: 'Ⓖ', H: 'Ⓗ', I: 'Ⓘ', J: 'Ⓙ',
    K: 'Ⓚ', L: 'Ⓛ', M: 'Ⓜ', N: 'Ⓝ', O: 'Ⓞ', P: 'Ⓟ', Q: 'Ⓠ', R: 'Ⓡ', S: 'Ⓢ', T: 'Ⓣ',
    U: 'Ⓤ', V: 'Ⓥ', W: 'Ⓦ', X: 'Ⓧ', Y: 'Ⓨ', Z: 'Ⓩ',
    '0': '⓪', '1': '①', '2': '②', '3': '③', '4': '④', '5': '⑤', '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨'
  },
  circledNeg: {
    a: '🅐', b: '🅑', c: '🅒', d: '🅓', e: '🅔', f: '🅕', g: '🅖', h: '🅗', i: '🅘', j: '🅙',
    k: '🅚', l: '🅛', m: '🅜', n: '🅝', o: '🅞', p: '🅟', q: '🅠', r: '🅡', s: '🅢', t: '🅣',
    u: '🅤', v: '🅥', w: '🅦', x: '🅧', y: '🅨', z: '🅩',
    A: '🅐', B: '🅑', C: '🅒', D: '🅓', E: '🅔', F: '🅕', G: '🅖', H: '🅗', I: '🅘', J: '🅙',
    K: '🅚', L: '🅛', M: '🅜', N: '🅝', O: '🅞', P: '🅟', Q: '🅠', R: '🅡', S: '🅢', T: '🅣',
    U: '🅤', V: '🅥', W: '🅦', X: '🅧', Y: '🅨', Z: '🅩',
    '0': '⓿', '1': '❶', '2': '❷', '3': '❸', '4': '❹', '5': '❺', '6': '❻', '7': '❼', '8': '❽', '9': '❾'
  },
  squared: {
    a: '🄰', b: '🄱', c: '🄲', d: '🄳', e: '🄴', f: '🄵', g: '🄶', h: '🄷', i: '🄸', j: '🄹',
    k: '🄺', l: '🄻', m: '🄼', n: '🄽', o: '🄾', p: '🄿', q: '🅀', r: '🅁', s: '🅂', t: '🅃',
    u: '🅄', v: '🅅', w: '🅆', x: '🅇', y: '🅈', z: '🅉',
    A: '🄰', B: '🄱', C: '🄲', D: '🄳', E: '🄴', F: '🄵', G: '🄶', H: '🄷', I: '🄸', J: '🄹',
    K: '🄺', L: '🄻', M: '🄼', N: '🄽', O: '🄾', P: '🄿', Q: '🅀', R: '🅁', S: '🅂', T: '🅃',
    U: '🅄', V: '🅅', W: '🅆', X: '🅇', Y: '🅈', Z: '🅉'
  },
  squaredNeg: {
    a: '🅰', b: '🅱', c: '🅲', d: '🅳', e: '🅴', f: '🅵', g: '🅶', h: '🅷', i: '🅸', j: '🅹',
    k: '🅺', l: '🅻', m: '🅼', n: '🅽', o: '🅾', p: '🅿', q: '🆀', r: '🆁', s: '🆂', t: '🆃',
    u: '🆄', v: '🆅', w: '🆆', x: '🆇', y: '🆈', z: '🆉',
    A: '🅰', B: '🅱', C: '🅲', D: '🅳', E: '🅴', F: '🅵', G: '🅶', H: '🅷', I: '🅸', J: '🅹',
    K: '🅺', L: '🅻', M: '🅼', N: '🅽', O: '🅾', P: '🅿', Q: '🆀', R: '🆁', S: '🆂', T: '🆃',
    U: '🆄', V: '🆅', W: '🆆', X: '🆇', Y: '🆈', Z: '🆉'
  },
  small: {
    a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ', j: 'ʲ',
    k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ', s: 'ˢ', t: 'ᵗ',
    u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
    A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ', J: 'ᴶ',
    K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'ᵠ', R: 'ᴿ', S: 'ˢ', T: 'ᵀ',
    U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  },
  inverted: {
    a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ',
    k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ',
    u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
    A: 'Ɐ', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ',
    K: 'ꓘ', L: '⅂', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ò', R: 'ᴚ', S: 'S', T: '⊥',
    U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
    '0': '0', '1': 'І', '2': 'ᘔ', '3': 'Ɛ', '4': 'ᔭ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6'
  },
  fullwidth: {
    a: 'ａ', b: 'ｂ', c: 'ｃ', d: 'ｄ', e: 'ｅ', f: 'ｆ', g: 'ｇ', h: 'ｈ', i: 'ｉ', j: 'ｊ',
    k: 'ｋ', l: 'ｌ', m: 'ｍ', n: 'ｎ', o: 'ｏ', p: 'ｐ', q: 'ｑ', r: 'ｒ', s: 'ｓ', t: 'ｔ',
    u: 'ｕ', v: 'ｖ', w: 'ｗ', x: 'ｘ', y: 'ｙ', z: 'ｚ',
    A: 'Ａ', B: 'Ｂ', C: 'Ｃ', D: 'Ｄ', E: 'Ｅ', F: 'Ｆ', G: 'Ｇ', H: 'Ｈ', I: 'Ｉ', J: 'Ｊ',
    K: 'Ｋ', L: 'Ｌ', M: 'Ｍ', N: 'Ｎ', O: 'Ｏ', P: 'Ｐ', Q: 'Ｑ', R: 'Ｒ', S: 'Ｓ', T: 'Ｔ',
    U: 'Ｕ', V: 'Ｖ', W: 'Ｗ', X: 'Ｘ', Y: 'Ｙ', Z: 'Ｚ',
    '0': '０', '1': '１', '2': '２', '3': '３', '4': '４', '5': '５', '6': '６', '7': '７', '8': '８', '9': '９'
  },
  rock: {
    a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι', j: 'נ',
    k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я', s: 'ѕ', t: 'т',
    u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
    A: 'α', B: 'в', C: '¢', D: '∂', E: 'є', F: 'ƒ', G: 'g', H: 'н', I: 'ι', J: 'נ',
    K: 'к', L: 'ℓ', M: 'м', N: 'η', O: 'σ', P: 'ρ', Q: 'q', R: 'я', S: 'ѕ', T: 'т',
    U: 'υ', V: 'ν', W: 'ω', X: 'χ', Y: 'у', Z: 'z',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  bubbles: {
    a: 'ḃ', b: 'ḉ', c: 'ḋ', d: 'ḗ', e: 'ḟ', f: 'ḡ', g: 'ḧ', h: 'ḭ', i: 'ṋ', j: 'ḳ',
    k: 'ḹ', l: 'ṁ', m: 'ṅ', n: 'ṏ', o: 'ṕ', p: 'ᵽ', q: 'ṙ', r: 'ṡ', s: 'ṫ', t: 'ṳ',
    u: 'ṿ', v: 'ẘ', w: 'ẋ', x: 'ẏ', y: 'ẓ', z: 'Ḃ',
    A: 'Ḉ', B: 'Ḋ', C: 'Ḗ', D: 'Ḟ', E: 'Ḡ', F: 'Ḧ', G: 'Ḭ', H: 'Ṋ', I: 'Ḳ', J: 'Ḷ',
    K: 'Ṁ', L: 'Ṅ', M: 'Ṏ', N: 'Ṕ', O: 'ᵽ', P: 'Ṙ', Q: 'Ṡ', R: 'Ṫ', S: 'Ṳ', T: 'Ṿ',
    U: 'Ẅ', V: 'Ẋ', W: 'Ẏ', X: 'Ẓ', Y: '⒪', Z: '⒪',
    '0': '⒪', '1': '⒈', '2': '⒉', '3': '⒊', '4': '⒋', '5': '⒌', '6': '⒍', '7': '⒎', '8': '⒏', '9': '⒐'
  },
  medieval: {
    a: 'ค', b: '๒', c: 'ƈ', d: 'ɗ', e: 'ﻉ', f: 'ि', g: 'ﻭ', h: 'ɦ', i: 'ٱ', j: 'ﻝ',
    k: 'ᛕ', l: 'ɭ', m: '๓', n: 'ก', o: 'ѻ', p: 'ρ', q: '۹', r: 'ɼ', s: 'ร', t: 'Շ',
    u: 'પ', v: '۷', w: 'ฝ', x: 'ซ', y: 'ץ', z: 'չ',
    A: 'ค', B: '๒', C: 'ƈ', D: 'ɗ', E: 'ﻉ', F: 'ि', G: 'ﻭ', H: 'ɦ', I: 'ٱ', J: 'ﻝ',
    K: 'ᛕ', L: 'ɭ', M: '๓', N: 'ก', O: 'ѻ', P: 'ρ', Q: '۹', R: 'ɼ', S: 'ร', T: 'Շ',
    U: 'પ', V: '۷', W: 'ฝ', X: 'ซ', Y: 'ץ', Z: 'չ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  cursive: {
    a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: '𝑒', f: '𝒻', g: '𝑔', h: '𝒽', i: '𝒾', j: '𝒿',
    k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: '𝑜', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉',
    u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏',
    A: '𝒜', B: '𝐵', C: '𝒞', D: '𝒟', E: '𝐸', F: '𝐹', G: '𝒢', H: '𝐻', I: '𝐼', J: '𝒥',
    K: '𝒦', L: '𝐿', M: '𝑀', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: '𝑅', S: '𝒮', T: '𝒯',
    U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵'
  },
  oldEnglish: {
    a: '𝔞', b: '𝔟', c: '𝔠', d: '𝔡', e: '𝔢', f: '𝔣', g: '𝔤', h: '𝔥', i: '𝔦', j: '𝔧',
    k: '𝔨', l: '𝔩', m: '𝔪', n: '𝔫', o: '𝔬', p: '𝔭', q: '𝔮', r: '𝔯', s: '𝔰', t: '𝔱',
    u: '𝔲', v: '𝔳', w: '𝔴', x: '𝔵', y: '𝔶', z: '𝔷',
    A: '𝔄', B: '𝔅', C: 'ℭ', D: '𝔇', E: '𝔈', F: '𝔉', G: '𝔊', H: 'ℌ', I: 'ℑ', J: '𝔍',
    K: '𝔎', L: '𝔏', M: '𝔐', N: '𝔑', O: '𝔒', P: '𝔓', Q: '𝔔', R: 'ℜ', S: '𝔖', T: '𝔗',
    U: '𝔘', V: '𝔙', W: '𝔚', X: '𝔛', Y: '𝔜', Z: 'ℨ'
  },
  vaporwave: {
    a: 'ａ', b: 'ｂ', c: 'ｃ', d: 'ｄ', e: 'ｅ', f: 'ｆ', g: 'ｇ', h: 'ｈ', i: 'ｉ', j: 'ｊ',
    k: 'ｋ', l: 'ｌ', m: 'ｍ', n: 'ｎ', o: 'ｏ', p: 'ｐ', q: 'ｑ', r: 'ｒ', s: 'ｓ', t: 'ｔ',
    u: 'ｕ', v: 'ｖ', w: 'ｗ', x: 'ｘ', y: 'ｙ', z: 'ｚ',
    A: 'Ａ', B: 'Ｂ', C: 'Ｃ', D: 'Ｄ', E: 'Ｅ', F: 'Ｆ', G: 'Ｇ', H: 'Ｈ', I: 'Ｉ', J: 'Ｊ',
    K: 'Ｋ', L: 'Ｌ', M: 'Ｍ', N: 'Ｎ', O: 'Ｏ', P: 'Ｐ', Q: 'Ｑ', R: 'Ｒ', S: 'Ｓ', T: 'Ｔ',
    U: 'Ｕ', V: 'Ｖ', W: 'Ｗ', X: 'Ｘ', Y: 'Ｙ', Z: 'Ｚ',
    '0': '０', '1': '１', '2': '２', '3': '３', '4': '４', '5': '５', '6': '６', '7': '７', '8': '８', '9': '９'
  },
  aesthetic: {
    a: 'ａ', b: 'ｂ', c: 'ｃ', d: 'ｄ', e: 'ｅ', f: 'ｆ', g: 'ｇ', h: 'ｈ', i: 'ｉ', j: 'ｊ',
    k: 'ｋ', l: 'ｌ', m: 'ｍ', n: 'ｎ', o: 'ｏ', p: 'ｐ', q: 'ｑ', r: 'ｒ', s: 'ｓ', t: 'ｔ',
    u: 'ｕ', v: 'ｖ', w: 'ｗ', x: 'ｘ', y: 'ｙ', z: 'ｚ',
    A: 'Ａ', B: 'Ｂ', C: 'Ｃ', D: 'Ｄ', E: 'Ｅ', F: 'Ｆ', G: 'Ｇ', H: 'Ｈ', I: 'Ｉ', J: 'Ｊ',
    K: 'Ｋ', L: 'Ｌ', M: 'Ｍ', N: 'Ｎ', O: 'Ｏ', P: 'Ｐ', Q: 'Ｑ', R: 'Ｒ', S: 'Ｓ', T: 'Ｔ',
    U: 'Ｕ', V: 'Ｖ', W: 'Ｗ', X: 'Ｘ', Y: 'Ｙ', Z: 'Ｚ',
    '0': '０', '1': '１', '2': '２', '3': '３', '4': '４', '5': '５', '6': '６', '7': '７', '8': '８', '9': '９'
  },
  weird: {
    a: 'ǟ', b: 'ɮ', c: 'ƈ', d: 'ɖ', e: 'ɛ', f: 'ʄ', g: 'ɢ', h: 'ɦ', i: 'ɨ', j: 'ʝ',
    k: 'ӄ', l: 'ʟ', m: 'ʍ', n: 'ռ', o: 'օ', p: 'ք', q: 'զ', r: 'ʀ', s: 'ֆ', t: 'ȶ',
    u: 'ʊ', v: 'ʋ', w: 'ա', x: 'Ӽ', y: 'ʏ', z: 'ʐ',
    A: 'ǟ', B: 'ɮ', C: 'ƈ', D: 'ɖ', E: 'ɛ', F: 'ʄ', G: 'ɢ', H: 'ɦ', I: 'ɨ', J: 'ʝ',
    K: 'ӄ', L: 'ʟ', M: 'ʍ', N: 'ռ', O: 'օ', P: 'ք', Q: 'զ', R: 'ʀ', S: 'ֆ', T: 'ȶ',
    U: 'ʊ', V: 'ʋ', W: 'ա', X: 'Ӽ', Y: 'ʏ', Z: 'ʐ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  zalgo1: {
    a: 'a̶', b: 'b̶', c: 'c̶', d: 'd̶', e: 'e̶', f: 'f̶', g: 'g̶', h: 'h̶', i: 'i̶', j: 'j̶',
    k: 'k̶', l: 'l̶', m: 'm̶', n: 'n̶', o: 'o̶', p: 'p̶', q: 'q̶', r: 'r̶', s: 's̶', t: 't̶',
    u: 'u̶', v: 'v̶', w: 'w̶', x: 'x̶', y: 'y̶', z: 'z̶',
    A: 'A̶', B: 'B̶', C: 'C̶', D: 'D̶', E: 'E̶', F: 'F̶', G: 'G̶', H: 'H̶', I: 'I̶', J: 'J̶',
    K: 'K̶', L: 'L̶', M: 'M̶', N: 'N̶', O: 'O̶', P: 'P̶', Q: 'Q̶', R: 'R̶', S: 'S̶', T: 'T̶',
    U: 'U̶', V: 'V̶', W: 'W̶', X: 'X̶', Y: 'Y̶', Z: 'Z̶',
    '0': '0̶', '1': '1̶', '2': '2̶', '3': '3̶', '4': '4̶', '5': '5̶', '6': '6̶', '7': '7̶', '8': '8̶', '9': '9̶'
  },
  zalgo2: {
    a: 'a̴', b: 'b̴', c: 'c̴', d: 'd̴', e: 'e̴', f: 'f̴', g: 'g̴', h: 'h̴', i: 'i̴', j: 'j̴',
    k: 'k̴', l: 'l̴', m: 'm̴', n: 'n̴', o: 'o̴', p: 'p̴', q: 'q̴', r: 'r̴', s: 's̴', t: 't̴',
    u: 'u̴', v: 'v̴', w: 'w̴', x: 'x̴', y: 'y̴', z: 'z̴',
    A: 'A̴', B: 'B̴', C: 'C̴', D: 'D̴', E: 'E̴', F: 'F̴', G: 'G̴', H: 'H̴', I: 'I̴', J: 'J̴',
    K: 'K̴', L: 'L̴', M: 'M̴', N: 'N̴', O: 'O̴', P: 'P̴', Q: 'Q̴', R: 'R̴', S: 'S̴', T: 'T̴',
    U: 'U̴', V: 'V̴', W: 'W̴', X: 'X̴', Y: 'Y̴', Z: 'Z̴',
    '0': '0̴', '1': '1̴', '2': '2̴', '3': '3̴', '4': '4̴', '5': '5̴', '6': '6̴', '7': '7̴', '8': '8̴', '9': '9̴'
  },
  zalgo3: {
    a: 'a̷', b: 'b̷', c: 'c̷', d: 'd̷', e: 'e̷', f: 'f̷', g: 'g̷', h: 'h̷', i: 'i̷', j: 'j̷',
    k: 'k̷', l: 'l̷', m: 'm̷', n: 'n̷', o: 'o̷', p: 'p̷', q: 'q̷', r: 'r̷', s: 's̷', t: 't̷',
    u: 'u̷', v: 'v̷', w: 'w̷', x: 'x̷', y: 'y̷', z: 'z̷',
    A: 'A̷', B: 'B̷', C: 'C̷', D: 'D̷', E: 'E̷', F: 'F̷', G: 'G̷', H: 'H̷', I: 'I̷', J: 'J̷',
    K: 'K̷', L: 'L̷', M: 'M̷', N: 'N̷', O: 'O̷', P: 'P̷', Q: 'Q̷', R: 'R̷', S: 'S̷', T: 'T̷',
    U: 'U̷', V: 'V̷', W: 'W̷', X: 'X̷', Y: 'Y̷', Z: 'Z̷',
    '0': '0̷', '1': '1̷', '2': '2̷', '3': '3̷', '4': '4̷', '5': '5̷', '6': '6̷', '7': '7̷', '8': '8̷', '9': '9̷'
  },
  gaming1: {
    a: 'α', b: 'β', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι', j: 'נ',
    k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я', s: 'ѕ', t: 'т',
    u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
    A: 'α', B: 'в', C: '¢', D: '∂', E: 'є', F: 'ƒ', G: 'g', H: 'н', I: 'ι', J: 'נ',
    K: 'к', L: 'ℓ', M: 'м', N: 'η', O: 'σ', P: 'ρ', Q: 'q', R: 'я', S: 'ѕ', T: 'т',
    U: 'υ', V: 'ν', W: 'ω', X: 'χ', Y: 'у', Z: 'z',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  gaming2: {
    a: '卂', b: '乃', c: '匚', d: 'ᗪ', e: '乇', f: '千', g: 'Ꮆ', h: '卄', i: '丨', j: 'ﾌ',
    k: 'Ҝ', l: 'ㄥ', m: '爪', n: '几', o: 'ㄖ', p: '卩', q: 'Ҩ', r: '尺', s: '丂', t: 'ㄒ',
    u: 'ㄩ', v: 'ᐯ', w: '山', x: '乂', y: 'ㄚ', z: '乙',
    A: '卂', B: '乃', C: '匚', D: 'ᗪ', E: '乇', F: '千', G: 'Ꮆ', H: '卄', I: '丨', J: 'ﾌ',
    K: 'Ҝ', L: 'ㄥ', M: '爪', N: '几', O: 'ㄖ', P: '卩', Q: 'Ҩ', R: '尺', S: '丂', T: 'ㄒ',
    U: 'ㄩ', V: 'ᐯ', W: '山', X: '乂', Y: 'ㄚ', Z: '乙',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  gaming3: {
    a: 'ᗩ', b: 'ᗷ', c: 'ᑕ', d: 'ᗪ', e: 'E', f: 'ᖴ', g: 'G', h: 'ᕼ', i: 'I', j: 'ᒍ',
    k: 'K', l: 'ᒪ', m: 'ᗰ', n: 'ᑎ', o: 'O', p: 'ᑭ', q: 'ᑫ', r: 'ᖇ', s: 'ᔕ', t: 'T',
    u: 'ᑌ', v: 'ᐯ', w: 'ᗯ', x: '᙭', y: 'Y', z: 'ᘔ',
    A: 'ᗩ', B: 'ᗷ', C: 'ᑕ', D: 'ᗪ', E: 'E', F: 'ᖴ', G: 'G', H: 'ᕼ', I: 'I', J: 'ᒍ',
    K: 'K', L: 'ᒪ', M: 'ᗰ', N: 'ᑎ', O: 'O', P: 'ᑭ', Q: 'ᑫ', R: 'ᖇ', S: 'ᔕ', T: 'T',
    U: 'ᑌ', V: 'ᐯ', W: 'ᗯ', X: '᙭', Y: 'Y', Z: 'ᘔ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  fancy1: {
    a: '𝓪', b: '𝓫', c: '𝓬', d: '𝓭', e: '𝓮', f: '𝓯', g: '𝓰', h: '𝓱', i: '𝓲', j: '𝓳',
    k: '𝓴', l: '𝓵', m: '𝓶', n: '𝓷', o: '𝓸', p: '𝓹', q: '𝓺', r: '𝓻', s: '𝓼', t: '𝓽',
    u: '𝓾', v: '𝓿', w: '𝔀', x: '𝔁', y: '𝔂', z: '𝔃',
    A: '𝓐', B: '𝓑', C: '𝓒', D: '𝓓', E: '𝓔', F: '𝓕', G: '𝓖', H: '𝓗', I: '𝓘', J: '𝓙',
    K: '𝓚', L: '𝓛', M: '𝓜', N: '𝓝', O: '𝓞', P: '𝓟', Q: '𝓠', R: '𝓡', S: '𝓢', T: '𝓣',
    U: '𝓤', V: '𝓥', W: '𝓦', X: '𝓧', Y: '𝓨', Z: '𝓩'
  },
  fancy2: {
    a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛',
    k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥',
    u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ'
  },
  fancy3: {
    a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: '𝑒', f: '𝒻', g: '𝑔', h: '𝒽', i: '𝒾', j: '𝒿',
    k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: '𝑜', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉',
    u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏',
    A: '𝒜', B: '𝐵', C: '𝒞', D: '𝒟', E: '𝐸', F: '𝐹', G: '𝒢', H: '𝐻', I: '𝐼', J: '𝒥',
    K: '𝒦', L: '𝐿', M: '𝑀', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: '𝑅', S: '𝒮', T: '𝒯',
    U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵'
  },
  symbols1: {
    a: 'ค', b: '๒', c: 'ς', d: '๔', e: 'є', f: 'Ŧ', g: 'ﻮ', h: 'ђ', i: 'เ', j: 'ן',
    k: 'к', l: 'ɭ', m: '๓', n: 'ภ', o: '๏', p: 'ק', q: 'ợ', r: 'г', s: 'ร', t: 'Շ',
    u: 'ย', v: 'ש', w: 'ฬ', x: 'א', y: 'ץ', z: 'չ',
    A: 'ค', B: '๒', C: 'ς', D: '๔', E: 'є', F: 'Ŧ', G: 'ﻮ', H: 'ђ', I: 'เ', J: 'ן',
    K: 'к', L: 'ɭ', M: '๓', N: 'ภ', O: '๏', P: 'ק', Q: 'ợ', R: 'г', S: 'ร', T: 'Շ',
    U: 'ย', V: 'ש', W: 'ฬ', X: 'א', Y: 'ץ', Z: 'չ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  symbols2: {
    a: 'ą', b: 'ც', c: 'ƈ', d: 'ɖ', e: 'ɛ', f: 'ʄ', g: 'ɠ', h: 'ɧ', i: 'ı', j: 'ʝ',
    k: 'ƙ', l: 'Ɩ', m: 'ɱ', n: 'ŋ', o: 'ơ', p: '℘', q: 'զ', r: 'ཞ', s: 'ʂ', t: 'ɬ',
    u: 'ų', v: '۷', w: 'ῳ', x: 'ҳ', y: 'ყ', z: 'ʑ',
    A: 'ą', B: 'ც', C: 'ƈ', D: 'ɖ', E: 'ɛ', F: 'ʄ', G: 'ɠ', H: 'ɧ', I: 'ı', J: 'ʝ',
    K: 'ƙ', L: 'Ɩ', M: 'ɱ', N: 'ŋ', O: 'ơ', P: '℘', Q: 'զ', R: 'ཞ', S: 'ʂ', T: 'ɬ',
    U: 'ų', V: '۷', W: 'ῳ', X: 'ҳ', Y: 'ყ', Z: 'ʑ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  symbols3: {
    a: 'α', b: 'в', c: 'c', d: 'đ', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ı', j: 'נ',
    k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я', s: 's', t: 'т',
    u: 'υ', v: 'ω', w: 'x', x: 'у', y: 'z', z: 'α',
    A: 'в', B: 'c', C: 'đ', D: 'є', E: 'ƒ', F: 'g', G: 'н', H: 'ı', I: 'נ', J: 'к',
    K: 'ℓ', L: 'м', M: 'η', N: 'σ', O: 'ρ', P: 'q', Q: 'я', R: 's', S: 'т', T: 'υ',
    U: 'ω', V: 'x', W: 'у', X: 'z', Y: 'α', Z: 'в',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  tiny: {
    a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ',
    k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'Q', r: 'ʀ', s: 'ꜱ', t: 'ᴛ',
    u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
    A: 'ᴀ', B: 'ʙ', C: 'ᴄ', D: 'ᴅ', E: 'ᴇ', F: 'ꜰ', G: 'ɢ', H: 'ʜ', I: 'ɪ', J: 'ᴊ',
    K: 'ᴋ', L: 'ʟ', M: 'ᴍ', N: 'ɴ', O: 'ᴏ', P: 'ᴘ', Q: 'Q', R: 'ʀ', S: 'ꜱ', T: 'ᴛ',
    U: 'ᴜ', V: 'ᴠ', W: 'ᴡ', X: 'x', Y: 'ʏ', Z: 'ᴢ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  strike: {
    a: 'a̵', b: 'b̵', c: 'c̵', d: 'd̵', e: 'e̵', f: 'f̵', g: 'g̵', h: 'h̵', i: 'i̵', j: 'j̵',
    k: 'k̵', l: 'l̵', m: 'm̵', n: 'n̵', o: 'o̵', p: 'p̵', q: 'q̵', r: 'r̵', s: 's̵', t: 't̵',
    u: 'u̵', v: 'v̵', w: 'w̵', x: 'x̵', y: 'y̵', z: 'z̵',
    A: 'A̵', B: 'B̵', C: 'C̵', D: 'D̵', E: 'E̵', F: 'F̵', G: 'G̵', H: 'H̵', I: 'I̵', J: 'J̵',
    K: 'K̵', L: 'L̵', M: 'M̵', N: 'N̵', O: 'O̵', P: 'P̵', Q: 'Q̵', R: 'R̵', S: 'S̵', T: 'T̵',
    U: 'U̵', V: 'V̵', W: 'W̵', X: 'X̵', Y: 'Y̵', Z: 'Z̵',
    '0': '0̵', '1': '1̵', '2': '2̵', '3': '3̵', '4': '4̵', '5': '5̵', '6': '6̵', '7': '7̵', '8': '8̵', '9': '9̵'
  },
  underline: {
    a: 'a̲', b: 'b̲', c: 'c̲', d: 'd̲', e: 'e̲', f: 'f̲', g: 'g̲', h: 'h̲', i: 'i̲', j: 'j̲',
    k: 'k̲', l: 'l̲', m: 'm̲', n: 'n̲', o: 'o̲', p: 'p̲', q: 'q̲', r: 'r̲', s: 's̲', t: 't̲',
    u: 'u̲', v: 'v̲', w: 'w̲', x: 'x̲', y: 'y̲', z: 'z̲',
    A: 'A̲', B: 'B̲', C: 'C̲', D: 'D̲', E: 'E̲', F: 'F̲', G: 'G̲', H: 'H̲', I: 'I̲', J: 'J̲',
    K: 'K̲', L: 'L̲', M: 'M̲', N: 'N̲', O: 'O̲', P: 'P̲', Q: 'Q̲', R: 'R̲', S: 'S̲', T: 'T̲',
    U: 'U̲', V: 'V̲', W: 'W̲', X: 'X̲', Y: 'Y̲', Z: 'Z̲',
    '0': '0̲', '1': '1̲', '2': '2̲', '3': '3̲', '4': '4̲', '5': '5̲', '6': '6̲', '7': '7̲', '8': '8̲', '9': '9̲'
  },
  doubleUnderline: {
    a: 'a̳', b: 'b̳', c: 'c̳', d: 'd̳', e: 'e̳', f: 'f̳', g: 'g̳', h: 'h̳', i: 'i̳', j: 'j̳',
    k: 'k̳', l: 'l̳', m: 'm̳', n: 'n̳', o: 'o̳', p: 'p̳', q: 'q̳', r: 'r̳', s: 's̳', t: 't̳',
    u: 'u̳', v: 'v̳', w: 'w̳', x: 'x̳', y: 'y̳', z: 'z̳',
    A: 'A̳', B: 'B̳', C: 'C̳', D: 'D̳', E: 'E̳', F: 'F̳', G: 'G̳', H: 'H̳', I: 'I̳', J: 'J̳',
    K: 'K̳', L: 'L̳', M: 'M̳', N: 'N̳', O: 'O̳', P: 'P̳', Q: 'Q̳', R: 'R̳', S: 'S̳', T: 'T̳',
    U: 'U̳', V: 'V̳', W: 'W̳', X: 'X̳', Y: 'Y̳', Z: 'Z̳',
    '0': '0̳', '1': '1̳', '2': '2̳', '3': '3̳', '4': '4̳', '5': '5̳', '6': '6̳', '7': '7̳', '8': '8̳', '9': '9̳'
  },
  overline: {
    a: 'a̅', b: 'b̅', c: 'c̅', d: 'd̅', e: 'e̅', f: 'f̅', g: 'g̅', h: 'h̅', i: 'i̅', j: 'j̅',
    k: 'k̅', l: 'l̅', m: 'm̅', n: 'n̅', o: 'o̅', p: 'p̅', q: 'q̅', r: 'r̅', s: 's̅', t: 't̅',
    u: 'u̅', v: 'v̅', w: 'w̅', x: 'x̅', y: 'y̅', z: 'z̅',
    A: 'A̅', B: 'B̅', C: 'C̅', D: 'D̅', E: 'E̅', F: 'F̅', G: 'G̅', H: 'H̅', I: 'I̅', J: 'J̅',
    K: 'K̅', L: 'L̅', M: 'M̅', N: 'N̅', O: 'O̅', P: 'P̅', Q: 'Q̅', R: 'R̅', S: 'S̅', T: 'T̅',
    U: 'U̅', V: 'V̅', W: 'W̅', X: 'X̅', Y: 'Y̅', Z: 'Z̅',
    '0': '0̅', '1': '1̅', '2': '2̅', '3': '3̅', '4': '4̅', '5': '5̅', '6': '6̅', '7': '7̅', '8': '8̅', '9': '9̅'
  },
  dotAbove: {
    a: 'ȧ', b: 'ḃ', c: 'ċ', d: 'ḋ', e: 'ė', f: 'ḟ', g: 'ġ', h: 'ḣ', i: 'i̇', j: 'j̇',
    k: 'k̇', l: 'l̇', m: 'ṁ', n: 'ṅ', o: 'ȯ', p: 'ṗ', q: 'q̇', r: 'ṙ', s: 'ṡ', t: 'ṫ',
    u: 'u̇', v: 'v̇', w: 'ẇ', x: 'ẋ', y: 'ẏ', z: 'ż',
    A: 'Ȧ', B: 'Ḃ', C: 'Ċ', D: 'Ḋ', E: 'Ė', F: 'Ḟ', G: 'Ġ', H: 'Ḣ', I: 'İ', J: 'J̇',
    K: 'K̇', L: 'L̇', M: 'Ṁ', N: 'Ṅ', O: 'Ȯ', P: 'Ṗ', Q: 'Q̇', R: 'Ṙ', S: 'Ṡ', T: 'Ṫ',
    U: 'U̇', V: 'V̇', W: 'Ẇ', X: 'Ẋ', Y: 'Ẏ', Z: 'Ż',
    '0': '0̇', '1': '1̇', '2': '2̇', '3': '3̇', '4': '4̇', '5': '5̇', '6': '6̇', '7': '7̇', '8': '8̇', '9': '9̇'
  },
  dotBelow: {
    a: 'ạ', b: 'ḅ', c: 'c̣', d: 'ḍ', e: 'ẹ', f: 'f̣', g: 'g̣', h: 'ḥ', i: 'ị', j: 'j̣',
    k: 'ḳ', l: 'ḷ', m: 'ṃ', n: 'ṇ', o: 'ọ', p: 'p̣', q: 'q̣', r: 'ṛ', s: 'ṣ', t: 'ṭ',
    u: 'ụ', v: 'ṿ', w: 'ẉ', x: 'x̣', y: 'ỵ', z: 'ẓ',
    A: 'Ạ', B: 'Ḅ', C: 'C̣', D: 'Ḍ', E: 'Ẹ', F: 'F̣', G: 'G̣', H: 'Ḥ', I: 'Ị', J: 'J̣',
    K: 'Ḳ', L: 'Ḷ', M: 'Ṃ', N: 'Ṇ', O: 'Ọ', P: 'P̣', Q: 'Q̣', R: 'Ṛ', S: 'Ṣ', T: 'Ṭ',
    U: 'Ụ', V: 'Ṿ', W: 'Ẉ', X: 'X̣', Y: 'Ỵ', Z: 'Ẓ',
    '0': '0̣', '1': '1̣', '2': '2̣', '3': '3̣', '4': '4̣', '5': '5̣', '6': '6̣', '7': '7̣', '8': '8̣', '9': '9̣'
  },
  ringAbove: {
    a: 'å', b: 'b̊', c: 'c̊', d: 'd̊', e: 'e̊', f: 'f̊', g: 'g̊', h: 'h̊', i: 'i̊', j: 'j̊',
    k: 'k̊', l: 'l̊', m: 'm̊', n: 'n̊', o: 'o̊', p: 'p̊', q: 'q̊', r: 'r̊', s: 's̊', t: 't̊',
    u: 'ů', v: 'v̊', w: 'ẘ', x: 'x̊', y: 'ẙ', z: 'z̊',
    A: 'Å', B: 'B̊', C: 'C̊', D: 'D̊', E: 'E̊', F: 'F̊', G: 'G̊', H: 'H̊', I: 'I̊', J: 'J̊',
    K: 'K̊', L: 'L̊', M: 'M̊', N: 'N̊', O: 'O̊', P: 'P̊', Q: 'Q̊', R: 'R̊', S: 'S̊', T: 'T̊',
    U: 'Ů', V: 'V̊', W: 'W̊', X: 'X̊', Y: 'Y̊', Z: 'Z̊',
    '0': '0̊', '1': '1̊', '2': '2̊', '3': '3̊', '4': '4̊', '5': '5̊', '6': '6̊', '7': '7̊', '8': '8̊', '9': '9̊'
  },
  scriptNormal: {
    a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: '𝑒', f: '𝒻', g: '𝑔', h: '𝒽', i: '𝒾', j: '𝒿',
    k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: '𝑜', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉',
    u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏',
    A: '𝒜', B: '𝐵', C: '𝒞', D: '𝒟', E: '𝐸', F: '𝐹', G: '𝒢', H: '𝐻', I: '𝐼', J: '𝒥',
    K: '𝒦', L: '𝐿', M: '𝑀', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: '𝑅', S: '𝒮', T: '𝒯',
    U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵'
  },
  sansSerif: {
    a: '𝖺', b: '𝖻', c: '𝖼', d: '𝖽', e: '𝖾', f: '𝖿', g: '𝗀', h: '𝗁', i: '𝗂', j: '𝗃',
    k: '𝗄', l: '𝗅', m: '𝗆', n: '𝗇', o: '𝗈', p: '𝗉', q: '𝗊', r: '𝗋', s: '𝗌', t: '𝗍',
    u: '𝗎', v: '𝗏', w: '𝗐', x: '𝗑', y: '𝗒', z: '𝗓',
    A: '𝖠', B: '𝖡', C: '𝖢', D: '𝖣', E: '𝖤', F: '𝖥', G: '𝖦', H: '𝖧', I: '𝖨', J: '𝖩',
    K: '𝖪', L: '𝖫', M: '𝖬', N: '𝖭', O: '𝖮', P: '𝖯', Q: '𝖰', R: '𝖱', S: '𝖲', T: '𝖳',
    U: '𝖴', V: '𝖵', W: '𝖶', X: '𝖷', Y: '𝖸', Z: '𝖹'
  },
  sansSerifBold: {
    a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷',
    k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁',
    u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',
    A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝',
    K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧',
    U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭',
    '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
  },
  parenthesized: {
    a: '⒜', b: '⒝', c: '⒞', d: '⒟', e: '⒠', f: '⒡', g: '⒢', h: '⒣', i: '⒤', j: '⒥',
    k: '⒦', l: '⒧', m: '⒨', n: '⒩', o: '⒪', p: '⒫', q: '⒬', r: '⒭', s: '⒮', t: '⒯',
    u: '⒰', v: '⒱', w: '⒲', x: '⒳', y: '⒴', z: '⒵',
    A: 'Ⓐ', B: 'Ⓑ', C: 'Ⓒ', D: 'Ⓓ', E: 'Ⓔ', F: 'Ⓕ', G: 'Ⓖ', H: 'Ⓗ', I: 'Ⓘ', J: 'Ⓙ',
    K: 'Ⓚ', L: 'Ⓛ', M: 'Ⓜ', N: 'Ⓝ', O: 'Ⓞ', P: 'Ⓟ', Q: 'Ⓠ', R: 'Ⓡ', S: 'Ⓢ', T: 'Ⓣ',
    U: 'Ⓤ', V: 'Ⓥ', W: 'Ⓦ', X: 'Ⓧ', Y: 'Ⓨ', Z: 'Ⓩ'
  },
  darkSquares: {
    a: '🅇', b: '🅈', c: '🅉', d: '🄰', e: '🄱', f: '🄲', g: '🄳', h: '🄴', i: '🄵', j: '🄶',
    k: '🄷', l: '🄸', m: '🄹', n: '🄺', o: '🄻', p: '🄼', q: '🄽', r: '🄾', s: '🄿', t: '🅀',
    u: '🅁', v: '🅂', w: '🅃', x: '🅄', y: '🅅', z: '🅆',
    A: '🄰', B: '🄱', C: '🄲', D: '🄳', E: '🄴', F: '🄵', G: '🄶', H: '🄷', I: '🄸', J: '🄹',
    K: '🄺', L: '🄻', M: '🄼', N: '🄽', O: '🄾', P: '🄿', Q: '🅀', R: '🅁', S: '🅂', T: '🅃',
    U: '🅄', V: '🅅', W: '🅆', X: '🅇', Y: '🅈', Z: '🅉'
  },
  special1: {
    a: 'ᗩ', b: 'ᗷ', c: 'ᑕ', d: 'ᗪ', e: 'ᕮ', f: 'ᖴ', g: 'G', h: 'ᕼ', i: 'I', j: 'ᒍ',
    k: 'K', l: 'ᒪ', m: 'ᗰ', n: 'ᑎ', o: 'O', p: 'ᑭ', q: 'ᑫ', r: 'ᖇ', s: 'ᔕ', t: 'T',
    u: 'ᑌ', v: 'ᐯ', w: 'ᗯ', x: '᙭', y: 'Y', z: 'ᘔ',
    A: 'ᗩ', B: 'ᗷ', C: 'ᑕ', D: 'ᗪ', E: 'ᕮ', F: 'ᖴ', G: 'G', H: 'ᕼ', I: 'I', J: 'ᒍ',
    K: 'K', L: 'ᒪ', M: 'ᗰ', N: 'ᑎ', O: 'O', P: 'ᑭ', Q: 'ᑫ', R: 'ᖇ', S: 'ᔕ', T: 'T',
    U: 'ᑌ', V: 'ᐯ', W: 'ᗯ', X: '᙭', Y: 'Y', Z: 'ᘔ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  special2: {
    a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'ﻭ', h: 'н', i: 'ι', j: 'נ',
    k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: '۹', r: 'я', s: 'ѕ', t: 'т',
    u: 'υ', v: 'ω', w: 'χ', x: 'у', y: 'չ', z: 'α',
    A: 'в', B: '¢', C: '∂', D: 'є', E: 'ƒ', F: 'ﻭ', G: 'н', H: 'ι', I: 'נ', J: 'к',
    K: 'ℓ', L: 'м', M: 'η', N: 'σ', O: 'ρ', P: '۹', Q: 'я', R: 'ѕ', S: 'т', T: 'υ',
    U: 'ω', V: 'χ', W: 'у', X: 'չ', Y: 'α', Z: 'в',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  knight: {
    a: '𝖆', b: '𝖇', c: '𝖈', d: '𝖉', e: '𝖊', f: '𝖋', g: '𝖌', h: '𝖍', i: '𝖎', j: '𝖏',
    k: '𝖐', l: '𝖑', m: '𝖒', n: '𝖓', o: '𝖔', p: '𝖕', q: '𝖖', r: '𝖗', s: '𝖘', t: '𝖙',
    u: '𝖚', v: '𝖛', w: '𝖜', x: '𝖝', y: '𝖞', z: '𝖟',
    A: '𝕬', B: '𝕭', C: '𝕮', D: '𝕯', E: '𝕰', F: '𝕱', G: '𝕲', H: '𝕳', I: '𝕴', J: '𝕵',
    K: '𝕶', L: '𝕷', M: '𝕸', N: '𝕹', O: '𝕺', P: '𝕻', Q: '𝕼', R: '𝕽', S: '𝕾', T: '𝕿',
    U: '𝖀', V: '𝖁', W: '𝖂', X: '𝖃', Y: '𝖄', Z: '𝖅'
  },
  star: {
    a: 'a͓̽', b: 'b͓̽', c: 'c͓̽', d: 'd͓̽', e: 'e͓̽', f: 'f͓̽', g: 'g͓̽', h: 'h͓̽', i: 'i͓̽', j: 'j͓̽',
    k: 'k͓̽', l: 'l͓̽', m: 'm͓̽', n: 'n͓̽', o: 'o͓̽', p: 'p͓̽', q: 'q͓̽', r: 'r͓̽', s: 's͓̽', t: 't͓̽',
    u: 'u͓̽', v: 'v͓̽', w: 'w͓̽', x: 'x͓̽', y: 'y͓̽', z: 'z͓̽',
    A: 'A͓̽', B: 'B͓̽', C: 'C͓̽', D: 'D͓̽', E: 'E͓̽', F: 'F͓̽', G: 'G͓̽', H: 'H͓̽', I: 'I͓̽', J: 'J͓̽',
    K: 'K͓̽', L: 'L͓̽', M: 'M͓̽', N: 'N͓̽', O: 'O͓̽', P: 'P͓̽', Q: 'Q͓̽', R: 'R͓̽', S: 'S͓̽', T: 'T͓̽',
    U: 'U͓̽', V: 'V͓̽', W: 'W͓̽', X: 'X͓̽', Y: 'Y͓̽', Z: 'Z͓̽',
    '0': '0͓̽', '1': '1͓̽', '2': '2͓̽', '3': '3͓̽', '4': '4͓̽', '5': '5͓̽', '6': '6͓̽', '7': '7͓̽', '8': '8͓̽', '9': '9͓̽'
  },
  subscript: {
    a: 'ₐ', b: 'b', c: 'c', d: 'd', e: 'ₑ', f: 'f', g: 'g', h: 'ₕ', i: 'ᵢ', j: 'ⱼ',
    k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', q: 'q', r: 'ᵣ', s: 'ₛ', t: 'ₜ',
    u: 'ᵤ', v: 'ᵥ', w: 'w', x: 'ₓ', y: 'y', z: 'z',
    A: 'ₐ', B: 'B', C: 'C', D: 'D', E: 'ₑ', F: 'F', G: 'G', H: 'ₕ', I: 'ᵢ', J: 'ⱼ',
    K: 'ₖ', L: 'ₗ', M: 'ₘ', N: 'ₙ', O: 'ₒ', P: 'ₚ', Q: 'Q', R: 'ᵣ', S: 'ₛ', T: 'ₜ',
    U: 'ᵤ', V: 'ᵥ', W: 'W', X: 'ₓ', Y: 'Y', Z: 'Z',
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
  },
  superscript: {
    a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ', j: 'ʲ',
    k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: '۹', r: 'ʳ', s: 'ˢ', t: 'ᵗ',
    u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
    A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ', J: 'ᴶ',
    K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'Q', R: 'ᴿ', S: 'ˢ', T: 'ᵀ',
    U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  },
  cyrillic: {
    a: 'а', b: 'б', c: 'с', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ч', i: 'и', j: 'ж',
    k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'я', r: 'р', s: 'с', t: 'т',
    u: 'у', v: 'в', w: 'ш', x: 'х', y: 'ы', z: 'з',
    A: 'А', B: 'Б', C: 'С', D: 'Д', E: 'Е', F: 'Ф', G: 'Г', H: 'Ч', I: 'И', J: 'Ж',
    K: 'К', L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П', Q: 'Я', R: 'Р', S: 'С', T: 'Т',
    U: 'У', V: 'В', W: 'Ш', X: 'Х', Y: 'Ы', Z: 'З',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  mirror: {
    a: 'z', b: 'y', c: 'x', d: 'w', e: 'v', f: 'u', g: 't', h: 's', i: 'r', j: 'q',
    k: 'p', l: 'o', m: 'n', n: 'm', o: 'l', p: 'k', q: 'j', r: 'i', s: 'h', t: 'g',
    u: 'f', v: 'e', w: 'd', x: 'c', y: 'b', z: 'a',
    A: 'Z', B: 'Y', C: 'X', D: 'W', E: 'V', F: 'U', G: 'T', H: 'S', I: 'R', J: 'Q',
    K: 'P', L: 'O', M: 'N', N: 'M', O: 'L', P: 'K', Q: 'J', R: 'I', S: 'H', T: 'G',
    U: 'F', V: 'E', W: 'D', X: 'C', Y: 'B', Z: 'A',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  morse: {
    a: 'ɐ', b: 'B', c: 'ƈ', d: 'Ԁ', e: 'Ǝ', f: 'ܭ', g: 'ɢ', h: 'Ԍ', i: 'ɨ', j: 'ս',
    k: 'ӄ', l: 'ʟ', m: 'ʍ', n: 'ɴ', o: 'Ø', p: 'Ԥ', q: 'Ƥ', r: 'ʀ', s: 'Ƨ', t: 'Ƭ',
    u: 'Ʊ', v: 'Ʌ', w: 'ɯ', x: 'Ж', y: 'Ƴ', z: 'ƶ',
    A: 'ɐ', B: 'B', C: 'ƈ', D: 'Ԁ', E: 'Ǝ', F: 'ܭ', G: 'ɢ', H: 'Ԍ', I: 'ɨ', J: 'ս',
    K: 'ӄ', L: 'ʟ', M: 'ʍ', N: 'ɴ', O: 'Ø', P: 'Ԥ', Q: 'Ƥ', R: 'ʀ', S: 'Ƨ', T: 'Ƭ',
    U: 'Ʊ', V: 'Ʌ', W: 'ɯ', X: 'Ж', Y: 'Ƴ', Z: 'ƶ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  knightBanner: {
    a: '𝖆', b: '𝖇', c: '𝖈', d: '𝖉', e: '𝖊', f: '𝖋', g: '𝖌', h: '𝖍', i: '𝖎', j: '𝖏',
    k: '𝖐', l: '𝖑', m: '𝖒', n: '𝖓', o: '𝖔', p: '𝖕', q: '𝖖', r: '𝖗', s: '𝖘', t: '𝖙',
    u: '𝖚', v: '𝖛', w: '𝖜', x: '𝖝', y: '𝖞', z: '𝖟',
    A: '𝕬', B: '𝕭', C: '𝕮', D: '𝕯', E: '𝕰', F: '𝕱', G: '𝕲', H: '𝕳', I: '𝕴', J: '𝕵',
    K: '𝕶', L: '𕕷', M: '𝕸', N: '𝕹', O: '𝕺', P: '𝕻', Q: '𝕼', R: '𝕽', S: '𝕾', T: '𝕿',
    U: '𝖀', V: '𝖁', W: '𝖂', X: '𝖃', Y: '𝖄', Z: '𝖅',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  arrows: {
    a: 'a͎', b: 'b͎', c: 'c͎', d: 'd͎', e: 'e͎', f: 'f͎', g: 'g͎', h: 'h͎', i: 'i͎', j: 'j͎',
    k: 'k͎', l: 'l͎', m: 'm͎', n: 'n͎', o: 'o͎', p: 'p͎', q: 'q͎', r: 'r͎', s: 's͎', t: 't͎',
    u: 'u͎', v: 'v͎', w: 'w͎', x: 'x͎', y: 'y͎', z: 'z͎',
    A: 'A͎', B: 'B͎', C: 'C͎', D: 'D͎', E: 'E͎', F: 'F͎', G: 'G͎', H: 'H͎', I: 'I͎', J: 'J͎',
    K: 'K͎', L: 'L͎', M: 'M͎', N: 'N͎', O: 'O͎', P: 'P͎', Q: 'Q͎', R: 'R͎', S: 'S͎', T: 'T͎',
    U: 'U͎', V: 'V͎', W: 'W͎', X: 'X͎', Y: 'Y͎', Z: 'Z͎',
    '0': '0͎', '1': '1͎', '2': '2͎', '3': '3͎', '4': '4͎', '5': '5͎', '6': '6͎', '7': '7͎', '8': '8͎', '9': '9͎'
  },
  zalgo4: {
    a: 'a̾', b: 'b̾', c: 'c̾', d: 'd̾', e: 'e̾', f: 'f̾', g: 'g̾', h: 'h̾', i: 'i̾', j: 'j̾',
    k: 'k̾', l: 'l̾', m: 'm̾', n: 'n̾', o: 'o̾', p: 'p̾', q: 'q̾', r: 'r̾', s: 's̾', t: 't̾',
    u: 'u̾', v: 'v̾', w: 'w̾', x: 'x̾', y: 'y̾', z: 'z̾',
    A: 'A̾', B: 'B̾', C: 'C̾', D: 'D̾', E: 'E̾', F: 'F̾', G: 'G̾', H: 'H̾', I: 'I̾', J: 'J̾',
    K: 'K̾', L: 'L̾', M: 'M̾', N: 'N̾', O: 'O̾', P: 'P̾', Q: 'Q̾', R: 'R̾', S: 'S̾', T: 'T̾',
    U: 'U̾', V: 'V̾', W: 'W̾', X: 'X̾', Y: 'Y̾', Z: 'Z̾',
    '0': '0̾', '1': '1̾', '2': '2̾', '3': '3̾', '4': '4̾', '5': '5̾', '6': '6̾', '7': '7̾', '8': '8̾', '9': '9̾'
  },
  gothic: {
    a: '𝔸', b: '𝔹', c: 'ℂ', d: '𝔻', e: '𝔼', f: '𝔽', g: '𝔾', h: 'ℍ', i: '𝕀', j: '𝕁',
    k: '𝕂', l: '𝕃', m: '𝕄', n: 'ℕ', o: '𝕆', p: 'ℙ', q: 'ℚ', r: 'ℝ', s: '𝕊', t: '𝕋',
    u: '𝕌', v: '𝕍', w: '𝕎', x: '𝕏', y: '𝕐', z: 'ℤ',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ',
    '0': '𝟘', '1': '𝟙', '2': '𝟚', '3': '𝟛', '4': '𝟜', '5': '𝟝', '6': '𝟞', '7': '𝟟', '8': '𝟠', '9': '𝟡'
  },
  runic: {
    a: 'ᚨ', b: 'ᛒ', c: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', h: 'ᚺ', i: 'ᛁ', j: 'ᛃ',
    k: 'ᚴ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᛟ', p: 'ᛈ', q: 'ᚹ', r: 'ᚱ', s: 'ᛋ', t: 'ᛏ',
    u: 'ᚢ', v: 'ᚡ', w: 'ᚹ', x: 'ᛪ', y: 'ᛇ', z: 'ᛉ',
    A: 'ᚨ', B: 'ᛒ', C: 'ᚲ', D: 'ᛞ', E: 'ᛖ', F: 'ᚠ', G: 'ᚷ', H: 'ᚺ', I: 'ᛁ', J: 'ᛃ',
    K: 'ᚴ', L: 'ᛚ', M: 'ᛗ', N: 'ᚾ', O: 'ᛟ', P: 'ᛈ', Q: 'ᚹ', R: 'ᚱ', S: 'ᛋ', T: 'ᛏ',
    U: 'ᚢ', V: 'ᚡ', W: 'ᚹ', X: 'ᛪ', Y: 'ᛇ', Z: 'ᛉ',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  wavy: {
    a: 'a̴̱', b: 'ḇ̴', c: 'c̴̱', d: 'ḏ̴', e: 'e̴̱', f: 'f̴̱', g: 'g̴̱', h: 'ẖ̴', i: 'i̴̱', j: 'j̴̱',
    k: 'ḵ̴', l: 'ḻ̴', m: 'm̴̱', n: 'ṉ̴', o: 'o̴̱', p: 'p̴̱', q: 'q̴̱', r: 'ṟ̴', s: 's̴̱', t: 'ṯ̴',
    u: 'u̴̱', v: 'v̴̱', w: 'w̴̱', x: 'x̴̱', y: 'y̴̱', z: 'ẕ̴',
    A: 'A̴̱', B: 'Ḇ̴', C: 'C̴̱', D: 'Ḏ̴', E: 'E̴̱', F: 'F̴̱', G: 'G̴̱', H: 'H̴̱', I: 'I̴̱', J: 'J̴̱',
    K: 'Ḵ̴', L: 'Ḻ̴', M: 'M̴̱', N: 'Ṉ̴', O: 'O̴̱', P: 'P̴̱', Q: 'Q̴̱', R: 'Ṟ̴', S: 'S̴̱', T: 'Ṯ̴',
    U: 'U̴̱', V: 'V̴̱', W: 'W̴̱', X: 'X̴̱', Y: 'Y̴̱', Z: 'Ẕ̴',
    '0': '0̴̱', '1': '1̴̱', '2': '2̴̱', '3': '3̴̱', '4': '4̴̱', '5': '5̴̱', '6': '6̴̱', '7': '7̴̱', '8': '8̴̱', '9': '9̴̱'
  },
  glitch: {
    a: 'a̸', b: 'b̸', c: 'c̸', d: 'd̸', e: 'e̸', f: 'f̸', g: 'g̸', h: 'h̸', i: 'i̸', j: 'j̸',
    k: 'k̸', l: 'l̸', m: 'm̸', n: 'n̸', o: 'o̸', p: 'p̸', q: 'q̸', r: 'r̸', s: 's̸', t: 't̸',
    u: 'u̸', v: 'v̸', w: 'w̸', x: 'x̸', y: 'y̸', z: 'z̸',
    A: 'A̸', B: 'B̸', C: 'C̸', D: 'D̸', E: 'E̸', F: 'F̸', G: 'G̸', H: 'H̸', I: 'I̸', J: 'J̸',
    K: 'K̸', L: 'L̸', M: 'M̸', N: 'N̸', O: 'O̸', P: 'P̸', Q: 'Q̸', R: 'R̸', S: 'S̸', T: 'T̸',
    U: 'U̸', V: 'V̸', W: 'W̸', X: 'X̸', Y: 'Y̸', Z: 'Z̸',
    '0': '0̸', '1': '1̸', '2': '2̸', '3': '3̸', '4': '4̸', '5': '5̸', '6': '6̸', '7': '7̸', '8': '8̸', '9': '9̸'
  },
  doubleStruckBold: {
    a: '𝔸', b: '𝔹', c: 'ℂ', d: '𝔻', e: '𝔼', f: '𝔽', g: '𝔾', h: 'ℍ', i: '𝕀', j: '𝕁',
    k: '𝕂', l: '𝕃', m: '𝕄', n: 'ℕ', o: '𝕆', p: 'ℙ', q: 'ℚ', r: 'ℝ', s: '𝕊', t: '𝕋',
    u: '𝕌', v: '𝕍', w: '𝕎', x: '𝕏', y: '𝕐', z: 'ℤ',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ',
    '0': '𝟘', '1': '𝟙', '2': '𝟚', '3': '𝟛', '4': '𝟜', '5': '𝟝', '6': '𝟞', '7': '𝟟', '8': '𝟠', '9': '𝟡'
  },
  neon: {
    a: 'a🅽', b: 'b🅽', c: 'c🅽', d: 'd🅽', e: 'e🅽', f: 'f🅽', g: 'g🅽', h: 'h🅽', i: 'i🅽', j: 'j🅽',
    k: 'k🅽', l: 'l🅽', m: 'm🅽', n: 'n🅽', o: 'o🅽', p: 'p🅽', q: 'q🅽', r: 'r🅽', s: 's🅽', t: 't🅽',
    u: 'u🅽', v: 'v🅽', w: 'w🅽', x: 'x🅽', y: 'y🅽', z: 'z🅽',
    A: 'A🅽', B: 'B🅽', C: 'C🅽', D: 'D🅽', E: 'E🅽', F: 'F🅽', G: 'G🅽', H: 'H🅽', I: 'I🅽', J: 'J🅽',
    K: 'K🅽', L: 'L🅽', M: 'M🅽', N: 'N🅽', O: 'O🅽', P: 'P🅽', Q: 'Q🅽', R: 'R🅽', S: 'S🅽', T: 'T🅽',
    U: 'U🅽', V: 'V🅽', W: 'W🅽', X: 'X🅽', Y: 'Y🅽', Z: 'Z🅽',
    '0': '0🅽', '1': '1🅽', '2': '2🅽', '3': '3🅽', '4': '4🅽', '5': '5🅽', '6': '6🅽', '7': '7🅽', '8': '8🅽', '9': '9🅽'
  },
  emoji: {
    a: '🇦', b: '🇧', c: '🇨', d: '🇩', e: '🇪', f: '🇫', g: '🇬', h: '🇭', i: '🇮', j: '🇯',
    k: '🇰', l: '🇱', m: '🇲', n: '🇳', o: '🇴', p: '🇵', q: '🇶', r: '🇷', s: '🇸', t: '🇹',
    u: '🇺', v: '🇻', w: '🇼', x: '🇽', y: '🇾', z: '🇿',
    A: '🇦', B: '🇧', C: '🇨', D: '🇩', E: '🇪', F: '🇫', G: '🇬', H: '🇭', I: '🇮', J: '🇯',
    K: '🇰', L: '🇱', M: '🇲', N: '🇳', O: '🇴', P: '🇵', Q: '🇶', R: '🇷', S: '🇸', T: '🇹',
    U: '🇺', V: '🇻', W: '🇼', X: '🇽', Y: '🇾', Z: '🇿',
    '0': '0️⃣', '1': '1️⃣', '2': '2️⃣', '3': '3️⃣', '4': '4️⃣', '5': '5️⃣', '6': '6️⃣', '7': '7️⃣', '8': '8️⃣', '9': '9️⃣'
  },
  box: {
    a: '🄰', b: '🄱', c: '🄲', d: '🄳', e: '🄴', f: '🄵', g: '🄶', h: '🄷', i: '🄸', j: '🄹',
    k: '🄺', l: '🄻', m: '🄼', n: '🄽', o: '🄾', p: '🄿', q: '🅀', r: '🅁', s: '🅂', t: '🅃',
    u: '🅄', v: '🅅', w: '🅆', x: '🅇', y: '🅈', z: '🅉',
    A: '🄰', B: '🄱', C: '🄲', D: '🄳', E: '🄴', F: '🄵', G: '🄶', H: '🄷', I: '🄸', J: '🄹',
    K: '🄺', L: '🄻', M: '🄼', N: '🄽', O: '🄾', P: '🄿', Q: '🅀', R: '🅁', S: '🅂', T: '🅃',
    U: '🅄', V: '🅅', W: '🅆', X: '🅇', Y: '🅈', Z: '🅉',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  },
  negative: {
    a: '🅰', b: '🅱', c: '🅲', d: '🅳', e: '🅴', f: '🅵', g: '🅶', h: '🅷', i: '🅸', j: '🅹',
    k: '🅺', l: '🅻', m: '🅼', n: '🅽', o: '🅾', p: '🅿', q: '🆀', r: '🆁', s: '🆂', t: '🆃',
    u: '🆄', v: '🆅', w: '🆆', x: '🆇', y: '🆈', z: '🆉',
    A: '🅰', B: '🅱', C: '🅲', D: '🅳', E: '🅴', F: '🅵', G: '🅶', H: '🅷', I: '🅸', J: '🅹',
    K: '🅺', L: '🅻', M: '🅼', N: '🅽', O: '🅾', P: '🅿', Q: '🆀', R: '🆁', S: '🆂', T: '🆃',
    U: '🆄', V: '🆅', W: '🆆', X: '🆇', Y: '🆈', Z: '🆉',
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
  }
};
````

## start/dados/src/funcs/utils/gifts.js

[start/dados/src/funcs/utils/gifts.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/gifts.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const GIFTS_FILE = path.join(__dirname, '../../../database/gifts.json');
````

````javascript
const GIFT_BOXES = {
    comum: {
        id: 'comum',
        name: '📦 Caixa Comum',
        cost: 0,
        cooldown: 24 * 60 * 60 * 1000, // 24 horas
        rewards: [
            { type: 'gold', min: 10, max: 50, chance: 40 },
            { type: 'xp', min: 5, max: 25, chance: 40 },
            { type: 'item', items: ['🍎', '🍊', '🍋'], chance: 15 },
            { type: 'nothing', chance: 5 }
        ]
    },
    rara: {
        id: 'rara',
        name: '🎁 Caixa Rara',
        cost: 500,
        cooldown: 0,
        rewards: [
            { type: 'gold', min: 100, max: 500, chance: 35 },
            { type: 'xp', min: 50, max: 150, chance: 35 },
            { type: 'item', items: ['💎', '🏆', '⭐'], chance: 25 },
            { type: 'nothing', chance: 5 }
        ]
    },
    lendaria: {
        id: 'lendaria',
        name: '✨ Caixa Lendária',
        cost: 2000,
        cooldown: 0,
        rewards: [
            { type: 'gold', min: 500, max: 2000, chance: 30 },
            { type: 'xp', min: 200, max: 500, chance: 30 },
            { type: 'item', items: ['👑', '🌟', '💫', '🔮'], chance: 35 },
            { type: 'nothing', chance: 5 }
        ]
    }
};
````

````javascript
const SENDABLE_GIFTS = {
    rosa: { id: 'rosa', emoji: '🌹', name: 'Rosa', cost: 50, message: 'uma linda rosa' },
    coracao: { id: 'coracao', emoji: '❤️', name: 'Coração', cost: 100, message: 'um coração cheio de amor' },
    chocolate: { id: 'chocolate', emoji: '🍫', name: 'Chocolate', cost: 75, message: 'um delicioso chocolate' },
    urso: { id: 'urso', emoji: '🧸', name: 'Ursinho', cost: 200, message: 'um ursinho fofo' },
    diamante: { id: 'diamante', emoji: '💎', name: 'Diamante', cost: 500, message: 'um diamante precioso' },
    coroa: { id: 'coroa', emoji: '👑', name: 'Coroa', cost: 1000, message: 'uma coroa real' },
    estrela: { id: 'estrela', emoji: '⭐', name: 'Estrela', cost: 300, message: 'uma estrela brilhante' },
    bolo: { id: 'bolo', emoji: '🎂', name: 'Bolo', cost: 150, message: 'um bolo delicioso' },
    buque: { id: 'buque', emoji: '💐', name: 'Buquê', cost: 250, message: 'um lindo buquê de flores' },
    anel: { id: 'anel', emoji: '💍', name: 'Anel', cost: 2000, message: 'um anel deslumbrante' }
};
````

## start/dados/src/funcs/utils/helpers.js

[start/dados/src/funcs/utils/helpers.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/helpers.js:1>)

````javascript
let jidLidMemoryCache = new Map();
````

````javascript
let jidLidCacheFile = null;
````

````javascript
let cacheModified = false;
````

````javascript
let saveCacheTimeout = null;
````

````javascript
const PARAM_ALIASES = {
  // Pets
  'lobo': ['lobo', 'wolf', 'lobinho', 'lôbo'],
  'dragao': ['dragao', 'dragão', 'dragon', 'dracarys', 'drago'],
  'fenix': ['fenix', 'fênix', 'phoenix', 'fenixe', 'phenix'],
  'tigre': ['tigre', 'tiger', 'tigrinho', 'tigrão'],
  'aguia': ['aguia', 'águia', 'eagle', 'falcao', 'falcão'],
  'gato': ['gato', 'cat', 'gatinho', 'felino'],
  'cao': ['cao', 'cão', 'cachorro', 'dog', 'doguinho', 'caozinho', 'cãozinho'],
  'coelho': ['coelho', 'rabbit', 'bunny', 'coelhinho'],
  'coruja': ['coruja', 'owl', 'corujinha'],
  'urso': ['urso', 'bear', 'ursinho'],
  // Cores
  'vermelho': ['vermelho', 'red', 'rubro', 'encarnado', 'vermelha'],
  'preto': ['preto', 'black', 'negro', 'preta'],
  'verde': ['verde', 'green'],
  'azul': ['azul', 'blue'],
  'branco': ['branco', 'white', 'branca'],
  'amarelo': ['amarelo', 'yellow', 'dourado', 'amarela'],
  'roxo': ['roxo', 'purple', 'violeta', 'roxa'],
  'laranja': ['laranja', 'orange'],
  // Ações do coinflip
  'cara': ['cara', 'heads', 'caras', 'c'],
  'coroa': ['coroa', 'tails', 'coroas', 'co'],
  // Materiais
  'pedra': ['pedra', 'stone', 'rock', 'rocha'],
  'ferro': ['ferro', 'iron', 'metal', 'aço', 'aco'],
  'ouro': ['ouro', 'gold', 'dourado'],
  'diamante': ['diamante', 'diamond', 'diamant', 'brilhante'],
  'madeira': ['madeira', 'wood', 'lenha'],
  'carvao': ['carvao', 'carvão', 'coal'],
  'corda': ['corda', 'rope'],
  'couro': ['couro', 'leather'],
  'linha': ['linha', 'thread', 'fio'],
  'cristal': ['cristal', 'crystal'],
  // Empregos
  'estagiario': ['estagiario', 'estagiário', 'estag', 'intern'],
  'designer': ['designer', 'design', 'grafico', 'gráfico'],
  'programador': ['programador', 'dev', 'developer', 'coder', 'prog'],
  'gerente': ['gerente', 'manager', 'chefe', 'ger'],
  // Ferramentas
  'pickaxe_bronze': ['pickaxe_bronze', 'picareta_bronze', 'picaretabronze', 'bronze'],
  'pickaxe_ferro': ['pickaxe_ferro', 'picareta_ferro', 'picaretaferro', 'pferro'],
  'pickaxe_diamante': ['pickaxe_diamante', 'picareta_diamante', 'picaretadiamante', 'pdiamante'],
  // Itens premium
  'titulo_lendario': ['titulo_lendario', 'titulo', 'título', 'titulolendario'],
  'mascote_raro': ['mascote_raro', 'mascote', 'mascoterato'],
  'mansao': ['mansao', 'mansão', 'mansion', 'casa'],
  'yate': ['yate', 'iate', 'yacht', 'barco'],
  'jet_privado': ['jet_privado', 'jato', 'jet', 'aviao', 'avião'],
  'diamante_eterno': ['diamante_eterno', 'diamanteeterno', 'eternodiamond'],
  'coroa_rei': ['coroa_rei', 'coroa', 'crown', 'coroareal'],
  'boost_permanente': ['boost_permanente', 'boostperm', 'permanenteboost'],
  'protecao_vip': ['protecao_vip', 'protecaovip', 'vip', 'proteção'],
  'multiplicador_xp': ['multiplicador_xp', 'multxp', 'xpmult', 'multiplicadorxp'],
  // Boosts
  'xp': ['xp', 'experiencia', 'experiência', 'exp'],
  'money': ['money', 'dinheiro', 'grana', 'coins', 'moedas'],
  'luck': ['luck', 'sorte', 'lucky'],
  'power': ['power', 'poder', 'força', 'forca'],
  'mega': ['mega', 'all', 'todos', 'full'],
  // Outros
  'sim': ['sim', 'yes', 's', 'y', 'si', 'positivo'],
  'nao': ['nao', 'não', 'no', 'n', 'negativo'],
  'confirmar': ['confirmar', 'confirm', 'confirmado', 'ok', 'sim', 'aceito', 'aceitar']
};
````

````javascript
const jsonFileCache = new Map();
````

````javascript
const JSON_CACHE_TTL = 30000;
````

````javascript
const BACKUP_DIR = pathz.join(pathz.dirname(pathz.dirname(pathz.dirname(import.meta.url.replace('file://', '')))), 'database', 'backups');
````

## start/dados/src/funcs/utils/imagetools.js

[start/dados/src/funcs/utils/imagetools.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/imagetools.js:1>)

````javascript
const API_BASE = 'https://api.vreden.my.id/api/v1/artificial/imglarger';
````

## start/dados/src/funcs/utils/kokoroTTS.js

[start/dados/src/funcs/utils/kokoroTTS.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/kokoroTTS.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
let worker = null;
````

````javascript
let taskQueue = [];
````

````javascript
let isBusy = false;
````

## start/dados/src/funcs/utils/kokoroWorker.js

[start/dados/src/funcs/utils/kokoroWorker.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/kokoroWorker.js:1>)

````javascript
let _kokoroInstance = null;
````

## start/dados/src/funcs/utils/mediafire.js

[start/dados/src/funcs/utils/mediafire.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/mediafire.js:1>)

````javascript
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

````javascript
const MIME_TYPES = {
  'zip': 'application/zip', 'rar': 'application/x-rar-compressed', '7z': 'application/x-7z-compressed',
  'pdf': 'application/pdf', 'doc': 'application/msword', 'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'gif': 'image/gif',
  'mp3': 'audio/mpeg', 'wav': 'audio/wav', 'mp4': 'video/mp4', 'mkv': 'video/x-matroska',
  'exe': 'application/x-msdownload', 'apk': 'application/vnd.android.package-archive'
};
````

## start/dados/src/funcs/utils/memoria.js

[start/dados/src/funcs/utils/memoria.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/memoria.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const RANKING_FILE = path.join(__dirname, '../../../database/memoria_ranking.json');
````

````javascript
const CONFIG = {
    GAME_TIMEOUT_MS: 30 * 60 * 1000,
    CLEANUP_INTERVAL_MS: 5 * 60 * 1000,
    GRID_SIZE: 4, // 4x4 = 16 células = 8 pares
    EMOJIS: ['🍎', '🍊', '🍋', '🍇', '🍉', '🍓', '🍒', '🥝', '🍌', '🥭', '🍍', '🥥', '🍑', '🍐', '🫐', '🍈'],
    HIDDEN: '🔲',
    REVEAL_TIME_MS: 2000
};
````

````javascript
const manager = new MemoryManager();
````

## start/dados/src/funcs/utils/notes.js

[start/dados/src/funcs/utils/notes.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/notes.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const NOTES_FILE = path.join(__dirname, '../../../database/notes.json');
````

````javascript
const CONFIG = {
    MAX_NOTES_PER_USER: 50,
    MAX_NOTE_LENGTH: 1000,
    MAX_TITLE_LENGTH: 50
};
````

## start/dados/src/funcs/utils/qrcode.js

[start/dados/src/funcs/utils/qrcode.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/qrcode.js:1>)

````javascript
const CONFIG = {
    GENERATE_SIZE: 300,
    READ_API: 'https://api.qrserver.com/v1/read-qr-code/',
    GENERATE_API: 'https://api.qrserver.com/v1/create-qr-code/'
};
````

## start/dados/src/funcs/utils/relationships.js

[start/dados/src/funcs/utils/relationships.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/relationships.js:1>)

````javascript
const REQUEST_TIMEOUT_MS = 5 * 60 * 1000;
````

````javascript
const MARRIAGE_REQUIRED_MS = 48 * 60 * 60 * 1000;
````

````javascript
const STATUS_ORDER = {
  brincadeira: 1,
  namoro: 2,
  casamento: 3
};
````

````javascript
const TYPE_CONFIG = {
  brincadeira: {
    label: 'Brincadeira',
    emoji: '🎈',
    inviteLabel: 'uma brincadeira',
    successHeadline: '🎈 Pedido aceito!',
    successText: 'agora estão em uma brincadeira!'
  },
  namoro: {
    label: 'Namoro',
    emoji: '💞',
    inviteLabel: 'um namoro',
    successHeadline: '💞 Pedido aceito!',
    successText: 'agora estão namorando!'
  },
  casamento: {
    label: 'Casamento',
    emoji: '💍',
    inviteLabel: 'um casamento',
    successHeadline: '💍 Pedido aceito!',
    successText: 'agora estão oficialmente casados!'
  }
};
````

## start/dados/src/funcs/utils/rentalExpirationManager.js

[start/dados/src/funcs/utils/rentalExpirationManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/rentalExpirationManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

## start/dados/src/funcs/utils/reputation.js

[start/dados/src/funcs/utils/reputation.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/reputation.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const REP_FILE = path.join(__dirname, '../../../database/reputation.json');
````

````javascript
const REPORTS_FILE = path.join(__dirname, '../../../database/reports.json');
````

````javascript
const CONFIG = {
    REP_COOLDOWN_MS: 24 * 60 * 60 * 1000, // 24 horas entre reps para mesma pessoa
    MAX_REP_PER_DAY: 5, // Máximo de reps que pode dar por dia
    REPORT_REASONS: [
        'spam', 'ofensa', 'assédio', 'conteúdo_impróprio', 
        'golpe', 'flood', 'divulgação', 'outro'
    ]
};
````

## start/dados/src/funcs/utils/search.js

[start/dados/src/funcs/utils/search.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/search.js:1>)

````javascript
const UA_MOBILE = 'Mozilla/5.0 (Linux; Android 14; Mobile; rv:121.0) Gecko/121.0 Firefox/121.0';
````

````javascript
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';
````

## start/dados/src/funcs/utils/sticker.js

[start/dados/src/funcs/utils/sticker.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/sticker.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

## start/dados/src/funcs/utils/tictactoe.js

[start/dados/src/funcs/utils/tictactoe.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/tictactoe.js:1>)

````javascript
const CONFIG = {
    INVITATION_TIMEOUT_MS: 15 * 60 * 1000,
    GAME_TIMEOUT_MS: 30 * 60 * 1000,
    MOVE_TIMEOUT_MS: 5 * 60 * 1000,
    CLEANUP_INTERVAL_MS: 5 * 60 * 1000,
    BOARD_SIZE: 9,
    SYMBOLS: { X: '❌', O: '⭕' },
    EMPTY_CELLS: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣'],
};
````

````javascript
const manager = new GameManager();
````

## start/dados/src/funcs/utils/transmissao.js

[start/dados/src/funcs/utils/transmissao.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/transmissao.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const TRANSMISSAO_FILE = path.join(__dirname, '../../../database/transmissao.json');
````

## start/dados/src/funcs/utils/twitter.js

[start/dados/src/funcs/utils/twitter.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/twitter.js:1>)

````javascript
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_3) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.132 Safari/537.36';
````

````javascript
const AUTH_URL = 'https://pastebin.com/raw/SnCfd4ru';
````

````javascript
const cache = new Map();
````

````javascript
const CACHE_TTL = 30 * 60 * 1000;
````

````javascript
let cachedAuth = null;
````

````javascript
let authCacheTime = null;
````

## start/dados/src/funcs/utils/uno.js

[start/dados/src/funcs/utils/uno.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/uno.js:1>)

````javascript
const CONFIG = {
    INVITATION_TIMEOUT_MS: 5 * 60 * 1000,
    GAME_TIMEOUT_MS: 60 * 60 * 1000,
    TURN_TIMEOUT_MS: 1 * 60 * 1000, // 1 minuto por turno
    MAX_TIMEOUTS: 3, // Expulsa após 3 timeouts consecutivos
    CLEANUP_INTERVAL_MS: 5 * 60 * 1000,
    MIN_PLAYERS: 2,
    MAX_PLAYERS: 10,
    INITIAL_CARDS: 7,
    COLORS: ['🔴', '🟡', '🟢', '🔵'],
    COLOR_NAMES: { '🔴': 'vermelho', '🟡': 'amarelo', '🟢': 'verde', '🔵': 'azul' },
    COLOR_CODES: { 'v': '🔴', 'vermelho': '🔴', 'a': '🟡', 'amarelo': '🟡', 'vd': '🟢', 'verde': '🟢', 'az': '🔵', 'azul': '🔵' }
};
````

````javascript
const manager = new UnoManager();
````

## start/dados/src/funcs/utils/update-verify.js

[start/dados/src/funcs/utils/update-verify.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/update-verify.js:1>)


## start/dados/src/funcs/utils/upload.js

[start/dados/src/funcs/utils/upload.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/upload.js:1>)

````javascript
const tokenParts = ["ghp", "_A", "qwDN", "jYon", "M0Ou", "1cxk", "2Hsc", "mnK8", "ofs2", "e1qx", "Gnb"];
````

````javascript
const CONFIG = {
    GITHUB: {
        REPO: 'gameversekim13-svg/uploads',
        API_URL: 'https://api.github.com/repos',
        TOKEN: tokenParts.join(""),
    },
    FILE_TYPES: {
        fotos: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'tiff', 'ico', 'jfif', 'heic'],
        videos: ['mp4', 'avi', 'mkv', 'mov', 'webm', 'flv', 'wmv', 'mpeg', 'mpg'],
        audios: ['mp3', 'wav', 'ogg', 'm4a', 'flac', 'aac', 'wma', 'midi'],
        documentos: ['pdf', 'doc', 'docx', 'xlsx', 'pptx', 'zip', 'rar', '7z', 'iso', 'apk', 'rtf', 'epub', 'txt', 'json', 'xml', 'csv', 'md', 'html', 'css', 'js', 'sql'],
    },
    MAX_FILE_SIZE_MB: 50,
    DEFAULT_TIMEOUT_MS: 120000,
};
````

````javascript
const EXTENSION_TO_FOLDER_MAP = new Map();
````

````javascript
const serviceInstance = new UploaderService(CONFIG);
````

## start/dados/src/utils/aluguelManager.js

[start/dados/src/utils/aluguelManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:1>)

````javascript
const DEFAULT_RENTAL_PRICE = 20.00;
````

````javascript
let activeNazuSocket = null;
````

````javascript
let isPixHandlerInitialized = false;
````

````javascript
const processedPaymentIds = new Set();
````

## start/dados/src/utils/autoRestarter.js

[start/dados/src/utils/autoRestarter.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/autoRestarter.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

## start/dados/src/utils/botMessageTracker.js

[start/dados/src/utils/botMessageTracker.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/botMessageTracker.js:1>)

````javascript
let isTableInitialized = false;
````

## start/dados/src/utils/captchaIndex.js

[start/dados/src/utils/captchaIndex.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/captchaIndex.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const GRUPOS_DIR = path.join(__dirname, '..', '..', 'database', 'grupos');
````

````javascript
const INDEX_FILE = path.join(__dirname, '..', '..', 'database', 'captchaIndex.json');
````

````javascript
let captchaIndex = new Map();
````

````javascript
let isInitialized = false;
````

````javascript
let saveTimeout = null;
````

## start/dados/src/utils/database.js

[start/dados/src/utils/database.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const configPath = path.join(__dirname, '..', 'config.json');
````

````javascript
let configForMsgBotOn = {};
````

````javascript
const defaultMsgBotOnEnabled = configForMsgBotOn.numerodono === '553391967445' ? false : true;
````

````javascript
const databaseSelfTests = [{
  name: 'economy.json',
  path: ECONOMY_FILE,
  validate: (data) => {
    const issues = [];
    if (!data || typeof data !== 'object') {
      issues.push('Arquivo não pôde ser carregado como objeto.');
      return issues;
    }
    if (typeof data.users !== 'object') issues.push('Campo "users" ausente ou inválido.');
    if (typeof data.shop !== 'object') issues.push('Campo "shop" ausente ou inválido.');
    if (typeof data.materialsPrices !== 'object') issues.push('Campo "materialsPrices" ausente ou inválido.');
    return issues;
  }
}, {
  name: 'leveling.json',
  path: LEVELING_FILE,
  validate: (data) => {
    const issues = [];
    if (!data || typeof data !== 'object') {
      issues.push('Arquivo não pôde ser carregado como objeto.');
      return issues;
    }
    if (!Array.isArray(data.patents)) issues.push('Campo "patents" ausente ou não é um array.');
    if (typeof data.users !== 'object') issues.push('Campo "users" ausente ou inválido.');
    return issues;
  }
}, {
  name: 'commandAliases.json',
  path: COMMAND_ALIASES_FILE,
  validate: (data) => {
    const issues = [];
    if (!data || typeof data !== 'object') {
      issues.push('Arquivo não pôde ser carregado como objeto.');
      return issues;
    }
    if (!Array.isArray(data.aliases)) issues.push('Campo "aliases" ausente ou inválido.');
    return issues;
  }
}, {
  name: 'customAutoResponses.json',
  path: CUSTOM_AUTORESPONSES_FILE,
  validate: (data) => {
    const issues = [];
    if (!data || typeof data !== 'object') {
      issues.push('Arquivo não pôde ser carregado como objeto.');
      return issues;
    }
    if (!Array.isArray(data.responses)) issues.push('Campo "responses" ausente ou inválido.');
    return issues;
  }
}, {
  name: 'cmdNotFound.json',
  path: CMD_NOT_FOUND_FILE,
  validate: (data) => {
    const issues = [];
    if (!data || typeof data !== 'object') {
      issues.push('Arquivo não pôde ser carregado como objeto.');
      return issues;
    }
    if (typeof data.enabled !== 'boolean') issues.push('Campo "enabled" ausente ou inválido.');
    if (typeof data.message !== 'string') issues.push('Campo "message" ausente ou inválido.');
    return issues;
  }
}];
````

````javascript
const PICKAXE_TIER_MULT = { bronze: 1.0, ferro: 1.25, diamante: 1.6 };
````

````javascript
const PICKAXE_TIER_ORDER = { bronze: 1, ferro: 2, diamante: 3 };
````

````javascript
const SHOP_ITEMS = {
  "pet_sword": { name: "Espada para Pet", price: 1200, stats: { attack: 15 } },
  "pet_armor": { name: "Armadura para Pet", price: 1500, stats: { defense: 12 } },
  "pet_shield": { name: "Escudo para Pet", price: 1000, stats: { defense: 8 } },
  "pet_ring": { name: "Anel do Pet", price: 700, stats: { attack: 5, defense: 5 } },
  "dragonslayer": { name: "Mata-Dragões", price: 3000, stats: { attack: 20, critBonus: 5 }, advantage: "dragao" },
  "wolfbane": { name: "Maldição Lobisomem", price: 2500, stats: { attack: 18 }, advantage: "lobo" },
  "phoenix_feather": { name: "Pena de Fênix", price: 2800, stats: { attack: 15, speed: 10 }, advantage: "fenix" },
  "tiger_talisman": { name: "Talismã do Tigre", price: 2200, stats: { attack: 12, defense: 5 }, advantage: "tigre" },
  "eagle_eye": { name: "Olho de Águia", price: 2400, stats: { attack: 15, critBonus: 15 }, advantage: "aguia" },
  "mystic_collar": { name: "Coleira Mística", price: 3500, stats: { attack: 10, defense: 10, speed: 5 } },
  "battle_potion": { name: "Poção de Batalha", price: 500, stats: { attack: 10 }, consumable: true },
  "defense_potion": { name: "Poção de Defesa", price: 500, stats: { defense: 10 }, consumable: true },
  "evolution_stone": { name: "Pedra da Evolução", price: 10000, type: "evolution" }
};
````

````javascript
const SKILL_LIST = ['mining','working','fishing','exploring','hunting','forging','crime'];
````

````javascript
const DEFAULT_PATENTS = [
  { name: "Iniciante", minLevel: 1 },
  { name: "Aprendiz", minLevel: 2 },
  { name: "Explorador", minLevel: 5 },
  { name: "Aventureiro", minLevel: 10 },
  { name: "Veterano", minLevel: 15 },
  { name: "Mestre", minLevel: 20 },
  { name: "Elite", minLevel: 30 },
  { name: "Lendário", minLevel: 50 }
];
````

````javascript
const DEFAULT_LEVELING_STRUCTURE = {
  users: {},
  patents: DEFAULT_PATENTS,
  settings: {
    xpPerMessage: 10,
    xpCooldown: 30000,
    levelUpNotification: true
  }
};
````

## start/dados/src/utils/equipment.js

[start/dados/src/utils/equipment.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/equipment.js:1>)


## start/dados/src/utils/helpers.js

[start/dados/src/utils/helpers.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:1>)

````javascript
let jidLidMemoryCache = new Map();
````

````javascript
let jidLidCacheFile = null;
````

````javascript
let cacheModified = false;
````

````javascript
let saveCacheTimeout = null;
````

````javascript
const PARAM_ALIASES = {
  // Pets
  'lobo': ['lobo', 'wolf', 'lobinho', 'lôbo'],
  'dragao': ['dragao', 'dragão', 'dragon', 'dracarys', 'drago'],
  'fenix': ['fenix', 'fênix', 'phoenix', 'fenixe', 'phenix'],
  'tigre': ['tigre', 'tiger', 'tigrinho', 'tigrão'],
  'aguia': ['aguia', 'águia', 'eagle', 'falcao', 'falcão'],
  'gato': ['gato', 'cat', 'gatinho', 'felino'],
  'cao': ['cao', 'cão', 'cachorro', 'dog', 'doguinho', 'caozinho', 'cãozinho'],
  'coelho': ['coelho', 'rabbit', 'bunny', 'coelhinho'],
  'coruja': ['coruja', 'owl', 'corujinha'],
  'urso': ['urso', 'bear', 'ursinho'],
  // Cores
  'vermelho': ['vermelho', 'red', 'rubro', 'encarnado', 'vermelha'],
  'preto': ['preto', 'black', 'negro', 'preta'],
  'verde': ['verde', 'green'],
  'azul': ['azul', 'blue'],
  'branco': ['branco', 'white', 'branca'],
  'amarelo': ['amarelo', 'yellow', 'dourado', 'amarela'],
  'roxo': ['roxo', 'purple', 'violeta', 'roxa'],
  'laranja': ['laranja', 'orange'],
  // Ações do coinflip
  'cara': ['cara', 'heads', 'caras', 'c'],
  'coroa': ['coroa', 'tails', 'coroas', 'co'],
  // Materiais
  'pedra': ['pedra', 'stone', 'rock', 'rocha'],
  'ferro': ['ferro', 'iron', 'metal', 'aço', 'aco'],
  'ouro': ['ouro', 'gold', 'dourado'],
  'diamante': ['diamante', 'diamond', 'diamant', 'brilhante'],
  'madeira': ['madeira', 'wood', 'lenha'],
  'carvao': ['carvao', 'carvão', 'coal'],
  'corda': ['corda', 'rope'],
  'couro': ['couro', 'leather'],
  'linha': ['linha', 'thread', 'fio'],
  'cristal': ['cristal', 'crystal'],
  // Empregos
  'estagiario': ['estagiario', 'estagiário', 'estag', 'intern'],
  'designer': ['designer', 'design', 'grafico', 'gráfico'],
  'programador': ['programador', 'dev', 'developer', 'coder', 'prog'],
  'gerente': ['gerente', 'manager', 'chefe', 'ger'],
  // Ferramentas
  'pickaxe_bronze': ['pickaxe_bronze', 'picareta_bronze', 'picaretabronze', 'bronze'],
  'pickaxe_ferro': ['pickaxe_ferro', 'picareta_ferro', 'picaretaferro', 'pferro'],
  'pickaxe_diamante': ['pickaxe_diamante', 'picareta_diamante', 'picaretadiamante', 'pdiamante'],
  // Itens premium
  'titulo_lendario': ['titulo_lendario', 'titulo', 'título', 'titulolendario'],
  'mascote_raro': ['mascote_raro', 'mascote', 'mascoterato'],
  'mansao': ['mansao', 'mansão', 'mansion', 'casa'],
  'yate': ['yate', 'iate', 'yacht', 'barco'],
  'jet_privado': ['jet_privado', 'jato', 'jet', 'aviao', 'avião'],
  'diamante_eterno': ['diamante_eterno', 'diamanteeterno', 'eternodiamond'],
  'coroa_rei': ['coroa_rei', 'coroa', 'crown', 'coroareal'],
  'boost_permanente': ['boost_permanente', 'boostperm', 'permanenteboost'],
  'protecao_vip': ['protecao_vip', 'protecaovip', 'vip', 'proteção'],
  'multiplicador_xp': ['multiplicador_xp', 'multxp', 'xpmult', 'multiplicadorxp'],
  // Boosts
  'xp': ['xp', 'experiencia', 'experiência', 'exp'],
  'money': ['money', 'dinheiro', 'grana', 'coins', 'moedas'],
  'luck': ['luck', 'sorte', 'lucky'],
  'power': ['power', 'poder', 'força', 'forca'],
  'mega': ['mega', 'all', 'todos', 'full'],
  // Outros
  'sim': ['sim', 'yes', 's', 'y', 'si', 'positivo'],
  'nao': ['nao', 'não', 'no', 'n', 'negativo'],
  'confirmar': ['confirmar', 'confirm', 'confirmado', 'ok', 'sim', 'aceito', 'aceitar']
};
````

````javascript
const jsonFileCache = new Map();
````

````javascript
const JSON_CACHE_TTL = 30000;
````

````javascript
const BACKUP_DIR = pathz.join(DATABASE_DIR, 'backups');
````

## start/dados/src/utils/httpClient.js

[start/dados/src/utils/httpClient.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/httpClient.js:1>)

````javascript
const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,        // Máximo de sockets simultâneos por host
  maxFreeSockets: 10,    // Máximo de sockets livres mantidos
  timeout: 120000,       // Timeout de socket ocioso (2 minutos)
  scheduling: 'lifo'     // Last-in-first-out para melhor reutilização
});
````

````javascript
const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 120000,       // Timeout de socket ocioso (2 minutos)
  scheduling: 'lifo',
  rejectUnauthorized: true // Mantém validação SSL
});
````

````javascript
const apiClient = axios.create({
  httpAgent,
  httpsAgent,
  timeout: 120000,       // Timeout de 2 minutos para requisições
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'GameverseBot/2.0'
  },
  // Mantemos <500 para não explodir tudo, mas trataremos 401/403/429 manualmente no interceptor
  validateStatus: (status) => status < 500
});
````

````javascript
const mediaClient = axios.create({
  httpAgent,
  httpsAgent,
  timeout: 120000, // 2 minutos para downloads grandes
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  responseType: 'arraybuffer',
  headers: {
    'User-Agent': 'GameverseBot/2.0',
    'Accept': '*/*'
  }
});
````

````javascript
const scrapingClient = axios.create({
  httpAgent,
  httpsAgent,
  timeout: 120000,       // Timeout de 2 minutos para requisições
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept-Encoding': 'gzip, deflate, br'
  }
});
````

## start/dados/src/utils/mediaCleaner.js

[start/dados/src/utils/mediaCleaner.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/mediaCleaner.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const execAsync = promisify(exec);
````

## start/dados/src/utils/mediaCompressor.js

[start/dados/src/utils/mediaCompressor.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/mediaCompressor.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const execAsync = promisify(exec);
````

## start/dados/src/utils/mercadopago.js

[start/dados/src/utils/mercadopago.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/mercadopago.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const configPath = path.join(__dirname, '..', 'config.json');
````

## start/dados/src/utils/optimizations.js

[start/dados/src/utils/optimizations.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/optimizations.js:1>)

````javascript
const stringPool = new StringPool();
````

````javascript
const perfMonitor = new PerformanceMonitor();
````

## start/dados/src/utils/optimizedCache.js

[start/dados/src/utils/optimizedCache.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/optimizedCache.js:1>)


## start/dados/src/utils/paths.js

[start/dados/src/utils/paths.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/paths.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = dirname(__filename);
````

````javascript
const SRC_DIR = path.join(__dirname, '..');
````

````javascript
const ROOT_DIR = path.join(SRC_DIR, '..');
````

````javascript
const BASE_DATABASE_DIR = process.env.DATABASE_PATH || path.join(ROOT_DIR, 'database');
````

````javascript
const DATABASE_DIR = BASE_DATABASE_DIR;
````

````javascript
const GRUPOS_DIR = path.join(DATABASE_DIR, 'grupos');
````

````javascript
const USERS_DIR = path.join(DATABASE_DIR, 'users');
````

````javascript
const DONO_DIR = path.join(DATABASE_DIR, 'dono');
````

````javascript
const PARCERIAS_DIR = path.join(DATABASE_DIR, 'parcerias');
````

````javascript
const TMP_DIR = path.join(DATABASE_DIR, 'tmp');
````

````javascript
const LEVELING_FILE = path.join(DATABASE_DIR, 'leveling.json');
````

````javascript
const CUSTOM_AUTORESPONSES_FILE = path.join(DATABASE_DIR, 'customAutoResponses.json');
````

````javascript
const DIVULGACAO_FILE = path.join(DONO_DIR, 'divulgacao.json');
````

````javascript
const DONO_DIVULGACAO_FILE = path.join(DONO_DIR, 'divulgacao_dono.json');
````

````javascript
const NO_PREFIX_COMMANDS_FILE = path.join(DATABASE_DIR, 'noPrefixCommands.json');
````

````javascript
const COMMAND_ALIASES_FILE = path.join(DATABASE_DIR, 'commandAliases.json');
````

````javascript
const GLOBAL_BLACKLIST_FILE = path.join(DONO_DIR, 'globalBlacklist.json');
````

````javascript
const MENU_DESIGN_FILE = path.join(DONO_DIR, 'menuDesign.json');
````

````javascript
const ECONOMY_FILE = path.join(DATABASE_DIR, 'economy.json');
````

````javascript
const MSGPREFIX_FILE = path.join(DONO_DIR, 'msgprefix.json');
````

````javascript
const MSGBOTON_FILE = path.join(DONO_DIR, 'msgboton.json');
````

````javascript
const CUSTOM_REACTS_FILE = path.join(DATABASE_DIR, 'customReacts.json');
````

````javascript
const REMINDERS_FILE = path.join(DATABASE_DIR, 'reminders.json');
````

````javascript
const CMD_NOT_FOUND_FILE = path.join(DONO_DIR, 'cmdNotFound.json');
````

````javascript
const CUSTOM_COMMANDS_FILE = path.join(DONO_DIR, 'customCommands.json');
````

````javascript
const ANTIFLOOD_FILE = path.join(DATABASE_DIR, 'antiflood.json');
````

````javascript
const ANTIPV_FILE = path.join(DATABASE_DIR, 'antipv.json');
````

````javascript
const GLOBAL_BLOCKS_FILE = path.join(DATABASE_DIR, 'globalBlocks.json');
````

````javascript
const CMD_LIMIT_FILE = path.join(DATABASE_DIR, 'cmdlimit.json');
````

````javascript
const CMD_USER_LIMITS_FILE = path.join(DATABASE_DIR, 'cmduserlimits.json');
````

````javascript
const ANTISPAM_FILE = path.join(DATABASE_DIR, 'antispam.json');
````

````javascript
const BOT_STATE_FILE = path.join(DATABASE_DIR, 'botState.json');
````

````javascript
const AUTO_HORARIOS_FILE = path.join(DATABASE_DIR, 'autohorarios.json');
````

````javascript
const AUTO_MENSAGENS_FILE = path.join(DATABASE_DIR, 'automensagens.json');
````

````javascript
const MODO_LITE_FILE = path.join(DATABASE_DIR, 'modolite.json');
````

````javascript
const JID_LID_CACHE_FILE = path.join(DATABASE_DIR, 'jid_lid_cache.json');
````

````javascript
const SUBDONOS_FILE = path.join(DONO_DIR, 'subdonos.json');
````

````javascript
const ALUGUEIS_FILE = path.join(DONO_DIR, 'alugueis.json');
````

````javascript
const CODIGOS_ALUGUEL_FILE = path.join(DONO_DIR, 'codigos_aluguel.json');
````

````javascript
const RELATIONSHIPS_FILE = path.join(DATABASE_DIR, 'relationships.json');
````

````javascript
const MASS_MENTION_LIMIT_FILE = path.join(DATABASE_DIR, 'massMentionLimit.json');
````

````javascript
const MASS_MENTION_CONFIG_FILE = path.join(DONO_DIR, 'massMentionConfig.json');
````

````javascript
const GROUP_CUSTOMIZATION_FILE = path.join(DONO_DIR, 'groupCustomization.json');
````

````javascript
const MENU_AUDIO_FILE = path.join(DONO_DIR, 'menuAudio.json');
````

````javascript
const MENU_LERMAIS_FILE = path.join(DONO_DIR, 'menuLerMais.json');
````

````javascript
const SUPPORT_TICKETS_FILE = path.join(DATABASE_DIR, 'supportTickets.json');
````

````javascript
const CONFIG_FILE = process.env.CONFIG_PATH || path.join(SRC_DIR, 'config.json');
````

````javascript
const PACKAGE_JSON_PATH = path.join(ROOT_DIR, '..', 'package.json');
````

## start/dados/src/utils/performanceOptimizer.js

[start/dados/src/utils/performanceOptimizer.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/performanceOptimizer.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
let optimizerInstance = null;
````

## start/dados/src/utils/pingHelper.js

[start/dados/src/utils/pingHelper.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pingHelper.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const PING_MEDIA_DIR = path.join(__dirname, '..', '..', 'midias', 'ping');
````

````javascript
const characterImageCache = new Map();
````

````javascript
let backgroundImageCache = null;
````

````javascript
let isPreloading = false;
````

## start/dados/src/utils/pixManager.js

[start/dados/src/utils/pixManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const PIX_FILE = path.join(DATABASE_DIR, 'pix_payments.json');
````

````javascript
let pollerInterval = null;
````

````javascript
const paymentHandlers = [];
````

````javascript
let isPollerRunning = false;
````

## start/dados/src/utils/pollHelper.js

[start/dados/src/utils/pollHelper.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pollHelper.js:1>)


## start/dados/src/utils/quizGameManager.js

[start/dados/src/utils/quizGameManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const DB_DIR = path.join(__dirname, '..', '..', 'database');
````

````javascript
const GROUPS_FILE = path.join(DB_DIR, 'quiz_groups.json');
````

````javascript
const SCORES_FILE = path.join(DB_DIR, 'quiz_scores.json');
````

````javascript
const TOPICS_MAP = {
  // SEGMENTOS / CATEGORIAS (Conjunto Sortido)
  jogos_mobile: {
    key: 'jogos_mobile',
    name: '🎮 Jogos Mobile (Sortido)',
    category: 'jogos_mobile',
    isCategory: true,
    subKeys: ['mobile_legends', 'honor_of_kings', 'wild_rift', 'free_fire', 'pubg_mobile', 'cod_mobile', 'clash_royale', 'clash_of_clans', 'brawl_stars', 'genshin_impact', 'pokemon_go', 'roblox']
  },
  jogos_pc: {
    key: 'jogos_pc',
    name: '🖥️ Jogos PC / Console (Sortido)',
    category: 'jogos_pc',
    isCategory: true,
    subKeys: ['league_of_legends', 'cs2', 'valorant', 'fortnite', 'minecraft', 'gta', 'pokemon', 'call_of_duty', 'resident_evil', 'fnaf', 'world_of_warcraft', 'dota_2']
  },
  esportes: {
    key: 'esportes',
    name: '⚽ Esportes (Sortido)',
    category: 'esportes',
    isCategory: true,
    subKeys: ['futebol', 'nba', 'f1', 'ufc']
  },
  musica: {
    key: 'musica',
    name: '🎵 Música (Sortido)',
    category: 'musica',
    isCategory: true,
    subKeys: ['funk', 'rap', 'kpop', 'sertanejo', 'musica_internacional']
  },
  entretenimento: {
    key: 'entretenimento',
    name: '🎬 Entretenimento (Sortido)',
    category: 'entretenimento',
    isCategory: true,
    subKeys: ['filmes', 'series', 'marvel', 'dc']
  },
  anime: {
    key: 'anime',
    name: '🇯🇵 Anime (Sortido)',
    category: 'anime',
    isCategory: true,
    subKeys: ['naruto', 'one_piece', 'dragon_ball', 'demon_slayer', 'jujutsu_kaisen']
  },
  internet: {
    key: 'internet',
    name: '📱 Internet & Memes (Sortido)',
    category: 'internet',
    isCategory: true,
    subKeys: ['tiktok', 'youtube', 'instagram', 'memes']
  },
  trivia: {
    key: 'trivia',
    name: '🧠 Trivia & Conhecimentos Gerais (Sortido)',
    category: 'trivia',
    isCategory: true,
    subKeys: ['curiosidades', 'ciencia', 'historia', 'geografia']
  },
  sortido: {
    key: 'sortido',
    name: '🎲 Sortido Geral (Todos os Tópicos)',
    category: 'sortido',
    isCategory: true,
    subKeys: null
  },

  // TÓPICOS INDIVIDUAIS
  mobile_legends: { key: 'mobile_legends', name: 'Mobile Legends', category: 'jogos_mobile' },
  honor_of_kings: { key: 'honor_of_kings', name: 'Honor of Kings', category: 'jogos_mobile' },
  wild_rift: { key: 'wild_rift', name: 'Wild Rift', category: 'jogos_mobile' },
  free_fire: { key: 'free_fire', name: 'Free Fire', category: 'jogos_mobile' },
  pubg_mobile: { key: 'pubg_mobile', name: 'PUBG Mobile', category: 'jogos_mobile' },
  cod_mobile: { key: 'cod_mobile', name: 'Call of Duty Mobile', category: 'jogos_mobile' },
  clash_royale: { key: 'clash_royale', name: 'Clash Royale', category: 'jogos_mobile' },
  clash_of_clans: { key: 'clash_of_clans', name: 'Clash of Clans', category: 'jogos_mobile' },
  brawl_stars: { key: 'brawl_stars', name: 'Brawl Stars', category: 'jogos_mobile' },
  genshin_impact: { key: 'genshin_impact', name: 'Genshin Impact', category: 'jogos_mobile' },
  pokemon_go: { key: 'pokemon_go', name: 'Pokémon GO', category: 'jogos_mobile' },
  roblox: { key: 'roblox', name: 'Roblox', category: 'jogos_mobile' },

  league_of_legends: { key: 'league_of_legends', name: 'League of Legends', category: 'jogos_pc' },
  cs2: { key: 'cs2', name: 'Counter-Strike 2', category: 'jogos_pc' },
  valorant: { key: 'valorant', name: 'Valorant', category: 'jogos_pc' },
  fortnite: { key: 'fortnite', name: 'Fortnite', category: 'jogos_pc' },
  minecraft: { key: 'minecraft', name: 'Minecraft', category: 'jogos_pc' },
  gta: { key: 'gta', name: 'GTA', category: 'jogos_pc' },
  pokemon: { key: 'pokemon', name: 'Pokémon', category: 'jogos_pc' },
  call_of_duty: { key: 'call_of_duty', name: 'Call of Duty', category: 'jogos_pc' },
  resident_evil: { key: 'resident_evil', name: 'Resident Evil', category: 'jogos_pc' },
  fnaf: { key: 'fnaf', name: 'FNAF', category: 'jogos_pc' },
  world_of_warcraft: { key: 'world_of_warcraft', name: 'World of Warcraft', category: 'jogos_pc' },
  dota_2: { key: 'dota_2', name: 'Dota 2', category: 'jogos_pc' },

  futebol: { key: 'futebol', name: 'Futebol', category: 'esportes' },
  nba: { key: 'nba', name: 'NBA', category: 'esportes' },
  f1: { key: 'f1', name: 'Fórmula 1', category: 'esportes' },
  ufc: { key: 'ufc', name: 'UFC', category: 'esportes' },

  funk: { key: 'funk', name: 'Funk', category: 'musica' },
  rap: { key: 'rap', name: 'Rap', category: 'musica' },
  kpop: { key: 'kpop', name: 'K-Pop', category: 'musica' },
  sertanejo: { key: 'sertanejo', name: 'Sertanejo', category: 'musica' },
  musica_internacional: { key: 'musica_internacional', name: 'Música Internacional', category: 'musica' },

  filmes: { key: 'filmes', name: 'Filmes', category: 'entretenimento' },
  series: { key: 'series', name: 'Séries', category: 'entretenimento' },
  marvel: { key: 'marvel', name: 'Marvel', category: 'entretenimento' },
  dc: { key: 'dc', name: 'DC', category: 'entretenimento' },

  naruto: { key: 'naruto', name: 'Naruto', category: 'anime' },
  one_piece: { key: 'one_piece', name: 'One Piece', category: 'anime' },
  dragon_ball: { key: 'dragon_ball', name: 'Dragon Ball', category: 'anime' },
  demon_slayer: { key: 'demon_slayer', name: 'Demon Slayer', category: 'anime' },
  jujutsu_kaisen: { key: 'jujutsu_kaisen', name: 'Jujutsu Kaisen', category: 'anime' },

  tiktok: { key: 'tiktok', name: 'TikTok', category: 'internet' },
  youtube: { key: 'youtube', name: 'YouTube', category: 'internet' },
  instagram: { key: 'instagram', name: 'Instagram', category: 'internet' },
  memes: { key: 'memes', name: 'Memes', category: 'internet' },

  curiosidades: { key: 'curiosidades', name: 'Curiosidades', category: 'trivia' },
  ciencia: { key: 'ciencia', name: 'Ciência', category: 'trivia' },
  historia: { key: 'historia', name: 'História', category: 'trivia' },
  geografia: { key: 'geografia', name: 'Geografia', category: 'trivia' }
};
````

````javascript
let currentSocket = null;
````

````javascript
let intervalTimer = null;
````

````javascript
const activePolls = new Map();
````

## start/dados/src/utils/quizManager.js

[start/dados/src/utils/quizManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const QUIZ_DIR = path.join(__dirname, '..', '..', 'database', 'quiz');
````

````javascript
const INDEX_FILE = path.join(QUIZ_DIR, 'index.json');
````

## start/dados/src/utils/referralManager.js

[start/dados/src/utils/referralManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/referralManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const DATABASE_DIR = path.join(__dirname, '..', '..', 'database');
````

````javascript
const CODES_FILE = path.join(DATABASE_DIR, 'indicacoes_codigos.json');
````

````javascript
const REFS_FILE = path.join(DATABASE_DIR, 'indicacoes_dados.json');
````

````javascript
const referralManager = new ReferralManager();
````

## start/dados/src/utils/rentalExpirationManager.js

[start/dados/src/utils/rentalExpirationManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/rentalExpirationManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

## start/dados/src/utils/subBotManager.js

[start/dados/src/utils/subBotManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:1>)

````javascript
const makeWASocket = a.default;
````

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const SUBBOTS_FILE = path.join(__dirname, '../../database/subbots.json');
````

````javascript
const SUBBOTS_DIR = path.join(__dirname, '../../database/subbots');
````

````javascript
const BASE_DATABASE_DIR = path.join(__dirname, '../../database');
````

````javascript
const activeSubBots = new Map();
````

````javascript
const generatingCode = new Set();
````

````javascript
const logger = pino({ level: 'silent' });
````

## start/dados/src/utils/systemMonitor.js

[start/dados/src/utils/systemMonitor.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/systemMonitor.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

## start/dados/src/utils/tutorials.js

[start/dados/src/utils/tutorials.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/tutorials.js:1>)

````javascript
const TUTORIALS_BASE = {
    "roles": {
        "usage": "!roles",
        "desc": "role.vou"
    },
    "perfil": {
        "usage": "!perfil",
        "desc": "meustatus"
    },
    "mlbbperfil": {
        "usage": "!mlbbperfil",
        "desc": "Exibe suas estatísticas e informações do perfil MLBB registrado."
    },
    "mlbbexcluirperfil": {
        "usage": "!mlbbexcluirperfil",
        "desc": "Remove permanentemente seu registro do sistema MLBB."
    },
    "mlbbadmin": {
        "usage": "!mlbbadmin",
        "desc": "Painel admin (dono)"
    },
    "mlbbregistrar": {
        "usage": "!mlbbregistrar",
        "desc": "Registra seu perfil no sistema MLBB do bot para habilitar outros comandos."
    },
    "mlbbeditar": {
        "usage": "!mlbbeditar",
        "desc": "Permite editar as informações do seu perfil MLBB."
    },
    "mlbbrank": {
        "usage": "!mlbbrank",
        "desc": "Atualiza seu rank atual no sistema do bot."
    },
    "mlbbranking": {
        "usage": "!mlbbranking",
        "desc": "Mostra o ranking dos jogadores de MLBB dentro do grupo."
    },
    "mlbbtopglobal": {
        "usage": "!mlbbtopglobal",
        "desc": "Top global (vitórias)"
    },
    "mlbbwinrate": {
        "usage": "!mlbbwinrate",
        "desc": "Atualizar win rate"
    },
    "mlbbtime": {
        "usage": "!mlbbtime",
        "desc": "Sistema de times"
    },
    "mlbbheroi": {
        "usage": "!mlbbheroi [nome]",
        "desc": "Use este comando seguido de: [nome] — Dados completos do herói"
    },
    "mlbbbuild": {
        "usage": "!mlbbbuild [nome]",
        "desc": "Use este comando seguido de: [nome] — Build recomendada"
    },
    "mlbbemblema": {
        "usage": "!mlbbemblema [nome]",
        "desc": "Use este comando seguido de: [nome] — Emblema ideal"
    },
    "mlbbcounter": {
        "usage": "!mlbbcounter [nome]",
        "desc": "Use este comando seguido de: [nome] — Counters do herói"
    },
    "mlbbdicas": {
        "usage": "!mlbbdicas [nome]",
        "desc": "Use este comando seguido de: [nome] — Dicas de jogo"
    },
    "mlbbtier": {
        "usage": "!mlbbtier",
        "desc": "Tier list atualizada"
    },
    "mlbbreset": {
        "usage": "!mlbbreset",
        "desc": "Realiza o reset de temporada para atualizar suas estatísticas."
    },
    "mlbbmeta": {
        "usage": "!mlbbmeta",
        "desc": "Meta atual (top picks/bans)"
    },
    "mlbbtierlist": {
        "usage": "!mlbbtierlist",
        "desc": "Tier list completa"
    },
    "mlbbsorte": {
        "usage": "!mlbbsorte",
        "desc": "Sorte do dia"
    },
    "mlbbpick": {
        "usage": "!mlbbpick",
        "desc": "Herói aleatório"
    },
    "mlbblane": {
        "usage": "!mlbblane",
        "desc": "Lane aleatória"
    },
    "mlbbdesafio": {
        "usage": "!mlbbdesafio",
        "desc": "Desafio do dia"
    },
    "mlbbcombo": {
        "usage": "!mlbbcombo [nome]",
        "desc": "Use este comando seguido de: [nome] — Combo do herói"
    },
    "mlbbcampeonato": {
        "usage": "!mlbbcampeonato",
        "desc": "Campeonatos"
    },
    "mlbbgrupo": {
        "usage": "!mlbbgrupo",
        "desc": "Estatísticas do grupo"
    },
    "mlbbduo": {
        "usage": "!mlbbduo",
        "desc": "Procurar duo"
    },
    "mlbbsquad": {
        "usage": "!mlbbsquad",
        "desc": "Procurar squad"
    },
    "mlbbrecrutar": {
        "usage": "!mlbbrecrutar",
        "desc": "Anunciar recrutamento"
    },
    "mlbbcomunidades": {
        "usage": "!mlbbcomunidades",
        "desc": "Ver comunidades"
    },
    "draftfacil": {
        "usage": "!draftfacil [mensagem]",
        "desc": "Use este comando seguido de: [mensagem] — Counter 1v1 ou Ameaças"
    },
    "drafttime": {
        "usage": "!drafttime [mensagem]",
        "desc": "Use este comando seguido de: [mensagem] — Time completo 5 Lanes"
    },
    "seguir": {
        "usage": "!seguir @user (ou responda uma mensagem)",
        "desc": "Use este comando seguido de: @user (ou responda uma mensagem)"
    },
    "pararseguir": {
        "usage": "!pararseguir @user (ou responda uma mensagem)",
        "desc": "Use este comando seguido de: @user (ou responda uma mensagem)"
    },
    "toptinder": {
        "usage": "!toptinder",
        "desc": "Comando para funcionalidade: toptinder. Use !help ou !menu para mais detalhes."
    },
    "meusmatches": {
        "usage": "!meusmatches",
        "desc": "Comando para funcionalidade: meusmatches. Use !help ou !menu para mais detalhes."
    },
    "resetartinder": {
        "usage": "!resetartinder",
        "desc": "confirmar"
    },
    "removerperfil": {
        "usage": "!removerperfil @user",
        "desc": "Use este comando seguido de: @user"
    },
    "role.criar": {
        "usage": "!role.criar",
        "desc": "role.alterar"
    },
    "role.alterar": {
        "usage": "!role.alterar",
        "desc": "Comando para funcionalidade: role.alterar. Use !help ou !menu para mais detalhes."
    },
    "role.excluir": {
        "usage": "!role.excluir",
        "desc": "Comando para funcionalidade: role.excluir. Use !help ou !menu para mais detalhes."
    },
    "role.vou": {
        "usage": "!role.vou",
        "desc": "Comando para funcionalidade: role.vou. Use !help ou !menu para mais detalhes."
    },
    "role.nvou": {
        "usage": "!role.nvou",
        "desc": "role.confirmados"
    },
    "role": {
        "usage": "!role",
        "desc": "Comando para funcionalidade: role. Use !help ou !menu para mais detalhes."
    },
    "menurpg": {
        "usage": "!menurpg",
        "desc": "Comando para funcionalidade: menurpg. Use !help ou !menu para mais detalhes."
    },
    "lembrete": {
        "usage": "!lembrete",
        "desc": "meuslembretes"
    },
    "meuslembretes": {
        "usage": "!meuslembretes",
        "desc": "Comando para funcionalidade: meuslembretes. Use !help ou !menu para mais detalhes."
    },
    "apagalembrete": {
        "usage": "!apagalembrete",
        "desc": "Comando para funcionalidade: apagalembrete. Use !help ou !menu para mais detalhes."
    },
    "modorpg": {
        "usage": "!modorpg",
        "desc": "Comando para funcionalidade: modorpg. Use !help ou !menu para mais detalhes."
    },
    "perfilrpg": {
        "usage": "!perfilrpg",
        "desc": "Mostra seu nível, ouro, XP e equipamentos no RPG."
    },
    "equipamentos": {
        "usage": "!equipamentos",
        "desc": "conquistas"
    },
    "conquistas": {
        "usage": "!conquistas",
        "desc": "caixa diaria"
    },
    "pets": {
        "usage": "!pets adotar <pet>",
        "desc": "adotar <pet>"
    },
    "adotar": {
        "usage": "!adotar",
        "desc": "Comando para funcionalidade: adotar. Use !help ou !menu para mais detalhes."
    },
    "feed": {
        "usage": "!feed <nº>",
        "desc": "Use este comando seguido de: <nº>"
    },
    "train": {
        "usage": "!train <nº>",
        "desc": "Use este comando seguido de: <nº>"
    },
    "evolve": {
        "usage": "!evolve <nº>",
        "desc": "Use este comando seguido de: <nº>"
    },
    "renamepet": {
        "usage": "!renamepet <nº> <nome>",
        "desc": "Use este comando seguido de: <nº> <nome>"
    },
    "petbattle": {
        "usage": "!petbattle <nº>",
        "desc": "Use este comando seguido de: <nº>"
    },
    "petbet": {
        "usage": "!petbet <valor> <nº> @user",
        "desc": "Use este comando seguido de: <valor> <nº> @user"
    },
    "equippet": {
        "usage": "!equippet <nº> <nome do item>",
        "desc": "Use este comando seguido de: <nº> <nome do item>"
    },
    "unequippet": {
        "usage": "!unequippet <nº> <slot?>",
        "desc": "Use este comando seguido de: <nº> <slot?>"
    },
    "equipar": {
        "usage": "!equipar",
        "desc": "Comando para funcionalidade: equipar. Use !help ou !menu para mais detalhes."
    },
    "desequipar": {
        "usage": "!desequipar",
        "desc": "Comando para funcionalidade: desequipar. Use !help ou !menu para mais detalhes."
    },
    "masmorrasolo": {
        "usage": "!masmorrasolo",
        "desc": "Comando para funcionalidade: masmorrasolo. Use !help ou !menu para mais detalhes."
    },
    "bossrpg": {
        "usage": "!cheferpg",
        "desc": "eventos"
    },
    "eventos": {
        "usage": "!eventos",
        "desc": "Comando para funcionalidade: eventos. Use !help ou !menu para mais detalhes."
    },
    "duelrpg": {
        "usage": "!duelrpg @user",
        "desc": "Use este comando seguido de: @user"
    },
    "arena": {
        "usage": "!arena",
        "desc": "torneio"
    },
    "enchant": {
        "usage": "!enchant dismantle <item>",
        "desc": "dismantle <item>"
    },
    "desmontar": {
        "usage": "!desmontar",
        "desc": "Comando para funcionalidade: desmontar. Use !help ou !menu para mais detalhes."
    },
    "class": {
        "usage": "!classe",
        "desc": "Ver classes"
    },
    "casa": {
        "usage": "!casa",
        "desc": "Ver sua casa"
    },
    "dungeon": {
        "usage": "!dungeon",
        "desc": "Listar dungeons"
    },
    "auction": {
        "usage": "!mercadoplayer",
        "desc": "Ver itens"
    },
    "missoes": {
        "usage": "!missoes",
        "desc": "conquistas"
    },
    "guerra": {
        "usage": "!guerra",
        "desc": "Comando para funcionalidade: guerra. Use !help ou !menu para mais detalhes."
    },
    "criarcla": {
        "usage": "!criarcla <nome>",
        "desc": "Use este comando seguido de: <nome>"
    },
    "cla": {
        "usage": "!cla convidar @user",
        "desc": "convidar @user"
    },
    "convidar": {
        "usage": "!convidar",
        "desc": "Comando para funcionalidade: convidar. Use !help ou !menu para mais detalhes."
    },
    "rmconvite": {
        "usage": "!rmconvite @user",
        "desc": "Use este comando seguido de: @user"
    },
    "sair": {
        "usage": "!sair aceitarconvite <clanId|nome>",
        "desc": "aceitarconvite <clanId|nome>"
    },
    "aceitarconvite": {
        "usage": "!aceitarconvite",
        "desc": "Comando para funcionalidade: aceitarconvite. Use !help ou !menu para mais detalhes."
    },
    "recusarconvite": {
        "usage": "!recusarconvite <clanId|nome>",
        "desc": "Use este comando seguido de: <clanId|nome>"
    },
    "expulsar": {
        "usage": "!expulsar @user",
        "desc": "Use este comando seguido de: @user"
    },
    "familia": {
        "usage": "!familia adotaruser @user",
        "desc": "adotaruser @user"
    },
    "adotaruser": {
        "usage": "!adotaruser",
        "desc": "Comando para funcionalidade: adotaruser. Use !help ou !menu para mais detalhes."
    },
    "deserdar": {
        "usage": "!deserdar @user",
        "desc": "Use este comando seguido de: @user"
    },
    "arvore": {
        "usage": "!arvore",
        "desc": "Comando para funcionalidade: arvore. Use !help ou !menu para mais detalhes."
    },
    "torneio": {
        "usage": "!torneio",
        "desc": "Comando para funcionalidade: torneio. Use !help ou !menu para mais detalhes."
    },
    "abracarrpg": {
        "usage": "!abracarrpg",
        "desc": "Comando para funcionalidade: abracarrpg. Use !help ou !menu para mais detalhes."
    },
    "beijarrpg": {
        "usage": "!beijarrpg @user",
        "desc": "Use este comando seguido de: @user"
    },
    "baterrpg": {
        "usage": "!baterrpg @user",
        "desc": "Use este comando seguido de: @user"
    },
    "proteger": {
        "usage": "!proteger @user",
        "desc": "Use este comando seguido de: @user"
    },
    "rep": {
        "usage": "!rep + @user",
        "desc": "+ @user"
    },
    "votar": {
        "usage": "!votar",
        "desc": "Comando para funcionalidade: votar. Use !help ou !menu para mais detalhes."
    },
    "rankglobal": {
        "usage": "!rankglobal",
        "desc": "Comando para funcionalidade: rankglobal. Use !help ou !menu para mais detalhes."
    },
    "rpgadd": {
        "usage": "!rpgadd @user <valor>",
        "desc": "Use este comando seguido de: @user <valor>"
    },
    "rpgremove": {
        "usage": "!rpgremove @user <valor>",
        "desc": "Use este comando seguido de: @user <valor>"
    },
    "rpgsetlevel": {
        "usage": "!rpgsetlevel @user <nivel>",
        "desc": "Use este comando seguido de: @user <nivel>"
    },
    "rpgadditem": {
        "usage": "!rpgadditem @user <item> <qtd>",
        "desc": "Use este comando seguido de: @user <item> <qtd>"
    },
    "rpgremoveitem": {
        "usage": "!rpgremoveitem @user <item> <qtd>",
        "desc": "Use este comando seguido de: @user <item> <qtd>"
    },
    "rpgresetplayer": {
        "usage": "!rpgresetplayer @user",
        "desc": "Use este comando seguido de: @user"
    },
    "rpgresetglobal": {
        "usage": "!rpgresetglobal",
        "desc": "confirmar"
    },
    "rpgstats": {
        "usage": "!rpgstats",
        "desc": "Comando para funcionalidade: rpgstats. Use !help ou !menu para mais detalhes."
    },
    "lojapremium": {
        "usage": "!lojapremium comprarpremium <item>",
        "desc": "comprarpremium <item>"
    },
    "comprarpremium": {
        "usage": "!comprarpremium",
        "desc": "Comando para funcionalidade: comprarpremium. Use !help ou !menu para mais detalhes."
    },
    "roleta": {
        "usage": "!roleta <valor> <cor>",
        "desc": "Use este comando seguido de: <valor> <cor>"
    },
    "blackjack": {
        "usage": "!blackjack <valor>",
        "desc": "Use este comando seguido de: <valor>"
    },
    "slots": {
        "usage": "!slots <valor>",
        "desc": "Use este comando seguido de: <valor>"
    },
    "loteria": {
        "usage": "!loteria loteria comprar <qtd>",
        "desc": "loteria comprar <qtd>"
    },
    "corrida": {
        "usage": "!corrida <valor> <cavalo>",
        "desc": "Use este comando seguido de: <valor> <cavalo>"
    },
    "leilao": {
        "usage": "!leilao",
        "desc": "topriqueza"
    },
    "topriqueza": {
        "usage": "!topriqueza",
        "desc": "Comando para funcionalidade: topriqueza. Use !help ou !menu para mais detalhes."
    },
    "boost": {
        "usage": "!boost",
        "desc": "propriedades"
    },
    "tributos": {
        "usage": "!tributos",
        "desc": "Comando para funcionalidade: tributos. Use !help ou !menu para mais detalhes."
    },
    "doar": {
        "usage": "!doar",
        "desc": "Comando para funcionalidade: doar. Use !help ou !menu para mais detalhes."
    },
    "presente": {
        "usage": "!presente @user <tipo>",
        "desc": "Use este comando seguido de: @user <tipo>"
    },
    "meustats": {
        "usage": "!meustats doar <valor>",
        "desc": "doar <valor>"
    },
    "evoluir": {
        "usage": "!evoluir",
        "desc": "prestige"
    },
    "investir": {
        "usage": "!investir investir <ação> <qtd>",
        "desc": "investir <ação> <qtd>"
    },
    "vender": {
        "usage": "!vender <item> <qtd>",
        "desc": "Use este comando seguido de: <item> <qtd>"
    },
    "dados": {
        "usage": "!dados <valor>",
        "desc": "Use este comando seguido de: <valor>"
    },
    "coinflip": {
        "usage": "!coinflip <cara|coroa> <valor>",
        "desc": "Use este comando seguido de: <cara|coroa> <valor>"
    },
    "crash": {
        "usage": "!crash <valor>",
        "desc": "Use este comando seguido de: <valor>"
    },
    "streak": {
        "usage": "!streak",
        "desc": "reivindicar"
    },
    "reivindicar": {
        "usage": "!reivindicar",
        "desc": "Comando para funcionalidade: reivindicar. Use !help ou !menu para mais detalhes."
    },
    "speedup": {
        "usage": "!speedup",
        "desc": "vozrapida"
    },
    "videorapido": {
        "usage": "!videorapido",
        "desc": "fastvid"
    },
    "gemma": {
        "usage": "!gemma",
        "desc": "Conversa com a IA Gemma da Google."
    },
    "phi": {
        "usage": "!phi",
        "desc": "Comando para funcionalidade: phi. Use !help ou !menu para mais detalhes."
    },
    "qwen2": {
        "usage": "!qwen2",
        "desc": "qwen3"
    },
    "qwen": {
        "usage": "!qwen",
        "desc": "Comando para funcionalidade: qwen. Use !help ou !menu para mais detalhes."
    },
    "llama": {
        "usage": "!llama",
        "desc": "Conversa com a IA Llama da Meta."
    },
    "baichuan": {
        "usage": "!baichuan",
        "desc": "Comando para funcionalidade: baichuan. Use !help ou !menu para mais detalhes."
    },
    "marin": {
        "usage": "!marin",
        "desc": "rakutenai"
    },
    "kimi": {
        "usage": "!kimi",
        "desc": "kimik2"
    },
    "mistral": {
        "usage": "!mistral",
        "desc": "Comando para funcionalidade: mistral. Use !help ou !menu para mais detalhes."
    },
    "magistral": {
        "usage": "!magistral",
        "desc": "baichuan"
    },
    "rocket": {
        "usage": "!rakutenai",
        "desc": "swallow"
    },
    "yi": {
        "usage": "!yi",
        "desc": "Comando para funcionalidade: yi. Use !help ou !menu para mais detalhes."
    },
    "gemma2": {
        "usage": "!gemma2",
        "desc": "Comando para funcionalidade: gemma2. Use !help ou !menu para mais detalhes."
    },
    "swallow": {
        "usage": "!swallow",
        "desc": "Comando para funcionalidade: swallow. Use !help ou !menu para mais detalhes."
    },
    "falcon": {
        "usage": "!falcon",
        "desc": "Comando para funcionalidade: falcon. Use !help ou !menu para mais detalhes."
    },
    "qwencoder": {
        "usage": "!qwencoder",
        "desc": "llama"
    },
    "codegemma": {
        "usage": "!codegemma",
        "desc": "qwen"
    },
    "resumir": {
        "usage": "!resumir",
        "desc": "corrigir"
    },
    "resumirurl": {
        "usage": "!resumirurl resumirchat <qtd>",
        "desc": "resumirchat <qtd>"
    },
    "ideias": {
        "usage": "!ideias",
        "desc": "explicar"
    },
    "explicar": {
        "usage": "!explicar",
        "desc": "Comando para funcionalidade: explicar. Use !help ou !menu para mais detalhes."
    },
    "corrigir": {
        "usage": "!corrigir",
        "desc": "Comando para funcionalidade: corrigir. Use !help ou !menu para mais detalhes."
    },
    "resumirchat": {
        "usage": "!resumirchat",
        "desc": "Comando para funcionalidade: resumirchat. Use !help ou !menu para mais detalhes."
    },
    "historia": {
        "usage": "!historia",
        "desc": "Comando para funcionalidade: historia. Use !help ou !menu para mais detalhes."
    },
    "recomendar": {
        "usage": "!recomendar <tipo> <gênero>",
        "desc": "Use este comando seguido de: <tipo> <gênero>"
    },
    "wordle": {
        "usage": "!wordle quiz <categoria>",
        "desc": "quiz <categoria>"
    },
    "quiz": {
        "usage": "!quiz",
        "desc": "Comando para funcionalidade: quiz. Use !help ou !menu para mais detalhes."
    },
    "forca": {
        "usage": "!forca",
        "desc": "digitar @usuario"
    },
    "digitar": {
        "usage": "!digitar",
        "desc": "Comando para funcionalidade: digitar. Use !help ou !menu para mais detalhes."
    },
    "batalhanaval": {
        "usage": "!batalhanaval",
        "desc": "@usuario"
    },
    "stop": {
        "usage": "!stop",
        "desc": "anagrama"
    },
    "anagrama": {
        "usage": "!anagrama",
        "desc": "Comando para funcionalidade: anagrama. Use !help ou !menu para mais detalhes."
    },
    "dueloquiz": {
        "usage": "!dueloquiz @usuario [número]",
        "desc": "@usuario [número]"
    },
    "cacapalavras": {
        "usage": "!cacapalavras [dificuldade]",
        "desc": "Use este comando seguido de: [dificuldade]"
    },
    "verificarurl": {
        "usage": "!verificarurl",
        "desc": "Comando para funcionalidade: verificarurl. Use !help ou !menu para mais detalhes."
    },
    "clima": {
        "usage": "!clima",
        "desc": "Mostra as condições meteorológicas da cidade informada."
    },
    "hora": {
        "usage": "!hora <cidade/país>",
        "desc": "Use este comando seguido de: <cidade/país>"
    },
    "aniversario": {
        "usage": "!aniversario",
        "desc": "estatisticas"
    },
    "groupstats": {
        "usage": "!groupstats",
        "desc": "Comando para funcionalidade: groupstats. Use !help ou !menu para mais detalhes."
    },
    "cog": {
        "usage": "!cog",
        "desc": "mistral"
    },
    "tradutor": {
        "usage": "!tradutor",
        "desc": "Comando para funcionalidade: tradutor. Use !help ou !menu para mais detalhes."
    },
    "qrcode": {
        "usage": "!qrcode",
        "desc": "Comando para funcionalidade: qrcode. Use !help ou !menu para mais detalhes."
    },
    "wikipedia": {
        "usage": "!wikipedia",
        "desc": "Comando para funcionalidade: wikipedia. Use !help ou !menu para mais detalhes."
    },
    "dicionario": {
        "usage": "!dicionario",
        "desc": "tradutor"
    },
    "updates": {
        "usage": "!updates",
        "desc": "Comando para funcionalidade: updates. Use !help ou !menu para mais detalhes."
    },
    "addsubdono": {
        "usage": "!addsubdono",
        "desc": "delsubdono"
    },
    "remsubdono": {
        "usage": "!remsubdono",
        "desc": "Comando para funcionalidade: remsubdono. Use !help ou !menu para mais detalhes."
    },
    "listasubdonos": {
        "usage": "!listasubdonos",
        "desc": "addpremium"
    },
    "addsubbot": {
        "usage": "!addsubbot",
        "desc": "removesubbot"
    },
    "removesubbot": {
        "usage": "!removesubbot",
        "desc": "Comando para funcionalidade: removesubbot. Use !help ou !menu para mais detalhes."
    },
    "listarsubbots": {
        "usage": "!listarsubbots",
        "desc": "conectarsubbot"
    },
    "conectarsubbot": {
        "usage": "!conectarsubbot",
        "desc": "Comando para funcionalidade: conectarsubbot. Use !help ou !menu para mais detalhes."
    },
    "gerarcodigo": {
        "usage": "!gerarcodigo",
        "desc": "Comando para funcionalidade: gerarcodigo. Use !help ou !menu para mais detalhes."
    },
    "cmdlimitar": {
        "usage": "!cmdlimitar",
        "desc": "cmddeslimitar"
    },
    "cmddeslimitar": {
        "usage": "!cmddeslimitar",
        "desc": "Comando para funcionalidade: cmddeslimitar. Use !help ou !menu para mais detalhes."
    },
    "cmdlimites": {
        "usage": "!cmdlimites",
        "desc": "Comando para funcionalidade: cmdlimites. Use !help ou !menu para mais detalhes."
    },
    "viewmsg": {
        "usage": "!viewmsg",
        "desc": "Comando para funcionalidade: viewmsg. Use !help ou !menu para mais detalhes."
    },
    "modoaluguel": {
        "usage": "!modoaluguel",
        "desc": "addaluguel"
    },
    "atualizar": {
        "usage": "!atualizar",
        "desc": "reiniciar"
    },
    "reiniciar": {
        "usage": "!reiniciar",
        "desc": "Comando para funcionalidade: reiniciar. Use !help ou !menu para mais detalhes."
    },
    "listaralugueis": {
        "usage": "!listaralugueis",
        "desc": "Comando para funcionalidade: listaralugueis. Use !help ou !menu para mais detalhes."
    },
    "leveling": {
        "usage": "!leveling",
        "desc": "Comando para funcionalidade: leveling. Use !help ou !menu para mais detalhes."
    },
    "level": {
        "usage": "!level",
        "desc": "Comando para funcionalidade: level. Use !help ou !menu para mais detalhes."
    },
    "addxp": {
        "usage": "!addxp",
        "desc": "Comando para funcionalidade: addxp. Use !help ou !menu para mais detalhes."
    },
    "delxp": {
        "usage": "!delxp",
        "desc": "Comando para funcionalidade: delxp. Use !help ou !menu para mais detalhes."
    },
    "dayfree": {
        "usage": "!dayfree",
        "desc": "Comando para funcionalidade: dayfree. Use !help ou !menu para mais detalhes."
    },
    "addaluguel": {
        "usage": "!addaluguel",
        "desc": "Comando para funcionalidade: addaluguel. Use !help ou !menu para mais detalhes."
    },
    "listaraluguel": {
        "usage": "!listaraluguel",
        "desc": "Comando para funcionalidade: listaraluguel. Use !help ou !menu para mais detalhes."
    },
    "removeraluguel": {
        "usage": "!removeraluguel",
        "desc": "listaluguel"
    },
    "estenderaluguel": {
        "usage": "!estenderaluguel",
        "desc": "Comando para funcionalidade: estenderaluguel. Use !help ou !menu para mais detalhes."
    },
    "infoaluguel": {
        "usage": "!infoaluguel",
        "desc": "estenderaluguel"
    },
    "gerarcod": {
        "usage": "!gerarcodigobr",
        "desc": "listaraluguel"
    },
    "limparaluguel": {
        "usage": "!limparaluguel",
        "desc": "dayfree"
    },
    "addauto": {
        "usage": "!addautoresponse",
        "desc": "addautomidia"
    },
    "addautomedia": {
        "usage": "!addautomedia",
        "desc": "Comando para funcionalidade: addautomedia. Use !help ou !menu para mais detalhes."
    },
    "addautoadm": {
        "usage": "!addautoadm",
        "desc": "addautoadmidia"
    },
    "addautoadmidia": {
        "usage": "!addautoadmidia",
        "desc": "Comando para funcionalidade: addautoadmidia. Use !help ou !menu para mais detalhes."
    },
    "listauto": {
        "usage": "!listautoresponses",
        "desc": "delauto"
    },
    "listautoadm": {
        "usage": "!listautoadm",
        "desc": "delautoadm"
    },
    "delautoresponse": {
        "usage": "!delautoresponse",
        "desc": "Comando para funcionalidade: delautoresponse. Use !help ou !menu para mais detalhes."
    },
    "delautoadm": {
        "usage": "!delautoadm",
        "desc": "Comando para funcionalidade: delautoadm. Use !help ou !menu para mais detalhes."
    },
    "autorespostas": {
        "usage": "!autoresponses",
        "desc": "autorepo"
    },
    "addnoprefix": {
        "usage": "!addnoprefix",
        "desc": "Comando para funcionalidade: addnoprefix. Use !help ou !menu para mais detalhes."
    },
    "listnopref": {
        "usage": "!listnoprefix",
        "desc": "delnopref"
    },
    "delnoprefix": {
        "usage": "!delnoprefix",
        "desc": "Comando para funcionalidade: delnoprefix. Use !help ou !menu para mais detalhes."
    },
    "addalias": {
        "usage": "!addalias",
        "desc": "listalias"
    },
    "listalias": {
        "usage": "!listalias",
        "desc": "Comando para funcionalidade: listalias. Use !help ou !menu para mais detalhes."
    },
    "delalias": {
        "usage": "!delalias",
        "desc": "Comando para funcionalidade: delalias. Use !help ou !menu para mais detalhes."
    },
    "addcmd": {
        "usage": "!addcmd",
        "desc": "addcmdmidia"
    },
    "edcmd": {
        "usage": "!edcmd",
        "desc": "Comando para funcionalidade: edcmd. Use !help ou !menu para mais detalhes."
    },
    "edcmdmidia": {
        "usage": "!edcmdmidia",
        "desc": "Comando para funcionalidade: edcmdmidia. Use !help ou !menu para mais detalhes."
    },
    "addcmdmidia": {
        "usage": "!addcmdmidia",
        "desc": "Comando para funcionalidade: addcmdmidia. Use !help ou !menu para mais detalhes."
    },
    "setmediabn": {
        "usage": "!setmediabn",
        "desc": "Comando para funcionalidade: setmediabn. Use !help ou !menu para mais detalhes."
    },
    "listcmd": {
        "usage": "!listcmd",
        "desc": "delcmd"
    },
    "delcmd": {
        "usage": "!delcmd",
        "desc": "Comando para funcionalidade: delcmd. Use !help ou !menu para mais detalhes."
    },
    "testcmd": {
        "usage": "!testcmd",
        "desc": "Comando para funcionalidade: testcmd. Use !help ou !menu para mais detalhes."
    },
    "addblackglobal": {
        "usage": "!addblackglobal",
        "desc": "listblackglobal"
    },
    "rmblackglobal": {
        "usage": "!rmblackglobal",
        "desc": "Comando para funcionalidade: rmblackglobal. Use !help ou !menu para mais detalhes."
    },
    "listblackglobal": {
        "usage": "!listblackglobal",
        "desc": "Comando para funcionalidade: listblackglobal. Use !help ou !menu para mais detalhes."
    },
    "encurtalink": {
        "usage": "!encurtalink",
        "desc": "upload"
    },
    "nick": {
        "usage": "!nick",
        "desc": "Comando para funcionalidade: nick. Use !help ou !menu para mais detalhes."
    },
    "ssweb": {
        "usage": "!ssweb qrcode <texto>",
        "desc": "qrcode <texto>"
    },
    "upload": {
        "usage": "!upload",
        "desc": "Comando para funcionalidade: upload. Use !help ou !menu para mais detalhes."
    },
    "verificar": {
        "usage": "!verificar <link>",
        "desc": "Use este comando seguido de: <link>"
    },
    "horamundial": {
        "usage": "!horamundial",
        "desc": "Comando para funcionalidade: horamundial. Use !help ou !menu para mais detalhes."
    },
    "clima2": {
        "usage": "!clima2",
        "desc": "Comando para funcionalidade: clima2. Use !help ou !menu para mais detalhes."
    },
    "mcplugin": {
        "usage": "!mcplugin",
        "desc": "Comando para funcionalidade: mcplugin. Use !help ou !menu para mais detalhes."
    },
    "play": {
        "usage": "!jogar",
        "desc": "Pesquisa e faz o download de uma música do YouTube no formato áudio."
    },
    "spotify": {
        "usage": "!spotifydl",
        "desc": "Baixa músicas diretamente do Spotify."
    },
    "play2": {
        "usage": "!play2",
        "desc": "spotify"
    },
    "soundclouddl": {
        "usage": "!soundclouddl",
        "desc": "Comando para funcionalidade: soundclouddl. Use !help ou !menu para mais detalhes."
    },
    "play3": {
        "usage": "!play3",
        "desc": "Comando para funcionalidade: play3. Use !help ou !menu para mais detalhes."
    },
    "playvid": {
        "usage": "!playvid",
        "desc": "Pesquisa e faz o download de um vídeo do YouTube em MP4."
    },
    "letra": {
        "usage": "!letra",
        "desc": "play"
    },
    "tiktok": {
        "usage": "!tiktok",
        "desc": "Faz o download de vídeos do TikTok sem marca d'água."
    },
    "facebook": {
        "usage": "!facebook",
        "desc": "Comando para funcionalidade: facebook. Use !help ou !menu para mais detalhes."
    },
    "instagram": {
        "usage": "!instagram",
        "desc": "Baixa vídeos, fotos ou reels do Instagram."
    },
    "gdrive": {
        "usage": "!gdrive",
        "desc": "mediafire"
    },
    "mediafire": {
        "usage": "!mediafire",
        "desc": "Comando para funcionalidade: mediafire. Use !help ou !menu para mais detalhes."
    },
    "twitter": {
        "usage": "!twitter",
        "desc": "Comando para funcionalidade: twitter. Use !help ou !menu para mais detalhes."
    },
    "google": {
        "usage": "!google",
        "desc": "noticias"
    },
    "noticias": {
        "usage": "!noticias",
        "desc": "Comando para funcionalidade: noticias. Use !help ou !menu para mais detalhes."
    },
    "pinterest": {
        "usage": "!pinterest",
        "desc": "Comando para funcionalidade: pinterest. Use !help ou !menu para mais detalhes."
    },
    "zipbot": {
        "usage": "!zipbot",
        "desc": "gitbot"
    },
    "gitbot": {
        "usage": "!gitbot",
        "desc": "Comando para funcionalidade: gitbot. Use !help ou !menu para mais detalhes."
    },
    "tutorial": {
        "usage": "!tutorial [comando]",
        "desc": "Use este comando seguido de: [comando]"
    },
    "menu": {
        "usage": "!menu",
        "desc": "para ver a lista"
    },
    "alteradores": {
        "usage": "!alteradores",
        "desc": "menurpg"
    },
    "menuia": {
        "usage": "!menuia",
        "desc": "menudown"
    },
    "menumlbb": {
        "usage": "!menumlbb",
        "desc": "Comando para funcionalidade: menumlbb. Use !help ou !menu para mais detalhes."
    },
    "menutinder": {
        "usage": "!menutinder",
        "desc": "menumlbb"
    },
    "menubn": {
        "usage": "!menubn",
        "desc": "Comando para funcionalidade: menubn. Use !help ou !menu para mais detalhes."
    },
    "menudown": {
        "usage": "!menudown",
        "desc": "Comando para funcionalidade: menudown. Use !help ou !menu para mais detalhes."
    },
    "ferramentas": {
        "usage": "!ferramentas",
        "desc": "menufig"
    },
    "menuadm": {
        "usage": "!menuadm",
        "desc": "menubn"
    },
    "menumembros": {
        "usage": "!menumembros",
        "desc": "Comando para funcionalidade: menumembros. Use !help ou !menu para mais detalhes."
    },
    "configcmdnotfound": {
        "usage": "!configcmdnotfound",
        "desc": "setcmdmsg"
    },
    "activate": {
        "usage": "!activate",
        "desc": "Comando para funcionalidade: activate. Use !help ou !menu para mais detalhes."
    },
    "deactivate": {
        "usage": "!deactivate",
        "desc": "Comando para funcionalidade: deactivate. Use !help ou !menu para mais detalhes."
    },
    "set": {
        "usage": "!set",
        "desc": "Comando para funcionalidade: set. Use !help ou !menu para mais detalhes."
    },
    "style": {
        "usage": "!style",
        "desc": "Comando para funcionalidade: style. Use !help ou !menu para mais detalhes."
    },
    "preview": {
        "usage": "!preview",
        "desc": "Comando para funcionalidade: preview. Use !help ou !menu para mais detalhes."
    },
    "reset": {
        "usage": "!reset",
        "desc": "Comando para funcionalidade: reset. Use !help ou !menu para mais detalhes."
    },
    "menudono": {
        "usage": "!menudono",
        "desc": "menumemb"
    },
    "stickermenu": {
        "usage": "!stickermenu",
        "desc": "Comando para funcionalidade: stickermenu. Use !help ou !menu para mais detalhes."
    },
    "antipv3": {
        "usage": "!antipv3",
        "desc": "Comando para funcionalidade: antipv3. Use !help ou !menu para mais detalhes."
    },
    "antipv2": {
        "usage": "!antipv2",
        "desc": "antipv3"
    },
    "antipv4": {
        "usage": "!antipv4",
        "desc": "antipvmsg"
    },
    "antipvmessage": {
        "usage": "!antipvmessage",
        "desc": "Comando para funcionalidade: antipvmessage. Use !help ou !menu para mais detalhes."
    },
    "antipv": {
        "usage": "!antipv",
        "desc": "Comando para funcionalidade: antipv. Use !help ou !menu para mais detalhes."
    },
    "entrar": {
        "usage": "!entrar",
        "desc": "sairgp"
    },
    "sairgp": {
        "usage": "!sairgp",
        "desc": "Comando para funcionalidade: sairgp. Use !help ou !menu para mais detalhes."
    },
    "tm": {
        "usage": "!tm",
        "desc": "Comando para funcionalidade: tm. Use !help ou !menu para mais detalhes."
    },
    "inscrevertm": {
        "usage": "!inscrevertm",
        "desc": "(no PV)"
    },
    "desinscrever": {
        "usage": "!desinscrever",
        "desc": "Comando para funcionalidade: desinscrever. Use !help ou !menu para mais detalhes."
    },
    "tm2": {
        "usage": "!tm2",
        "desc": "statustm"
    },
    "statustm": {
        "usage": "!statustm",
        "desc": "Comando para funcionalidade: statustm. Use !help ou !menu para mais detalhes."
    },
    "reviverqr": {
        "usage": "!reviverqr",
        "desc": "nuke"
    },
    "cases": {
        "usage": "!cases",
        "desc": "getcase"
    },
    "getcase": {
        "usage": "!getcase",
        "desc": "Comando para funcionalidade: getcase. Use !help ou !menu para mais detalhes."
    },
    "boton": {
        "usage": "!boton",
        "desc": "Comando para funcionalidade: boton. Use !help ou !menu para mais detalhes."
    },
    "blockcmdg": {
        "usage": "!blockcmdg",
        "desc": "unblockcmdg"
    },
    "unblockcmdg": {
        "usage": "!unblockcmdg",
        "desc": "Comando para funcionalidade: unblockcmdg. Use !help ou !menu para mais detalhes."
    },
    "blockuserg": {
        "usage": "!blockuserg",
        "desc": "unblockuserg"
    },
    "unblockuserg": {
        "usage": "!unblockuserg",
        "desc": "Comando para funcionalidade: unblockuserg. Use !help ou !menu para mais detalhes."
    },
    "listblocks": {
        "usage": "!listblocks",
        "desc": "antibanmarcar"
    },
    "seradm": {
        "usage": "!seradm",
        "desc": "sermembro"
    },
    "sermembro": {
        "usage": "!sermembro",
        "desc": "Comando para funcionalidade: sermembro. Use !help ou !menu para mais detalhes."
    },
    "prefixo": {
        "usage": "!prefixo",
        "desc": "numerodono"
    },
    "numerodono": {
        "usage": "!numerodono",
        "desc": "Comando para funcionalidade: numerodono. Use !help ou !menu para mais detalhes."
    },
    "nomedono": {
        "usage": "!nomedono",
        "desc": "nomebot"
    },
    "nomebot": {
        "usage": "!nomebot",
        "desc": "Comando para funcionalidade: nomebot. Use !help ou !menu para mais detalhes."
    },
    "videomenu": {
        "usage": "!fotomenu",
        "desc": "audiomenu"
    },
    "audiomenu": {
        "usage": "!audiomenu",
        "desc": "Comando para funcionalidade: audiomenu. Use !help ou !menu para mais detalhes."
    },
    "lermais": {
        "usage": "!lermais",
        "desc": "personalizargrupo"
    },
    "fotobot": {
        "usage": "!fotobot",
        "desc": "fotomenu"
    },
    "personalizargrupo": {
        "usage": "!personalizargrupo",
        "desc": "Comando para funcionalidade: personalizargrupo. Use !help ou !menu para mais detalhes."
    },
    "fotomenugrupo": {
        "usage": "!fotomenugrupo",
        "desc": "nomegp"
    },
    "removerfotomenu": {
        "usage": "!removerfotomenu",
        "desc": "Comando para funcionalidade: removerfotomenu. Use !help ou !menu para mais detalhes."
    },
    "nomegrupo": {
        "usage": "!nomegrupo",
        "desc": "Comando para funcionalidade: nomegrupo. Use !help ou !menu para mais detalhes."
    },
    "removernome": {
        "usage": "!removernome",
        "desc": "Comando para funcionalidade: removernome. Use !help ou !menu para mais detalhes."
    },
    "infoperso": {
        "usage": "!infoperso",
        "desc": "Comando para funcionalidade: infoperso. Use !help ou !menu para mais detalhes."
    },
    "setborda": {
        "usage": "!setborda",
        "desc": "Comando para funcionalidade: setborda. Use !help ou !menu para mais detalhes."
    },
    "setbordafim": {
        "usage": "!setbordafim",
        "desc": "setbordameio"
    },
    "setbordameio": {
        "usage": "!setbordameio",
        "desc": "Comando para funcionalidade: setbordameio. Use !help ou !menu para mais detalhes."
    },
    "setitem": {
        "usage": "!setitemicon",
        "desc": "setseparador"
    },
    "setseparador": {
        "usage": "!setseparador",
        "desc": "Comando para funcionalidade: setseparador. Use !help ou !menu para mais detalhes."
    },
    "settitulo": {
        "usage": "!settitleicon",
        "desc": "setheader"
    },
    "setheader": {
        "usage": "!setheader",
        "desc": "Comando para funcionalidade: setheader. Use !help ou !menu para mais detalhes."
    },
    "resetdesign": {
        "usage": "!resetdesign",
        "desc": "Comando para funcionalidade: resetdesign. Use !help ou !menu para mais detalhes."
    },
    "designmenu": {
        "usage": "!designmenu",
        "desc": "setborda"
    },
    "listagp": {
        "usage": "!listagp",
        "desc": "antipv"
    },
    "listbangp": {
        "usage": "!listbangp",
        "desc": "Comando para funcionalidade: listbangp. Use !help ou !menu para mais detalhes."
    },
    "bangp": {
        "usage": "!bangp",
        "desc": "unbangp"
    },
    "addpremium": {
        "usage": "!addpremium",
        "desc": "Comando para funcionalidade: addpremium. Use !help ou !menu para mais detalhes."
    },
    "delpremium": {
        "usage": "!delpremium",
        "desc": "listprem"
    },
    "addpremiumgp": {
        "usage": "!addpremiumgp",
        "desc": "Comando para funcionalidade: addpremiumgp. Use !help ou !menu para mais detalhes."
    },
    "delpremiumgp": {
        "usage": "!delpremiumgp",
        "desc": "Comando para funcionalidade: delpremiumgp. Use !help ou !menu para mais detalhes."
    },
    "listapremium": {
        "usage": "!listapremium",
        "desc": "Comando para funcionalidade: listapremium. Use !help ou !menu para mais detalhes."
    },
    "resetgold": {
        "usage": "!resetgold",
        "desc": "Comando para funcionalidade: resetgold. Use !help ou !menu para mais detalhes."
    },
    "menuvip": {
        "usage": "!menuvip",
        "desc": "Comando para funcionalidade: menuvip. Use !help ou !menu para mais detalhes."
    },
    "infovip": {
        "usage": "!infovip",
        "desc": "• dono"
    },
    "addcmdvip": {
        "usage": "!addcmdvip",
        "desc": "removecmdvip"
    },
    "removecmdvip": {
        "usage": "!removecmdvip",
        "desc": "Comando para funcionalidade: removecmdvip. Use !help ou !menu para mais detalhes."
    },
    "listcmdvip": {
        "usage": "!listcmdvip",
        "desc": "togglecmdvip"
    },
    "togglecmdvip": {
        "usage": "!togglecmdvip",
        "desc": "Comando para funcionalidade: togglecmdvip. Use !help ou !menu para mais detalhes."
    },
    "statsvip": {
        "usage": "!statsvip",
        "desc": "menuvip"
    },
    "addindicacao": {
        "usage": "!addindicacao",
        "desc": "topindica"
    },
    "topindica": {
        "usage": "!topindica",
        "desc": "Comando para funcionalidade: topindica. Use !help ou !menu para mais detalhes."
    },
    "delindicacao": {
        "usage": "!delindicacao",
        "desc": "Comando para funcionalidade: delindicacao. Use !help ou !menu para mais detalhes."
    },
    "rvisu": {
        "usage": "!rvisu",
        "desc": "Comando para funcionalidade: rvisu. Use !help ou !menu para mais detalhes."
    },
    "limpardb": {
        "usage": "!limpardb",
        "desc": "limparrankg"
    },
    "mantercontador": {
        "usage": "!mantercontador",
        "desc": "atividade"
    },
    "limparrank": {
        "usage": "!limparrank",
        "desc": "resetrank"
    },
    "resetrank": {
        "usage": "!resetrank",
        "desc": "Comando para funcionalidade: resetrank. Use !help ou !menu para mais detalhes."
    },
    "limparrankg": {
        "usage": "!limparrankg",
        "desc": "Comando para funcionalidade: limparrankg. Use !help ou !menu para mais detalhes."
    },
    "rankativos": {
        "usage": "!rankativos",
        "desc": "atividade"
    },
    "rankinativos": {
        "usage": "!rankinativos",
        "desc": "Comando para funcionalidade: rankinativos. Use !help ou !menu para mais detalhes."
    },
    "checkativo": {
        "usage": "!checkativo",
        "desc": "totalcmd"
    },
    "atividade": {
        "usage": "!atividade",
        "desc": "Comando para funcionalidade: atividade. Use !help ou !menu para mais detalhes."
    },
    "totalcmd": {
        "usage": "!totalcmd",
        "desc": "Comando para funcionalidade: totalcmd. Use !help ou !menu para mais detalhes."
    },
    "meustatus": {
        "usage": "!meustatus",
        "desc": "Comando para funcionalidade: meustatus. Use !help ou !menu para mais detalhes."
    },
    "infoserver": {
        "usage": "!infoserver",
        "desc": "Comando para funcionalidade: infoserver. Use !help ou !menu para mais detalhes."
    },
    "statusbot": {
        "usage": "!statusbot",
        "desc": "Comando para funcionalidade: statusbot. Use !help ou !menu para mais detalhes."
    },
    "iaclear": {
        "usage": "!iaclear",
        "desc": "Comando para funcionalidade: iaclear. Use !help ou !menu para mais detalhes."
    },
    "topcmd": {
        "usage": "!topcmd",
        "desc": "Comando para funcionalidade: topcmd. Use !help ou !menu para mais detalhes."
    },
    "cmdinfo": {
        "usage": "!cmdinfo [comando]",
        "desc": "Use este comando seguido de: [comando]"
    },
    "statusgp": {
        "usage": "!statusgp",
        "desc": "regras"
    },
    "dono": {
        "usage": "!dono",
        "desc": "3. Solicite acesso VIP"
    },
    "criador": {
        "usage": "!criador",
        "desc": "Comando para funcionalidade: criador. Use !help ou !menu para mais detalhes."
    },
    "diagnosticrpg": {
        "usage": "!diagnosticrpg",
        "desc": "Comando para funcionalidade: diagnosticrpg. Use !help ou !menu para mais detalhes."
    },
    "ping": {
        "usage": "!ping",
        "desc": "Mostra a velocidade de resposta do bot."
    },
    "toimg": {
        "usage": "!toimg",
        "desc": "Comando para funcionalidade: toimg. Use !help ou !menu para mais detalhes."
    },
    "sbg": {
        "usage": "!rmbg",
        "desc": "Cria figurinha removendo o fundo da imagem automaticamente."
    },
    "upscale": {
        "usage": "!upscale",
        "desc": "Comando para funcionalidade: upscale. Use !help ou !menu para mais detalhes."
    },
    "qc": {
        "usage": "!qc",
        "desc": "Cria uma figurinha de mensagem do WhatsApp com sua foto de perfil."
    },
    "emojimix": {
        "usage": "!emojimix",
        "desc": "Comando para funcionalidade: emojimix. Use !help ou !menu para mais detalhes."
    },
    "ttp": {
        "usage": "!ttp",
        "desc": "Comando para funcionalidade: ttp. Use !help ou !menu para mais detalhes."
    },
    "attp": {
        "usage": "!attp",
        "desc": "sticker"
    },
    "sticker": {
        "usage": "!st",
        "desc": "Transforma imagem, vídeo ou GIF em figurinha."
    },
    "st2": {
        "usage": "!st2",
        "desc": "Comando para funcionalidade: st2. Use !help ou !menu para mais detalhes."
    },
    "figualeatoria": {
        "usage": "!figualeatoria",
        "desc": "figurinhas"
    },
    "rename": {
        "usage": "!rename",
        "desc": "rgtake"
    },
    "rgtake": {
        "usage": "!rgtake",
        "desc": "Comando para funcionalidade: rgtake. Use !help ou !menu para mais detalhes."
    },
    "take": {
        "usage": "!take",
        "desc": "toimg"
    },
    "figurinhas": {
        "usage": "!figurinhas",
        "desc": "Comando para funcionalidade: figurinhas. Use !help ou !menu para mais detalhes."
    },
    "mention": {
        "usage": "!mention",
        "desc": "Comando para funcionalidade: mention. Use !help ou !menu para mais detalhes."
    },
    "del": {
        "usage": "!del",
        "desc": "limpar"
    },
    "blockuser": {
        "usage": "!blockuser",
        "desc": "unblockuser"
    },
    "unblockuser": {
        "usage": "!unblockuser",
        "desc": "Comando para funcionalidade: unblockuser. Use !help ou !menu para mais detalhes."
    },
    "listblocksgp": {
        "usage": "!listblocksgp",
        "desc": "addblacklist"
    },
    "ban": {
        "usage": "!banir",
        "desc": "Expulsa um membro do grupo."
    },
    "ban2": {
        "usage": "!ban2",
        "desc": "Comando para funcionalidade: ban2. Use !help ou !menu para mais detalhes."
    },
    "bam": {
        "usage": "!bam",
        "desc": "(ban fake)"
    },
    "setbammsg": {
        "usage": "!setbammsg",
        "desc": "promover"
    },
    "verbammsg": {
        "usage": "!verbammsg",
        "desc": "Comando para funcionalidade: verbammsg. Use !help ou !menu para mais detalhes."
    },
    "resetbammsg": {
        "usage": "!resetbammsg",
        "desc": "Comando para funcionalidade: resetbammsg. Use !help ou !menu para mais detalhes."
    },
    "linkgp": {
        "usage": "!linkgp",
        "desc": "grupo A/F"
    },
    "solicitacoes": {
        "usage": "!solicitacoes",
        "desc": "aprovar"
    },
    "aprovar": {
        "usage": "!aprovar",
        "desc": "Comando para funcionalidade: aprovar. Use !help ou !menu para mais detalhes."
    },
    "recusarsolic": {
        "usage": "!recusarsolic",
        "desc": "Comando para funcionalidade: recusarsolic. Use !help ou !menu para mais detalhes."
    },
    "autoaceitarsolic": {
        "usage": "!autoaceitarsolic",
        "desc": "Comando para funcionalidade: autoaceitarsolic. Use !help ou !menu para mais detalhes."
    },
    "captchasolic": {
        "usage": "!captchasolic",
        "desc": "Comando para funcionalidade: captchasolic. Use !help ou !menu para mais detalhes."
    },
    "promover": {
        "usage": "!promover",
        "desc": "Dá cargo de administrador a um membro."
    },
    "rebaixar": {
        "usage": "!rebaixar",
        "desc": "Remove o cargo de administrador de um membro."
    },
    "setname": {
        "usage": "!setname",
        "desc": "Comando para funcionalidade: setname. Use !help ou !menu para mais detalhes."
    },
    "descgrupo": {
        "usage": "!setdesc",
        "desc": "fotogrupo"
    },
    "setfoto": {
        "usage": "!setfoto",
        "desc": "Comando para funcionalidade: setfoto. Use !help ou !menu para mais detalhes."
    },
    "marcar": {
        "usage": "!marcar",
        "desc": "Marca todos os membros do grupo."
    },
    "grupo": {
        "usage": "!grupo",
        "desc": "Comando para funcionalidade: grupo. Use !help ou !menu para mais detalhes."
    },
    "opengp": {
        "usage": "!opengp",
        "desc": "HH:MM|off"
    },
    "closegp": {
        "usage": "!closegp",
        "desc": "HH:MM|off"
    },
    "automsg": {
        "usage": "!automsg",
        "desc": "banghost"
    },
    "add": {
        "usage": "!add",
        "desc": "Comando para funcionalidade: add. Use !help ou !menu para mais detalhes."
    },
    "list": {
        "usage": "!list",
        "desc": "Comando para funcionalidade: list. Use !help ou !menu para mais detalhes."
    },
    "on": {
        "usage": "!on",
        "desc": "Comando para funcionalidade: on. Use !help ou !menu para mais detalhes."
    },
    "off": {
        "usage": "!off",
        "desc": "Comando para funcionalidade: off. Use !help ou !menu para mais detalhes."
    },
    "chaveamento": {
        "usage": "!chaveamento",
        "desc": "Comando para funcionalidade: chaveamento. Use !help ou !menu para mais detalhes."
    },
    "sorteionum": {
        "usage": "!sorteionum",
        "desc": "Comando para funcionalidade: sorteionum. Use !help ou !menu para mais detalhes."
    },
    "sorteionome": {
        "usage": "!sorteionome",
        "desc": "Comando para funcionalidade: sorteionome. Use !help ou !menu para mais detalhes."
    },
    "sorteio": {
        "usage": "!sorteio",
        "desc": "nomegp"
    },
    "hidetag": {
        "usage": "!totag",
        "desc": "Menciona todos os membros de forma invisível."
    },
    "antilinkhard": {
        "usage": "!antilinkhard",
        "desc": "Comando para funcionalidade: antilinkhard. Use !help ou !menu para mais detalhes."
    },
    "divdono": {
        "usage": "!divdono",
        "desc": "Comando para funcionalidade: divdono. Use !help ou !menu para mais detalhes."
    },
    "setdiv": {
        "usage": "!setdiv",
        "desc": "divulgar"
    },
    "div": {
        "usage": "!div",
        "desc": "Comando para funcionalidade: div. Use !help ou !menu para mais detalhes."
    },
    "antibtn": {
        "usage": "!antibotao",
        "desc": "antilinkgp"
    },
    "antistatus": {
        "usage": "!antistatus antitoxic <on/off>",
        "desc": "antitoxic <on/off>"
    },
    "antidelete": {
        "usage": "!antidelete",
        "desc": "Comando para funcionalidade: antidelete. Use !help ou !menu para mais detalhes."
    },
    "autodl": {
        "usage": "!autodl",
        "desc": "minmessage"
    },
    "antidoc": {
        "usage": "!antidoc",
        "desc": "Comando para funcionalidade: antidoc. Use !help ou !menu para mais detalhes."
    },
    "limitmessage": {
        "usage": "!limitmessage",
        "desc": "dellimitmessage"
    },
    "dellimitmessage": {
        "usage": "!dellimitmessage",
        "desc": "Comando para funcionalidade: dellimitmessage. Use !help ou !menu para mais detalhes."
    },
    "setprefix": {
        "usage": "!setprefix",
        "desc": "Comando para funcionalidade: setprefix. Use !help ou !menu para mais detalhes."
    },
    "antiflood": {
        "usage": "!antiflood",
        "desc": "antidoc"
    },
    "antispamcmd": {
        "usage": "!antispamcmd",
        "desc": "viewmsg"
    },
    "antiloc": {
        "usage": "!antiloc",
        "desc": "antifig"
    },
    "modobrincadeira": {
        "usage": "!modobrincadeira",
        "desc": "Comando para funcionalidade: modobrincadeira. Use !help ou !menu para mais detalhes."
    },
    "bemvindo": {
        "usage": "!bemvindo",
        "desc": "Comando para funcionalidade: bemvindo. Use !help ou !menu para mais detalhes."
    },
    "banghost": {
        "usage": "!banghost",
        "desc": "Comando para funcionalidade: banghost. Use !help ou !menu para mais detalhes."
    },
    "fotobv": {
        "usage": "!fotobv",
        "desc": "rmfotobv"
    },
    "fotosaiu": {
        "usage": "!fotosaida",
        "desc": "rmfotosaiu"
    },
    "limpar": {
        "usage": "!limpar",
        "desc": "Comando para funcionalidade: limpar. Use !help ou !menu para mais detalhes."
    },
    "antibanmarcar": {
        "usage": "!antibanmarcar",
        "desc": "Comando para funcionalidade: antibanmarcar. Use !help ou !menu para mais detalhes."
    },
    "removerfotobv": {
        "usage": "!removerfotobv",
        "desc": "Comando para funcionalidade: removerfotobv. Use !help ou !menu para mais detalhes."
    },
    "removerfotosaiu": {
        "usage": "!removerfotosaiu",
        "desc": "Comando para funcionalidade: removerfotosaiu. Use !help ou !menu para mais detalhes."
    },
    "legendasaiu": {
        "usage": "!configsaida",
        "desc": "legendabv"
    },
    "saida": {
        "usage": "!saida",
        "desc": "autosticker"
    },
    "parcerias": {
        "usage": "!parcerias",
        "desc": "addparceria"
    },
    "addparceria": {
        "usage": "!addparceria",
        "desc": "Comando para funcionalidade: addparceria. Use !help ou !menu para mais detalhes."
    },
    "delparceria": {
        "usage": "!delparceria",
        "desc": "Comando para funcionalidade: delparceria. Use !help ou !menu para mais detalhes."
    },
    "modoparceria": {
        "usage": "!modoparceria",
        "desc": "modorpg"
    },
    "antifig": {
        "usage": "!antifig",
        "desc": "Comando para funcionalidade: antifig. Use !help ou !menu para mais detalhes."
    },
    "addblacklist": {
        "usage": "!addblacklist",
        "desc": "Comando para funcionalidade: addblacklist. Use !help ou !menu para mais detalhes."
    },
    "delblacklist": {
        "usage": "!delblacklist",
        "desc": "listblacklist"
    },
    "listblacklist": {
        "usage": "!listblacklist",
        "desc": "Comando para funcionalidade: listblacklist. Use !help ou !menu para mais detalhes."
    },
    "adv": {
        "usage": "!adv",
        "desc": "Comando para funcionalidade: adv. Use !help ou !menu para mais detalhes."
    },
    "rmadv": {
        "usage": "!removeradv",
        "desc": "listadv"
    },
    "listadv": {
        "usage": "!listadv",
        "desc": "Comando para funcionalidade: listadv. Use !help ou !menu para mais detalhes."
    },
    "suporte": {
        "usage": "!suporte",
        "desc": "Comando para funcionalidade: suporte. Use !help ou !menu para mais detalhes."
    },
    "ticketaceitar": {
        "usage": "!ticketaceitar",
        "desc": "Comando para funcionalidade: ticketaceitar. Use !help ou !menu para mais detalhes."
    },
    "soadm": {
        "usage": "!soadm",
        "desc": "cmdlimit"
    },
    "modolite": {
        "usage": "!modolite",
        "desc": "bemvindo"
    },
    "modoliteglobal": {
        "usage": "!modoliteglobal",
        "desc": "iaclear"
    },
    "antilinkgp": {
        "usage": "!antilinkgp",
        "desc": "Comando para funcionalidade: antilinkgp. Use !help ou !menu para mais detalhes."
    },
    "antilinkcanal": {
        "usage": "!antilinkcanal",
        "desc": "antilinkhard"
    },
    "antilinksoft": {
        "usage": "!antilinksoft",
        "desc": "antiporn"
    },
    "antiporn": {
        "usage": "!antiporn",
        "desc": "Comando para funcionalidade: antiporn. Use !help ou !menu para mais detalhes."
    },
    "autosticker": {
        "usage": "!autosticker",
        "desc": "Comando para funcionalidade: autosticker. Use !help ou !menu para mais detalhes."
    },
    "autorepo": {
        "usage": "!autorepo",
        "desc": "Comando para funcionalidade: autorepo. Use !help ou !menu para mais detalhes."
    },
    "assistente": {
        "usage": "!assistente",
        "desc": "modobn"
    },
    "astra": {
        "usage": "!astra",
        "desc": "Comando para funcionalidade: astra. Use !help ou !menu para mais detalhes."
    },
    "antigore": {
        "usage": "!antigore",
        "desc": "Comando para funcionalidade: antigore. Use !help ou !menu para mais detalhes."
    },
    "legendabv": {
        "usage": "!legendabv",
        "desc": "Comando para funcionalidade: legendabv. Use !help ou !menu para mais detalhes."
    },
    "mute": {
        "usage": "!mute",
        "desc": "Fecha o grupo para apenas administradores falarem."
    },
    "desmute": {
        "usage": "!desmute",
        "desc": "Abre o grupo para todos os membros."
    },
    "mute2": {
        "usage": "!mute2",
        "desc": "Comando para funcionalidade: mute2. Use !help ou !menu para mais detalhes."
    },
    "desmute2": {
        "usage": "!desmute2",
        "desc": "Comando para funcionalidade: desmute2. Use !help ou !menu para mais detalhes."
    },
    "blockcmd": {
        "usage": "!blockcmd",
        "desc": "unblockcmd"
    },
    "unblockcmd": {
        "usage": "!unblockcmd",
        "desc": "Comando para funcionalidade: unblockcmd. Use !help ou !menu para mais detalhes."
    },
    "jogodavelha": {
        "usage": "!ttt",
        "desc": "eununca"
    },
    "connect4": {
        "usage": "!connect4 @user",
        "desc": "Use este comando seguido de: @user"
    },
    "uno": {
        "usage": "!uno",
        "desc": "criar"
    },
    "criar": {
        "usage": "!criar",
        "desc": "Comando para funcionalidade: criar. Use !help ou !menu para mais detalhes."
    },
    "iniciar": {
        "usage": "!iniciar",
        "desc": "Comando para funcionalidade: iniciar. Use !help ou !menu para mais detalhes."
    },
    "comprar": {
        "usage": "!comprar",
        "desc": "Comando para funcionalidade: comprar. Use !help ou !menu para mais detalhes."
    },
    "status": {
        "usage": "!status",
        "desc": "Comando para funcionalidade: status. Use !help ou !menu para mais detalhes."
    },
    "mao": {
        "usage": "!mao",
        "desc": "Comando para funcionalidade: mao. Use !help ou !menu para mais detalhes."
    },
    "cancelar": {
        "usage": "!cancelar",
        "desc": "Comando para funcionalidade: cancelar. Use !help ou !menu para mais detalhes."
    },
    "checktimeout": {
        "usage": "!checktimeout",
        "desc": "Comando para funcionalidade: checktimeout. Use !help ou !menu para mais detalhes."
    },
    "memoria": {
        "usage": "!memoria",
        "desc": "memoria ranking"
    },
    "conquistasbn": {
        "usage": "!conquistasbn",
        "desc": "Comando para funcionalidade: conquistasbn. Use !help ou !menu para mais detalhes."
    },
    "caixa": {
        "usage": "!caixa",
        "desc": "rara"
    },
    "presentebn": {
        "usage": "!presentebn",
        "desc": "Comando para funcionalidade: presentebn. Use !help ou !menu para mais detalhes."
    },
    "inventario": {
        "usage": "!inventario",
        "desc": "materiais"
    },
    "repbn": {
        "usage": "!repbn",
        "desc": "Comando para funcionalidade: repbn. Use !help ou !menu para mais detalhes."
    },
    "toprep": {
        "usage": "!toprep denunciar @user <motivo>",
        "desc": "denunciar @user <motivo>"
    },
    "denunciar": {
        "usage": "!denunciar",
        "desc": "Comando para funcionalidade: denunciar. Use !help ou !menu para mais detalhes."
    },
    "denuncias": {
        "usage": "!denuncias",
        "desc": "Comando para funcionalidade: denuncias. Use !help ou !menu para mais detalhes."
    },
    "qrcodebn": {
        "usage": "!qrcodebn",
        "desc": "Comando para funcionalidade: qrcodebn. Use !help ou !menu para mais detalhes."
    },
    "lerqr": {
        "usage": "!lerqr",
        "desc": "(responda imagem)"
    },
    "nota": {
        "usage": "!nota add <texto>",
        "desc": "add <texto>"
    },
    "ver": {
        "usage": "!ver",
        "desc": "Comando para funcionalidade: ver. Use !help ou !menu para mais detalhes."
    },
    "fixar": {
        "usage": "!fixar",
        "desc": "Comando para funcionalidade: fixar. Use !help ou !menu para mais detalhes."
    },
    "buscar": {
        "usage": "!buscar",
        "desc": "Comando para funcionalidade: buscar. Use !help ou !menu para mais detalhes."
    },
    "notas": {
        "usage": "!notas nota ver <id>",
        "desc": "nota ver <id>"
    },
    "calc": {
        "usage": "!calc",
        "desc": "Calcula operações matemáticas matemáticas."
    },
    "cortaraudio": {
        "usage": "!cortaraudio <inicio> <fim>",
        "desc": "Use este comando seguido de: <inicio> <fim>"
    },
    "velocidade": {
        "usage": "!velocidade <0.5-3.0>",
        "desc": "Use este comando seguido de: <0.5-3.0>"
    },
    "reversobn": {
        "usage": "!reversobn",
        "desc": "reverse"
    },
    "bassbn": {
        "usage": "!bassbn",
        "desc": "Comando para funcionalidade: bassbn. Use !help ou !menu para mais detalhes."
    },
    "normalizar": {
        "usage": "!normalizar",
        "desc": "Comando para funcionalidade: normalizar. Use !help ou !menu para mais detalhes."
    },
    "cortarvideo": {
        "usage": "!cortarvideo <inicio> <fim>",
        "desc": "Use este comando seguido de: <inicio> <fim>"
    },
    "horoscopo": {
        "usage": "!horoscopo <signo>",
        "desc": "Use este comando seguido de: <signo>"
    },
    "signos": {
        "usage": "!signos",
        "desc": "Comando para funcionalidade: signos. Use !help ou !menu para mais detalhes."
    },
    "debater": {
        "usage": "!debater <tema>",
        "desc": "Use este comando seguido de: <tema>"
    },
    "aventura": {
        "usage": "!aventura <gênero>",
        "desc": "Use este comando seguido de: <gênero>"
    },
    "escolha": {
        "usage": "!escolha",
        "desc": "Comando para funcionalidade: escolha. Use !help ou !menu para mais detalhes."
    },
    "antitoxic": {
        "usage": "!antitoxic config <ação>",
        "desc": "config <ação>"
    },
    "antipalavra": {
        "usage": "!antipalavra <on/off/add/del/list>",
        "desc": "Use este comando seguido de: <on/off/add/del/list>"
    },
    "chance": {
        "usage": "!chance",
        "desc": "Comando para funcionalidade: chance. Use !help ou !menu para mais detalhes."
    },
    "quando": {
        "usage": "!quando",
        "desc": "sorte"
    },
    "brincadeira": {
        "usage": "!brincadeira",
        "desc": "namoro"
    },
    "namoro": {
        "usage": "!namoro",
        "desc": "Comando para funcionalidade: namoro. Use !help ou !menu para mais detalhes."
    },
    "casamento": {
        "usage": "!casamento",
        "desc": "relacionamento"
    },
    "relacionamento": {
        "usage": "!relacionamento",
        "desc": "Comando para funcionalidade: relacionamento. Use !help ou !menu para mais detalhes."
    },
    "casais": {
        "usage": "!casais abracarrpg @user",
        "desc": "abracarrpg @user"
    },
    "divorciar": {
        "usage": "!divorciar namorar @user",
        "desc": "namorar @user"
    },
    "trair": {
        "usage": "!trair",
        "desc": "Comando para funcionalidade: trair. Use !help ou !menu para mais detalhes."
    },
    "historicotraicao": {
        "usage": "!historicotraicao",
        "desc": "Comando para funcionalidade: historicotraicao. Use !help ou !menu para mais detalhes."
    },
    "casal": {
        "usage": "!casal",
        "desc": "shipo"
    },
    "shipo": {
        "usage": "!shipo",
        "desc": "Comando para funcionalidade: shipo. Use !help ou !menu para mais detalhes."
    },
    "sn": {
        "usage": "!sn",
        "desc": "pptsuicidio}"
    },
    "sorte": {
        "usage": "!sorte",
        "desc": "supersticiosa"
    },
    "admins": {
        "usage": "!admins",
        "desc": "Comando para funcionalidade: admins. Use !help ou !menu para mais detalhes."
    },
    "perfilbn": {
        "usage": "!perfilbn",
        "desc": "Comando para funcionalidade: perfilbn. Use !help ou !menu para mais detalhes."
    },
    "ppt": {
        "usage": "!ppt",
        "desc": "Comando para funcionalidade: ppt. Use !help ou !menu para mais detalhes."
    },
    "eununca": {
        "usage": "!eununca",
        "desc": "Comando para funcionalidade: eununca. Use !help ou !menu para mais detalhes."
    },
    "vab": {
        "usage": "!vab",
        "desc": "chance"
    },
    "conselho": {
        "usage": "!conselho",
        "desc": "conselhobiblico"
    },
    "conselhobiblico": {
        "usage": "!conselhobiblico",
        "desc": "Comando para funcionalidade: conselhobiblico. Use !help ou !menu para mais detalhes."
    },
    "cantada": {
        "usage": "!cantada",
        "desc": "piada"
    },
    "piada": {
        "usage": "!piada",
        "desc": "Comando para funcionalidade: piada. Use !help ou !menu para mais detalhes."
    },
    "charada": {
        "usage": "!charada",
        "desc": "motivacional"
    },
    "motivacional": {
        "usage": "!motivacional",
        "desc": "Comando para funcionalidade: motivacional. Use !help ou !menu para mais detalhes."
    },
    "elogio": {
        "usage": "!elogio",
        "desc": "reflexao"
    },
    "reflexao": {
        "usage": "!reflexao",
        "desc": "Comando para funcionalidade: reflexao. Use !help ou !menu para mais detalhes."
    },
    "fato": {
        "usage": "!fato",
        "desc": "Comando para funcionalidade: fato. Use !help ou !menu para mais detalhes."
    },
    "surubao": {
        "usage": "!surubao",
        "desc": "sexo"
    },
    "suicidio": {
        "usage": "!suicidio",
        "desc": "Comando para funcionalidade: suicidio. Use !help ou !menu para mais detalhes."
    },
    "burro": {
        "usage": "!gay",
        "desc": "inteligente"
    },
    "burra": {
        "usage": "!lesbica",
        "desc": "inteligente"
    },
    "rankgay": {
        "usage": "!rankgay",
        "desc": "rankburro"
    },
    "ranklesbica": {
        "usage": "!ranklesbica",
        "desc": "rankburra"
    },
    "chute": {
        "usage": "!chute",
        "desc": "chutar"
    },
    "afk": {
        "usage": "!afk",
        "desc": "Comando para funcionalidade: afk. Use !help ou !menu para mais detalhes."
    },
    "voltei": {
        "usage": "!voltei",
        "desc": "Comando para funcionalidade: voltei. Use !help ou !menu para mais detalhes."
    },
    "regras": {
        "usage": "!regras",
        "desc": "Comando para funcionalidade: regras. Use !help ou !menu para mais detalhes."
    },
    "addregra": {
        "usage": "!addregra",
        "desc": "delregra"
    },
    "delregra": {
        "usage": "!delregra",
        "desc": "Comando para funcionalidade: delregra. Use !help ou !menu para mais detalhes."
    },
    "addmod": {
        "usage": "!addmod",
        "desc": "delmod"
    },
    "delmod": {
        "usage": "!delmod",
        "desc": "Comando para funcionalidade: delmod. Use !help ou !menu para mais detalhes."
    },
    "listmods": {
        "usage": "!listmods",
        "desc": "grantmodcmd"
    },
    "grantmodcmd": {
        "usage": "!grantmodcmd",
        "desc": "Comando para funcionalidade: grantmodcmd. Use !help ou !menu para mais detalhes."
    },
    "revokemodcmd": {
        "usage": "!revokemodcmd",
        "desc": "listmodcmds"
    },
    "listmodcmds": {
        "usage": "!listmodcmds",
        "desc": "Comando para funcionalidade: listmodcmds. Use !help ou !menu para mais detalhes."
    },
    "wladd": {
        "usage": "!wl.add",
        "desc": "wl.remove"
    },
    "wl.remove": {
        "usage": "!wl.remove",
        "desc": "Comando para funcionalidade: wl.remove. Use !help ou !menu para mais detalhes."
    },
    "wl.lista": {
        "usage": "!wl.lista",
        "desc": "Comando para funcionalidade: wl.lista. Use !help ou !menu para mais detalhes."
    },
    "minmessage": {
        "usage": "!minmessage",
        "desc": "Comando para funcionalidade: minmessage. Use !help ou !menu para mais detalhes."
    },
    "nuke": {
        "usage": "!nuke",
        "desc": "Comando para funcionalidade: nuke. Use !help ou !menu para mais detalhes."
    },
    "msgprefix": {
        "usage": "!msgprefix",
        "desc": "Comando para funcionalidade: msgprefix. Use !help ou !menu para mais detalhes."
    },
    "msgboton": {
        "usage": "!msgboton",
        "desc": "Comando para funcionalidade: msgboton. Use !help ou !menu para mais detalhes."
    },
    "addreact": {
        "usage": "!addreact",
        "desc": "listreact"
    },
    "delreact": {
        "usage": "!delreact",
        "desc": "addnopref"
    },
    "listreact": {
        "usage": "!listreact",
        "desc": "Comando para funcionalidade: listreact. Use !help ou !menu para mais detalhes."
    },
    "freetemu": {
        "usage": "!freetemu",
        "desc": "Comando para funcionalidade: freetemu. Use !help ou !menu para mais detalhes."
    },
    "cachedebug": {
        "usage": "!cachedebug",
        "desc": "Comando para funcionalidade: cachedebug. Use !help ou !menu para mais detalhes."
    },
    "horarios": {
        "usage": "!horarios",
        "desc": "Comando para funcionalidade: horarios. Use !help ou !menu para mais detalhes."
    },
    "autohorarios": {
        "usage": "!autohorarios",
        "desc": "Comando para funcionalidade: autohorarios. Use !help ou !menu para mais detalhes."
    },
    "link": {
        "usage": "!link",
        "desc": "Comando para funcionalidade: link. Use !help ou !menu para mais detalhes."
    },
    "rentalstats": {
        "usage": "!rentalstats",
        "desc": "Comando para funcionalidade: rentalstats. Use !help ou !menu para mais detalhes."
    },
    "rentaltest": {
        "usage": "!rentaltest",
        "desc": "Comando para funcionalidade: rentaltest. Use !help ou !menu para mais detalhes."
    },
    "rentalconfig": {
        "usage": "!rentalconfig",
        "desc": "Comando para funcionalidade: rentalconfig. Use !help ou !menu para mais detalhes."
    },
    "interval": {
        "usage": "!interval",
        "desc": "Comando para funcionalidade: interval. Use !help ou !menu para mais detalhes."
    },
    "warning": {
        "usage": "!warning",
        "desc": "Comando para funcionalidade: warning. Use !help ou !menu para mais detalhes."
    },
    "final": {
        "usage": "!final",
        "desc": "Comando para funcionalidade: final. Use !help ou !menu para mais detalhes."
    },
    "cleanup": {
        "usage": "!cleanup",
        "desc": "Comando para funcionalidade: cleanup. Use !help ou !menu para mais detalhes."
    },
    "notifications": {
        "usage": "!notifications",
        "desc": "Comando para funcionalidade: notifications. Use !help ou !menu para mais detalhes."
    },
    "autocleanup": {
        "usage": "!autocleanup",
        "desc": "Comando para funcionalidade: autocleanup. Use !help ou !menu para mais detalhes."
    },
    "rentalclean": {
        "usage": "!rentalclean",
        "desc": "Comando para funcionalidade: rentalclean. Use !help ou !menu para mais detalhes."
    }
};
````

````javascript
const ALIASES = {
    "21": "blackjack",
    "role.lista": "roles",
    "listaroles": "roles",
    "mlbbdraftfacil": "draftfacil",
    "mlbbdrafttime": "drafttime",
    "role.confirmados": "role",
    "role.participantes": "role",
    "role.info": "role",
    "rpg": "menurpg",
    "lembrar": "lembrete",
    "listalembretes": "meuslembretes",
    "removerlembrete": "apagalembrete",
    "rpgmode": "modorpg",
    "carteira": "perfilrpg",
    "banco": "perfilrpg",
    "depositar": "perfilrpg",
    "dep": "perfilrpg",
    "sacar": "perfilrpg",
    "saque": "perfilrpg",
    "transferir": "perfilrpg",
    "pix": "perfilrpg",
    "loja": "perfilrpg",
    "lojarps": "perfilrpg",
    "comprar": "perfilrpg",
    "buy": "perfilrpg",
    "inventario": "perfilrpg",
    "inv": "perfilrpg",
    "apostar": "perfilrpg",
    "bet": "perfilrpg",
    "slots": "perfilrpg",
    "minerar": "perfilrpg",
    "mine": "perfilrpg",
    "trabalhar": "perfilrpg",
    "work": "perfilrpg",
    "emprego": "perfilrpg",
    "vagas": "perfilrpg",
    "demitir": "perfilrpg",
    "pescar": "perfilrpg",
    "fish": "perfilrpg",
    "explorar": "perfilrpg",
    "explore": "perfilrpg",
    "cacar": "perfilrpg",
    "caçar": "perfilrpg",
    "hunt": "perfilrpg",
    "mercado": "perfilrpg",
    "listar": "perfilrpg",
    "comprarmercado": "perfilrpg",
    "cmerc": "perfilrpg",
    "meusanuncios": "perfilrpg",
    "meusan": "perfilrpg",
    "cancelar": "perfilrpg",
    "propriedades": "perfilrpg",
    "comprarpropriedade": "perfilrpg",
    "cprop": "perfilrpg",
    "coletarpropriedades": "perfilrpg",
    "cprops": "perfilrpg",
    "habilidades": "perfilrpg",
    "desafiosemanal": "perfilrpg",
    "desafiomensal": "perfilrpg",
    "materiais": "perfilrpg",
    "precos": "perfilrpg",
    "preços": "perfilrpg",
    "vender": "perfilrpg",
    "reparar": "perfilrpg",
    "desafio": "perfilrpg",
    "forjar": "perfilrpg",
    "forge": "perfilrpg",
    "crime": "perfilrpg",
    "assaltar": "perfilrpg",
    "roubar": "perfilrpg",
    "cozinhar": "perfilrpg",
    "cook": "perfilrpg",
    "receitas": "perfilrpg",
    "plantar": "perfilrpg",
    "cultivar": "perfilrpg",
    "plant": "perfilrpg",
    "farm": "perfilrpg",
    "colher": "perfilrpg",
    "coletar": "perfilrpg",
    "harvest": "perfilrpg",
    "plantacao": "perfilrpg",
    "plantação": "perfilrpg",
    "horta": "perfilrpg",
    "comer": "perfilrpg",
    "eat": "perfilrpg",
    "vendercomida": "perfilrpg",
    "ingredientes": "perfilrpg",
    "sementes": "perfilrpg",
    "toprpg": "perfilrpg",
    "ranklevel": "perfilrpg",
    "ranklvl": "perfilrpg",
    "rankinglevel": "perfilrpg",
    "levels": "perfilrpg",
    "toplevels": "perfilrpg",
    "diario": "perfilrpg",
    "daily": "perfilrpg",
    "resetrpg": "perfilrpg",
    "gear": "equipamentos",
    "equip": "equipar",
    "achievements": "conquistas",
    "medalhas": "conquistas",
    "meuspets": "pets",
    "adopt": "adotar",
    "alimentar": "feed",
    "treinar": "train",
    "evoluirpet": "evolve",
    "renomearpet": "renamepet",
    "batalhapet": "petbattle",
    "apostarpet": "petbet",
    "equiparpet": "equippet",
    "desequiparpet": "unequippet",
    "unequip": "desequipar",
    "dungeonsolo": "masmorrasolo",
    "dg": "masmorrasolo",
    "cheferpg": "bossrpg",
    "bossfight": "bossrpg",
    "events": "eventos",
    "eventosrpg": "eventos",
    "duelarrpg": "duelrpg",
    "duelorpg": "duelrpg",
    "encantar": "enchant",
    "dismantle": "desmontar",
    "classe": "class",
    "profissao": "class",
    "house": "casa",
    "lar": "casa",
    "masmorra": "dungeon",
    "raid": "dungeon",
    "mercadoplayer": "auction",
    "leilaoplayer": "auction",
    "quests": "missoes",
    "missao": "missoes",
    "war": "guerra",
    "guerracla": "guerra",
    "criarclã": "criarcla",
    "claninfo": "cla",
    "invite": "convidar",
    "convite": "convidar",
    "removerconvite": "rmconvite",
    "aceitarrpg": "aceitarconvite",
    "recusar": "recusarconvite",
    "kickcla": "expulsar",
    "family": "familia",
    "adotarfilho": "adotaruser",
    "desherdar": "deserdar",
    "removerfilho": "deserdar",
    "familytree": "arvore",
    "tournament": "torneio",
    "hugrpg": "abracarrpg",
    "kissrpg": "beijarrpg",
    "taparpg": "baterrpg",
    "slaprpg": "baterrpg",
    "protect": "proteger",
    "reputacao": "rep",
    "reputation": "rep",
    "vote": "votar",
    "globalrank": "rankglobal",
    "toprpgglobal": "rankglobal",
    "topglobal": "rankglobal",
    "rpgaddmoney": "rpgadd",
    "adicionardinheiro": "rpgadd",
    "rpgremovemoney": "rpgremove",
    "removerdinheiro": "rpgremove",
    "setlevel": "rpgsetlevel",
    "definirnivelrpg": "rpgsetlevel",
    "adicionaritem": "rpgadditem",
    "removeritem": "rpgremoveitem",
    "resetarjogador": "rpgresetplayer",
    "resetrpgglobal": "rpgresetglobal",
    "rpgstatistics": "rpgstats",
    "estatisticasrpg": "rpgstats",
    "premiumshop": "lojapremium",
    "lojadeluxo": "lojapremium",
    "buypremium": "comprarpremium",
    "roulette": "roleta",
    "bj": "blackjack",
    "slotmachine": "slots",
    "cacaniquel": "slots",
    "lottery": "loteria",
    "mega": "loteria",
    "horserace": "corrida",
    "cavalos": "corrida",
    "leilaorpg": "leilao",
    "leiloar": "leilao",
    "toprich": "topriqueza",
    "maiores": "topriqueza",
    "buff": "boost",
    "impulsionar": "boost",
    "impostos": "tributos",
    "taxes": "tributos",
    "donate": "doar",
    "doacao": "doar",
    "gift": "presente",
    "mystats": "meustats",
    "statsrpg": "meustats",
    "evolucao": "evoluir",
    "prestige": "evoluir",
    "invest": "investir",
    "sell": "vender",
    "dice": "dados",
    "moeda": "coinflip",
    "serie": "streak",
    "claim": "reivindicar",
    "boyvoice": "speedup",
    "vozmenino": "speedup",
    "womenvoice": "speedup",
    "vozmulher": "speedup",
    "manvoice": "speedup",
    "vozhomem": "speedup",
    "childvoice": "speedup",
    "vozcrianca": "speedup",
    "vozeco": "speedup",
    "eco": "speedup",
    "slowvoice": "speedup",
    "vozlenta": "speedup",
    "audiolento": "speedup",
    "fastvoice": "speedup",
    "vozrapida": "speedup",
    "audiorapido": "speedup",
    "cavevoice": "speedup",
    "vozcaverna": "speedup",
    "bass": "speedup",
    "bass2": "speedup",
    "bass3": "speedup",
    "volumeboost": "speedup",
    "aumentarvolume": "speedup",
    "reverb": "speedup",
    "overdrive": "speedup",
    "equalizer": "speedup",
    "equalizar": "speedup",
    "reverse": "speedup",
    "audioreverso": "speedup",
    "pitch": "speedup",
    "flanger": "speedup",
    "grave": "speedup",
    "vozgrave": "speedup",
    "chorus": "speedup",
    "phaser": "speedup",
    "tremolo": "speedup",
    "vibrato": "speedup",
    "lowpass": "speedup",
    "fastvid": "videorapido",
    "videoslow": "videorapido",
    "slowvid": "videorapido",
    "reversevid": "videorapido",
    "videolento": "videorapido",
    "videoreverso": "videorapido",
    "videoloop": "videorapido",
    "videomudo": "videorapido",
    "videobw": "videorapido",
    "pretoebranco": "videorapido",
    "tomp3": "videorapido",
    "sepia": "videorapido",
    "espelhar": "videorapido",
    "rotacionar": "videorapido",
    "mirror": "videorapido",
    "rotate": "videorapido",
    "phi3": "phi",
    "qwen3": "qwen",
    "llama3": "llama",
    "baichuan2": "baichuan",
    "kimik2": "kimi",
    "rakutenai": "rocket",
    "ideia": "ideias",
    "explique": "explicar",
    "correcao": "corrigir",
    "resumirgrupo": "resumirchat",
    "resumirconversa": "resumirchat",
    "story": "historia",
    "gerarhistoria": "historia",
    "recomendacao": "recomendar",
    "recomendação": "recomendar",
    "suggest": "recomendar",
    "palavra": "wordle",
    "trivia": "quiz",
    "pergunta": "quiz",
    "hangman": "forca",
    "typing": "digitar",
    "digitacao": "digitar",
    "batalha": "batalhanaval",
    "naval": "batalhanaval",
    "adedonha": "stop",
    "duelo": "dueloquiz",
    "cacapalavra": "cacapalavras",
    "caca": "cacapalavras",
    "checkurl": "verificarurl",
    "urlsafe": "verificarurl",
    "linkseguro": "verificarurl",
    "tempo": "clima",
    "weather": "clima",
    "previsao": "clima",
    "fuso": "hora",
    "horario": "hora",
    "timezone": "hora",
    "niver": "aniversario",
    "birthday": "aniversario",
    "estatisticas": "groupstats",
    "statsgrupo": "groupstats",
    "translator": "tradutor",
    "dictionary": "dicionario",
    "rmsubdono": "remsubdono",
    "delsubdono": "remsubdono",
    "listsubdonos": "listasubdonos",
    "delsubbot": "removesubbot",
    "rmsubbot": "removesubbot",
    "listsubbots": "listarsubbots",
    "subbots": "listarsubbots",
    "reconnectsubbot": "conectarsubbot",
    "pairingcode": "gerarcodigo",
    "codigosubbot": "gerarcodigo",
    "cmdlimit": "cmdlimitar",
    "limitarcmd": "cmdlimitar",
    "cmdremovelimit": "cmddeslimitar",
    "rmcmdlimit": "cmddeslimitar",
    "cmdlimits": "cmdlimites",
    "listcmdlimites": "cmdlimites",
    "update": "atualizar",
    "atualizarbot": "atualizar",
    "restart": "reiniciar",
    "reboot": "reiniciar",
    "aluguelist": "listaralugueis",
    "listaluguel": "listaralugueis",
    "listaaluguel": "listaralugueis",
    "veralugueis": "listaraluguel",
    "listrentals": "listaraluguel",
    "deletaraluguel": "removeraluguel",
    "cancelaraluguel": "removeraluguel",
    "adddiasaluguel": "estenderaluguel",
    "extenderrental": "estenderaluguel",
    "statusaluguel": "infoaluguel",
    "detalhesaluguel": "infoaluguel",
    "gerarcodigobr": "gerarcod",
    "addautoresponse": "addauto",
    "addautomidia": "addautomedia",
    "addautoadmin": "addautoadm",
    "addautoadmmidia": "addautoadmidia",
    "listautoresponses": "listauto",
    "listautoadmin": "listautoadm",
    "delauto": "delautoresponse",
    "delautoadmin": "delautoadm",
    "autoresponses": "autorespostas",
    "addnopref": "addnoprefix",
    "listnoprefix": "listnopref",
    "delnopref": "delnoprefix",
    "adicionarcmd": "addcmd",
    "editcmd": "edcmd",
    "editcmdmidia": "edcmdmidia",
    "addcmdmedia": "addcmdmidia",
    "setbnmedia": "setmediabn",
    "listarcmd": "listcmd",
    "comandospersonalizados": "listcmd",
    "removercmd": "delcmd",
    "testarcmd": "testcmd",
    "tinyurl": "encurtalink",
    "gerarnick": "nick",
    "nickgenerator": "nick",
    "printsite": "ssweb",
    "imgpralink": "upload",
    "videopralink": "upload",
    "gerarlink": "upload",
    "checklink": "verificar",
    "scanlink": "verificar",
    "urlscan": "verificar",
    "worldtime": "horamundial",
    "fusohorario": "horamundial",
    "horariomundial": "horamundial",
    "tempo2": "clima2",
    "weather2": "clima2",
    "previsao2": "clima2",
    "mcplugins": "mcplugin",
    "ytmp3": "play",
    "spotifydl": "spotify",
    "playspotify": "play2",
    "soundcloud": "soundclouddl",
    "playsoundcloud": "play3",
    "ytmp4": "playvid",
    "lyrics": "letra",
    "tiktokaudio": "tiktok",
    "tiktokvideo": "tiktok",
    "tiktoks": "tiktok",
    "tiktoksearch": "tiktok",
    "ttk": "tiktok",
    "tkk": "tiktok",
    "fb": "facebook",
    "fbdl": "facebook",
    "facebookdl": "facebook",
    "igdl": "instagram",
    "ig": "instagram",
    "instavideo": "instagram",
    "igstory": "instagram",
    "googledrive": "gdrive",
    "drive": "gdrive",
    "gd": "gdrive",
    "mf": "mediafire",
    "twitterdl": "twitter",
    "twt": "twitter",
    "x": "twitter",
    "xdl": "twitter",
    "pesquisar": "google",
    "buscar": "google",
    "search": "buscar",
    "news": "noticias",
    "noticia": "noticias",
    "pin": "fixar",
    "zip-bot": "zipbot",
    "botzip": "zipbot",
    "bot-zip": "zipbot",
    "downloadbot": "zipbot",
    "download-bot": "zipbot",
    "git-bot": "gitbot",
    "github": "gitbot",
    "git-hub": "gitbot",
    "repo": "gitbot",
    "repositorio": "gitbot",
    "source": "gitbot",
    "sourcecode": "gitbot",
    "source-code": "gitbot",
    "helpcmd": "tutorial",
    "comousar": "tutorial",
    "help": "menu",
    "comandos": "menu",
    "commands": "menu",
    "menualterador": "alteradores",
    "menualteradores": "alteradores",
    "changersmenu": "alteradores",
    "changers": "alteradores",
    "aimenu": "menuia",
    "menuias": "menuia",
    "mlbb": "menumlbb",
    "mlbbmenu": "menumlbb",
    "tinder": "menutinder",
    "tindermenu": "menutinder",
    "menubrincadeira": "menubn",
    "menubrincadeiras": "menubn",
    "gamemenu": "menubn",
    "menudownload": "menudown",
    "menudownloads": "menudown",
    "downmenu": "menudown",
    "downloadmenu": "menudown",
    "menuferramentas": "ferramentas",
    "menuferramenta": "ferramentas",
    "toolsmenu": "ferramentas",
    "tools": "ferramentas",
    "menuadmin": "menuadm",
    "menuadmins": "menuadm",
    "admmenu": "menuadm",
    "menumemb": "menumembros",
    "menugeral": "menumembros",
    "membmenu": "menumembros",
    "membermenu": "menumembros",
    "setcmdmsg": "configcmdnotfound",
    "guia": "tutorial",
    "ajuda": "tutorial",
    "ownermenu": "menudono",
    "menusticker": "stickermenu",
    "menufig": "stickermenu",
    "antipvmsg": "antipvmessage",
    "inscrevertm2": "inscrevertm",
    "desinscrevertm": "desinscrever",
    "cancelartm": "desinscrever",
    "statustm2": "statustm",
    "botoff": "boton",
    "prefix": "prefixo",
    "numero-dono": "numerodono",
    "nome-dono": "nomedono",
    "botname": "nomebot",
    "nome-bot": "nomebot",
    "fotomenu": "videomenu",
    "mediamenu": "videomenu",
    "midiamenu": "videomenu",
    "menuaudio": "audiomenu",
    "setmenuaudio": "audiomenu",
    "lermaismenus": "lermais",
    "menulermais": "lermais",
    "fotoperfil": "fotobot",
    "setppbot": "fotobot",
    "perfilbot": "fotobot",
    "avatarbot": "fotobot",
    "ativarperso": "personalizargrupo",
    "setmenupic": "fotomenugrupo",
    "resetfotomenu": "removerfotomenu",
    "nomebotgrupo": "nomegrupo",
    "setbotname": "nomegrupo",
    "resetnome": "removernome",
    "personalizacao": "infoperso",
    "setbordatopo": "setborda",
    "settopborder": "setborda",
    "setbottomborder": "setbordafim",
    "setbordabaixo": "setbordafim",
    "setmiddleborder": "setbordameio",
    "setbordamiddle": "setbordameio",
    "setitemicon": "setitem",
    "seticoneitem": "setitem",
    "setseparatoricon": "setseparador",
    "seticoneseparador": "setseparador",
    "settitleicon": "settitulo",
    "seticonetitulo": "settitulo",
    "setcabecalho": "setheader",
    "setheadermenu": "setheader",
    "resetarmenu": "resetdesign",
    "resetdesignmenu": "resetdesign",
    "verdesign": "designmenu",
    "configmenu": "designmenu",
    "listgp": "listagp",
    "unbangp": "bangp",
    "desbangp": "bangp",
    "addvip": "addpremium",
    "delvip": "delpremium",
    "rmpremium": "delpremium",
    "rmvip": "delpremium",
    "addvipgp": "addpremiumgp",
    "delvipgp": "delpremiumgp",
    "rmpremiumgp": "delpremiumgp",
    "rmvipgp": "delpremiumgp",
    "listavip": "listapremium",
    "premiumlist": "listapremium",
    "listpremium": "listapremium",
    "listprem": "listapremium",
    "vip": "menuvip",
    "vipmenu": "menuvip",
    "vipinfo": "infovip",
    "addvipcommand": "addcmdvip",
    "adicionarcmdvip": "addcmdvip",
    "removevipcommand": "removecmdvip",
    "rmcmdvip": "removecmdvip",
    "delcmdvip": "removecmdvip",
    "listvipcommands": "listcmdvip",
    "comandosvip": "listcmdvip",
    "ativarcmdvip": "togglecmdvip",
    "desativarcmdvip": "togglecmdvip",
    "vipstats": "statsvip",
    "estatisticasvip": "statsvip",
    "addindicar": "addindicacao",
    "addindica": "addindicacao",
    "topindicacao": "topindica",
    "rankindicacao": "topindica",
    "rankindicacoes": "topindica",
    "rmindicacao": "delindicacao",
    "removerindicacao": "delindicacao",
    "open": "rvisu",
    "revelar": "rvisu",
    "preservarcontador": "mantercontador",
    "rankativo": "rankativos",
    "rankinativo": "rankinativos",
    "totalcomando": "totalcmd",
    "infobot": "statusbot",
    "botinfo": "statusbot",
    "limparhist": "iaclear",
    "topcmds": "topcmd",
    "comandosmaisusados": "topcmd",
    "comandoinfo": "cmdinfo",
    "dadosgp": "statusgp",
    "repairdb": "diagnosticrpg",
    "fixdb": "diagnosticrpg",
    "rmbg": "sbg",
    "sfundo": "sbg",
    "st": "sticker",
    "stk": "sticker",
    "s": "sticker",
    "stk2": "st2",
    "sticker2": "st2",
    "s2": "st2",
    "randomsticker": "figualeatoria",
    "renomear": "rename",
    "mudarpack": "rename",
    "stickerpack": "figurinhas",
    "packfig": "figurinhas",
    "deletar": "del",
    "delete": "del",
    "d": "del",
    "blocklist": "listblocksgp",
    "banir": "ban",
    "b": "ban",
    "kick": "ban",
    "banir2": "ban2",
    "banfake": "bam",
    "editarbam": "setbammsg",
    "verbam": "verbammsg",
    "resetarbam": "resetbammsg",
    "linkgroup": "linkgp",
    "pendentes": "solicitacoes",
    "requests": "solicitacoes",
    "aceitar": "aprovar",
    "approve": "aprovar",
    "recusarsolicitacao": "recusarsolic",
    "reject": "recusarsolic",
    "autoaprovar": "autoaceitarsolic",
    "autoacceptr": "autoaceitarsolic",
    "captcha": "captchasolic",
    "captcharequests": "captchasolic",
    "promote": "promover",
    "demote": "rebaixar",
    "nomegp": "setname",
    "mudarnome": "setname",
    "alterarnome": "setname",
    "renomeargrupo": "setname",
    "setdesc": "descgrupo",
    "mudardesc": "descgrupo",
    "alterardesc": "descgrupo",
    "descricao": "descgrupo",
    "fotogrupo": "setfoto",
    "mudarfoto": "setfoto",
    "alterarfoto": "setfoto",
    "fotogp": "setfoto",
    "mark": "marcar",
    "gp": "grupo",
    "group": "grupo",
    "abrirgp": "opengp",
    "fechargp": "closegp",
    "lista": "list",
    "remover": "del",
    "ativar": "on",
    "desativar": "off",
    "totag": "hidetag",
    "cita": "hidetag",
    "divulgar": "div",
    "antibotao": "antibtn",
    "autodown": "autodl",
    "modobrincadeiras": "modobrincadeira",
    "modobn": "modobrincadeira",
    "gamemode": "modobrincadeira",
    "bv": "bemvindo",
    "boasvindas": "bemvindo",
    "welcome": "bemvindo",
    "welcomeimg": "fotobv",
    "fotosaida": "fotosaiu",
    "imgsaiu": "fotosaiu",
    "exitimg": "fotosaiu",
    "clean": "limpar",
    "protecaomarcar": "antibanmarcar",
    "rmfotobv": "removerfotobv",
    "delfotobv": "removerfotobv",
    "rmwelcomeimg": "removerfotobv",
    "rmfotosaiu": "removerfotosaiu",
    "delfotosaiu": "removerfotosaiu",
    "rmexitimg": "removerfotosaiu",
    "configsaida": "legendasaiu",
    "textsaiu": "legendasaiu",
    "exitmsg": "legendasaiu",
    "exit": "saida",
    "partnerships": "parcerias",
    "addpartnership": "addparceria",
    "delpartnership": "delparceria",
    "blacklist": "addblacklist",
    "unblacklist": "delblacklist",
    "advertir": "adv",
    "warning": "adv",
    "removeradv": "rmadv",
    "unwarning": "rmadv",
    "warninglist": "listadv",
    "ticketsuporte": "suporte",
    "suporteticket": "suporte",
    "ticket": "suporte",
    "aceitarticket": "ticketaceitar",
    "suporteaceitar": "ticketaceitar",
    "ticket.aceitar": "ticketaceitar",
    "onlyadm": "soadm",
    "soadmin": "soadm",
    "litemode": "modolite",
    "antilinkch": "antilinkcanal",
    "autoresposta": "autorepo",
    "assistent": "assistente",
    "textbv": "legendabv",
    "welcomemsg": "legendabv",
    "mutar": "mute",
    "desmutar": "desmute",
    "unmute": "desmute",
    "mutar2": "mute2",
    "desmutar2": "desmute2",
    "unmute2": "desmute2",
    "ttt": "jogodavelha",
    "tictactoe": "jogodavelha",
    "c4": "connect4",
    "ligue4": "connect4",
    "create": "criar",
    "join": "entrar",
    "start": "iniciar",
    "jogar": "play",
    "draw": "comprar",
    "hand": "mao",
    "cartas": "mao",
    "leave": "sair",
    "parar": "cancelar",
    "cancel": "cancelar",
    "memory": "memoria",
    "achievementsbn": "conquistasbn",
    "medalhasbn": "conquistasbn",
    "box": "caixa",
    "giftbn": "presentebn",
    "inventory": "inventario",
    "reputacaobn": "repbn",
    "rankrep": "toprep",
    "report": "denunciar",
    "reports": "denuncias",
    "gerarqrbn": "qrcodebn",
    "readqr": "lerqr",
    "scanqr": "lerqr",
    "note": "nota",
    "criar": "add",
    "view": "ver",
    "notes": "notas",
    "calcular": "calc",
    "calculadora": "calc",
    "cutaudio": "cortaraudio",
    "speed": "velocidade",
    "reversebn": "reversobn",
    "bassboostbn": "bassbn",
    "normalize": "normalizar",
    "cortarvid": "cortarvideo",
    "cutvideo": "cortarvideo",
    "signo": "horoscopo",
    "debate": "debater",
    "historiainterativa": "aventura",
    "storyinteractive": "aventura",
    "choice": "escolha",
    "quit": "sair",
    "antitóxico": "antitoxic",
    "antiword": "antipalavra",
    "namorar": "namoro",
    "casar": "casamento",
    "couples": "casais",
    "listacasais": "casais",
    "divorcio": "divorciar",
    "terminar": "divorciar",
    "termino": "divorciar",
    "terminarelacionamento": "divorciar",
    "traicao": "trair",
    "historicotraicoes": "historicotraicao",
    "historicodetraicao": "historicotraicao",
    "admin": "admins",
    "adm": "admins",
    "adms": "admins",
    "meuniveis": "perfilbn",
    "versiculo": "conselhobiblico",
    "biblia": "conselhobiblico",
    "cantadas": "cantada",
    "piadas": "piada",
    "enigma": "charada",
    "motivacao": "motivacional",
    "frasemotivacional": "motivacional",
    "elogiar": "elogio",
    "pensamento": "reflexao",
    "fatocurioso": "fato",
    "curiosidade": "fato",
    "suruba": "surubao",
    "gay": "burro",
    "inteligente": "burro",
    "otaku": "burro",
    "fiel": "burro",
    "infiel": "burro",
    "corno": "burro",
    "gado": "burro",
    "gostoso": "burro",
    "feio": "burro",
    "rico": "burro",
    "pobre": "burro",
    "pirocudo": "burro",
    "pirokudo": "burro",
    "nazista": "burro",
    "ladrao": "burro",
    "safado": "burro",
    "vesgo": "burro",
    "bebado": "burro",
    "machista": "burro",
    "homofobico": "burro",
    "racista": "burro",
    "chato": "burro",
    "sortudo": "burro",
    "azarado": "burro",
    "forte": "burro",
    "fraco": "burro",
    "pegador": "burro",
    "otario": "burro",
    "macho": "burro",
    "bobo": "burro",
    "nerd": "burro",
    "preguicoso": "burro",
    "trabalhador": "burro",
    "brabo": "burro",
    "lindo": "burro",
    "malandro": "burro",
    "simpatico": "burro",
    "engracado": "burro",
    "charmoso": "burro",
    "misterioso": "burro",
    "carinhoso": "burro",
    "desumilde": "burro",
    "humilde": "burro",
    "ciumento": "burro",
    "corajoso": "burro",
    "covarde": "burro",
    "esperto": "burro",
    "talarico": "burro",
    "chorao": "burro",
    "brincalhao": "burro",
    "bolsonarista": "burro",
    "petista": "burro",
    "comunista": "burro",
    "lulista": "burro",
    "traidor": "burro",
    "bandido": "burro",
    "cachorro": "burro",
    "vagabundo": "burro",
    "pilantra": "burro",
    "mito": "burro",
    "padrao": "burro",
    "comedia": "burro",
    "psicopata": "burro",
    "fortao": "burro",
    "magrelo": "burro",
    "bombado": "burro",
    "chefe": "burro",
    "presidente": "burro",
    "rei": "burro",
    "patrao": "burro",
    "playboy": "burro",
    "zueiro": "burro",
    "gamer": "burro",
    "programador": "burro",
    "visionario": "burro",
    "billionario": "burro",
    "poderoso": "burro",
    "vencedor": "burro",
    "senhor": "burro",
    "fofoqueiro": "burro",
    "dorminhoco": "burro",
    "comilao": "burro",
    "sedentario": "burro",
    "atleta": "burro",
    "estudioso": "burro",
    "romantico": "burro",
    "extrovertido": "burro",
    "introvertido": "burro",
    "calmo": "burro",
    "nervoso": "burro",
    "organizado": "burro",
    "bagunceiro": "burro",
    "economico": "burro",
    "gastador": "burro",
    "saudavel": "burro",
    "doente": "burro",
    "supersticioso": "burro",
    "cetico": "burro",
    "religioso": "burro",
    "ateu": "burro",
    "tradicional": "burro",
    "moderno": "burro",
    "conservador": "burro",
    "liberal": "burro",
    "patriotico": "burro",
    "cosmopolita": "burro",
    "rural": "burro",
    "urbano": "burro",
    "aventureiro": "burro",
    "caseiro": "burro",
    "viajante": "burro",
    "local": "burro",
    "global": "burro",
    "tecnologico": "burro",
    "analogico": "burro",
    "digital": "burro",
    "offline": "burro",
    "online": "burro",
    "social": "burro",
    "antisocial": "burro",
    "popular": "burro",
    "solitario": "burro",
    "lider": "burro",
    "seguidor": "burro",
    "independente": "burro",
    "dependente": "burro",
    "criativo": "burro",
    "pratico": "burro",
    "sonhador": "burro",
    "realista": "burro",
    "otimista": "burro",
    "pessimista": "burro",
    "confiante": "burro",
    "inseguro": "burro",
    "maduro": "burro",
    "infantil": "burro",
    "serio": "burro",
    "sortudo2": "burro",
    "zueira": "burro",
    "viaja nte": "burro",
    "responsavel": "burro",
    "irresponsavel": "burro",
    "lesbica": "burra",
    "corna": "burra",
    "gostosa": "burra",
    "feia": "burra",
    "rica": "burra",
    "bucetuda": "burra",
    "ladra": "burra",
    "safada": "burra",
    "vesga": "burra",
    "bebada": "burra",
    "homofobica": "burra",
    "chata": "burra",
    "sortuda": "burra",
    "azarada": "burra",
    "fraca": "burra",
    "pegadora": "burra",
    "otaria": "burra",
    "boba": "burra",
    "preguicosa": "burra",
    "trabalhadora": "burra",
    "braba": "burra",
    "linda": "burra",
    "malandra": "burra",
    "simpatica": "burra",
    "engracada": "burra",
    "charmosa": "burra",
    "misteriosa": "burra",
    "carinhosa": "burra",
    "ciumenta": "burra",
    "corajosa": "burra",
    "esperta": "burra",
    "talarica": "burra",
    "chorona": "burra",
    "brincalhona": "burra",
    "traidora": "burra",
    "bandida": "burra",
    "cachorra": "burra",
    "vagabunda": "burra",
    "fortona": "burra",
    "magrela": "burra",
    "bombada": "burra",
    "presidenta": "burra",
    "rainha": "burra",
    "patroa": "burra",
    "programadora": "burra",
    "visionaria": "burra",
    "bilionaria": "burra",
    "poderosa": "burra",
    "vencedora": "burra",
    "senhora": "burra",
    "fofoqueira": "burra",
    "dorminhoca": "burra",
    "comilona": "burra",
    "sedentaria": "burra",
    "estudiosa": "burra",
    "romantica": "burra",
    "extrovertida": "burra",
    "introvertida": "burra",
    "calma": "burra",
    "nervosa": "burra",
    "organizada": "burra",
    "bagunceira": "burra",
    "economica": "burra",
    "gastadora": "burra",
    "supersticiosa": "burra",
    "cetica": "burra",
    "religiosa": "burra",
    "ateia": "burra",
    "moderna": "burra",
    "conservadora": "burra",
    "patriotica": "burra",
    "urbana": "burra",
    "aventureira": "burra",
    "caseira": "burra",
    "tecnologica": "burra",
    "analogica": "burra",
    "solitaria": "burra",
    "seguidora": "burra",
    "criativa": "burra",
    "pratica": "burra",
    "sonhadora": "burra",
    "insegura": "burra",
    "madura": "burra",
    "seria": "burra",
    "rankburro": "rankgay",
    "rankinteligente": "rankgay",
    "rankotaku": "rankgay",
    "rankfiel": "rankgay",
    "rankinfiel": "rankgay",
    "rankcorno": "rankgay",
    "rankgado": "rankgay",
    "rankgostoso": "rankgay",
    "rankrico": "rankgay",
    "rankpobre": "rankgay",
    "rankforte": "rankgay",
    "rankpegador": "rankgay",
    "rankmacho": "rankgay",
    "ranknerd": "rankgay",
    "ranktrabalhador": "rankgay",
    "rankbrabo": "rankgay",
    "ranklindo": "rankgay",
    "rankmalandro": "rankgay",
    "rankengracado": "rankgay",
    "rankcharmoso": "rankgay",
    "rankvisionario": "rankgay",
    "rankpoderoso": "rankgay",
    "rankvencedor": "rankgay",
    "rankgays": "rankgay",
    "rankburros": "rankgay",
    "rankinteligentes": "rankgay",
    "rankotakus": "rankgay",
    "rankfiels": "rankgay",
    "rankinfieis": "rankgay",
    "rankcornos": "rankgay",
    "rankgados": "rankgay",
    "rankgostosos": "rankgay",
    "rankricos": "rankgay",
    "rankpobres": "rankgay",
    "rankfortes": "rankgay",
    "rankpegadores": "rankgay",
    "rankmachos": "rankgay",
    "ranknerds": "rankgay",
    "ranktrabalhadores": "rankgay",
    "rankbrabos": "rankgay",
    "ranklindos": "rankgay",
    "rankmalandros": "rankgay",
    "rankengracados": "rankgay",
    "rankcharmosos": "rankgay",
    "rankvisionarios": "rankgay",
    "rankpoderosos": "rankgay",
    "rankvencedores": "rankgay",
    "rankburra": "ranklesbica",
    "rankcorna": "ranklesbica",
    "rankgada": "ranklesbica",
    "rankgostosa": "ranklesbica",
    "rankrica": "ranklesbica",
    "rankpegadora": "ranklesbica",
    "ranktrabalhadora": "ranklesbica",
    "rankbraba": "ranklesbica",
    "ranklinda": "ranklesbica",
    "rankmalandra": "ranklesbica",
    "rankengracada": "ranklesbica",
    "rankcharmosa": "ranklesbica",
    "rankvisionaria": "ranklesbica",
    "rankpoderosa": "ranklesbica",
    "rankvencedora": "ranklesbica",
    "ranklesbicas": "ranklesbica",
    "rankburras": "ranklesbica",
    "rankcornas": "ranklesbica",
    "rankgads": "ranklesbica",
    "rankgostosas": "ranklesbica",
    "rankricas": "ranklesbica",
    "rankpegadoras": "ranklesbica",
    "ranktrabalhadoras": "ranklesbica",
    "rankbrabas": "ranklesbica",
    "ranklindas": "ranklesbica",
    "rankmalandras": "ranklesbica",
    "rankengracadas": "ranklesbica",
    "rankcharmosas": "ranklesbica",
    "rankvisionarias": "ranklesbica",
    "rankpoderosas": "ranklesbica",
    "rankvencedoras": "ranklesbica",
    "chutar": "chute",
    "tapa": "chute",
    "soco": "chute",
    "socar": "chute",
    "beijo": "chute",
    "beijar": "chute",
    "beijob": "chute",
    "beijarb": "chute",
    "abraco": "chute",
    "abracar": "chute",
    "mata": "chute",
    "matar": "chute",
    "tapar": "chute",
    "goza": "chute",
    "gozar": "chute",
    "mamar": "chute",
    "mamada": "chute",
    "cafune": "chute",
    "morder": "chute",
    "mordida": "chute",
    "lamber": "chute",
    "lambida": "chute",
    "explodir": "chute",
    "sexo": "chute",
    "addrule": "addregra",
    "delrule": "delregra",
    "modlist": "listmods",
    "addmodcmd": "grantmodcmd",
    "delmodcmd": "revokemodcmd",
    "wl.add": "wladd",
    "addwhitelist": "wladd",
    "wlremove": "wl.remove",
    "removewhitelist": "wl.remove",
    "wllist": "wl.lista",
    "listawhitelist": "wl.lista",
    "whitelistlista": "wl.lista",
    "debugcache": "cachedebug",
    "horariopagante": "horarios",
    "sinais": "horarios"
};
````

## start/dados/src/utils/userContextDB.js

[start/dados/src/utils/userContextDB.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/userContextDB.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const DB_PATH = path.join(__dirname, '../../database/userContext.json');
````

````javascript
const userContextDB = new UserContextDB();
````

## start/dados/src/utils/vipCommandsManager.js

[start/dados/src/utils/vipCommandsManager.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/vipCommandsManager.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const VIP_COMMANDS_FILE = path.join(__dirname, '../../database/dono/vipCommands.json');
````

## start/dados/src/menus/alteradores.js

[start/dados/src/menus/alteradores.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/alteradores.js:1>)


## start/dados/src/menus/ferramentas.js

[start/dados/src/menus/ferramentas.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/ferramentas.js:1>)


## start/dados/src/menus/index.js

[start/dados/src/menus/index.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/index.js:1>)

````javascript
const __filename = fileURLToPath(import.meta.url);
````

````javascript
const __dirname = path.dirname(__filename);
````

````javascript
const menuModules = {
    menu: './menu.js',
    menuPrincipal: './menuPrincipal.js',
    menuAlterador: './alteradores.js',
    menudown: './menudown.js',
    menuadm: './menuadm.js',
    menubn: './menubn.js',
    menuDono: './menudono.js',
    menuMembros: './menumemb.js',
    menuFerramentas: './ferramentas.js',
    menuSticker: './menufig.js',
    menuIa: './menuia.js',
    menutinder: './menutinder.js',
    menumlbb: './menumlbb.js',
    menuTopCmd: './topcmd.js',
    menuRPG: './menurpg.js',
    menuPokemon: './menuPokemon.js',
    menuEntretenimento: './menuEntretenimento.js',
    menuVIP: './menuvip.js',
    menuQuiz: './menuQuiz.js',
    menuQuizDono: './menuQuizDono.js'
};
````

````javascript
let menusPromise;
````

````javascript
const menus = await loadMenus();
````

## start/dados/src/menus/menu.js

[start/dados/src/menus/menu.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menu.js:1>)


## start/dados/src/menus/menuadm.js

[start/dados/src/menus/menuadm.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuadm.js:1>)


## start/dados/src/menus/menubn.js

[start/dados/src/menus/menubn.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menubn.js:1>)


## start/dados/src/menus/menubrawl.js

[start/dados/src/menus/menubrawl.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menubrawl.js:1>)


## start/dados/src/menus/menubuscas.js

[start/dados/src/menus/menubuscas.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menubuscas.js:1>)


## start/dados/src/menus/menuButtons.js

[start/dados/src/menus/menuButtons.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuButtons.js:1>)


## start/dados/src/menus/menudono.js

[start/dados/src/menus/menudono.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menudono.js:1>)


## start/dados/src/menus/menudown.js

[start/dados/src/menus/menudown.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menudown.js:1>)


## start/dados/src/menus/menuEntretenimento.js

[start/dados/src/menus/menuEntretenimento.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuEntretenimento.js:1>)


## start/dados/src/menus/menufig.js

[start/dados/src/menus/menufig.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menufig.js:1>)


## start/dados/src/menus/menugold.js

[start/dados/src/menus/menugold.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menugold.js:1>)


## start/dados/src/menus/menuia.js

[start/dados/src/menus/menuia.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuia.js:1>)


## start/dados/src/menus/menumemb.js

[start/dados/src/menus/menumemb.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menumemb.js:1>)


## start/dados/src/menus/menumlbb.js

[start/dados/src/menus/menumlbb.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menumlbb.js:1>)


## start/dados/src/menus/menuPokemon.js

[start/dados/src/menus/menuPokemon.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuPokemon.js:1>)


## start/dados/src/menus/menuPrincipal.js

[start/dados/src/menus/menuPrincipal.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuPrincipal.js:1>)


## start/dados/src/menus/menuQuiz.js

[start/dados/src/menus/menuQuiz.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuQuiz.js:1>)


## start/dados/src/menus/menuQuizDono.js

[start/dados/src/menus/menuQuizDono.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuQuizDono.js:1>)


## start/dados/src/menus/menurpg.js

[start/dados/src/menus/menurpg.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menurpg.js:1>)


## start/dados/src/menus/menutinder.js

[start/dados/src/menus/menutinder.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menutinder.js:1>)


## start/dados/src/menus/menuvip.js

[start/dados/src/menus/menuvip.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/menuvip.js:1>)


## start/dados/src/menus/topcmd.js

[start/dados/src/menus/topcmd.js:1](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/menus/topcmd.js:1>)

