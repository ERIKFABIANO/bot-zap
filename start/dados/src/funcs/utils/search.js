/**
 * Search Service - Inteligência Astra v10 (Ultimate Density)
 * Max Power: Wiki + Google News + Google GBV + DDG Lite
 */

import axios from 'axios';
import * as cheerio from 'cheerio';

const UA_MOBILE = 'Mozilla/5.0 (Linux; Android 14; Mobile; rv:121.0) Gecko/121.0 Firefox/121.0';
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';

async function searchWikipedia(query) {
    try {
        const url = `https://pt.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=5&format=json&origin=*`;
        const r = await axios.get(url, { headers: { 'User-Agent': UA_DESKTOP }, timeout: 5000 });
        return (r.data.query.search || []).map(res => ({
            title: res.title + " (Wiki)",
            description: res.snippet.replace(/<[^>]*>/g, '') + "..."
        }));
    } catch { return []; }
}

async function searchGoogle(query) {
    const results = [];
    try {
        // Tenta Google News (Melhor para fatos recentes e preços)
        const newsUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=nws&hl=pt-BR&gl=BR&gbv=1`;
        const newsRes = await axios.get(newsUrl, { headers: { 'User-Agent': UA_MOBILE }, timeout: 5000 });
        const $news = cheerio.load(newsRes.data);
        $news('.SoS95, .nhaSvf, .BVG09c').each((i, el) => {
            const t = $news(el).find('div[role="heading"], .vv779c').text().trim();
            const d = $news(el).find('.GI74S, .s3v9rd').text().trim();
            if (t && d) results.push({ title: t + " (News)", description: d });
        });

        // Tenta Google Search Direct (GBV=1 para evitar blocks)
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&hl=pt-BR&gl=BR&gbv=1`;
        const searchRes = await axios.get(searchUrl, { headers: { 'User-Agent': UA_MOBILE }, timeout: 5000 });
        const $ = cheerio.load(searchRes.data);
        
        // Featured Snippet / Answer Box
        const direct = $('.BNeawe.iUqz6u.rdP3ce, .BNeawe.s3v9rd.AP7Wnd, .VwiC3b').first().text().trim();
        if (direct && direct.length > 20) results.push({ title: "Destaque Google", description: direct });

        $('div.g, div.ZIN8S').each((i, el) => {
            const t = $(el).find('h3, .vv779c').text().trim();
            const d = $(el).find('.s3v9rd, .VwiC3b').text().trim();
            if (t && d) results.push({ title: t, description: d });
        });
    } catch {}
    return results;
}

async function searchDuckDuckGo(query) {
    try {
        const url = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`;
        const res = await axios.get(url, { headers: { 'User-Agent': UA_DESKTOP }, timeout: 5000 });
        const $ = cheerio.load(res.data);
        const results = [];
        $('.result-link').each((i, el) => {
            const t = $(el).text().trim();
            const d = $(el).closest('tr').next().text().trim();
            if (t && d) results.push({ title: t + " (DDG)", description: d });
        });
        return results;
    } catch { return []; }
}

export async function search(query) {
    console.log(`[Astra Ultra Search] Alvo: "${query}"`);
    
    // Limpeza de query para melhores resultados
    const cleanQuery = query.length > 80 ? query.substring(0, 80) : query;

    try {
        const [wiki, google, ddg] = await Promise.all([
            searchWikipedia(cleanQuery).catch(() => []),
            searchGoogle(cleanQuery).catch(() => []),
            searchDuckDuckGo(cleanQuery).catch(() => [])
        ]);
        
        // Combina e remove duplicatas/lixo
        let combined = [...google, ...wiki, ...ddg]
            .filter(r => r.title && r.description && r.description.length > 15)
            .filter((v, i, a) => a.findIndex(t => t.title === v.title) === i);
        
        if (combined.length === 0) {
            return {
                ok: true,
                query,
                results: [{ 
                    title: "Status Astra", 
                    description: `Não encontrei dados externos agora para "${query}". Astra, use sua inteligência máxima para deduzir ou informar com base no seu treinamento, avisando sobre a falta de conexão em tempo real.` 
                }]
            };
        }

        return {
            ok: true,
            query,
            results: combined.slice(0, 12) // Mais densidade (12 resultados)
        };
    } catch (error) {
        return { ok: false, results: [] };
    }
}

export async function searchNews(query) { return search(query); }
export default { search, searchNews };
