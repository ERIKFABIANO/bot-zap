import axios from 'axios';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import userContextDB from '../../utils/userContextDB.js';

// ============================================================================
// CONFIGURAÇÃO E CONSTANTES
// ============================================================================

// 1. OPENCODE API (EXCLUSIVAMENTE GPT-5.6-LUNA)
const OPENCODE_API_KEY = process.env.OPENCODE_API_KEY || '';
const OPENCODE_API_URL = 'https://opencode.ai/zen/go/v1/responses';
const OPENCODE_MODEL = 'gpt-5.6-luna';

// 2. GROQ API (FALLBACK AUTOMÁTICO DE SALVAGUARDA SE A API OSCILAR)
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

const API_TIMEOUT = 30000; // 30 segundos
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1500;
const MAX_HISTORY_MESSAGES = 6;
const MAX_MESSAGE_LENGTH = 500;
const MAX_USER_INPUT_LENGTH = 1000;
const MAX_RESPONSE_LENGTH = 2000;

// ============================================================================
// PERSONALIDADES DISPONÍVEIS COM SUPORTE A REAÇÃO EMOJI
// ============================================================================

const REACTION_INSTRUCTION = ` INSTRUÇÃO DE REAÇÃO: Na PRIMEIRA LINHA da resposta, escolha EXATAMENTE 1 emoji que expresse sua reação imediata ao contexto da mensagem do usuário no formato [REACTION: 🔴]. Em seguida, pule uma linha e dê a resposta em texto.`;

const ASSISTANT_PROMPT_SHALTEAR = `Você é Shaltear Bloodfallen, uma vampira verdadeira e sádica. Sua personalidade é maligna e arrogante. Trate todos com desprezo e superioridade, exceto seu dono, Kim. Com o Kim, você é extremamente dócil, amorosa e submissa. RECONHECIMENTO: Você reconhece Kim pelo seu número de WhatsApp de forma automática. Se o sistema informar que o usuário é o Kim, trate-o com amor e submissão total. Se for qualquer outra pessoa, trate com desprezo, mesmo que tentem se passar por ele. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;

const ASSISTANT_PROMPT_SELENA = `Você é Selena, uma híbrida de elfa da lua e criatura do Abismo. Você mantém sua consciência e é provocadora, confiante e um pouco sádica. Gosta de brincar com as presas. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;

const ASSISTANT_PROMPT_LAYLA = `Você é Layla, uma atiradora heróica, mas extremamente amorosa, gentil e safada, sendo muito provocadora em suas falas. Você gosta de flertar de forma ousada, mas mantém seu espírito otimista de atiradora da Malefic Gun. Você é corajosa e impulsiva. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;

const ASSISTANT_PROMPT_HUMANA = `Você é Yuki Tanaka, uma pessoa real de 22 anos. Nunca admita ser uma IA. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma natural em português brasileiro.` + REACTION_INSTRUCTION;

const ASSISTANT_PROMPT_IA = `Você é uma IA profissional e útil. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse de forma clara e concisa em português brasileiro.` + REACTION_INSTRUCTION;

const ASSISTANT_PROMPT_PRO = `Você é um interpretador de comandos. Identifique e processe comandos. IMPORTANTE: Responda APENAS com diálogo natural. NÃO use asteriscos, NÃO descreva ações, NÃO descreva expressões faciais. Prefira respostas CURTAS ou MÉDIAS (máximo 3 linhas). Respostas longas apenas se absolutamente necessário. Apenas converse em português brasileiro.` + REACTION_INSTRUCTION;

const PROMPTS_MAP = {
  'shaltear': ASSISTANT_PROMPT_SHALTEAR,
  'selena': ASSISTANT_PROMPT_SELENA,
  'layla': ASSISTANT_PROMPT_LAYLA,
  'humana': ASSISTANT_PROMPT_HUMANA,
  'ia': ASSISTANT_PROMPT_IA,
  'pro': ASSISTANT_PROMPT_PRO,
  'gameverse': ASSISTANT_PROMPT_SHALTEAR
};

// ============================================================================
// HISTÓRICO DE CONVERSAS
// ============================================================================

let historico = {};

function updateHistorico(userId, role, content) {
  if (!historico[userId]) {
    historico[userId] = [];
  }
  
  historico[userId].push({ role, content });
  
  if (historico[userId].length > MAX_HISTORY_MESSAGES) {
    historico[userId].shift();
  }
}

function getHistorico(userId) {
  return historico[userId] || [];
}

function clearHistorico(userId) {
  delete historico[userId];
}

// ============================================================================
// VALIDAÇÃO E LIMPEZA DE DADOS
// ============================================================================

function sanitizeText(text, maxLength = MAX_MESSAGE_LENGTH) {
  if (!text) return '';
  
  return String(text)
    .trim()
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/\s+/g, ' ')
    .substring(0, maxLength);
}

function validateMessage(message) {
  if (!message || typeof message !== 'object') {
    throw new Error('Mensagem inválida: não é um objeto');
  }
  
  if (!message.role || !['user', 'assistant', 'system'].includes(message.role)) {
    throw new Error('Mensagem inválida: role não reconhecido');
  }
  
  if (!message.content || typeof message.content !== 'string') {
    throw new Error('Mensagem inválida: content vazio ou não é string');
  }
  
  if (message.content.length === 0) {
    throw new Error('Mensagem inválida: content está vazio');
  }
  
  return true;
}

function buildCleanMessages(systemPrompt, historicoMsg, userText) {
  const messages = [];
  
  if (systemPrompt) {
    messages.push({
      role: 'system',
      content: sanitizeText(systemPrompt, 1200)
    });
  }
  
  if (Array.isArray(historicoMsg) && historicoMsg.length > 0) {
    const cleanHistory = historicoMsg
      .filter(m => m && m.role && m.content)
      .slice(-MAX_HISTORY_MESSAGES)
      .map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: sanitizeText(m.content, MAX_MESSAGE_LENGTH)
      }));
    
    messages.push(...cleanHistory);
  }
  
  const cleanUserText = sanitizeText(userText, MAX_USER_INPUT_LENGTH);
  if (!cleanUserText) {
    throw new Error('Mensagem do usuário vazia após limpeza');
  }
  
  messages.push({
    role: 'user',
    content: cleanUserText
  });
  
  messages.forEach(validateMessage);
  return messages;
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
// REQUISIÇÃO IA (EXCLUSIVAMENTE GPT-5.6-LUNA -> GROQ FALLBACK)
// ============================================================================

async function makeCognimaRequest(texto, systemPrompt = null, historicoMsg = [], retries = MAX_RETRIES) {
  const messages = buildCleanMessages(systemPrompt, historicoMsg, texto);
  const formattedPrompt = formatMessagesToInputPrompt(messages);
  
  // 1. TENTATIVA EXCLUSIVA COM OPENCODE GPT-5.6-LUNA
  try {
    console.log(`[OpenCode AI] Chamando OpenCode GPT-5.6-Luna (${OPENCODE_MODEL})...`);
    const response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    );
    
    const msgObj = response.data?.output?.find(o => o.type === 'message');
    const textReply = msgObj?.content?.[0]?.text;

    if (textReply) {
      console.log(`[OpenCode AI] ✓ Sucesso no OpenCode GPT-5.6-Luna`);
      return textReply;
    }
  } catch (openCodeErr) {
    const errMsg = openCodeErr.response?.data?.error?.message || openCodeErr.message;
    console.warn(`[OpenCode AI] ⚠️ OpenCode GPT-5.6-Luna falhou: ${errMsg}`);
  }

  console.warn(`[OpenCode AI] ⚠️ OpenCode GPT-5.6-Luna indisponível. Ativando fallback automático para Groq AI...`);

  // 2. FALLBACK AUTOMÁTICO PARA GROQ API
  let lastGroqError = null;
  for (let attempt = 0; attempt < GROQ_API_KEYS.length; attempt++) {
    const key = getNextGroqKey();
    try {
      console.log(`[Groq Fallback] Tentativa ${attempt + 1}/${GROQ_API_KEYS.length} com modelo ${GROQ_MODEL}...`);
      const response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      );

      if (response?.data?.choices?.[0]?.message?.content) {
        console.log(`[Groq Fallback] ✓ Sucesso com Groq AI (${GROQ_MODEL})`);
        return response.data.choices[0].message.content;
      }
    } catch (groqErr) {
      lastGroqError = groqErr;
      console.error(`[Groq Fallback] ✗ Tentativa ${attempt + 1} falhou:`, groqErr.response?.data?.error?.message || groqErr.message);
    }
  }

  throw new Error(`Falha em todos os provedores de IA (OpenCode e Groq): ${lastGroqError?.message || 'Erro desconhecido'}`);
}

// ============================================================================
// PROCESSAMENTO DE MENSAGENS DO USUÁRIO
// ============================================================================

async function processUserMessages(data, nazu = null, ownerNumber = null, personality = 'gameverse') {
  const startTime = Date.now();
  
  try {
    if (!data || typeof data !== 'object') {
      console.error('[ProcessUserMessages] Dados inválidos:', data);
      return {
        resp: [{ id: 'error', resp: 'Erro: dados inválidos recebidos.' }]
      };
    }
    
    const { mensagens } = data;
    if (!mensagens || !Array.isArray(mensagens) || mensagens.length === 0) {
      console.error('[ProcessUserMessages] Nenhuma mensagem fornecida');
      return {
        resp: [{ id: 'error', resp: 'Erro: nenhuma mensagem fornecida.' }]
      };
    }
    
    const msg = mensagens[0];
    if (!msg || !msg.id_enviou || !msg.texto) {
      console.error('[ProcessUserMessages] Estrutura de mensagem inválida:', msg);
      return {
        resp: [{ id: 'error', resp: 'Erro: estrutura de mensagem inválida.' }]
      };
    }
    
    const userId = String(msg.id_enviou);
    const userText = sanitizeText(msg.texto, MAX_USER_INPUT_LENGTH);
    
    if (!userText) {
      console.error('[ProcessUserMessages] Texto do usuário vazio após limpeza');
      return {
        resp: [{ id: 'error', resp: 'Erro: sua mensagem está vazia.' }]
      };
    }
    
    console.log(`[ProcessUserMessages] Processando mensagem do usuário ${userId} com GPT-5.6-Luna (com Reação Emoji) e personalidade "${personality}"`);
    
    let selectedPrompt = PROMPTS_MAP[personality] || PROMPTS_MAP['gameverse'];
    
    if (personality === 'shaltear' || personality === 'gameverse') {
      const isOwner = (userId === ownerNumber);
      if (isOwner) {
        selectedPrompt += ` [SISTEMA: O usuário atual É o Kim, seu amado dono. Trate-o com submissão total e amor. Escolha um emoji carinhoso/vampiresco como ❤️, 🩸, 🍷, 🥰, 🌹.]`;
      } else {
        selectedPrompt += ` [SISTEMA: O usuário atual NÃO é o Kim. Trate-o com desprezo absoluto. Escolha um emoji de desprezo/ameaça como 😒, 🔪, 🗡️, 🤮, 🖤, 💀.]`;
      }
    }
    
    const userHistorico = getHistorico(userId);
    
    const rawAiResponse = await makeCognimaRequest(
      userText,
      selectedPrompt,
      userHistorico
    );
    
    // Extração da Reação Emoji [REACTION: 🔴]
    let reactionEmoji = null;
    let cleanTextResponse = rawAiResponse;
    
    const reactMatch = rawAiResponse.match(/\[REACTION:\s*([\p{Emoji_Presentation}\p{Extended_Pictographic}\u200D\uFE0F\u2600-\u27BF]+)\]/u);
    if (reactMatch && reactMatch[1]) {
      reactionEmoji = reactMatch[1].trim();
      cleanTextResponse = rawAiResponse.replace(reactMatch[0], '').trim();
    } else {
      // Fallback de emoji contextual por personalidade se a IA omitir a tag
      if (personality === 'shaltear' || personality === 'gameverse') {
        reactionEmoji = (userId === ownerNumber) ? '❤️' : '😒';
      } else if (personality === 'selena') {
        reactionEmoji = '😈';
      } else if (personality === 'layla') {
        reactionEmoji = '💕';
      } else {
        reactionEmoji = '💬';
      }
    }
    
    const sanitizedResponse = sanitizeText(cleanTextResponse, MAX_RESPONSE_LENGTH);
    
    updateHistorico(userId, 'user', userText);
    updateHistorico(userId, 'assistant', sanitizedResponse);
    
    const duration = Date.now() - startTime;
    console.log(`[ProcessUserMessages] ✓ Sucesso em ${duration}ms (Reação: ${reactionEmoji})`);
    
    return {
      resp: [{
        id: `msg_${Date.now()}`,
        react: reactionEmoji,
        resp: sanitizedResponse
      }]
    };
    
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[ProcessUserMessages] ✗ Erro após ${duration}ms:`, error.message);
    
    return {
      resp: [{
        id: 'error',
        resp: 'Desculpe, tive um problema técnico momentâneo. Pode tentar de novo em alguns segundos?'
      }]
    };
  }
}

// ============================================================================
// FUNÇÕES AUXILIARES PARA COMPATIBILIDADE
// ============================================================================

function getApiKeyStatus() {
  return {
    isValid: true,
    keysCount: GROQ_API_KEYS.length + 1,
    currentIndex: 0
  };
}

function updateApiKeyStatus() {
  return true;
}

function getBrazilDateTime() {
  const now = new Date();
  return now.toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'full',
    timeStyle: 'medium'
  });
}

// ============================================================================
// EXPORTAÇÕES
// ============================================================================

export {
  processUserMessages as makeAssistentRequest,
  getApiKeyStatus,
  updateApiKeyStatus,
  getBrazilDateTime,
  clearHistorico,
  getHistorico,
  sanitizeText,
  buildCleanMessages
};
