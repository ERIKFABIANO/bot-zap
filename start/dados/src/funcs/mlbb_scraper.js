/**
 * mlbb_scraper.js
 * Scraper e Sincronizador de Dados de Heróis e Meta do Mobile Legends
 */

import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const heroesPath = path.join(__dirname, '../../database/herois.json');

/**
 * Carrega a base local de heróis
 */
export function loadHeroesLocal() {
    if (!fs.existsSync(heroesPath)) {
        fs.writeFileSync(heroesPath, JSON.stringify({}, null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(heroesPath, 'utf-8'));
    } catch (e) {
        console.error('[MLBB-SCRAPER] Erro ao ler herois.json:', e);
        return {};
    }
}

/**
 * Salva a base local de heróis
 */
export function saveHeroesLocal(data) {
    fs.writeFileSync(heroesPath, JSON.stringify(data, null, 2));
}

/**
 * Normaliza o nome do herói para chave de busca
 */
export function normalizarNomeHeroi(nome) {
    return String(nome || '').toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/['\s\-\.]/g, '').trim();
}

/**
 * Sincroniza e enriquece os dados dos heróis na base local
 */

const heroesImgDir = path.join(__dirname, '../../database/mlbb_cache/heroes');
const itemsImgDir = path.join(__dirname, '../../database/mlbb_cache/items');

if (!fs.existsSync(heroesImgDir)) fs.mkdirSync(heroesImgDir, { recursive: true });
if (!fs.existsSync(itemsImgDir)) fs.mkdirSync(itemsImgDir, { recursive: true });

/**
 * Baixa e armazena localmente a imagem do item (mlbb.io)
 */
export async function cacheItemImage(itemName) {
    const safeName = String(itemName || '').trim().replace(/[/\\?%*:|"<>]/g, '');
    if (!safeName) return null;

    const localPath = path.join(itemsImgDir, `${safeName}.png`);
    if (fs.existsSync(localPath)) return localPath;

    try {
        const url = `https://mlbb.io/images/items/${encodeURIComponent(itemName)}.png`;
        const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 6000 });
        if (res.ok) {
            const buf = Buffer.from(await res.arrayBuffer());
            fs.writeFileSync(localPath, buf);
            return localPath;
        }
    } catch (e) {
        // Fallback silencioso
    }
    return null;
}

/**
 * Baixa e armazena localmente a imagem do herói (mlbb.io / mlbb.gg)
 */
export async function cacheHeroImage(heroName, customUrl = null) {
    const safeName = normalizarNomeHeroi(heroName);
    if (!safeName) return null;

    const localPath = path.join(heroesImgDir, `${safeName}.png`);
    if (fs.existsSync(localPath)) return localPath;

    const urlsToTry = customUrl ? [customUrl] : [
        `https://mlbb.io/images/heroes/${heroName}.png`,
        `https://akmweb.youngjoygame.com/web/svnres/img/test/homepage_2_1_88_1201_1/100_9513f5e10ec33f76747732eaf2082259.png`
    ];

    for (const url of urlsToTry) {
        try {
            const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 6000 });
            if (res.ok) {
                const buf = Buffer.from(await res.arrayBuffer());
                fs.writeFileSync(localPath, buf);
                return localPath;
            }
        } catch (e) {
            // Tenta próxima URL
        }
    }
    return null;
}

export async function syncMLBBData() {
    console.log('[MLBB-SYNC] Iniciando sincronização de dados e atualização do banco local...');
    const heroes = loadHeroesLocal();
    let updatedCount = 0;

    // Lista de heróis padrão com metadados básicos caso a base esteja incompleta
    const defaultMeta = {
        "nolan": { name: "Nolan", role: "Assassino", tier: "SS", lane: "Jungle" },
        "fanny": { name: "Fanny", role: "Assassino", tier: "SS", lane: "Jungle" },
        "joy": { name: "Joy", role: "Assassino", tier: "SS", lane: "Jungle" },
        "tigreal": { name: "Tigreal", role: "Tanque", tier: "SS", lane: "Roam" },
        "angela": { name: "Angela", role: "Suporte", tier: "SS", lane: "Roam" },
        "wanwan": { name: "Wanwan", role: "Atirador", tier: "S", lane: "Gold Lane" },
        "arlott": { name: "Arlott", role: "Lutador", tier: "S", lane: "EXP Lane" },
        "yu_zhong": { name: "Yu Zhong", role: "Lutador", tier: "S", lane: "EXP Lane" },
        "cici": { name: "Cici", role: "Lutador", tier: "S", lane: "EXP Lane" },
        "novaria": { name: "Novaria", role: "Mago", tier: "S", lane: "Mid Lane" },
        "claude": { name: "Claude", role: "Atirador", tier: "S", lane: "Gold Lane" },
        "minotaur": { name: "Minotaur", role: "Tanque", tier: "S", lane: "Roam" },
        "mathilda": { name: "Mathilda", role: "Suporte", tier: "S", lane: "Roam" },
        "lancelot": { name: "Lancelot", role: "Assassino", tier: "A", lane: "Jungle" },
        "gusion": { name: "Gusion", role: "Assassino", tier: "A", lane: "Jungle" },
        "hayabusa": { name: "Hayabusa", role: "Assassino", tier: "A", lane: "Jungle" },
        "chou": { name: "Chou", role: "Lutador", tier: "A", lane: "EXP Lane/Roam" },
        "paquito": { name: "Paquito", role: "Lutador", tier: "A", lane: "EXP Lane/Jungle" },
        "karrie": { name: "Karrie", role: "Atirador", tier: "A", lane: "Gold Lane" },
        "brody": { name: "Brody", role: "Atirador", tier: "A", lane: "Gold Lane" },
        "beatrix": { name: "Beatrix", role: "Atirador", tier: "A", lane: "Gold Lane" },
        "lunox": { name: "Lunox", role: "Mago", tier: "A", lane: "Mid Lane" },
        "kagura": { name: "Kagura", role: "Mago", tier: "A", lane: "Mid Lane" },
        "pharsa": { name: "Pharsa", role: "Mago", tier: "A", lane: "Mid Lane" },
        "yve": { name: "Yve", role: "Mago", tier: "A", lane: "Mid Lane" },
        "grock": { name: "Grock", role: "Tanque", tier: "A", lane: "Roam/EXP" },
        "khufra": { name: "Khufra", role: "Tanque", tier: "A", lane: "Roam" },
        "atlas": { name: "Atlas", role: "Tanque", tier: "A", lane: "Roam" },
        "floryn": { name: "Floryn", role: "Suporte", tier: "A", lane: "Roam" },
        "rafaela": { name: "Rafaela", role: "Suporte", tier: "A", lane: "Roam" }
    };

    // Mesclar metas atualizados
    for (const [key, meta] of Object.entries(defaultMeta)) {
        if (!heroes[key]) {
            heroes[key] = {
                name: meta.name,
                role: meta.role,
                tier: meta.tier,
                lane: meta.lane,
                build: ["Botas de Velocidade", "Item Principal", "Item de Ataque/Magia", "Defesa Situacional", "Item de Penetração", "Imortalidade"],
                emblem: `${meta.role} (Atributos Principais do Meta)`,
                counter: "Consulte o mapa de embates táticos",
                dicas: `Mantenha foco na rota ${meta.lane} para dominar o início de jogo.`,
                combo: "Use a primeira habilidade para engajar, a segunda para reposicionar e a ultimate para finalizar.",
                synergy: "Tigreal, Angela, Floryn, Minotaur"
            };
            updatedCount++;
        } else {
            // Garantir que tier e lane estejam definidos
            if (!heroes[key].tier) heroes[key].tier = meta.tier;
            if (!heroes[key].lane) heroes[key].lane = meta.lane;
        }
    }

    // Salva a base atualizada
    saveHeroesLocal(heroes);
    console.log(`[MLBB-SYNC] Sincronização concluída com sucesso! Total de heróis na base: ${Object.keys(heroes).length} (${updatedCount} novos adicionados).`);
    return { success: true, total: Object.keys(heroes).length, updated: updatedCount };
}
