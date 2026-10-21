import { createCanvas, loadImage } from 'canvas';
import { cacheItemImage, cacheHeroImage, normalizarNomeHeroi } from './mlbb_scraper.js';
import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';
import { normalizeUserId, buildUserId } from '../utils/helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carrega a configuração para obter a apikey
const configPath = path.join(__dirname, '../config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

const dbPath = path.join(__dirname, '../../database/mlbb.json');
const heroesPath = path.join(__dirname, '../../database/herois.json');
const comunidadesPath = path.join(__dirname, '../../database/mlbb_comunidades.json');
const draftPath = path.join(__dirname, '../../database/mlbb_draft.json');
const cacheDir = path.join(__dirname, '../../database/mlbb_cache');

// ============================================================================
// CONFIGURAÇÃO DA API MLBB STATS (ATUALIZADA)
// ============================================================================
const MLBB_API_BASE = 'https://openmlbb.fastapicloud.dev/api';
const MLBB_TOKEN = config.apikey; // Usa a chave configurada no config.json
const CACHE_TTL = 3 * 60 * 60 * 1000; // 3 horas em ms

// ============================================================================
// FUNÇÕES DE BANCO DE DADOS
// ============================================================================
function loadDb() {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify({ players: {}, teams: {}, meta: {} }, null, 2));
    }
    return JSON.parse(fs.readFileSync(dbPath));
}
function saveDb(data) { fs.writeFileSync(dbPath, JSON.stringify(data, null, 2)); }
function loadHeroes() {
    if (!fs.existsSync(heroesPath)) {
        fs.writeFileSync(heroesPath, JSON.stringify({}, null, 2));
    }
    return JSON.parse(fs.readFileSync(heroesPath));
}
function saveHeroes(data) { fs.writeFileSync(heroesPath, JSON.stringify(data, null, 2)); }
function loadComunidades() {
    if (!fs.existsSync(comunidadesPath)) {
        fs.writeFileSync(comunidadesPath, JSON.stringify({ comunidades: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(comunidadesPath));
}
function saveComunidades(data) { fs.writeFileSync(comunidadesPath, JSON.stringify(data, null, 2)); }
function loadDraft() {
    if (!fs.existsSync(draftPath)) {
        fs.writeFileSync(draftPath, JSON.stringify({ sessions: {} }, null, 2));
    }
    return JSON.parse(fs.readFileSync(draftPath));
}
function saveDraft(data) { fs.writeFileSync(draftPath, JSON.stringify(data, null, 2)); }
function ensureCacheDir() {
    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
}
function getCache(key) {
    ensureCacheDir();
    const cachePath = path.join(cacheDir, `${key}.json`);
    if (!fs.existsSync(cachePath)) return null;
    try {
        const cache = JSON.parse(fs.readFileSync(cachePath));
        if (Date.now() - cache.timestamp > CACHE_TTL) return null;
        return cache.data;
    } catch { return null; }
}
function setCache(key, data) {
    ensureCacheDir();
    const cachePath = path.join(cacheDir, `${key}.json`);
    fs.writeFileSync(cachePath, JSON.stringify({ timestamp: Date.now(), data }));
}

// ============================================================================
// CLIENTE HTTP PARA API (Suporte a Redirecionamento 307)
// ============================================================================
function fetchApi(url, timeout = 15000) {
    return new Promise((resolve, reject) => {
        const protocol = url.startsWith('https') ? https : http;
        const req = protocol.get(url, {
            headers: { 
                'User-Agent': 'Mozilla/5.0 MLBB-Bot/1.0', 
                'Accept': 'application/json',
                'Authorization': `Bearer ${MLBB_TOKEN}` // Adiciona o token de autorização
            }
        }, (res) => {
            // Suporte a redirecionamento (301, 302, 307, 308)
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                const redirectUrl = new URL(res.headers.location, url).toString();
                return fetchApi(redirectUrl, timeout).then(resolve).catch(reject);
            }
            
            if (res.statusCode !== 200) {
                return reject(new Error(`API retornou status ${res.statusCode}`));
            }

            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { reject(new Error('Resposta inválida da API (JSON mal formatado)')); }
            });
        });
        req.on('error', (err) => reject(new Error(`Erro de conexão: ${err.message}`)));
        req.setTimeout(timeout, () => { req.destroy(); reject(new Error('Timeout na API (Tempo esgotado)')); });
    });
}

// ============================================================================
// MAPA DE HERÓIS (ID -> Nome)
// ============================================================================
let heroIdMap = null;
async function getHeroIdMap() {
    if (heroIdMap) return heroIdMap;
    const cached = getCache('hero_id_map');
    if (cached) { heroIdMap = cached; return heroIdMap; }
    try {
        const map = {};
        const data = await fetchApi(`${MLBB_API_BASE}/heroes/?size=200`);
        for (const r of (data?.data?.records || [])) {
            const d = r?.data || {};
            if (d.hero_id && d?.hero?.data?.name) map[d.hero_id] = d.hero.data.name;
        }
        if (Object.keys(map).length > 0) {
            heroIdMap = map;
            setCache('hero_id_map', map);
        }
        return heroIdMap || {};
    } catch { return heroIdMap || {}; }
}

// ============================================================================
// MAPA DE EQUIPAMENTOS (ID -> Nome)
// ============================================================================
let equipmentMap = null;
async function getEquipmentMap() {
    if (equipmentMap) return equipmentMap;
    const cached = getCache('equipment_map');
    if (cached && Object.keys(cached).length >= 100) {
        equipmentMap = Object.fromEntries(
            Object.entries(cached).map(([id, name]) => [id, translateEquipmentName(name)])
        );
        return equipmentMap;
    }
    try {
        const size = 200;
        const map = {};
        let index = 1;
        let total = 0;

        do {
            const data = await fetchApi(`${MLBB_API_BASE}/academy/equipment/?size=${size}&index=${index}`);
            const records = data?.data?.records || [];
            total = data?.data?.total || records.length;
            for (const r of records) {
                const d = r?.data || {};
                if (d.equipid && d.equipname) map[d.equipid] = translateEquipmentName(d.equipname);
            }
            index += 1;
            if (!records.length) break;
        } while (Object.keys(map).length < total);

        if (Object.keys(map).length > 0) {
            equipmentMap = map;
            setCache('equipment_map', map);
        }
        return equipmentMap || {};
    } catch { return equipmentMap || {}; }
}

// ============================================================================

// ============================================================================
// GERADOR CANVAS DE BANNER DO HERÓI MLBB
// ============================================================================
async function gerarHeroCanvas(hero) {
    try {
        const width = 900;
        const height = 520;
        const canvas = createCanvas(width, height);
        const ctx = canvas.getContext('2d');

        // Fundo Gradiente Escuro Gamer
        const bgGradient = ctx.createLinearGradient(0, 0, width, height);
        bgGradient.addColorStop(0, '#0a0d18');
        bgGradient.addColorStop(0.5, '#121829');
        bgGradient.addColorStop(1, '#05070d');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);

        // Brilho do Topo
        ctx.fillStyle = 'rgba(59, 130, 246, 0.08)';
        ctx.beginPath();
        ctx.arc(800, 80, 200, 0, Math.PI * 2);
        ctx.fill();

        // Barra de Título
        const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
        headerGrad.addColorStop(0, '#1e1b4b');
        headerGrad.addColorStop(0.5, '#3b82f6');
        headerGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = headerGrad;
        ctx.fillRect(0, 0, width, 75);

        // Nome do Herói
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(`🎮 ${hero.name.toUpperCase()}`, 35, 48);

        // Função & Badge
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`⚔️ ${hero.role || 'Herói MLBB'}  •  🔥 ${hero.tier || 'TOP'} META`, 450, 48);

        // Box de Dados
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(30, 95, 840, 395, 16);
        ctx.fill();
        ctx.stroke();

        // Seção 1: Build
        ctx.fillStyle = '#60a5fa';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('🛠️ BUILD RECOMENDADA (MLBB.IO / MLBB.GG)', 55, 135);

        const buildItems = Array.isArray(hero.build) ? hero.build : [hero.build || 'Build Padrão'];
        for (let i = 0; i < Math.min(buildItems.length, 6); i++) {
            const item = buildItems[i];
            const x = 55 + (i % 3) * 265;
            const y = 175 + Math.floor(i / 3) * 45;
            
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(x, y - 24, 250, 34, 8);
            ctx.fill();
            ctx.stroke();

            // Desenhar ícone do item se existir no cache
            try {
                const itemImgPath = await cacheItemImage(item);
                if (itemImgPath && fs.existsSync(itemImgPath)) {
                    const itemImg = await loadImage(itemImgPath);
                    ctx.drawImage(itemImg, x + 6, y - 20, 26, 26);
                    ctx.fillStyle = '#f8fafc';
                    ctx.font = '15px sans-serif';
                    ctx.fillText(`${i+1}. ${item}`, x + 36, y - 2);
                } else {
                    ctx.fillStyle = '#f8fafc';
                    ctx.font = '15px sans-serif';
                    ctx.fillText(`${i+1}. ${item}`, x + 10, y - 2);
                }
            } catch (eItem) {
                ctx.fillStyle = '#f8fafc';
                ctx.font = '15px sans-serif';
                ctx.fillText(`${i+1}. ${item}`, x + 10, y - 2);
            }
        }

        // Seção 2: Emblemas
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('🛡️ SET DE EMBLEMAS', 55, 290);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '16px sans-serif';
        ctx.fillText(String(hero.emblem || 'Emblema Recomendado do Meta').substring(0, 75), 55, 320);

        // Seção 3: Counters
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('❌ COUNTERS & AMEAÇAS', 55, 375);

        ctx.fillStyle = '#fca5a5';
        ctx.font = '16px sans-serif';
        ctx.fillText(String(hero.counter || 'Counters do Meta').substring(0, 75), 55, 405);

        // Rodapé
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('⚡ Gameverse Bot • Mobile Legends Bang Bang', 290, 465);

        return canvas.toBuffer('image/png');
    } catch (e) {
        console.error('[MLBB-CANVAS] Erro ao gerar imagem:', e);
        return null;
    }
}

// FUNÇÕES DE BUSCA DA API
// ============================================================================
async function fetchHeroStats(heroName) {
    const key = `stats_${heroName.toLowerCase().replace(/\s+/g, '_')}`;
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/academy/heroes/${encodeURIComponent(heroName)}/stats/`);
        const result = data?.data?.records?.[0]?.data || null;
        if (result) setCache(key, result);
        return result;
    } catch { return null; }
}

async function fetchHeroCounters(heroName) {
    const key = `counters_${heroName.toLowerCase().replace(/\s+/g, '_')}`;
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/heroes/${encodeURIComponent(heroName)}/counters/`);
        const result = data?.data?.records?.[0]?.data || null;
        if (result) setCache(key, result);
        return result;
    } catch { return null; }
}

async function fetchHeroBuilds(heroName, lane = 'gold') {
    const key = `builds_${heroName.toLowerCase().replace(/\s+/g, '_')}_${lane}`;
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/academy/heroes/${encodeURIComponent(heroName)}/builds/?lane=${lane}`);
        const result = data?.data?.records?.[0]?.data || null;
        if (result) setCache(key, result);
        return result;
    } catch { return null; }
}

async function fetchHeroDetail(heroName) {
    const key = `detail_${heroName.toLowerCase().replace(/\s+/g, '_')}`;
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/heroes/${encodeURIComponent(heroName)}/`);
        const result = data?.data?.records?.[0]?.data || null;
        if (result) setCache(key, result);
        return result;
    } catch { return null; }
}

async function fetchHeroTimeline(heroName, lane = 'gold') {
    const key = `timeline_${heroName.toLowerCase().replace(/\s+/g, '_')}_${lane}`;
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/academy/heroes/${encodeURIComponent(heroName)}/win-rate/timeline/?lane=${lane}`);
        const result = data?.data?.records?.[0]?.data || null;
        if (result) setCache(key, result);
        return result;
    } catch { return null; }
}

async function fetchAllHeroesRank() {
    const key = 'all_heroes_rank';
    const cached = getCache(key);
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/heroes/rank/?size=200`);
        const result = (data?.data?.records || []).map(r => r?.data).filter(Boolean);
        if (result.length) setCache(key, result);
        return result;
    } catch { return []; }
}

// ============================================================================
// FUNÇÕES AUXILIARES
// ============================================================================
function normalizarNome(nome) {
    return nome.toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/['\s\-\.]/g, '').trim();
}

function encontrarHeroiLocal(nome) {
    const heroes = loadHeroes();
    const n = normalizarNome(nome);
    for (const [key, hero] of Object.entries(heroes)) {
        if (normalizarNome(key) === n || normalizarNome(hero.name || key) === n) return { key, hero };
    }
    for (const [key, hero] of Object.entries(heroes)) {
        if (normalizarNome(key).includes(n) || normalizarNome(hero.name || key).includes(n)) return { key, hero };
    }
    return null;
}

function calcularTier(winRate) {
    if (winRate >= 0.54) return 'SS';
    if (winRate >= 0.52) return 'S';
    if (winRate >= 0.50) return 'A';
    if (winRate >= 0.48) return 'B';
    if (winRate >= 0.46) return 'C';
    return 'D';
}

function calcularPowerSpike(timeline) {
    if (!timeline?.time_win_rate) return { early: 'Fraco', mid: 'Médio', late: 'Forte', earlyVal: '0.0', midVal: '0.0', lateVal: '0.0' };
    const times = timeline.time_win_rate;
    const early = times.find(t => t.time_max <= 12)?.win_rate || 0;
    const mid = times.find(t => t.time_min >= 12 && t.time_max <= 16)?.win_rate || 0;
    const late = times.find(t => t.time_min >= 18)?.win_rate || 0;
    const label = r => r >= 0.52 ? 'Forte' : r >= 0.47 ? 'Médio' : 'Fraco';
    return { early: label(early), mid: label(mid), late: label(late), earlyVal: (early*100).toFixed(1), midVal: (mid*100).toFixed(1), lateVal: (late*100).toFixed(1) };
}

function getLaneEmoji(lane) {
    const m = { 'gold': '🥇', 'exp': '⚔️', 'mid': '🔮', 'jungle': '🌿', 'roam': '🛡️' };
    return m[lane?.toLowerCase()?.replace(' lane','').trim()] || '🗺️';
}
function getRoleLabel(r) {
    const m = { 'Marksman': 'Atirador', 'Fighter': 'Lutador', 'Mage': 'Mago', 'Tank': 'Tanque', 'Assassin': 'Assassino', 'Support': 'Suporte' };
    return m[r] || r;
}
function getLaneLabel(l) {
    const m = { 'Gold Lane': 'Rota do Ouro', 'EXP Lane': 'Rota de EXP', 'Mid Lane': 'Rota do Meio', 'Jungle': 'Selva', 'Roam': 'Roam' };
    return m[l] || l;
}
function getSpecialtyLabel(s) {
    const m = { 'Finisher': 'Finalizador', 'Burst': 'Burst', 'Chase': 'Perseguição', 'Crowd Control': 'Controle de Multidão', 'Guard': 'Guarda', 'Damage': 'Dano', 'Support': 'Suporte', 'Poke': 'Poke', 'Regen': 'Regeneração', 'Push': 'Push', 'Initiator': 'Iniciador', 'Control': 'Controle', 'Charge': 'Carga', 'Mobility': 'Mobilidade' };
    return m[s] || s;
}
function getTierEmoji(t) {
    const m = { 'SS': '🔥', 'S': '⭐', 'A': '💪', 'B': '👍', 'C': '⚠️', 'D': '❌' };
    return m[t] || '❓';
}

function translateByMap(value, map = {}) {
    if (!value) return value;
    return map[value] || value;
}

function replaceAllText(text, replacements = []) {
    if (!text) return text;
    let result = String(text);
    for (const [from, to] of replacements) {
        result = result.replaceAll(from, to);
    }
    return result;
}

function translateEquipmentName(name) {
    const exactMap = {
        'Bud of Hope': 'Broto da Esperança',
        'Flower of Hope': 'Flor da Esperança',
        'Shimmering Lantern': 'Lanterna Cintilante',
        'Lantern of Hope': 'Lanterna da Esperança',
        'Demon Boots - Favor': 'Botas Demoníacas - Favor',
        'Demon Boots - Dire Hit': 'Botas Demoníacas - Golpe Direto',
        'Demon Boots - Conceal': 'Botas Demoníacas - Ocultação',
        'Demon Boots - Encourage': 'Botas Demoníacas - Incentivo',
        'Rapid Boots - Favor': 'Botas Rápidas - Favor',
        'Rapid Boots - Dire Hit': 'Botas Rápidas - Golpe Direto',
        'Rapid Boots- Conceal': 'Botas Rápidas - Ocultação',
        'Rapid Boots - Conceal': 'Botas Rápidas - Ocultação',
        'Rapid Boots - Encourage': 'Botas Rápidas - Incentivo',
        'Swift Boots - Dire Hit': 'Botas Velozes - Golpe Direto',
        'Swift Boots - Favor': 'Botas Velozes - Favor',
        'Swift Boots - Conceal': 'Botas Velozes - Ocultação',
        'Swift Boots - Encourage': 'Botas Velozes - Incentivo',
        'Arcane Boots - Dire Hit': 'Botas Arcanas - Golpe Direto',
        'Arcane Boots - Favor': 'Botas Arcanas - Favor',
        'Arcane Boots - Conceal': 'Botas Arcanas - Ocultação',
        'Courage Mask': 'Máscara da Coragem',
        'Windtalker': 'Falador dos Ventos',
        "Haas' Claws": 'Garras de Haas',
        "Berserker's Fury": 'Fúria do Berserker',
        'Blade of the Heptaseas': 'Lâmina dos Sete Mares',
        'Hunter Strike': 'Ataque do Caçador',
        'Malefic Gun': 'Arma Maléfica',
        'Genius Wand': 'Varinha Genial',
        'Sky Piercer': 'Perfurador do Céu',
        'Lightning Truncheon': 'Bastão Relâmpago',
        'Divine Glaive': 'Lâmina Divina',
        'Holy Crystal': 'Cristal Sagrado',
        'Concentrated Energy': 'Energia Concentrada',
        'Feather of Heaven': 'Pena do Céu',
        'War Axe': 'Machado de Guerra',
        'Blade of Despair': 'Lâmina do Desespero',
        'Malefic Roar': 'Rugido Maléfico',
        'Sea Halberd': 'Alabarda do Mar',
        'Corrosion Scythe': 'Foice da Corrosão',
        'Golden Staff': 'Cajado Dourado',
        'Demon Hunter Sword': 'Espada do Caçador de Demônios',
        'Starlium Scythe': 'Foice de Starlium'
    };
    const exact = translateByMap(name, exactMap);
    if (exact !== name) return exact;

    return replaceAllText(name, [
        ["Berserker's", 'do Berserker'],
        ["Haas'", 'de Haas'],
        ['Windtalker', 'Falador dos Ventos'],
        ['Sky', 'Céu'],
        ['Piercer', 'Perfurador'],
        ['Lightning', 'Relâmpago'],
        ['Divine', 'Divina'],
        ['Glaive', 'Glaive'],
        ['Blade', 'Lâmina'],
        ['Sword', 'Espada'],
        ['Wand', 'Varinha'],
        ['Crystal', 'Cristal'],
        ['Energy', 'Energia'],
        ['Feather', 'Pena'],
        ['Heaven', 'Céu'],
        ['War Axe', 'Machado de Guerra'],
        ['Axe', 'Machado'],
        ['Gun', 'Arma'],
        ['Roar', 'Rugido'],
        ['Sea', 'Mar'],
        ['Halberd', 'Alabarda'],
        ['Corrosion', 'Corrosão'],
        ['Scythe', 'Foice'],
        ['Golden', 'Dourado'],
        ['Hunter', 'Caçador'],
        ['Demon', 'Demônio'],
        ['Despair', 'Desespero'],
        ['Holy', 'Sagrado'],
        ['Concentrated', 'Concentrada'],
        ['Genius', 'Genial'],
        ['Malefic', 'Maléfico'],
        ['Claws', 'Garras'],
        ['Fury', 'Fúria'],
        ['Heptaseas', 'Sete Mares'],
        ['Force', 'Força'],
        ['Breastplate', 'Peitoral'],
        ['Queen', 'Rainha'],
        ['Clock', 'Relógio'],
        ['Destiny', 'Destino'],
        ['Time', 'Tempo'],
        ['Wings', 'Asas'],
        ['Lantern', 'Lanterna'],
        ['Glowing', 'Brilhante'],
        ['Necklace', 'Colar'],
        ['Durance', 'Duração'],
        ['Oracle', 'Oráculo'],
        ['Thunder', 'Trovão'],
        ['Belt', 'Cinturão'],
        ['Immortality', 'Imortalidade'],
        ['Antique', 'Antigo'],
        ['Cuirass', 'Couraça'],
        ['Athena', 'Athena'],
        ['Shield', 'Escudo'],
        ['Dominance', 'Domínio'],
        ['Ice', 'Gelo'],
        ['Radiant', 'Radiante'],
        ['Armor', 'Armadura'],
        ['Helmet', 'Capacete'],
        ['Boots', 'Botas']
    ]);
}

function translateSpellName(name) {
    const map = {
        'Flicker': 'Piscar',
        'Retribution': 'Retribuição',
        'Sprint': 'Sprint',
        'Inspire': 'Inspirar',
        'Aegis': 'Égide',
        'Purify': 'Purificar',
        'Flameshot': 'Tiro Flamejante',
        'Arrival': 'Chegada',
        'Vengeance': 'Vingança',
        'Execute': 'Executar',
        'Petrify': 'Petrificar',
        'Revitalize': 'Revitalizar'
    };
    return translateByMap(name, map);
}

function translateEmblemName(name) {
    const map = {
        'Assassin': 'Assassino',
        'Mage': 'Mago',
        'Fighter': 'Lutador',
        'Tank': 'Tanque',
        'Support': 'Suporte',
        'Marksman': 'Atirador',
        'Common': 'Comum'
    };
    return translateByMap(name, map);
}

function translateEmblemAttributes(text) {
    return replaceAllText(text, [
        ['Adaptive Penetration', 'Penetração Adaptativa'],
        ['Adaptive Attack', 'Ataque Adaptativo'],
        ['Movement Speed', 'Velocidade de Movimento'],
        ['Physical & Magic Defense', 'Defesa Física e Mágica'],
        ['Physical Attack', 'Ataque Físico'],
        ['Magic Power', 'Poder Mágico'],
        ['Cooldown Reduction', 'Redução de Recarga'],
        ['Hybrid Lifesteal', 'Roubo de Vida Híbrido'],
        ['Extra Attack Speed', 'Velocidade de Ataque Extra'],
        ['Attack Speed', 'Velocidade de Ataque'],
        ['Lifesteal', 'Roubo de Vida'],
        ['Spell Vamp', 'Vampirismo de Habilidade'],
        ['Crit Chance', 'Chance Crítica'],
        ['Crit Damage', 'Dano Crítico'],
        ['Physical Defense', 'Defesa Física'],
        ['Magic Defense', 'Defesa Mágica'],
        ['HP', 'HP']
    ]);
}

// ============================================================================
// PERFIL
// ============================================================================
async function mlbbPerfil(nazu, info, sender, args, config = {}) {
    let alvo = sender;
    let targetFound = false;
    const quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant;
    if (quotedParticipant) { alvo = quotedParticipant; targetFound = true; }
    if (!targetFound) {
        const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid;
        if (mentioned?.length > 0) { alvo = mentioned[0]; targetFound = true; }
    }
    if (!targetFound && args[0]) {
        const n = args[0].replace(/[^\d]/g, '');
        if (n.length >= 10) { alvo = buildUserId(n, config); targetFound = true; }
    }
    alvo = await normalizeUserId(nazu, alvo);
    const db = loadDb();
    const player = db.players[alvo];
    if (!player) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: alvo === sender ? "❌ Você não possui um perfil MLBB registrado. Use `!mlbbregistrar ID SERVIDOR`." : "❌ Este usuário não possui um perfil MLBB registrado."
        }, { quoted: info });
    }
    const wr = player.win_rate_matches ? ((player.win_rate_wins / player.win_rate_matches) * 100).toFixed(2) + '%' : 'N/A';
    const text = `🎮 *Perfil MLBB — ${player.nickname || 'Desconhecido'}*\n\n` +
        `🆔 *ID do Jogo:* ${player.mlbb_id} (Servidor: ${player.server})\n` +
        `🏆 *Rank Atual:* ${player.rank || 'Não definido'}\n` +
        `🦸 *Herói Favorito:* ${player.favorite_hero || 'Não definido'}\n` +
        `🛣️ *Função Favorita:* ${player.favorite_role || 'Não definida'}\n` +
        `📊 *Taxa de Vitória:* ${wr} (${player.win_rate_wins || 0}V / ${player.win_rate_matches || 0} partidas)\n` +
        `${player.team_id ? `🛡️ *Time:* ${db.teams[player.team_id]?.name || 'Desconhecido'}\n` : ''}` +
        `\n_Use !mlbbeditar para atualizar seu perfil_`;
    return nazu.sendMessage(info.key.remoteJid, { text, mentions: [alvo] }, { quoted: info });
}

async function mlbbExcluirPerfil(nazu, info, sender) {
    const db = loadDb();
    if (!db.players[sender]) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB registrado." }, { quoted: info });
    delete db.players[sender];
    saveDb(db);
    return nazu.sendMessage(info.key.remoteJid, { text: "✅ Perfil MLBB excluído com sucesso." }, { quoted: info });
}

async function mlbbRegistrar(nazu, info, sender, args) {
    if (args.length < 2) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbregistrar [ID] [SERVIDOR]`\n*Exemplo:* `!mlbbregistrar 123456789 2001`" }, { quoted: info });
    const db = loadDb();
    if (db.players[sender]) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já possui um perfil. Use `!mlbbeditar` para modificar." }, { quoted: info });
    db.players[sender] = { id: sender, mlbb_id: args[0], server: args[1], nickname: args[2] || (info.pushname || 'Jogador'), rank: 'Warrior', favorite_hero: '', favorite_role: '', win_rate_matches: 0, win_rate_wins: 0, team_id: null, registered_at: Date.now() };
    saveDb(db);
    return nazu.sendMessage(info.key.remoteJid, { text: `✅ Perfil MLBB registrado!\n\n🆔 *ID:* ${args[0]}\n🌐 *Servidor:* ${args[1]}\n\nUse *!mlbbeditar* para completar seu perfil.` }, { quoted: info });
}

async function mlbbEditar(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    if (!player) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB. Use `!mlbbregistrar`." }, { quoted: info });
    if (args.length < 2) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbeditar [campo] [valor]`\n\n*Campos:* nickname, rank, heroi, funcao, id, servidor\n\n*Exemplo:* `!mlbbeditar rank Mythic`" }, { quoted: info });
    const campos = { 'nickname': 'nickname', 'nick': 'nickname', 'rank': 'rank', 'heroi': 'favorite_hero', 'hero': 'favorite_hero', 'funcao': 'favorite_role', 'role': 'favorite_role', 'id': 'mlbb_id', 'servidor': 'server' };
    const campo = campos[args[0].toLowerCase()];
    if (!campo) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Campo inválido. Use: nickname, rank, heroi, funcao, id ou servidor." }, { quoted: info });
    player[campo] = args.slice(1).join(' ');
    saveDb(db);
    return nazu.sendMessage(info.key.remoteJid, { text: `✅ *${campo}* atualizado para: *${player[campo]}*` }, { quoted: info });
}

// ============================================================================
// HERÓI — DADOS COMPLETOS DA API
// ============================================================================
async function mlbbHeroi(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbheroi Wanwan`" }, { quoted: info });

    const local = encontrarHeroiLocal(heroName);
    if (local?.hero) {
        return mlbbHeroiLocal(nazu, info, local.hero);
    }
    return nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.\n\n💡 Verifique o nome e tente novamente.` }, { quoted: info });
}

async function mlbbHeroiLocal(nazu, info, hero) {
    const buildList = Array.isArray(hero.build) ? hero.build.map((item, i) => `  ${i+1}️⃣ ${item}`).join('\n') : hero.build;
    const text = `🎮 *${hero.name.toUpperCase()}* — GUIA DE HERÓI MLBB\n${'─'.repeat(32)}\n\n` +
        `⚔️ *Função:* ${hero.role || 'Herói MLBB'}\n` +
        `🔥 *Tier no Meta:* ${hero.tier || 'S'}\n\n` +
        `🛠️ *Build Recomendada:*\n${buildList}\n\n` +
        `🛡️ *Set de Emblema:*\n${hero.emblem || 'N/A'}\n\n` +
        `❌ *Counters & Ameaças:*\n${hero.counter || 'N/A'}\n\n` +
        `💡 *Dicas de Jogo:*\n${hero.dicas || 'Sem dicas disponíveis'}\n\n` +
        `💥 *Combo Recomendado:*\n${hero.combo || 'Sem combo disponível'}`;

    try {
        const imageBuffer = await gerarHeroCanvas(hero);
        if (imageBuffer) {
            return nazu.sendMessage(info.key.remoteJid, {
                image: imageBuffer,
                caption: text
            }, { quoted: info });
        }
    } catch (imgErr) {
        console.error('[MLBB] Erro ao enviar imagem do herói:', imgErr);
    }

    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

// ============================================================================
// BUILD
// ============================================================================
async function mlbbBuild(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbbuild Layla`" }, { quoted: info });

    await nazu.sendMessage(info.key.remoteJid, { text: `🔍 Buscando build de *${heroName}*...` }, { quoted: info });

    try {
        const lanes = ['gold', 'exp', 'mid', 'jungle', 'roam'];
        let buildsData = null;
        let laneUsada = 'gold';
        for (const lane of lanes) {
            const data = await fetchHeroBuilds(heroName, lane);
            if (data?.build?.length > 0) { buildsData = data; laneUsada = lane; break; }
        }

        if (!buildsData?.build?.length) {
            const local = encontrarHeroiLocal(heroName);
            if (local?.hero?.build) {
                const h = local.hero;
                return nazu.sendMessage(info.key.remoteJid, {
                    text: `🛠️ *Build de ${h.name}* (dados locais)\n\n` + (Array.isArray(h.build) ? h.build.map((item, i) => `${i+1}️⃣ ${item}`).join('\n') : h.build)
                }, { quoted: info });
            }
            return nazu.sendMessage(info.key.remoteJid, { text: `❌ Build não encontrada para *${heroName}*.` }, { quoted: info });
        }

        const builds = buildsData.build.sort((a, b) => b.build_win_rate - a.build_win_rate);
        const laneLabel = getLaneLabel(laneUsada.charAt(0).toUpperCase() + laneUsada.slice(1) + ' Lane');
        const equipMap = await getEquipmentMap();

        let text = `🛠️ *Builds de ${heroName}* — ${laneLabel}\n${'─'.repeat(30)}\n\n`;
        for (const [idx, build] of builds.slice(0, 3).entries()) {
            const wr = (build.build_win_rate * 100).toFixed(1);
            const pr = (build.build_pick_rate * 100).toFixed(1);
            const emblem = translateEmblemName(build.emblem?.data?.emblemname || 'N/A');
            const spell = translateSpellName(build.battleskill?.data?.__data?.skillname || 'N/A');
            const equipIds = build.equipid || [];
            text += `${idx === 0 ? '🔥' : idx === 1 ? '⚡' : '💡'} *Build ${idx + 1}*\n`;
            text += `  📊 Taxa de Vitória: *${wr}%* | Taxa de Escolha: ${pr}%\n`;
            if (equipIds.length) {
                const itemNames = equipIds.map((id, i) => `  ${i+1}️⃣ ${equipMap[id] || `Item #${id}`}`).join('\n');
                text += `🔧 *Itens:*\n${itemNames}\n`;
            }
            text += `  🛡️ Emblema: ${emblem}\n`;
            text += `  ✨ Feitiço: ${spell}\n\n`;
        }
        return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
    } catch (error) {
        return nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar build de *${heroName}*.` }, { quoted: info });
    }
}

// ============================================================================
// COUNTER
// ============================================================================
async function mlbbCounter(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbcounter Wanwan`" }, { quoted: info });

    await nazu.sendMessage(info.key.remoteJid, { text: `🔍 Buscando counters de *${heroName}*...` }, { quoted: info });

    try {
        const [countersData, idMap] = await Promise.all([fetchHeroCounters(heroName), getHeroIdMap()]);

        if (!countersData) {
            const local = encontrarHeroiLocal(heroName);
            if (local?.hero?.counter) return nazu.sendMessage(info.key.remoteJid, { text: `⚔️ *Counters de ${local.hero.name}* (dados locais)\n\n${local.hero.counter}` }, { quoted: info });
            return nazu.sendMessage(info.key.remoteJid, { text: `❌ Counters não encontrados para *${heroName}*.` }, { quoted: info });
        }

        const nomeHeroi = countersData.main_hero?.data?.name || heroName;
        const winRate = countersData.main_hero_win_rate || 0;
        const favoraveis = countersData.sub_hero || [];
        const contras = countersData.sub_hero_last || [];

        let text = `⚔️ *Counters de ${nomeHeroi}*\n📊 Taxa de Vitória Geral: ${(winRate * 100).toFixed(1)}%\n${'─'.repeat(30)}\n\n`;
        
        if (favoraveis.length > 0) {
            text += `✅ *Forte Contra:*\n`;
            for (const c of favoraveis.slice(0, 5)) {
                const n = idMap[c.heroid] || `Herói #${c.heroid}`;
                const diff = (Math.abs(c.increase_win_rate) * 100).toFixed(1);
                text += `  • *${n}* — (+${diff}% de vantagem para você)\n`;
            }
        }
        
        if (contras.length > 0) {
            text += `\n❌ *Fraco Contra (Counters):*\n`;
            for (const c of contras.slice(0, 5)) {
                const n = idMap[c.heroid] || `Herói #${c.heroid}`;
                const diff = (Math.abs(c.increase_win_rate) * 100).toFixed(1);
                text += `  • *${n}* — (+${diff}% de vantagem para o inimigo)\n`;
            }
        }
        
        return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
    } catch (error) {
        return nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar counters de *${heroName}*.` }, { quoted: info });
    }
}

// ============================================================================
// EMBLEMA
// ============================================================================
async function mlbbEmblema(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbemblema Layla`" }, { quoted: info });
    try {
        const lanes = ['gold', 'exp', 'mid', 'jungle', 'roam'];
        let buildsData = null;
        for (const lane of lanes) {
            const data = await fetchHeroBuilds(heroName, lane);
            if (data?.build?.length > 0) { buildsData = data; break; }
        }
        if (buildsData?.build?.length) {
            const best = buildsData.build.sort((a, b) => b.build_win_rate - a.build_win_rate)[0];
            const emblem = best.emblem?.data || {};
            const emblemAttr = translateEmblemAttributes(emblem.emblemattr?.emblemattr || '');
            let text = `🛡️ *Emblema Recomendado para ${heroName}*\n\n📛 *Emblema:* ${translateEmblemName(emblem.emblemname || 'N/A')}\n`;
            if (emblemAttr) {
                text += `📊 *Atributos:*\n`;
                emblemAttr.split('\n').filter(l => l.trim()).forEach(l => text += `  • ${l.trim()}\n`);
            }
            
            return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
        }
        const local = encontrarHeroiLocal(heroName);
        if (local?.hero?.emblem) return nazu.sendMessage(info.key.remoteJid, { text: `🛡️ *Emblema de ${local.hero.name}*\n\n${local.hero.emblem}` }, { quoted: info });
        return nazu.sendMessage(info.key.remoteJid, { text: `❌ Emblema não encontrado para *${heroName}*.` }, { quoted: info });
    } catch { return nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar emblema de *${heroName}*.` }, { quoted: info }); }
}

// ============================================================================
// DICAS E COMBO
// ============================================================================
async function mlbbDicas(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbdicas Layla`" }, { quoted: info });
    const local = encontrarHeroiLocal(heroName);
    if (!local?.hero) return nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.` }, { quoted: info });
    const h = local.hero;
    let text = `💡 *Dicas para jogar com ${h.name}*\n\n⚔️ *Função:* ${h.role}\n\n📌 *Dicas:*\n${h.dicas || 'Sem dicas disponíveis.'}\n\n`;
    if (h.combo && h.combo !== 'N/A') text += `💥 *Combo:*\n${h.combo}`;
    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

async function mlbbCombo(nazu, info, sender, args) {
    const heroName = args.join(' ').trim();
    if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbcombo Gusion`" }, { quoted: info });
    const local = encontrarHeroiLocal(heroName);
    if (!local?.hero) return nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.` }, { quoted: info });
    const h = local.hero;
    return nazu.sendMessage(info.key.remoteJid, { text: `💥 *Combo de ${h.name}*\n\n${h.combo || 'Combo não disponível para este herói.'}` }, { quoted: info });
}

// ============================================================================
// TIER LIST
// ============================================================================
async function mlbbTier(nazu, info, sender, args) {
    const heroes = loadHeroes();
    const tiers = { 'SS': [], 'S': [], 'A': [], 'B': [], 'C': [] };

    for (const [key, h] of Object.entries(heroes)) {
        const t = h.tier || 'A';
        if (!tiers[t]) tiers[t] = [];
        tiers[t].push(`${h.name} (${h.role})`);
    }

    let text = `📊 *TIER LIST MOBILE LEGENDS — META ATUAL* 📊\n${'─'.repeat(32)}\n\n`;
    for (const [t, list] of Object.entries(tiers)) {
        if (!list.length) continue;
        const emoji = t === 'SS' ? '🔥' : t === 'S' ? '⭐' : t === 'A' ? '💪' : '👍';
        text += `${emoji} *TIER ${t}:*\n`;
        text += list.slice(0, 10).map(item => `  • ${item}`).join('\n') + '\n\n';
    }

    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

async function mlbbTierList(nazu, info, sender, args) { return mlbbTier(nazu, info, sender, args); }

// ============================================================================
// META
// ============================================================================
async function mlbbMeta(nazu, info, sender, args) {
    const heroes = loadHeroes();
    const metaPicks = [];
    const metaBans = [];

    for (const [key, h] of Object.entries(heroes)) {
        if (h.tier === 'SS') {
            metaPicks.push(`🔥 ${h.name} (${h.role})`);
            metaBans.push(`🚫 ${h.name}`);
        } else if (h.tier === 'S') {
            metaPicks.push(`⭐ ${h.name} (${h.role})`);
        }
    }

    let text = `🔥 *META PICKS & BANS — MOBILE LEGENDS* 🔥\n${'─'.repeat(35)}\n\n`;
    text += `🏆 *TOP ESCOLHAS DO META:*\n` + metaPicks.slice(0, 10).map(p => `  ${p}`).join('\n') + '\n\n';
    text += `🚫 *BANIMENTOS RECOMENDADOS:*\n` + metaBans.slice(0, 5).map(b => `  ${b}`).join('\n') + '\n\n';
    text += `💡 _Dica: Use !draftfacil para analisar counters 1v1 da partida!_`;

    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

// ============================================================================
// RANKING E WINRATE
// ============================================================================
async function mlbbRank(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    if (!player) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB. Use `!mlbbregistrar`." }, { quoted: info });
    if (!args.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbrank [rank]`\n*Exemplo:* `!mlbbrank Mythic`" }, { quoted: info });
    player.rank = args.join(' ');
    saveDb(db);
    return nazu.sendMessage(info.key.remoteJid, { text: `🏆 Rank atualizado para: *${player.rank}*` }, { quoted: info });
}

async function mlbbRanking(nazu, info, sender, args) {
    const db = loadDb();
    const players = Object.values(db.players);
    if (!players.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado." }, { quoted: info });
    const rankOrder = ['Mythic Glory', 'Mythic', 'Legend', 'Epic', 'Gold', 'Platinum', 'Diamond', 'Master', 'Grandmaster', 'Elite', 'Warrior'];
    players.sort((a, b) => rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank));
    let text = "🏆 *Ranking MLBB do Grupo* 🏆\n\n";
    players.slice(0, 10).forEach((p, i) => { text += `${i+1}º — @${p.id.split('@')[0]} (${p.rank || 'N/A'})\n`; });
    return nazu.sendMessage(info.key.remoteJid, { text, mentions: players.slice(0, 10).map(p => p.id) }, { quoted: info });
}

async function mlbbTopGlobal(nazu, info, sender, args) {
    const db = loadDb();
    const players = Object.values(db.players);
    if (!players.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado." }, { quoted: info });
    players.sort((a, b) => (b.win_rate_wins || 0) - (a.win_rate_wins || 0));
    let text = "🌍 *Top Global (Vitórias)* 🌍\n\n";
    players.slice(0, 10).forEach((p, i) => {
        const wr = p.win_rate_matches ? ((p.win_rate_wins / p.win_rate_matches) * 100).toFixed(1) + '%' : 'N/A';
        text += `${i+1}º — @${p.id.split('@')[0]} (${p.win_rate_wins || 0}V | WR: ${wr})\n`;
    });
    return nazu.sendMessage(info.key.remoteJid, { text, mentions: players.slice(0, 10).map(p => p.id) }, { quoted: info });
}

async function mlbbWinrate(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    if (!player) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB registrado." }, { quoted: info });
    if (args.length < 2) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbwinrate [partidas] [vitórias]`" }, { quoted: info });
    player.win_rate_matches = parseInt(args[0]);
    player.win_rate_wins = parseInt(args[1]);
    saveDb(db);
    const wr = ((player.win_rate_wins / player.win_rate_matches) * 100).toFixed(2);
    return nazu.sendMessage(info.key.remoteJid, { text: `📊 Taxa de Vitória atualizada: *${wr}%* (${player.win_rate_wins}V / ${player.win_rate_matches} partidas)` }, { quoted: info });
}

// ============================================================================
// DIVERSÃO
// ============================================================================
async function mlbbSorte(nazu, info, sender, args) {
    const s = Math.floor(Math.random() * 101);
    const msg = s >= 80 ? '🔥 Dia de Savage!' : s >= 60 ? '⭐ Vai dar bom!' : s >= 40 ? '🎯 Dia neutro.' : s >= 20 ? '⚠️ Cuidado hoje.' : '💀 Fique no banco.';
    return nazu.sendMessage(info.key.remoteJid, { text: `🍀 *Sorte do Dia MLBB*\n\n${s}% de sorte\n${msg}` }, { quoted: info });
}

async function mlbbPick(nazu, info, sender, args) {
    const heroes = Object.values(loadHeroes());
    if (!heroes.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum herói cadastrado." }, { quoted: info });
    const r = heroes[Math.floor(Math.random() * heroes.length)];
    return nazu.sendMessage(info.key.remoteJid, { text: `🎮 *Herói Sorteado:* ${r.name}\n⚔️ *Função:* ${r.role}` }, { quoted: info });
}

async function mlbbLane(nazu, info, sender, args) {
    const lanes = ['🥇 Rota do Ouro', '⚔️ Rota de EXP', '🔮 Rota do Meio', '🛡️ Roam', '🌿 Selva'];
    return nazu.sendMessage(info.key.remoteJid, { text: `🛣️ *Lane Sorteada:*\n${lanes[Math.floor(Math.random() * lanes.length)]}` }, { quoted: info });
}

async function mlbbDesafio(nazu, info, sender, args) {
    const desafios = ['Jogue sem morrer nenhuma vez.', 'Faça um Savage com qualquer herói.', 'Vença com um herói aleatório.', 'Jogue apenas com ataques básicos.', 'Faça 10 assists em uma partida.', 'Vença sem usar nenhum item de defesa.', 'Jogue com o herói menos usado do meta.', 'Faça um Maniac e vença a partida.', 'Jogue sem usar feitiço de batalha.', 'Vença em menos de 15 minutos.'];
    return nazu.sendMessage(info.key.remoteJid, { text: `🎯 *Desafio MLBB do Dia:*\n\n${desafios[Math.floor(Math.random() * desafios.length)]}\n\n_Você aceita o desafio?_` }, { quoted: info });
}

// ============================================================================
// TIME E RECRUTAMENTO
// ============================================================================
async function mlbbTime(nazu, info, sender, args) {
    return nazu.sendMessage(info.key.remoteJid, { text: "🛡️ *Sistema de Times MLBB*\n\nEm breve você poderá criar e gerenciar times!\n\n_Use !mlbbrecrutar para encontrar jogadores._" }, { quoted: info });
}

async function mlbbDuo(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    return nazu.sendMessage(info.key.remoteJid, { text: `🎮 *Procurando Duo!*\n\n@${sender.split('@')[0]} está procurando duo!\n🏆 Rank: ${player?.rank || 'Qualquer rank'}\n\n_Responda esta mensagem para jogar junto!_`, mentions: [sender] }, { quoted: info });
}

async function mlbbSquad(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    return nazu.sendMessage(info.key.remoteJid, { text: `🔥 *Procurando Squad!*\n\n@${sender.split('@')[0]} está montando um squad!\n🏆 Rank: ${player?.rank || 'Qualquer rank'}\n\n_Responda esta mensagem para entrar no squad!_`, mentions: [sender] }, { quoted: info });
}

async function mlbbRecrutar(nazu, info, sender, args) {
    const db = loadDb();
    const player = db.players[sender];
    if (!player) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Registre seu perfil primeiro com `!mlbbregistrar`." }, { quoted: info });
    const msg = args.join(' ') || 'Procurando jogadores para o time!';
    return nazu.sendMessage(info.key.remoteJid, { text: `📣 *Recrutamento MLBB*\n\n@${sender.split('@')[0]} está recrutando!\n🏆 Rank: ${player.rank || 'N/A'}\n🦸 Herói: ${player.favorite_hero || 'N/A'}\n🛣️ Função: ${player.favorite_role || 'N/A'}\n\n💬 ${msg}`, mentions: [sender] }, { quoted: info });
}

async function mlbbGrupo(nazu, info, sender, args) {
    const db = loadDb();
    const players = Object.values(db.players);
    if (!players.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado no grupo." }, { quoted: info });
    const totalP = players.reduce((s, p) => s + (p.win_rate_matches || 0), 0);
    const totalV = players.reduce((s, p) => s + (p.win_rate_wins || 0), 0);
    const wr = totalP > 0 ? ((totalV / totalP) * 100).toFixed(1) : 'N/A';
    const rankCount = {};
    players.forEach(p => { rankCount[p.rank || 'N/A'] = (rankCount[p.rank || 'N/A'] || 0) + 1; });
    let text = `📊 *Estatísticas do Grupo MLBB*\n\n👥 *Jogadores:* ${players.length}\n🎮 *Total de Partidas:* ${totalP}\n🏆 *Total de Vitórias:* ${totalV}\n📈 *Taxa de Vitória Geral:* ${wr}%\n\n🏅 *Distribuição de Ranks:*\n`;
    Object.entries(rankCount).sort((a, b) => b[1] - a[1]).forEach(([rank, count]) => { text += `  • ${rank}: ${count} jogador(es)\n`; });
    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

async function mlbbCampeonato(nazu, info, sender, args) {
    return nazu.sendMessage(info.key.remoteJid, { text: "🏆 *Campeonatos MLBB*\n\nEm breve: organize campeonatos no grupo!\n\n_Fique atento às novidades._" }, { quoted: info });
}

async function mlbbReset(nazu, info, sender, args) {
    return nazu.sendMessage(info.key.remoteJid, { text: "📅 *Reset de Temporada*\n\nO reset de temporada ocorre mensalmente.\nMantenha seu rank atualizado com `!mlbbrank [rank]`." }, { quoted: info });
}

// ============================================================================
// COMUNIDADES
// ============================================================================
async function mlbbComunidades(nazu, info, sender, args) {
    const comunidadesData = loadComunidades();
    const lista = comunidadesData.comunidades;
    if (!lista.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhuma comunidade cadastrada ainda.\n\nAdmins podem usar `!mlbbadmin addcomunidade [nome] | [link]`" }, { quoted: info });
    let text = `🌐 *Comunidades MLBB*\n\n`;
    lista.forEach((c, i) => {
        text += `${i+1}. *${c.nome}*\n   📝 ${c.descricao || 'Comunidade de MLBB'}\n   🔗 ${c.link}\n\n`;
    });
    return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
}

// ============================================================================
// ADMIN
// ============================================================================
async function mlbbAdmin(nazu, info, sender, args, isOwner) {
    if (!isOwner) return nazu.sendMessage(info.key.remoteJid, { text: "🚫 Este comando é apenas para o dono do bot!" }, { quoted: info });
    if (!args.length) return nazu.sendMessage(info.key.remoteJid, {
        text: "🔧 *Admin MLBB — Comandos*\n\n*Heróis:*\n• `!mlbbadmin addheroi [nome]`\n• `!mlbbadmin editheroi [nome] [campo] [valor]`\n• `!mlbbadmin delheroi [nome]`\n• `!mlbbadmin limpacache`\n\n*Campos:* role, build, emblem, counter, dicas, combo\n\n*Comunidades:*\n• `!mlbbadmin addcomunidade [nome] | [link]`\n• `!mlbbadmin editcomunidade [id] [campo] [valor]`\n• `!mlbbadmin delcomunidade [id]`\n• `!mlbbadmin listarcomunidades`"
    }, { quoted: info });

    const sub = args[0]?.toLowerCase();
    const heroes = loadHeroes();
    const heroName = args[1]?.toLowerCase();

    switch (sub) {
        case 'addheroi':
            if (!heroName) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome do herói." }, { quoted: info });
            if (heroes[heroName]) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Este herói já existe." }, { quoted: info });
            heroes[heroName] = { name: args[1], role: 'N/A', build: [], emblem: 'N/A', counter: 'N/A', dicas: 'N/A', combo: 'N/A' };
            saveHeroes(heroes);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói *${args[1]}* adicionado.` }, { quoted: info });

        case 'editheroi':
            if (!heroName || !heroes[heroName]) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Herói não encontrado." }, { quoted: info });
            const campo = args[2]?.toLowerCase();
            const valor = args.slice(3).join(' ');
            if (!campo || !valor) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin editheroi [nome] [campo] [valor]`" }, { quoted: info });
            heroes[heroName][campo] = campo === 'build' ? valor.split(',').map(i => i.trim()) : valor;
            saveHeroes(heroes);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói *${heroes[heroName].name}* atualizado.` }, { quoted: info });

        case 'delheroi':
            if (!heroName || !heroes[heroName]) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Herói não encontrado." }, { quoted: info });
            delete heroes[heroName];
            saveHeroes(heroes);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói removido.` }, { quoted: info });

        case 'limpacache':
        case 'clearcache':
            try {
                if (fs.existsSync(cacheDir)) fs.readdirSync(cacheDir).forEach(f => fs.unlinkSync(path.join(cacheDir, f)));
                heroIdMap = null;
                return nazu.sendMessage(info.key.remoteJid, { text: `✅ Cache da API limpo com sucesso!` }, { quoted: info });
            } catch (e) {
                return nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao limpar cache: ${e.message}` }, { quoted: info });
            }

        case 'sync':
        case 'atualizar':
            try {
                await nazu.sendMessage(info.key.remoteJid, { text: '🔄 Sincronizando dados do MLBB...' }, { quoted: info });
                const resSync = await syncMLBBData();
                return nazu.sendMessage(info.key.remoteJid, { text: `✅ Sincronização concluída! Total de heróis no banco local: *${resSync.total}*` }, { quoted: info });
            } catch (e) {
                return nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro na sincronização: ${e.message}` }, { quoted: info });
            }

        case 'addcomunidade': {
            const partes = args.slice(1).join(' ').split('|').map(p => p.trim());
            if (partes.length < 2) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin addcomunidade [nome] | [link]`" }, { quoted: info });
            const cd = loadComunidades();
            const novoId = cd.comunidades.length > 0 ? Math.max(...cd.comunidades.map(c => c.id)) + 1 : 1;
            cd.comunidades.push({ id: novoId, nome: partes[0], link: partes[1], descricao: partes[2] || 'Comunidade de MLBB', adicionado_em: Date.now() });
            saveComunidades(cd);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade *${partes[0]}* adicionada! ID: ${novoId}` }, { quoted: info });
        }

        case 'editcomunidade': {
            const idC = parseInt(args[1]);
            const campoC = args[2]?.toLowerCase();
            const valorC = args.slice(3).join(' ');
            if (isNaN(idC) || !campoC || !valorC) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin editcomunidade [id] [campo] [valor]`" }, { quoted: info });
            const cd = loadComunidades();
            const idx = cd.comunidades.findIndex(c => c.id === idC);
            if (idx === -1) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Comunidade não encontrada." }, { quoted: info });
            cd.comunidades[idx][campoC] = valorC;
            saveComunidades(cd);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade atualizada!` }, { quoted: info });
        }

        case 'delcomunidade': {
            const idD = parseInt(args[1]);
            const cd = loadComunidades();
            const idxD = cd.comunidades.findIndex(c => c.id === idD);
            if (idxD === -1) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Comunidade não encontrada." }, { quoted: info });
            cd.comunidades.splice(idxD, 1);
            saveComunidades(cd);
            return nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade removida!` }, { quoted: info });
        }

        case 'listarcomunidades': {
            const cd = loadComunidades();
            if (!cd.comunidades.length) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhuma comunidade cadastrada." }, { quoted: info });
            let text = "🌐 *Lista de Comunidades:*\n\n";
            cd.comunidades.forEach(c => { text += `ID: ${c.id} | ${c.nome} | ${c.link}\n`; });
            return nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info });
        }

        default:
            return nazu.sendMessage(info.key.remoteJid, { text: "❌ Subcomando inválido. Use `!mlbbadmin` para ver os comandos." }, { quoted: info });
    }
}

// ============================================================================
// EXPORTAÇÕES
// ============================================================================
export {
    mlbbPerfil, mlbbExcluirPerfil, mlbbRegistrar, mlbbEditar, mlbbAdmin,
    mlbbRank, mlbbRanking, mlbbTopGlobal, mlbbWinrate,
    mlbbTime, mlbbHeroi, mlbbBuild, mlbbEmblema, mlbbCounter, mlbbDicas,
    mlbbTier, mlbbReset, mlbbMeta, mlbbTierList, mlbbSorte, mlbbPick,
    mlbbLane, mlbbDesafio, mlbbCombo, mlbbCampeonato, mlbbGrupo,
    mlbbDuo, mlbbSquad, mlbbRecrutar, mlbbComunidades,
    fetchHeroCounters, getHeroIdMap // Exportados para verificação
};
