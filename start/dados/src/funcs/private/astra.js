import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import userContextDB from '../../utils/userContextDB.js';
import { search } from '../utils/search.js';
import { getAllMedia, downloadMedia } from '../downloads/alldl.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const HISTORY_PATH = path.join(__dirname, '../../../database/astra_history.json');

// ============================================================================
// CONFIGURAÇÃO E CONSTANTES
// ============================================================================

// 1. OPENCODE API (EXCLUSIVAMENTE GPT-5.6-LUNA)
const OPENCODE_API_KEY = process.env.OPENCODE_API_KEY || '';
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
const OPENCODE_MODEL = 'gpt-5.6-luna';

// 2. GROQ API (FALLBACK AUTOMÁTICO DE SALVAGUARDA)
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

const API_TIMEOUT = 45000; 
const MAX_HISTORY_MESSAGES = 10;

// ============================================================================
// PERSONALIDADE E PROMPT
// ============================================================================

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

// ============================================================================
// GERENCIAMENTO DE MEMÓRIA
// ============================================================================

function loadHistorico() {
  try {
    if (fs.existsSync(HISTORY_PATH)) {
      return JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf-8'));
    }
  } catch (e) {
    console.error('[Astra] Erro ao carregar histórico persistente:', e.message);
  }
  return {};
}

let historicoAstra = loadHistorico();

function saveHistorico() {
  try {
    fs.writeFileSync(HISTORY_PATH, JSON.stringify(historicoAstra, null, 2), 'utf-8');
  } catch (e) {
    console.error('[Astra] Erro ao salvar histórico persistente:', e.message);
  }
}

function updateHistorico(userId, role, content) {
  if (!content || String(content).trim() === '') content = "[Conteúdo Vazio]";
  if (!historicoAstra[userId]) historicoAstra[userId] = [];
  historicoAstra[userId].push({ role, content });
  if (historicoAstra[userId].length > MAX_HISTORY_MESSAGES) historicoAstra[userId].shift();
  saveHistorico();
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

// ============================================================================
// PROCESSAMENTO DE MENSAGENS COM FALLBACK (OPENCODE GPT-5.6-LUNA -> GROQ)
// ============================================================================

async function processAstraMessage(userId, userName, text, userContext) {
  if (!text || String(text).trim() === '') text = "[Mensagem vazia ou envio de mídia s/ legenda]";
  try {
    let contextStr = `\n\n[MEMÓRIA DO USUÁRIO]\n`;
    contextStr += `ID: ${userId}\n`;
    contextStr += `Nome conhecido: ${userContext.nome || 'Ainda não perguntei'}\n`;
    contextStr += `Apelidos usados: ${userContext.apelidos.join(', ') || 'Nenhum ainda'}\n`;
    contextStr += `Interesses: ${userContext.preferencias.gostos.join(', ')}\n`;
    
    const messages = [
      { role: 'system', content: ASTRA_SYSTEM_PROMPT + contextStr },
      ...(historicoAstra[userId] || []),
      { role: 'user', content: text }
    ];

    let aiContent = null;
    const formattedPrompt = formatMessagesToInputPrompt(messages);

    // 1. TENTATIVA EXCLUSIVA COM OPENCODE GPT-5.6-LUNA
    try {
      const response = await axios.post(OPENCODE_API_URL, {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: { effort: 'medium' },
        input: formattedPrompt
      }, {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: API_TIMEOUT
      });

      const msgObj = response.data?.output?.find(o => o.type === 'message');
      if (msgObj?.content?.[0]?.text) {
        aiContent = msgObj.content[0].text;
        console.log(`[Astra] ✓ Sucesso via OpenCode GPT-5.6-Luna`);
      }
    } catch (openCodeErr) {
      console.warn(`[Astra] OpenCode GPT-5.6-Luna falhou:`, openCodeErr.message);
    }

    // 2. FALLBACK GROQ SE OPENCODE FALHAR
    if (!aiContent) {
      console.warn('[Astra] OpenCode GPT-5.6-Luna indisponível. Redirecionando para Groq AI...');
      for (let attempt = 0; attempt < GROQ_API_KEYS.length; attempt++) {
        const key = getNextGroqKey();
        try {
          const response = await axios.post(GROQ_API_URL, {
            messages,
            model: GROQ_MODEL,
            temperature: 0.7,
            max_tokens: 1500
          }, {
            headers: {
              'Authorization': `Bearer ${key}`,
              'Content-Type': 'application/json'
            },
            timeout: API_TIMEOUT
          });

          if (response?.data?.choices?.[0]?.message?.content) {
            aiContent = response.data.choices[0].message.content;
            break;
          }
        } catch (groqErr) {
          console.error(`[Astra] Groq chave ${attempt + 1} falhou:`, groqErr.message);
        }
      }
    }

    if (!aiContent) {
      throw new Error('Todos os provedores de IA falharam');
    }
    
    updateHistorico(userId, 'user', text);
    updateHistorico(userId, 'assistant', aiContent);
    userContextDB.registerInteraction(userId, text);

    const lowerText = text.toLowerCase();
    if (lowerText.includes('meu nome é ') || lowerText.includes('me chame de ')) {
      const parts = text.split(/é|de/i);
      if (parts[1]) {
        const novoNome = parts[1].trim().split(' ')[0].replace(/[.!?]/g, '');
        userContextDB.updateUserInfo(userId, novoNome);
      }
    }
    
    if (lowerText.includes('eu gosto de ') || lowerText.includes('eu amo ')) {
      const match = text.match(/(?:gosto de|amo) ([\w\sáâãéêíóôõúç]+)/i);
      if (match && match[1]) {
        userContextDB.addUserPreference(userId, 'gostos', match[1].trim());
      }
    }
    
    if (lowerText.includes('não gosto de ') || lowerText.includes('eu odeio ')) {
      const match = text.match(/(?:não gosto de|odeio) ([\w\sáâãéêíóôõúç]+)/i);
      if (match && match[1]) {
        userContextDB.addUserPreference(userId, 'nao_gostos', match[1].trim());
      }
    }

    return aiContent;
  } catch (error) {
    console.error('[Astra] Erro no processamento de mensagens Astra:', error.message);
    return 'Desculpe, tive um probleminha aqui no meu sistema agora. Pode tentar falar de novo em um minutinho? 🥺';
  }
}

export { processAstraMessage };
