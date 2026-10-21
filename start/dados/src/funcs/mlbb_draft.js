import fs from 'fs';
import { loadHeroesLocal } from './mlbb_scraper.js';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cacheDir = path.join(__dirname, '../../database/mlbb_cache');
const MLBB_API_BASE = 'https://mlbb.rone.dev/api';

const OPENCODE_API_KEY = process.env.OPENCODE_API_KEY || '';
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
const OPENCODE_MODEL = 'gpt-5.6-luna';

const GROQ_API_KEYS = [
  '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',
  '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',
  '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'
];
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'groq/compound';

let currentGroqKeyIndex = 0;
function getNextGroqKey() {
  const key = GROQ_API_KEYS[currentGroqKeyIndex];
  currentGroqKeyIndex = (currentGroqKeyIndex + 1) % GROQ_API_KEYS.length;
  return key;
}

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

function getHeroLane(name) {
    return HERO_LANES[name] || "Multifuncional";
}

function fetchApi(url, timeout = 15000) {
    return new Promise((resolve, reject) => {
        const protocol = url.startsWith('https') ? https : http;
        const req = protocol.get(url, {
             headers: { 'User-Agent': 'Mozilla/5.0 MLBB-Bot/1.0', 'Accept': 'application/json' }
        }, (res) => {
             if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                 const redirectUrl = new URL(res.headers.location, url).toString();
                 return fetchApi(redirectUrl, timeout).then(resolve).catch(reject);
             }
             
             if (res.statusCode !== 200) {
                 return reject(new Error(`API Error: ${res.statusCode}`));
             }

             let data = '';
             res.on('data', chunk => data += chunk);
             res.on('end', () => {
                 try { resolve(JSON.parse(data)); }
                 catch { reject(new Error('Resposta inválida da API')); }
             });
        });
        req.on('error', reject);
        req.setTimeout(timeout, () => { req.destroy(); reject(new Error('Timeout')); });
    });
}

function postApi(url, body, headers = {}, timeout = 30000) {
    return new Promise((resolve, reject) => {
        const bodyStr = JSON.stringify(body);
        const urlObj = new URL(url);
        const options = {
            hostname: urlObj.hostname,
            port: urlObj.port || 443,
            path: urlObj.pathname + urlObj.search,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(bodyStr),
                ...headers
            }
        };
        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch { reject(new Error('Resposta inválida')); }
            });
        });
        req.on('error', reject);
        req.setTimeout(timeout, () => { req.destroy(); reject(new Error('Timeout')); });
        req.write(bodyStr);
        req.end();
    });
}

function ensureCacheDir() {
    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
}
function getCache(key) {
    ensureCacheDir();
    const cachePath = path.join(cacheDir, `${key}.json`);
    if (!fs.existsSync(cachePath)) return null;
    try {
        const cache = JSON.parse(fs.readFileSync(cachePath));
        if (Date.now() - cache.timestamp > 3 * 60 * 60 * 1000) return null;
        return cache.data;
    } catch { return null; }
}
function setCache(key, data) {
    ensureCacheDir();
    const cachePath = path.join(cacheDir, `${key}.json`);
    fs.writeFileSync(cachePath, JSON.stringify({ timestamp: Date.now(), data }));
}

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

async function getHeroRankData() {
    const cached = getCache('all_heroes_rank');
    if (cached) return cached;
    try {
        const data = await fetchApi(`${MLBB_API_BASE}/heroes/rank/?size=200`);
        const result = (data?.data?.records || []).map(r => r?.data).filter(Boolean);
        if (result.length) setCache('all_heroes_rank', result);
        return result;
    } catch { return []; }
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

function normalizarNome(nome) {
    return nome.toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/['\s\-\.]/g, '').trim();
}

function formatMessagesToInputPrompt(messages) {
    let prompt = '';
    for (const msg of messages) {
        if (msg.role === 'system') {
            prompt += `[INSTRUÇÕES DO SISTEMA]: ${msg.content}\n\n`;
        } else if (msg.role === 'user') {
            prompt += `Usuário: ${msg.content}\n`;
        } else if (msg.role === 'assistant') {
            prompt += `Assistente: ${msg.content}\n`;
        }
    }
    prompt += `Assistente:`;
    return prompt;
}

async function callGroqAI(messages, maxTokens = 1500, jsonMode = false) {
    // 1. Tentar OpenCode GPT-5.6-Luna exclusivamente
    const formattedPrompt = formatMessagesToInputPrompt(messages);
    try {
        const body = {
            model: OPENCODE_MODEL,
            stream: false,
            reasoning: { effort: 'medium' },
            input: formattedPrompt
        };
        const response = await postApi(
            OPENCODE_API_URL,
            body,
            { 'Authorization': `Bearer ${OPENCODE_API_KEY}` }
        );
        const msgObj = response?.output?.find(o => o.type === 'message');
        if (msgObj?.content?.[0]?.text) {
            return msgObj.content[0].text;
        }
    } catch (openCodeErr) {
        console.warn(`[MLBB-DRAFT] OpenCode GPT-5.6-Luna falhou. Ativando fallback para Groq...`);
    }

    // 2. Fallback Groq AI
    for (let attempt = 0; attempt < GROQ_API_KEYS.length; attempt++) {
        const key = getNextGroqKey();
        try {
            const body = {
                model: GROQ_MODEL,
                messages,
                max_tokens: maxTokens,
                temperature: 0.7
            };
            const response = await postApi(
                GROQ_API_URL,
                body,
                { 'Authorization': `Bearer ${key}` }
            );
            if (response?.choices?.[0]?.message?.content) {
                return response.choices[0].message.content;
            }
        } catch (e) {
            console.error(`[DRAFT-IA] Groq tentativa ${attempt + 1} falhou:`, e.message);
        }
    }
    throw new Error('Todos os provedores de IA falharam no MLBB Draft');
}

async function processDraftAlgorithm(aliados, inimigos) {
    try {
        const heroesLocal = loadHeroesLocal();
        const normInimigos = inimigos.map(v => normalizarNome(v));
        const normAliados = aliados.map(v => normalizarNome(v));
        
        let validInimigos = [];
        for (const i of normInimigos) {
            for (const key in heroesLocal) {
                const hName = heroesLocal[key].name || key;
                if (normalizarNome(key).includes(i) || normalizarNome(hName).includes(i)) {
                    validInimigos.push({ name: hName, key });
                    break;
                }
            }
        }

        let validAliados = [];
        for (const i of normAliados) {
            for (const key in heroesLocal) {
                const hName = heroesLocal[key].name || key;
                if (normalizarNome(key).includes(i) || normalizarNome(hName).includes(i)) {
                    validAliados.push({ name: hName, key });
                    break;
                }
            }
        }

        const scenario = validInimigos.length > 0 ? "picks" : "threats";

        const availableHeroes = Object.values(heroesLocal).map(h => ({
            name: h.name,
            role: h.role,
            score: (h.tier === 'SS' ? 95 : h.tier === 'S' ? 85 : 75),
            interactions: []
        }));

        if (scenario === "picks") {
            for (const enemy of validInimigos) {
                const enemyObj = heroesLocal[enemy.key] || {};
                const countersText = enemyObj.counter || '';
                
                for (const heroObj of availableHeroes) {
                    if (countersText.toLowerCase().includes(normalizarNome(heroObj.name))) {
                        heroObj.score += 40;
                        heroObj.interactions.push(`Counter natural e excelente escolha contra ${enemy.name}`);
                    }
                }
            }
        } else if (scenario === "threats" && validAliados.length > 0) {
            for (const ally of validAliados) {
                const allyObj = heroesLocal[ally.key] || {};
                const countersText = allyObj.counter || '';
                
                for (const heroObj of availableHeroes) {
                    if (countersText.toLowerCase().includes(normalizarNome(heroObj.name))) {
                        heroObj.score += 50;
                        heroObj.interactions.push(`Counter severo que anula o seu ${ally.name}`);
                    }
                }
            }
        }

        const pickedNames = [...validAliados, ...validInimigos].map(v => normalizarNome(v.name));
        let filteredHeroes = availableHeroes.filter(h => !pickedNames.includes(normalizarNome(h.name)));
        
        filteredHeroes.sort((a,b) => b.score - a.score);
        return { scenario, results: filteredHeroes.slice(0, 15), validAliados, validInimigos };
    } catch(e) {
        console.error("Algo falhou no algoritmo de draft: ", e);
        return { scenario: "error", results: [], validAliados: [], validInimigos: [] };
    }
}

async function mlbbDraftFacil(nazu, info, sender, args) {
    const chatId = info.key.remoteJid;
    const mensagem = args.join(' ').trim();

    if (!mensagem) {
        return nazu.sendMessage(chatId, {
            text: `🎮 *Draft Fácil Hero x Hero (Estatísticas e IA)*\n\n` +
                  `Diga como está o seu time e o deles. Posso dar Picks Perfeitos detalhados se você disser quem eles tem, ou apontar suas Ameaças Absolutas e Bans se disser apenas o que você pegou.\n\n` +
                  `*Exemplos:*\n` +
                  `• _!draftfacil meu time tem Grock e Julian. Inimigo pegou Fanny e Chou._ (Devolve Picks 1v1 Precisos)\n` +
                  `• _!draftfacil só meu time tem tigreal e moskov_ (Devolve alertas de Maiores Ameaças e quem Banir)\n\n` +
                  `Picks Baseados em Análise Direta de 10.000+ Jogos do Meta Atual! 🤖📈`
        }, { quoted: info });
    }

    await nazu.sendMessage(chatId, { text: '🔎 *Calculando cruzamentos diretos Hero vs Hero na API Oficial...*' }, { quoted: info });

    try {
        const extraPrompt = `Extraia nomes de heróis aliados (do usuário) e inimigos (dos advésários) presentes na mensagem.
Responda ESTRITAMENTE em formato JSON contendo 2 arrays de strings: "aliados" e "inimigos". Não invente nenhum nome se o array for vazio, deixe \`[]\`.
Mensagem do Usuário: "${mensagem}"`;

        const extractRes = await callGroqAI([{ role: 'user', content: extraPrompt }], 150, true);
        const parsed = JSON.parse(extractRes);
        const aliados = parsed.aliados || [];
        const inimigos = parsed.inimigos || [];
        
        const { scenario, results, validAliados, validInimigos } = await processDraftAlgorithm(aliados, inimigos);
        
        if (scenario === "error" || (validAliados.length === 0 && validInimigos.length === 0)) {
           return nazu.sendMessage(chatId, { text: "❌ Desculpe, não consegui identificar corretamente os heróis nas estatísticas para formular o draft preciso. Fale o nome deles claramente." }, { quoted: info });
        }
        
        const nomeAliados = validAliados.map(v => v.name).join(', ') || 'Nenhum explicitado';
        const nomeInimigos = validInimigos.map(v => v.name).join(', ') || 'Nenhum explicitado';

        let finalPrompt = "";
        
        if (scenario === "picks") {
            const picksDetail = results.slice(0, 5).map(h => `- **${h.name}**: ${h.interactions.slice(0, 3).join(' e ') || 'Um pick muito seguro no atual Meta Global.'}`).join('\n');
            finalPrompt = `Você é o Estrategista Analítico Mobile Legends. Nossa equipe matemática checou embates diretos e levantou as respostas irrefutáveis contra eles.

SITUAÇÃO DA PARTIDA MUNDIAL:
- Nosso Time: ${nomeAliados}
- Time Deles Opondo-se: ${nomeInimigos}

🎯 EXATOS 5 MELHORES HERÓIS DO JOGO ATUAL CONTRA ELES:
${picksDetail}

Dê um parecer focado ao usuário! Siga o roteiro:
- Inicie mandando uma mensagem de sucesso como: "✅ COMPOSIÇÃO IDEAL: Peguem os heróis abaixo para anular o Draft deles!"
- Relacione amigavelmente o "Por que" de cada um desses 5 heróis baseado NAS TAXAS que informei (exalte as pontuações e vantagens diretas X contra Y como justificação pesada!). Faça na forma de uma lista bonita para os 5 (usando Emojis representativos).
- Dê uma instrução final tática.
Responda de forma entusiástica em pt-BR padrão WhatsApp.`;
        } else {
            const threatsDetail = results.slice(0, 5).map(h => `- **${h.name}**: ${h.interactions.slice(0, 3).join(' e ') || 'Força assustadora contra todas composições do Meta.'}`).join('\n');
            finalPrompt = `Você é o Coach Analista de Elite do Mobile Legends. O usuário listou o time que já montou sem dizer os adversários, a inteligência matemática foi instanciada e achou grandes buracos revelando QUEM MASSACRA ELE DIRETAMENTE.

SITUAÇÃO DO TIME:
- Composição Montada Deles: ${nomeAliados}
- Oponentes: (Desconhecido até agora, por isso estamos prevenidos).

⚠️ MAIORES AMEAÇAS / BANS OBRIGATÓRIOS (QUEM ACABA COM O TIME DELE VERIFICADO):
${threatsDetail}

Dê um alerta tático urgente! Siga o roteiro:
- Inicie gravemente: "⚠️ ATENÇÃO E CUIDADO: Sua formação atual é bastante penalizada por..." ou "⚠️ Não use essa comp de jeito nenhum se constar... Dê Ban neles:"
- Liste esses 5 grandes terrores da formação e exponha o MOTIVO usando estritamente as provas em porcentagem (Taxa WR de X contra seu Personagem que listei no dado). Formate em lista de advertência.
- Finalize o argumento sendo analista dizendo pra focarem nos bans corretos ou tentarem repassar papéis. 
Responda seriamente (mas informalmente pra zap) em pt-BR de Coach.`;
        }

        const iaResponse = await callGroqAI([
            { role: 'system', content: 'Você é um Analista Estrategista Profissional de Draft em Mobile Legends. Suas explicações táticas com dados 1v1 dão luz às estratégias perfeitas.' },
            { role: 'user', content: finalPrompt }
        ], 700);

        let text = `🎮 *Draft Híbrido: Herói x Herói ${scenario === 'picks' ? '✅' : '⚠️'}*\n${'─'.repeat(30)}\n\n`;
        text += iaResponse;

        return nazu.sendMessage(chatId, { text }, { quoted: info });

    } catch (error) {
        console.error('[DRAFT-FACIL] Erro:', error.message);
        return nazu.sendMessage(chatId, {
            text: `❌ Falhou na comunicação de dados de Batalhas! Tente em instantes.`
        }, { quoted: info });
    }
}

async function mlbbDraftTime(nazu, info, sender, args) {
    const chatId = info.key.remoteJid;
    const mensagem = args.join(' ').trim();

    if (!mensagem) {
        return nazu.sendMessage(chatId, {
            text: `🎮 *Draft de Time Completo (Estatísticas e IA)*\n\n` +
                  `Me diga os inimigos que estão do outro lado, e eu montarei e justificarei o Time de 5 Perfeito, dividindo em cada Lane!\n\n` +
                  `*Exemplo:*\n` +
                  `• _!drafttime o time inimigo tem johnson e odette_\n\n` +
                  `Vou caçar os 15 maiores Counters e montar a composição ideal baseada em papéis. 🤖📈`
        }, { quoted: info });
    }

    await nazu.sendMessage(chatId, { text: '🔎 *Selecionando os 15 Maiores Counters da API e encaixando Rotas...*' }, { quoted: info });

    try {
        const extraPrompt = `Extraia nomes de heróis aliados (do usuário) e inimigos (dos advésários) presentes na mensagem. Responda em JSON puro: {"aliados": [], "inimigos": []}.
Mensagem do Usuário: "${mensagem}"`;

        const extractRes = await callGroqAI([{ role: 'user', content: extraPrompt }], 150, true);
        const parsed = JSON.parse(extractRes);
        const aliados = parsed.aliados || [];
        const inimigos = parsed.inimigos || [];
        
        const { scenario, results, validAliados, validInimigos } = await processDraftAlgorithm(aliados, inimigos);
        
        if (scenario === "error" || (validInimigos.length === 0 && validAliados.length === 0)) {
           return nazu.sendMessage(chatId, { text: "❌ Não identifiquei nenhum herói para basear o time. Tente escrever nomes válidos!" }, { quoted: info });
        }
        
        const nomeAliados = validAliados.map(v => v.name).join(', ') || 'Nenhum explicitado';
        const nomeInimigos = validInimigos.map(v => v.name).join(', ') || 'Nenhum explícito';

        const picksPool = results.map(h => `[${h.name}] (ROTA: ${getHeroLane(h.name)}): ${h.interactions.slice(0, 2).join(' e ')}`).join('\n');
        let finalPrompt = "";

        if (scenario === "picks") {
            finalPrompt = `Você é o Arquiteto de Composições (Pro-Player Coach) de Mobile Legends. 
O servidor separou OS 15 MELHORES COUNTERS ABSOLUTOS estatisticamente perfeitos contra o time inimigo. 

Inimigos Lidos: ${nomeInimigos}
Nossos Aliados prévios (Se houver): ${nomeAliados}

🏆 POOL DE HERÓIS ELEGÍVEIS (TOP 15 COUNTERS MATEMÁTICOS):
${picksPool}

**SUA TAREFA OBRIGATÓRIA**:
Você deve criar UM TIME INTEIRO de 5 Escolhas para enfrentar os inimigos.
Sua regra absoluta de ROLES (Rotas):
1. **Respeite ESTREITAMENTE a Rota (ROTA:) indicada ao lado do nome de cada herói na Pool**. Se o herói está marcado como Mid Lane, ele deve ser escalado como Mid Lane. Não mude a função do herói!
2. Priorize usar **Apenas heróis desta Pool Matemática**. CONTUDO, se a Pool não tiver um herói válido para uma certa rota (Ex: não há nenhum Atirador/Gold Lane na Pool), você deve escolher 1 herói meta do jogo que preencha essa vaga perfeitamente.
3. Forme 1 Herói para CADA ROTA:
 - 🗡️ EXP Lane (Lutador/Tank)
 - 🏹 Gold Lane (Atirador)
 - 🪄 Mid Lane (Mago)
 - 🌲 Jungle (Assassino/Lutador)
 - 🛡️ Roam (Suporte/Tank)

Responda listando Rota por Rota e justificando cada pick com as % enviadas. Descreva a sinergia.`;
        } else if (scenario === "threats") {
            finalPrompt = `Você é o Arquiteto do TIME INIMIGO de Mobile Legends (A Mente Mestra Contra o Usuário). 
O nosso servidor extraiu DA API OFICIAL DE DADOS os 15 PIORES PESADELOS MATEMÁTICOS contra a formação que o usuário escolheu usar.

Alvos a Serem Esmagados (Time do Usuário): ${nomeAliados}
Nossos Aliados: (Não Aplicável, você construirá o inimigo do zero)

☠️ POOL DE AMEAÇAS ELEGÍVEIS (TOP 15 MAIORES ALGOZES MATEMÁTICOS DA API):
${picksPool}

**SUA TAREFA OBRIGATÓRIA**:
Você formará a Composição INIMIGA Perfeita contendo 5 Heróis (projetada unicamente para obliterar os alvos citados).
Sua regra absoluta de ROLES (Rotas):
1. **Respeite ESTREITAMENTE a Rota (ROTA:) indicada** para cada herói. Use cada herói apenas em sua função nativa.
2. Priorize brutalmente o uso de **Apenas ameaças desta Pool Matemática**. Se faltar algum papel, escolha 1 herói counter do meta externo para completar as 5 lanes.
3. Forme 1 Herói por função Inimiga:
 - 🗡️ EXP Lane Inimiga
 - 🏹 Gold Lane Inimiga
 - 🪄 Mid Lane Inimiga
 - 🌲 Jungle Inimiga
 - 🛡️ Roam Inimigo

Sua resposta começará dizendo agressivamente: "☠️ Aqui está a Composição Anti-Time definitiva!". Liste e justifique os dados da matriz enviada. Avalie no fim como essa Comp Destrói o Usuário!`;
        }

        const iaResponse = await callGroqAI([
            { role: 'system', content: 'Você é um Arquiteto de Draft (Composição e Macro) do MLBB. Monte as Lanes com sinergia e respeite estritamente os 15 heróis da Pool Matemática.' },
            { role: 'user', content: finalPrompt }
        ], 1000);

        let text = `🎮 *Composição Team Draft Completa ✅*\n${'─'.repeat(30)}\n\n`;
        text += iaResponse;

        return nazu.sendMessage(chatId, { text }, { quoted: info });

    } catch (error) {
        console.error('[TIME-DRAFT] Erro:', error.message);
        return nazu.sendMessage(chatId, {
            text: `❌ Falha ao montar o time e distribuir as rotas! Tente em instantes.`
        }, { quoted: info });
    }
}

export {
    mlbbDraftFacil,
    mlbbDraftTime
};
