import { installLinkPreviewSupport } from './utils/linkPreviews.js';
import a, { useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, makeCacheableSignalKeyStore, Browsers } from 'whaileys';
const makeWASocket = a.default;
import { Boom } from '@hapi/boom';
import NodeCache from 'node-cache';
import readline from 'readline';
import pino from 'pino';
import fs from 'fs';
const fsPromises = fs.promises;
import path, { dirname, join } from 'path';
import qrcode from 'qrcode-terminal';


import { fileURLToPath } from 'url';
import crypto from 'crypto';
import axios from 'axios';

import PerformanceOptimizer from './utils/performanceOptimizer.js';
import { DATABASE_DIR, GRUPOS_DIR, GLOBAL_BLACKLIST_FILE } from './utils/paths.js';
import RentalExpirationManager from './utils/rentalExpirationManager.js';
import { loadMsgBotOn, getGroupRentalStatus } from './utils/database.js';
import { buildUserId } from './utils/helpers.js';
import indexModule from './index.js';
import { initBackupScheduler } from './funcs/pokemon/core/backup.js';
import { checkpointPokemonDatabase } from './funcs/pokemon/core/database.js';
import { recordBotMessage } from './utils/botMessageTracker.js';
import referralManager from './utils/referralManager.js';
import { startGameverseBroadcastCache, stopGameverseBroadcastCache } from './funcs/utils/gameverseTransmission.js';
import { parseCanaryChats, isCanaryAllowed, applyCanaryGuard } from './utils/canaryMode.js';
import { trackReferralParticipants, trackReferralMessage } from './utils/referral/events.js';
import { renderReferralCard } from './utils/referral/cards.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class MessageQueue {
    constructor(maxWorkers = 4, batchSize = 10, messagesPerBatch = 2) {
        this.queue = [];
        this.maxWorkers = maxWorkers;
        this.batchSize = batchSize;
        this.messagesPerBatch = messagesPerBatch;
        this.activeWorkers = 0;
        this.isProcessing = false;
        this.acceptingMessages = true;
        this.processingInterval = null;
        this.errorHandler = null;
        this.stats = {
            totalProcessed: 0,
            totalErrors: 0,
            currentQueueLength: 0,
            startTime: Date.now(),
            batchesProcessed: 0,
            avgBatchTime: 0
        };
        this.idCounter = 0; // Contador simples ao invés de crypto.randomUUID()
    }

    setErrorHandler(handler) {
        this.errorHandler = handler;
    }

    async add(message, processor) {
        if (!this.acceptingMessages) {
            throw new Error('MessageQueue is shutting down');
        }
        return new Promise((resolve, reject) => {
            this.queue.push({
                message,
                processor,
                resolve,
                reject,
                timestamp: Date.now(),
                id: `msg_${++this.idCounter}_${Date.now()}`
            });
            
            this.stats.currentQueueLength = this.queue.length;
            
            if (!this.isProcessing) {
                this.startProcessing();
            }
        });
    }

    startProcessing() {
        if (this.isProcessing) return;
        
        this.isProcessing = true;
        // Usa processo recursivo em vez de setInterval para melhor performance
        this.processQueue();
    }

    stopProcessing() {
        this.isProcessing = false;
    }

    resume() {
        if (!this.isProcessing) {
            console.log('[MessageQueue] Retomando processamento');
            this.startProcessing();
        }
    }

    async processQueue() {
        // Processa mensagens em lotes paralelos
        while (this.isProcessing && this.queue.length > 0) {
            // Calcula quantos lotes podemos processar
            // Respect maxWorkers. The previous calculation could schedule
            // batchSize × messagesPerBatch processors at once (80 with the
            // production settings) even though maxWorkers was 16.
            const availableWorkerSlots = Math.max(0, this.maxWorkers - this.activeWorkers);
            const batchesAllowedByWorkers = Math.max(1, Math.floor(availableWorkerSlots / this.messagesPerBatch));
            const availableBatches = Math.min(
                this.batchSize,
                batchesAllowedByWorkers,
                Math.ceil(this.queue.length / this.messagesPerBatch)
            );

            if (availableBatches === 0) break;

            // Cria array de lotes
            const batches = [];
            for (let i = 0; i < availableBatches && this.queue.length > 0; i++) {
                const batchItems = [];
                for (let j = 0; j < this.messagesPerBatch && this.queue.length > 0; j++) {
                    const item = this.queue.shift();
                    if (item) batchItems.push(item);
                }
                if (batchItems.length > 0) {
                    batches.push(batchItems);
                }
            }

            this.stats.currentQueueLength = this.queue.length;

            // Processa todos os lotes em paralelo
            const batchStartTime = Date.now();
            await Promise.allSettled(
                batches.map(batch => this.processBatch(batch))
            );
            
            const batchDuration = Date.now() - batchStartTime;
            this.stats.batchesProcessed++;
            this.stats.avgBatchTime = 
                (this.stats.avgBatchTime * (this.stats.batchesProcessed - 1) + batchDuration) / 
                this.stats.batchesProcessed;
        }

        if (this.queue.length === 0) {
            this.stopProcessing();
        }
    }

    async processBatch(batchItems) {
        // Processa todas as mensagens do lote em paralelo
        const batchPromises = batchItems.map(item => this.processItem(item));
        
        const results = await Promise.allSettled(batchPromises);
        
        // Contabiliza resultados
        results.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                this.stats.totalProcessed++;
            } else {
                this.stats.totalErrors++;
            }
        });
    }

    async processItem(item) {
        const { message, processor, resolve, reject } = item;
        this.activeWorkers += 1;
        try {
            const result = await processor(message);
            resolve(result);
            return result;
        } catch (error) {
            await this.handleProcessingError(item, error);
            reject(error);
            throw error;
        } finally {
            this.activeWorkers = Math.max(0, this.activeWorkers - 1);
        }
    }

    async handleProcessingError(item, error) {
        this.stats.totalErrors++;
        
        console.error(`❌ Queue processing error for message ${item.id}:`, error.message);
        
        if (this.errorHandler) {
            try {
                await this.errorHandler(item, error);
            } catch (handlerError) {
                console.error('❌ Error handler failed:', handlerError.message);
            }
        }
        
    }

    getStatus() {
        const uptime = Date.now() - this.stats.startTime;
        return {
            queueLength: this.queue.length,
            activeWorkers: this.activeWorkers,
            maxWorkers: this.maxWorkers,
            batchSize: this.batchSize,
            messagesPerBatch: this.messagesPerBatch,
            isProcessing: this.isProcessing,
            totalProcessed: this.stats.totalProcessed,
            totalErrors: this.stats.totalErrors,
            currentQueueLength: this.stats.currentQueueLength,
            batchesProcessed: this.stats.batchesProcessed,
            avgBatchTime: Math.round(this.stats.avgBatchTime),
            uptime: uptime,
            uptimeFormatted: this.formatUptime(uptime),
            throughput: this.stats.totalProcessed > 0 ?
                (this.stats.totalProcessed / (uptime / 1000)).toFixed(2) : 0,
            errorRate: this.stats.totalProcessed > 0 ?
                ((this.stats.totalErrors / this.stats.totalProcessed) * 100).toFixed(2) : 0
        };
    }

    formatUptime(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }

    clear() {
        // Rejeita todas as mensagens pendentes antes de limpar
        this.queue.forEach(item => {
            if (item.reject) {
                item.reject(new Error('Queue cleared'));
            }
        });
        this.queue = [];
        this.stats.currentQueueLength = 0;
        this.stopProcessing();
    }

    async shutdown({ timeoutMs = 12000 } = {}) {
        console.log('🛑 Fechando entrada e drenando MessageQueue...');
        this.acceptingMessages = false;

        // Não descarta comandos já recebidos: deixa a fila e os workers ativos
        // terminarem dentro do prazo antes de encerrar o processo.
        if (this.queue.length > 0 && !this.isProcessing) this.startProcessing();
        const shutdownTimeout = timeoutMs;
        const startTime = Date.now();

        while ((this.queue.length > 0 || this.activeWorkers > 0) && (Date.now() - startTime) < shutdownTimeout) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        if (this.queue.length > 0 || this.activeWorkers > 0) {
            console.warn(`⚠️ Encerrando ${this.queue.length} mensagem(ns) pendente(s) e ${this.activeWorkers} worker(s) após o prazo de shutdown`);
            this.clear();
        } else {
            this.stopProcessing();
        }
        console.log('✅ MessageQueue drenado');
    }
}

const messageQueue = new MessageQueue(16, 20, 4); // 16 workers, 20 lotes, 4 mensagens por lote (alta performance)

const configPath = path.join(__dirname, "config.json");
let config;
let DEBUG_MODE = false; // Modo debug para logs detalhados
let isShuttingDown = false;

// Validação de configuração
try {
    const configContent = fs.readFileSync(configPath, "utf8");
    config = JSON.parse(configContent);
    
    // Valida campos obrigatórios
    if (!config.prefixo || !config.nomebot || !config.numerodono) {
        throw new Error('Configuração inválida: campos obrigatórios ausentes (prefixo, nomebot, numerodono)');
    }
    
    // Ativa modo debug se configurado
    DEBUG_MODE = config.debug === true || process.env.GAMEVERSE_DEBUG === '1';
    if (DEBUG_MODE) {
        console.log('🐛 Modo DEBUG ativado - Logs detalhados habilitados');
    }
} catch (err) {
    console.error(`❌ Erro ao carregar configuração: ${err.message}`);
    process.exit(1);
}


const performanceOptimizer = new PerformanceOptimizer();

const {
    prefixo,
    nomebot,
    nomedono,
    numerodono
} = config;

const rentalExpirationManager = new RentalExpirationManager(null, {
    ownerNumber: numerodono,
    ownerName: nomedono,
    checkInterval: '0 */6 * * *',
    warningDays: 3,
    finalWarningDays: 1,
    cleanupDelayHours: 24,
    enableNotifications: true,
    enableAutoCleanup: true,
    logFile: path.join(__dirname, '../logs/rental_expiration.log')
});

const logger = pino({
    level: 'silent'
});

const AUTH_DIR = path.join(DATABASE_DIR, 'qr-code');

const GLOBAL_BLACKLIST_PATH = GLOBAL_BLACKLIST_FILE;

let msgRetryCounterCache;
let messagesCache;

async function initializeOptimizedCaches() {
    try {
        await performanceOptimizer.initialize();
        
        msgRetryCounterCache = {
            get: (key) => performanceOptimizer.cacheGet('msgRetry', key),
            set: (key, value, ttl) => performanceOptimizer.cacheSet('msgRetry', key, value, ttl),
            del: (key) => performanceOptimizer.modules.cacheManager?.del('msgRetry', key)
        };
        
        messagesCache = new Map();
        
    } catch (error) {
        console.error('❌ Erro ao inicializar sistema de otimização:', error.message);
        
        msgRetryCounterCache = new NodeCache({
            stdTTL: 5 * 60,
            useClones: false
        });
        messagesCache = new Map();
        
    }
}
const codeMode = process.argv.includes('--code') || process.env.GAMEVERSE_CODE_MODE === '1';
// Modo canário (teste com o bot real em poucos chats): ver utils/canaryMode.js.
const canaryChats = parseCanaryChats(process.env.GAMEVERSE_CANARY_CHATS, { ownerNumbers: [config.numerodono, config.lidowner] });

// Cleanup otimizado do cache de mensagens
let cacheCleanupInterval = null;
const setupMessagesCacheCleanup = () => {
    if (cacheCleanupInterval) clearInterval(cacheCleanupInterval);
    
    cacheCleanupInterval = setInterval(() => {
        if (!messagesCache || messagesCache.size <= 3000) return;
        
        const keysToDelete = Math.floor(messagesCache.size * 0.4); // Remove 40% dos mais antigos
        const keys = Array.from(messagesCache.keys()).slice(0, keysToDelete);
        keys.forEach(key => messagesCache.delete(key));
        
        console.log(`🧹 Cache limpo: ${keysToDelete} mensagens removidas (total: ${messagesCache.size})`);
    }, 300000); // A cada 5 minutos
};

// Inicia cleanup quando o bot conectar
const startCacheCleanup = () => {
    setupMessagesCacheCleanup();
};

const ask = (question) => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    return new Promise((resolve) => rl.question(question, (answer) => {
        rl.close();
        resolve(answer.trim());
    }));
};

async function clearAuthDir(dirToRemove = AUTH_DIR) {
    // Mantém compatibilidade com múltiplas instâncias (ex: sub-bots) e com versões antigas do Node.
    try {
        const normalized = path.resolve(dirToRemove);

        // Guardrails: evita apagar diretórios perigosos.
        const rootPath = path.parse(normalized).root;
        if (normalized === rootPath) {
            console.error(`❌ Abortando limpeza: caminho inválido (${normalized})`);
            return;
        }

        const normalizedParts = normalized.split(path.sep).filter(Boolean);
        const looksLikeAuthDir = normalizedParts.includes('qr-code') || normalizedParts.includes('auth');
        if (!looksLikeAuthDir) {
            console.error(`❌ Abortando limpeza: caminho não parece diretório de auth/qr-code (${normalized})`);
            return;
        }

        if (typeof fs.rm === 'function') {
            await fs.rm(normalized, { recursive: true, force: true });
        } else if (typeof fs.rmdir === 'function') {
            // Node antigo: rmdir recursivo
            await fs.rmdir(normalized, { recursive: true }).catch(() => {});
        } else {
            throw new Error('API de remoção de diretório não disponível (fs.rm/fs.rmdir)');
        }

        console.log(`🗑️ Pasta de autenticação (${normalized}) excluída com sucesso.`);
    } catch (err) {
        console.error(`❌ Erro ao excluir pasta de autenticação (${dirToRemove}): ${err.message}`);
    }
}

const DEFAULT_GROUP_SETTINGS = {
    bemvindo: false,
    welcome: {},
    textbv: '',
    exit: {
        enabled: false,
        text: '',
        image: ''
    },
    blacklist: {},
    x9: false,
    modoindicacao: false,
    legendaindicacao: '',
    fotoindicacao: ''
};

function normalizeGroupSettings(data) {
    const merged = data && typeof data === 'object'
        ? { ...DEFAULT_GROUP_SETTINGS, ...data }
        : { ...DEFAULT_GROUP_SETTINGS };

    if (!merged.welcome || typeof merged.welcome !== 'object') merged.welcome = { image: '' };
    if (merged.textbv && !merged.welcome.text) merged.welcome.text = merged.textbv;
    if (!merged.exit || typeof merged.exit !== 'object') merged.exit = { enabled: false, text: '', image: '' };
    if (!merged.blacklist || typeof merged.blacklist !== 'object') merged.blacklist = {};

    if (typeof merged.textbv !== 'string') merged.textbv = '';
    if (typeof merged.bemvindo !== 'boolean') merged.bemvindo = false;
    if (typeof merged.x9 !== 'boolean') merged.x9 = false;
    if (typeof merged.modoindicacao !== 'boolean') merged.modoindicacao = false;
    if (typeof merged.legendaindicacao !== 'string') merged.legendaindicacao = '';
    if (typeof merged.fotoindicacao !== 'string') merged.fotoindicacao = '';

    if (typeof merged.exit.enabled !== 'boolean') merged.exit.enabled = false;
    if (typeof merged.exit.text !== 'string') merged.exit.text = '';
    if (typeof merged.exit.image !== 'string') merged.exit.image = '';

    return merged;
}

async function loadGroupSettings(groupId) {
    const groupFilePath = path.join(GRUPOS_DIR, `${groupId}.json`);
    try {
        const data = await fsPromises.readFile(groupFilePath, 'utf-8');
        return normalizeGroupSettings(JSON.parse(data));
    } catch (e) {
        if (e?.code === 'ENOENT') {
            try {
                await fsPromises.mkdir(path.dirname(groupFilePath), { recursive: true });
                const defaults = normalizeGroupSettings();
                await fsPromises.writeFile(groupFilePath, JSON.stringify(defaults, null, 2));
                return defaults;
            } catch (writeErr) {
                console.error(`❌ Erro ao criar configurações do grupo ${groupId}: ${writeErr.message}`);
                return normalizeGroupSettings();
            }
        }
        console.error(`❌ Erro ao ler configurações do grupo ${groupId}: ${e.message}`);
        return normalizeGroupSettings();
    }
}

async function loadGlobalBlacklist() {
    try {
        const data = await fsPromises.readFile(GLOBAL_BLACKLIST_PATH, 'utf-8');
        return JSON.parse(data).users || {};
    } catch (e) {
        console.error(`❌ Erro ao ler blacklist global: ${e.message}`);
        return {};
    }
}

function formatMessageText(template, replacements) {
    let text = template;
    for (const [key, value] of Object.entries(replacements)) {
        text = text.replaceAll(key, value);
    }
    return text;
}

const DEFAULT_PROFILE_PIC_URL = 'https://raw.githubusercontent.com/nazuninha/uploads/main/fotos/1764703300555_g2x024.jpg';
const PROFILE_IMAGE_MODES = new Set(['banner', 'perfil', 'profile', 'avatar', 'foto', 'fotoperfil', 'pp']);

function normalizeParticipantId(participant) {
    if (!participant) return null;

    let id = null;
    if (typeof participant === 'string') {
        id = participant;
    } else if (typeof participant === 'object') {
        id = participant.lid || participant.jid || participant.id || participant.participant || null;
    }

    if (!id || typeof id !== 'string') return null;
    id = id.trim();
    if (!id) return null;

    if (id.includes(':') && id.includes('@')) {
        const suffix = id.slice(id.indexOf('@'));
        id = id.split(':')[0] + suffix;
    }

    return id;
}

function participantTag(participant) {
    const id = normalizeParticipantId(participant) || String(participant || '');
    return id.split('@')[0];
}

function findParticipantCandidates(groupMetadata, participant) {
    const normalized = normalizeParticipantId(participant);
    const candidates = new Set();
    if (normalized) candidates.add(normalized);

    const base = normalized?.split('@')[0];
    const metadataParticipant = groupMetadata?.participants?.find(p => {
        const ids = [p?.lid, p?.jid, p?.id].filter(Boolean).map(normalizeParticipantId);
        return ids.some(id => id === normalized || (base && id?.split('@')[0] === base));
    });

    [metadataParticipant?.lid, metadataParticipant?.jid, metadataParticipant?.id]
        .map(normalizeParticipantId)
        .filter(Boolean)
        .forEach(id => candidates.add(id));

    return Array.from(candidates);
}

async function getParticipantProfilePic(GameverseSock, groupMetadata, participant) {
    const candidates = findParticipantCandidates(groupMetadata, participant);

    for (const candidate of candidates) {
        try {
            const url = await GameverseSock.profilePictureUrl(candidate, 'image');
            if (url) return url;
        } catch (_) {}
    }

    return DEFAULT_PROFILE_PIC_URL;
}

function shouldUseProfileImage(settings = {}) {
    if (!settings.image) return false;
    return PROFILE_IMAGE_MODES.has(String(settings.image).toLowerCase().trim());
}

async function createGroupMessage(GameverseSock, groupMetadata, participants, settings = {}, isWelcome = true) {
    const jsonGp = await loadGroupSettings(groupMetadata.id);
    const cleanParticipants = participants.map(normalizeParticipantId).filter(Boolean);
    const mentions = cleanParticipants.map(p => p);
    const replacements = {
        '#numerodele#': cleanParticipants.map(p => `@${participantTag(p)}`).join(', '),
        '#nomedogp#': groupMetadata.subject || 'Grupo',
        '#desc#': groupMetadata.desc || 'Nenhuma',
        '#membros#': groupMetadata.participants?.length || 0,
    };
    const defaultText = isWelcome ?
        (jsonGp.textbv ? jsonGp.textbv : `╭━━━⊱ 🌟 *BEM-VINDO(A/S)!* 🌟 ⊱━━━╮
│
│ 👤 #numerodele#
│
│ 🏠 Grupo: *#nomedogp#*
│ 👥 Membros: *#membros#*
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯

✨ *Seja bem-vindo(a/s) ao grupo!* ✨`) :
        (jsonGp.exit.text ? jsonGp.exit.text : `╭━━━⊱ 👋 *ATÉ LOGO!* 👋 ⊱━━━╮
│
│ 👤 #numerodele#
│
│ 🚪 Saiu do grupo
│ *#nomedogp#*
│
╰━━━━━━━━━━━━━━━━━━━━━━╯

💫 *Até a próxima!* 💫`);
    const text = formatMessageText(settings.text || defaultText, replacements);
    const message = { text, mentions };

    const imageSetting = settings.image ? String(settings.image).trim() : '';
    const useProfileImage = shouldUseProfileImage(settings);

    if (imageSetting) {
        let imagePayload = null;

        if (useProfileImage) {
            if (cleanParticipants.length === 1) {
                imagePayload = { url: await getParticipantProfilePic(GameverseSock, groupMetadata, cleanParticipants[0]) };
            } else {
                imagePayload = { url: DEFAULT_PROFILE_PIC_URL };
            }
        } else if (imageSetting === 'local') {
            const folder = isWelcome ? 'bemvindo' : 'saiu';
            const localPath = path.join(__dirname, '..', 'midias', folder, `${groupMetadata.id}.jpg`);
            
            // Caminho legado (caso o bot tenha sido movido ou estrutura alterada)
            const legacyPath = path.join(process.cwd(), 'dados', 'midias', folder, `${groupMetadata.id}.jpg`);

            if (fs.existsSync(localPath)) {
                imagePayload = fs.readFileSync(localPath);
            } else if (fs.existsSync(legacyPath)) {
                imagePayload = fs.readFileSync(legacyPath);
            } else {
                // Se configurado local mas arquivo sumiu, tenta usar foto de perfil como fallback dinâmico
                try {
                    const profileUrl = await getParticipantProfilePic(GameverseSock, groupMetadata, cleanParticipants[0]);
                    imagePayload = { url: profileUrl };
                } catch {
                    imagePayload = { url: DEFAULT_PROFILE_PIC_URL };
                }
            }
        } else {
            imagePayload = { url: imageSetting };
        }

        if (imagePayload) {
            message.image = imagePayload;
            message.caption = text;
            delete message.text;
        }
    }

    return message;
}

async function sendReferralWelcome(GameverseSock, groupMetadata, participant, groupSettings) {
    await referralManager.resolveIdentity(GameverseSock, participant);
    const cmdPrefix = config.prefixo || '!';
    const userCode = referralManager.getUserReferralCode(participant);
    const userTag = participant.split('@')[0];
    const groupName = groupMetadata.subject || 'este grupo';
    const groupDesc = groupMetadata.desc || 'Nenhuma';
    const totalMembers = groupMetadata.participants?.length || 0;

    let text = '';

    if (groupSettings.legendaindicacao && groupSettings.legendaindicacao.trim() !== '') {
        text = groupSettings.legendaindicacao
            .replaceAll('#numerodele#', `@${userTag}`)
            .replaceAll('#user#', `@${userTag}`)
            .replaceAll('#codigo#', userCode)
            .replaceAll('#nomedogp#', groupName)
            .replaceAll('#membros#', String(totalMembers))
            .replaceAll('#desc#', groupDesc);

        if (!text.includes(userCode)) {
            text += `\n\n🏷️ *Seu código de indicação:* *${cmdPrefix}codigo ${userCode}*`;
        }
    } else {
        text = `╭━━━✨ *SISTEMA DE INDICAÇÕES* ✨━━━╮\n\n` +
            `✨ *Bem-vindo(a) ao grupo ${groupName}, @${userTag}!*\n` +
            `Este grupo está com o *modo de indicações ativado*!\n\n` +
            `Convide novos membros e suba no ranking de indicações!\n\n` +
            `🏷️ *Seu código de indicação exclusivo:* *${cmdPrefix}codigo ${userCode}*\n\n` +
            `💡 Divulgue o seu código para novos membros! Ao entrarem, eles devem usar *${cmdPrefix}codigo ${userCode}* para registrar a indicação.\n` +
            `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
    }

    text += '\n\n⏱️ O convidado registra o código de quem o convidou em até 24h da primeira entrada. A confirmação exige 48h de observação e 5 mensagens diferentes em pelo menos 2 dias, com intervalo mínimo de 10min. Comandos e repetições não contam. Saída cancela pendentes; pausa/reconexão reinicia as 48h. Você não usa o próprio código.';

    const mentions = [participant];
    const imageSetting = groupSettings.fotoindicacao ? String(groupSettings.fotoindicacao).trim() : '';

    let messageObj = { text, mentions };

    if (imageSetting) {
        let imagePayload = null;
        if (imageSetting === 'perfil' || imageSetting === 'avatar' || imageSetting === 'foto') {
            try {
                const picUrl = await getParticipantProfilePic(GameverseSock, groupMetadata, participant);
                imagePayload = { url: picUrl };
            } catch {
                imagePayload = { url: DEFAULT_PROFILE_PIC_URL };
            }
        } else if (imageSetting === 'local') {
            const localPath = path.join(__dirname, '..', 'midias', 'indicacao', `${groupMetadata.id}.jpg`);
            if (fs.existsSync(localPath)) {
                imagePayload = fs.readFileSync(localPath);
            }
        } else {
            imagePayload = { url: imageSetting };
        }

        if (imagePayload) {
            messageObj = { image: imagePayload, caption: text, mentions };
        }
    }

    if (!imageSetting) {
        try {
            messageObj = { image: await renderReferralCard('code', { code: userCode, name: 'Bem-vindo à Gameverse!', groupName, prefix: cmdPrefix }), mimetype: 'image/png', caption: text, mentions };
        } catch (error) { console.warn('Cartão de boas-vindas indisponível:', error.message); }
    }

    await GameverseSock.sendMessage(groupMetadata.id, messageObj).catch(async err => {
        console.error(`❌ Erro ao enviar mensagem de boas-vindas de indicação: ${err.message}`);
        if (messageObj.image) {
            await GameverseSock.sendMessage(groupMetadata.id, { text, mentions }).catch(() => {});
        }
    });
}

async function handleGroupParticipantsUpdate(GameverseSock, inf) {
    try {
        const from = inf.id || inf.jid || (inf.participants && inf.participants.length > 0 ? inf.participants[0].split('@')[0] + '@s.whatsapp.net' : null);
        
        if (DEBUG_MODE) {
            console.log('🐛 [handleGroupParticipantsUpdate] Processando evento...');
            console.log('🐛 Group ID extraído:', from);
        }
        
        if (!from) {
            console.error('❌ Erro: ID do grupo não encontrado nos dados do evento.');
            if (DEBUG_MODE) {
                console.log('🐛 Dados do evento:', JSON.stringify(inf, null, 2));
            }
            return;
        }

        // Valida se são participantes válidos
        if (!inf.participants || !Array.isArray(inf.participants) || inf.participants.length === 0) {
            console.warn('⚠️ Evento de participantes sem lista válida');
            return;
        }
        
        try {
            await trackReferralParticipants(GameverseSock, inf, loadGroupSettings);
        } catch (error) {
            console.error('Não foi possível atualizar o controle de indicações:', error.message);
        }

        const botId = GameverseSock.user.id.split(':')[0];

        inf.participants = inf.participants.map(isValidParticipant).filter(Boolean);

        const isBotAdded = inf.participants.some(p => p && typeof p === 'string' && p.startsWith(botId));

        if (isBotAdded) {
            if (inf.action === 'add') {
                const rentalStatus = getGroupRentalStatus(from);
                if (!rentalStatus.active) {
                    const groupMetadata = await GameverseSock.groupMetadata(from).catch(() => null);
                    const groupName = groupMetadata?.subject || 'este grupo';
                    const ownerName = config.nomedono || 'Dono do Bot';
                    const botName = config.nomebot || 'Bot';
                    const cmdPrefix = config.prefixo || '!';

                    const welcomeNoRentalText = 
                        `╭━━━✨ *🤖 BOT ADICIONADO AO GRUPO!* ✨━━━╮\n\n` +
                        `✨ *Olá, membros do grupo ${groupName}!* ✨\n` +
                        `Obrigado por me adicionar ao grupo!\n\n` +
                        `⚠️ *STATUS DO ALUGUEL: NÃO ATIVO*\n` +
                        `Este grupo ainda não possui um aluguel ativo no sistema.\n\n` +
                        `💡 *Para liberar todos os meus comandos, jogos e automações:*\n` +
                        `⚡ Digite *${cmdPrefix}gerarpixaluguel* (PIX Automático)\n` +
                        `📞 Digite *${cmdPrefix}falarcomdono* (Contato com ${ownerName})\n\n` +
                        `💖 *Ative agora mesmo e aproveitem todas as funcionalidades!* ✨\n` +
                        `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;

                    const interactiveMessage = {
                        header: {
                            title: `🤖 Bot Adicionado — Aluguel Pendente`,
                            hasMediaAttachment: false
                        },
                        body: {
                            text: welcomeNoRentalText
                        },
                        footer: {
                            text: `✨ ${botName} — Sistema de Aluguel`
                        },
                        nativeFlowMessage: {
                            messageVersion: 1,
                            buttons: [
                                {
                                    name: 'quick_reply',
                                    buttonParamsJson: JSON.stringify({
                                        display_text: '⚡ Gerar PIX',
                                        id: `${cmdPrefix}gerarpixaluguel`
                                    })
                                },
                                {
                                    name: 'quick_reply',
                                    buttonParamsJson: JSON.stringify({
                                        display_text: '📞 Falar com Dono',
                                        id: `${cmdPrefix}falarcomdono`
                                    })
                                }
                            ]
                        }
                    };

                    try {
                        await GameverseSock.sendMessage(from, { interactiveMessage });
                    } catch (errInt) {
                        await GameverseSock.sendMessage(from, { text: welcomeNoRentalText });
                    }
                }
            }
            return;
        }
            
        let groupMetadata = await GameverseSock.groupMetadata(from).catch(err => {
            console.error(`❌ Erro ao buscar metadados do grupo ${from}: ${err.message}`);
            return null;
        });
        
        if (!groupMetadata) {
            console.error(`❌ Metadados do grupo ${from} não encontrados.`);
            return;
        }
        
        const groupSettings = await loadGroupSettings(from);
        const globalBlacklist = await loadGlobalBlacklist();
        switch (inf.action) {
            case 'add': {
                const membersToWelcome = [];
                const membersToRemove = [];
                const removalReasons = [];
                for (const participant of inf.participants) {
                    if (globalBlacklist[participant]) {
                        membersToRemove.push(participant);
                        removalReasons.push(`@${participant.split('@')[0]} (blacklist global: ${globalBlacklist[participant].reason})`);
                        continue;
                    }
                    if (groupSettings.blacklist?.[participant]) {
                        membersToRemove.push(participant);
                        removalReasons.push(`@${participant.split('@')[0]} (lista negra do grupo: ${groupSettings.blacklist[participant].reason})`);
                        continue;
                    }


                    if (groupSettings.bemvindo) {
                        membersToWelcome.push(participant);
                    }
                }
                if (membersToRemove.length > 0) {
                    await GameverseSock.groupParticipantsUpdate(from, membersToRemove, 'remove').catch(err => {
                        console.error(`❌ Erro ao remover membros do grupo ${from}: ${err.message}`);
                    });
                    
                    await GameverseSock.sendMessage(from, {
                        text: `🚫 Foram removidos ${membersToRemove.length} membros por regras de moderação:\n- ${removalReasons.join('\n- ')}`,
                        mentions: membersToRemove,
                    }).catch(err => {
                        console.error(`❌ Erro ao enviar notificação de remoção: ${err.message}`);
                    });
                }
                
                if (membersToWelcome.length > 0) {
                    const message = await createGroupMessage(GameverseSock, groupMetadata, membersToWelcome, groupSettings.welcome || {
                        text: groupSettings.textbv
                    });
                    
                    await GameverseSock.sendMessage(from, message).catch(async err => {
                        console.error(`❌ Erro ao enviar mensagem de boas-vindas com imagem: ${err.message}`);
                        if (message.image) {
                            console.log('🔄 Tentando enviar apenas texto como fallback...');
                            const fallbackMessage = { text: message.caption, mentions: message.mentions };
                            await GameverseSock.sendMessage(from, fallbackMessage).catch(fallbackErr => {
                                console.error(`❌ Falha total ao enviar boas-vindas: ${fallbackErr.message}`);
                            });
                        }
                    });
                }

                // Se o Modo de Indicação estiver ativo, envia a mensagem de boas-vindas de indicação para cada novo membro
                if (groupSettings.modoindicacao) {
                    for (const participant of inf.participants) {
                        if (!globalBlacklist[participant] && !groupSettings.blacklist?.[participant]) {
                            await sendReferralWelcome(GameverseSock, groupMetadata, participant, groupSettings);
                        }
                    }
                }
                break;
            }
            case 'remove': {
                if (groupSettings.exit?.enabled) {
                    const message = await createGroupMessage(GameverseSock, groupMetadata, inf.participants, groupSettings.exit, false);
                    await GameverseSock.sendMessage(from, message).catch(async err => {
                        console.error(`❌ Erro ao enviar mensagem de saída com imagem: ${err.message}`);
                        if (message.image) {
                            console.log('🔄 Tentando enviar apenas texto como fallback...');
                            const fallbackMessage = { text: message.caption, mentions: message.mentions };
                            await GameverseSock.sendMessage(from, fallbackMessage).catch(fallbackErr => {
                                console.error(`❌ Falha total ao enviar saída: ${fallbackErr.message}`);
                            });
                        }
                    });
                }
                break;
            }
            case 'promote':
            case 'demote': {
                // Ação sem notificação
                break;
            }
        }
    } catch (error) {
        console.error(`❌ Erro em handleGroupParticipantsUpdate: ${error.message}\n${error.stack}`);
    }
}

// Handler para solicitações de entrada em grupos
const isValidJid = (str) => /^\d+@s\.whatsapp\.net$/.test(str);
const isValidLid = (str) => /^[a-zA-Z0-9_]+@lid$/.test(str);
const isValidUserId = (str) => isValidJid(str) || isValidLid(str);

/**
 * Validates if a participant object has a valid ID and extracts the ID
 * @param {object|string} participant - The participant object or string to validate
 * @returns {string|boolean} - The participant ID if valid, false otherwise
 */
function isValidParticipant(participant) {
    const id = normalizeParticipantId(participant);
    return id || false;
}

function collectJidsFromJson(obj, jidsSet = new Set()) {
    if (Array.isArray(obj)) {
        obj.forEach(item => collectJidsFromJson(item, jidsSet));
    } else if (obj && typeof obj === 'object') {
        Object.values(obj).forEach(value => collectJidsFromJson(value, jidsSet));
    } else if (typeof obj === 'string' && isValidJid(obj)) {
        jidsSet.add(obj);
    }
    return jidsSet;
}

function replaceJidsInJson(obj, jidToLidMap, orphanJidsSet, replacementsCount = { count: 0 }, removalsCount = { count: 0 }) {
    if (Array.isArray(obj)) {
        obj.forEach((item, index) => {
            const newItem = replaceJidsInJson(item, jidToLidMap, orphanJidsSet, replacementsCount, removalsCount);
            if (newItem !== item) obj[index] = newItem;
        });
    } else if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        Object.keys(obj).forEach(key => {
            const value = obj[key];
            if (typeof value === 'string' && isValidJid(value)) {
                if (jidToLidMap.has(value)) {
                    obj[key] = jidToLidMap.get(value);
                    replacementsCount.count++;
                } else if (orphanJidsSet.has(value)) {
                    delete obj[key];
                    removalsCount.count++;
                }
            } else {
                const newValue = replaceJidsInJson(value, jidToLidMap, orphanJidsSet, replacementsCount, removalsCount);
                if (newValue !== value) obj[key] = newValue;
            }
        });
    } else if (typeof obj === 'string' && isValidJid(obj)) {
        if (jidToLidMap.has(obj)) {
            replacementsCount.count++;
            return jidToLidMap.get(obj);
        } else if (orphanJidsSet.has(obj)) {
            removalsCount.count++;
            return null;
        }
    }
    return obj;
}

async function scanForJids(directory) {
    const uniqueJids = new Set();
    const affectedFiles = new Map();
    const jidFiles = new Map();

    const scanFileContent = async (filePath) => {
        try {
            const content = await fsPromises.readFile(filePath, 'utf-8');
            const jsonObj = JSON.parse(content);
            const fileJids = collectJidsFromJson(jsonObj);
            if (fileJids.size > 0) {
                affectedFiles.set(filePath, Array.from(fileJids));
                fileJids.forEach(jid => uniqueJids.add(jid));
            }
        } catch (parseErr) {
            console.warn(`⚠️ Arquivo ${filePath} não é JSON válido. Usando fallback regex.`);
            const jidPattern = /(\d+@s\.whatsapp\.net)/g;
            const content = await fsPromises.readFile(filePath, 'utf-8');
            let match;
            const fileJids = new Set();
            while ((match = jidPattern.exec(content)) !== null) {
                const jid = match[1];
                uniqueJids.add(jid);
                fileJids.add(jid);
            }
            if (fileJids.size > 0) {
                affectedFiles.set(filePath, Array.from(fileJids));
            }
        }
    };

    const checkAndScanFilename = async (fullPath) => {
        try {
            const basename = path.basename(fullPath, '.json');
            const filenameMatch = basename.match(/(\d+@s\.whatsapp\.net)/);
            if (filenameMatch) {
                const jidFromName = filenameMatch[1];
                if (isValidJid(jidFromName)) {
                    uniqueJids.add(jidFromName);
                    jidFiles.set(jidFromName, fullPath);
                }
            }
            await scanFileContent(fullPath);
        } catch (err) {
            console.error(`Erro ao processar ${fullPath}: ${err.message}`);
        }
    };

    const scanDir = async (dirPath) => {
        try {
            const entries = await fsPromises.readdir(dirPath, { withFileTypes: true });
            for (const entry of entries) {
                const fullPath = join(dirPath, entry.name);
                if (entry.isDirectory()) {
                    await scanDir(fullPath);
                } else if (entry.name.endsWith('.json')) {
                    await checkAndScanFilename(fullPath);
                }
            }
        } catch (err) {
            console.error(`Erro ao escanear diretório ${dirPath}: ${err.message}`);
        }
    };

    await scanDir(directory);

    try {
        await scanFileContent(configPath);
        const configBasename = path.basename(configPath, '.json');
        const filenameMatch = configBasename.match(/(\d+@s\.whatsapp\.net)/);
        if (filenameMatch) {
            const jidFromName = filenameMatch[1];
            if (isValidJid(jidFromName)) {
                uniqueJids.add(jidFromName);
                jidFiles.set(jidFromName, configPath);
            }
        }
    } catch (err) {
        console.error(`Erro ao escanear config.json: ${err.message}`);
    }

    return {
        uniqueJids: Array.from(uniqueJids),
        affectedFiles: Array.from(affectedFiles.entries()),
        jidFiles: Array.from(jidFiles.entries())
    };
}

async function replaceJidsInContent(affectedFiles, jidToLidMap, orphanJidsSet) {
    let totalReplacements = 0;
    let totalRemovals = 0;
    const updatedFiles = [];

    for (const [filePath, jids] of affectedFiles) {
        try {
            const content = await fsPromises.readFile(filePath, 'utf-8');
            let jsonObj = JSON.parse(content);
            const replacementsCount = { count: 0 };
            const removalsCount = { count: 0 };
            replaceJidsInJson(jsonObj, jidToLidMap, orphanJidsSet, replacementsCount, removalsCount);
            if (replacementsCount.count > 0 || removalsCount.count > 0) {
                const updatedContent = JSON.stringify(jsonObj, null, 2);
                await fsPromises.writeFile(filePath, updatedContent, 'utf-8');
                totalReplacements += replacementsCount.count;
                totalRemovals += removalsCount.count;
                updatedFiles.push(path.basename(filePath));
            }
        } catch (err) {
            console.error(`Erro ao substituir em ${filePath}: ${err.message}`);
        }
    }

    return { totalReplacements, totalRemovals, updatedFiles };
}

async function handleJidFiles(jidFiles, jidToLidMap, orphanJidsSet) {
    let totalReplacements = 0;
    let totalRemovals = 0;
    const updatedFiles = [];
    const renamedFiles = [];
    const deletedFiles = [];

    for (const [jid, oldPath] of jidFiles) {
        if (orphanJidsSet.has(jid)) {
            try {
                await fsPromises.unlink(oldPath);
                deletedFiles.push(path.basename(oldPath));
                totalRemovals++;
                continue;
            } catch (err) {
                console.error(`Erro ao excluir arquivo órfão ${oldPath}: ${err.message}`);
            }
        }

        const lid = jidToLidMap.get(jid);
        if (!lid) {
            continue;
        }

        try {
            const content = await fsPromises.readFile(oldPath, 'utf-8');
            let jsonObj = JSON.parse(content);
            const replacementsCount = { count: 0 };
            const removalsCount = { count: 0 };
            replaceJidsInJson(jsonObj, jidToLidMap, orphanJidsSet, replacementsCount, removalsCount);
            totalReplacements += replacementsCount.count;
            totalRemovals += removalsCount.count;

            const dir = path.dirname(oldPath);
            const newPath = join(dir, `${lid}.json`);

            try {
                await fs.access(newPath);
                continue;
            } catch {}

            const updatedContent = JSON.stringify(jsonObj, null, 2);
            await fsPromises.writeFile(newPath, updatedContent, 'utf-8');
            await fsPromises.unlink(oldPath);

            updatedFiles.push(path.basename(newPath));
            renamedFiles.push({ old: path.basename(oldPath), new: path.basename(newPath) });

        } catch (err) {
            console.error(`Erro ao processar renomeação de ${oldPath}: ${err.message}`);
        }
    }

    return { totalReplacements, totalRemovals, updatedFiles, renamedFiles, deletedFiles };
}

async function fetchLidWithRetry(GameverseSock, jid, maxRetries = 3) {
    if (!jid || !isValidJid(jid)) {
        console.warn(`⚠️ JID inválido fornecido: ${jid}`);
        return null;
    }
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const result = await GameverseSock.onWhatsApp(jid);
            if (result && result[0] && result[0].lid) {
                return { jid, lid: result[0].lid };
            }
            return null;
        } catch (err) {
            if (attempt === maxRetries) {
                console.warn(`⚠️ Falha ao buscar LID para ${jid} após ${maxRetries} tentativas`);
            }
        }
        if (attempt < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 100 * attempt));
        }
    }
    return null;
}

async function fetchLidsInBatches(GameverseSock, uniqueJids, batchSize = 5) {
    const lidResults = [];
    const jidToLidMap = new Map();
    let successfulFetches = 0;

    for (let i = 0; i < uniqueJids.length; i += batchSize) {
        const batch = uniqueJids.slice(i, i + batchSize);
        
        const batchPromises = batch.map(jid => fetchLidWithRetry(GameverseSock, jid));
        const batchResults = await Promise.allSettled(batchPromises);
        
        batchResults.forEach((result, index) => {
            if (result.status === 'fulfilled' && result.value) {
                const { jid, lid } = result.value;
                lidResults.push({ jid, lid });
                jidToLidMap.set(jid, lid);
                successfulFetches++;
            }
        });

        if (i + batchSize < uniqueJids.length) {
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }

    return { lidResults, jidToLidMap, successfulFetches };
}

async function updateOwnerLid(GameverseSock) {
    const ownerJid = `${numerodono}@s.whatsapp.net`;
    try {
        const result = await fetchLidWithRetry(GameverseSock, ownerJid);
        if (result) {
            config.lidowner = result.lid;
            await fsPromises.writeFile(configPath, JSON.stringify(config, null, 2), 'utf-8');
        }
    } catch (err) {
        console.error(`❌ Erro ao atualizar LID do dono: ${err.message}`);
    }
}

async function performMigration(GameverseSock) {
    const flagPath = path.join(DATABASE_DIR, '.migration_completed');
    if (fs.existsSync(flagPath)) {
        return; // Migração já foi concluída anteriormente, ignora scan demorado de disco
    }

    let scanResult;
    try {
        scanResult = await scanForJids(DATABASE_DIR);
    } catch (err) {
        console.error(`Erro crítico no scan: ${err.message}`);
        return;
    }

    const { uniqueJids, affectedFiles, jidFiles } = scanResult;

    if (uniqueJids.length === 0) {
        try { fs.writeFileSync(flagPath, 'OK'); } catch (e) {}
        return;
    }
    
    const { jidToLidMap, successfulFetches } = await fetchLidsInBatches(GameverseSock, uniqueJids);
    const orphanJidsSet = new Set(uniqueJids.filter(jid => !jidToLidMap.has(jid)));

    if (jidToLidMap.size === 0) {
        return;
    }

    let totalReplacements = 0;
    let totalRemovals = 0;
    const allUpdatedFiles = [];

    try {
        const renameResult = await handleJidFiles(jidFiles, jidToLidMap, orphanJidsSet);
        totalReplacements += renameResult.totalReplacements;
        totalRemovals += renameResult.totalRemovals;
        allUpdatedFiles.push(...renameResult.updatedFiles);

        const filteredAffected = affectedFiles.filter(([filePath]) => !jidFiles.some(([, jidPath]) => jidPath === filePath));
        const contentResult = await replaceJidsInContent(filteredAffected, jidToLidMap, orphanJidsSet);
        totalReplacements += contentResult.totalReplacements;
        totalRemovals += contentResult.totalRemovals;
        allUpdatedFiles.push(...contentResult.updatedFiles);
        try { fs.writeFileSync(flagPath, 'OK'); } catch (e) {}
    } catch (processErr) {
        console.error(`Erro no processamento de substituições: ${processErr.message}`);
        return;
    }

}

// Variáveis de controle de reconexão (declaradas aqui para evitar temporal dead zone)
let reconnectAttempts = 0;
let isReconnecting = false; // Flag para evitar múltiplas reconexões simultâneas
let reconnectTimer = null; // Timer de reconexão para poder cancelar
let forbidden403Attempts = 0; // Contador específico para erro 403
const MAX_RECONNECT_ATTEMPTS = 10;
const MAX_403_ATTEMPTS = 3; // Máximo de 3 tentativas para erro 403
const RECONNECT_DELAY_BASE = 5000; // 5 segundos base

async function useCustomMultiFileAuthState(folder) {
    const authState = await useMultiFileAuthState(folder);
    const originalSet = authState.state.keys.set;
    authState.state.keys.set = async (data) => {
        const tasks = [originalSet(data)];
        for (const category in data) {
            for (const id in data[category]) {
                const value = data[category][id];
                if (value === null || value === undefined) {
                    const fileName = `${category}-${id}.json`.replace(/\//g, '__').replace(/:/g, '-');
                    const filePath = path.join(folder, fileName);
                    tasks.push(fsPromises.unlink(filePath).catch(() => {}));
                }
            }
        }
        await Promise.all(tasks);
    };
    return authState;
}

async function cleanStaleSessionKeys(authDir) {
    try {
        const files = await fsPromises.readdir(authDir);
        let removed = 0;
        for (const file of files) {
            if (file === 'creds.json' || file.startsWith('app-state-sync-')) continue;
            if (file.startsWith('sender-key-') || file.startsWith('pre-key-') || file.startsWith('session-')) {
                await fsPromises.unlink(path.join(authDir, file)).catch(() => {});
                removed++;
            }
        }
        if (removed > 0) {
            console.log(`🧹 [Session Cleanup] ${removed} arquivos de chaves antigas/corrompidas removidos de ${authDir} (Login preservado).`);
        }
    } catch (err) {}
}

async function createBotSocket(authDir) {
    try {
        await fsPromises.mkdir(path.join(DATABASE_DIR, 'grupos'), { recursive: true });
        await fsPromises.mkdir(authDir, { recursive: true });
        
        await cleanStaleSessionKeys(authDir);

        const {
            state,
            saveCreds
        } = await useCustomMultiFileAuthState(authDir);
        
        // Versão manual do WhatsApp mantida, mas com inicialização mais leve por padrão.
        // Para voltar ao comportamento antigo: SYNC_FULL_HISTORY=true FIRE_INIT_QUERIES=true MARK_ONLINE_ON_CONNECT=true
        let { version, isLatest } = await fetchLatestBaileysVersion().catch(() => ({
            version: [2, 3000, 1043984129],
            isLatest: true
        }));
        if (!version || version[2] < 1043984129) {
            version = [2, 3000, 1043984129];
        }
        // Histórico completo pode atrasar o boot por vários minutos. Só ativa
        // quando o operador pedir explicitamente SYNC_FULL_HISTORY=true.
        const syncFullHistory = process.env.SYNC_FULL_HISTORY === 'true';
        const fireInitQueries = process.env.FIRE_INIT_QUERIES !== 'false';
        const markOnlineOnConnect = process.env.MARK_ONLINE_ON_CONNECT !== 'false';
        console.log(`📱 Usando versão do WhatsApp: ${version.join('.')} (Latest: ${isLatest}) | syncFullHistory=${syncFullHistory}`);
        
        const GameverseSock = makeWASocket({
            version,
            emitOwnEvents: false,
            fireInitQueries,
            generateHighQualityLinkPreview: true,
            syncFullHistory,
            markOnlineOnConnect,
            connectTimeoutMs: 90000,
            retryRequestDelayMs: 500,
            maxMsgRetryCount: 5,
            qrTimeout: 180000,
            keepAliveIntervalMs: 20_000,
            defaultQueryTimeoutMs: 60000,
            browser: Browsers.ubuntu('Desktop'),
            msgRetryCounterCache,
            auth: {
                creds: state.creds,
                keys: makeCacheableSignalKeyStore(state.keys, logger)
            },
            logger,
            shouldIgnoreJids: (jid) => jid === 'status@broadcast' || jid?.endsWith('@newsletter'),
            shouldResendMessageOn475AckError: true,
            getMessage: async (key) => {
                if (messagesCache && key) {
                    const cacheKey = `${key.remoteJid}_${key.id}`;
                    const cached = messagesCache.get(cacheKey) || messagesCache.get(key.id);
                    if (cached?.message) return cached.message;
                }
                return undefined;
            }
        });

        installLinkPreviewSupport(GameverseSock);
        applyCanaryGuard(GameverseSock, canaryChats);

        const originalSendMessage = GameverseSock.sendMessage.bind(GameverseSock);
        GameverseSock.sendMessage = async (...args) => {
            const res = await originalSendMessage(...args);
            try {
                if (res && res.key && res.key.id && res.key.remoteJid) {
                    recordBotMessage(res.key.remoteJid, res.key.id, res.messageTimestamp ? Number(res.messageTimestamp) * 1000 : Date.now());
                }
            } catch (errRecord) {}
            return res;
        };

        if (codeMode && !GameverseSock.authState.creds.registered) {
            console.log('📱 Insira o número de telefone (com código de país, ex: +14155552671 ou +551199999999): ');
            let phoneNumber = await ask('--> ');
            phoneNumber = phoneNumber.replace(/\D/g, '');
            if (!/^\d{10,15}$/.test(phoneNumber)) {
                console.log('⚠️ Número inválido! Use um número válido com código de país (ex: +14155552671 ou +551199999999).');
                process.exit(1);
            }
            // Portado do oficial (2026-11): o código só é pedido depois que o socket abre.
            console.log('⏳ Aguardando a conexão ser estabelicida para solicitar o código...');
            setTimeout(async () => {
                try {
                    let code = await GameverseSock.requestPairingCode(phoneNumber.replaceAll('+', '').replaceAll(' ', '').replaceAll('-', ''));
                    code = code?.match(/.{1,4}/g)?.join("-") || code;
                    console.log(`🔑 Código de pareamento: ${code}`);
                    console.log('📲 Envie este código no WhatsApp para autenticar o bot.');
                } catch (error) {
                    console.log(`❌ Erro ao solicitar código: ${error.message} - CONFIRA SE VOCE INSERIU NUMERO DE TELEFONE CORRETO.`);
                }
            }, 3500);
        }

        GameverseSock.ev.on('creds.update', saveCreds);

        GameverseSock.ev.on('groups.update', async (updates) => {
            if (!Array.isArray(updates) || updates.length === 0) return;
            
            if (DEBUG_MODE) {
                console.log('\n🐛 ========== GROUPS UPDATE ==========');
                console.log('📅 Timestamp:', new Date().toISOString());
                console.log('📊 Number of updates:', updates.length);
                updates.forEach((update, index) => {
                    console.log(`\n--- Update ${index + 1} ---`);
                    console.log('📦 Update data:', JSON.stringify(update, null, 2));
                });
                console.log('🐛 ====================================\n');
            }
            
            // Processa atualizações em lote para melhor performance
            const updatePromises = updates.map(async (item) => {
                const groupId = item?.id || (Array.isArray(item) ? item[0]?.id : null);
                if (!groupId) return;
                performanceOptimizer.invalidateGroup(groupId);
                try {
                    const meta = await GameverseSock.groupMetadata(groupId).catch(() => null);
                    if (meta && DEBUG_MODE) {
                        console.log('🐛 Metadata fetched for group:', groupId);
                    }
                } catch (e) {
                    console.error(`❌ Erro ao atualizar metadados do grupo ${groupId}: ${e.message}`);
                }
            });
            
            await Promise.allSettled(updatePromises);
        });

        GameverseSock.ev.on('group-participants.update', async (inf) => {
            const targetGroupId = inf?.id || inf?.jid;
            if (targetGroupId) {
                performanceOptimizer.invalidateGroup(targetGroupId);
            }
            if (DEBUG_MODE) {
                console.log('\n🐛 ========== GROUP PARTICIPANTS UPDATE ==========');
                console.log('📅 Timestamp:', new Date().toISOString());
                console.log('🆔 Group ID:', inf.id || inf.jid || 'unknown');
                console.log('⚡ Action:', inf.action);
                console.log('👥 Participants:', inf.participants);
                console.log('� Author:', inf.author || 'N/A');
                console.log('�📦 Full event data:', JSON.stringify(inf, null, 2));
                console.log('🐛 ================================================\n');
            }
            await handleGroupParticipantsUpdate(GameverseSock, inf);
        });

        let messagesListenerAttached = false;

        const queueErrorHandler = async (item, error) => {
            console.error(`❌ Critical error processing message ${item.id}:`, error);
            
            if (error.message.includes('ENOSPC') || error.message.includes('ENOMEM')) {
                console.error('🚨 Critical system error detected, triggering emergency cleanup...');
                try {
                    await performanceOptimizer.emergencyCleanup();
                } catch (cleanupErr) {
                    console.error('❌ Emergency cleanup failed:', cleanupErr.message);
                }
            }
            
            console.error({
                messageId: item.id,
                errorType: error.constructor.name,
                errorMessage: error.message,
                stack: error.stack,
                messageTimestamp: item.timestamp,
                queueStatus: messageQueue.getStatus()
            });
        };

        messageQueue.setErrorHandler(queueErrorHandler);

        const processMessage = async (info) => {
            // Verifica se é uma solicitação de entrada (messageStubType no info, não em message)
            const isJoinRequest = info?.messageStubType === 172; // GROUP_MEMBERSHIP_JOIN_APPROVAL_REQUEST_NON_ADMIN_ADD
          
            // Solicitações de entrada não têm message, apenas messageStubType
            if (isJoinRequest) {
                // Cria um objeto message fake para o index.js processar
                info.message = {
                    messageStubType: info.messageStubType,
                    messageStubParameters: info.messageStubParameters
                };
            }
            
            if (!info || !info.message || !info.key?.remoteJid) {
                return;
            }
            
            try {
                await trackReferralMessage(GameverseSock, info, config.prefixo || '!');
            } catch (error) {
                console.error('Não foi possível registrar atividade da indicação:', error.message);
            }

            // Cache da mensagem para uso posterior no processamento (anti-delete, resumirchat, etc)
            if (messagesCache && info.key?.id) {
                if (info.key.remoteJid) {
                    messagesCache.set(`${info.key.remoteJid}_${info.key.id}`, info);
                }
                messagesCache.set(info.key.id, info);
            }
            
            // Processa mensagem
            if (typeof indexModule === 'function') {
                await indexModule(GameverseSock, info, null, messagesCache, rentalExpirationManager);
            } else {
                throw new Error('Módulo index.js não é uma função válida. Verifique o arquivo index.js.');
            }
        };

        const attachMessagesListener = () => {
            if (messagesListenerAttached) return;
            messagesListenerAttached = true;

            GameverseSock.ev.on('messages.upsert', async (m) => {
                if (!m.messages || !Array.isArray(m.messages)) return;
                
                // Se for 'append', só processa se for solicitação de entrada (messageStubType 172)
                if (m.type === 'append') {
                    const isJoinRequest = m.messages.some(info => info?.messageStubType === 172);
                    if (!isJoinRequest) return;
                }
                
                // Processa 'notify' (mensagens normais) e 'append' (apenas solicitações de entrada)
                if (m.type !== 'notify' && m.type !== 'append') return;
                    
                try {
                    const validMessages = m.messages.filter(info => {
                        if (!info || !info.message) return false;
                        const jid = info.key?.remoteJid;
                        if (!jid || jid === 'status@broadcast' || jid.endsWith('@newsletter')) return false;
                        if (!isCanaryAllowed(jid, canaryChats)) return false;
                        return true;
                    });
                    
                    const messageProcessingPromises = validMessages.map(info =>
                        messageQueue.add(info, processMessage).catch(err => {
                            console.error(`❌ Failed to queue message ${info.key?.id}: ${err.message}`);
                        })
                    );
                    
                    await Promise.allSettled(messageProcessingPromises);
                    
                } catch (err) {
                    console.error(`❌ Error in message upsert handler: ${err.message}`);
                    
                    if (err.message.includes('ENOSPC') || err.message.includes('ENOMEM')) {
                        console.error('🚨 Critical system error detected, triggering emergency cleanup...');
                        try {
                            await performanceOptimizer.emergencyCleanup();
                        } catch (cleanupErr) {
                            console.error('❌ Emergency cleanup failed:', cleanupErr.message);
                        }
                    }
                }
            });
        };

        GameverseSock.ev.on('connection.update', async (update) => {
            const {
                connection,
                lastDisconnect,
                qr
            } = update;
            if (qr && !GameverseSock.authState.creds.registered && !codeMode) {
                console.log('🔗 QR Code gerado para autenticação:');
                qrcode.generate(qr, {
                    small: true
                }, (qrcodeText) => {
                    console.log(qrcodeText);
                });
                console.log('📱 Escaneie o QR code acima com o WhatsApp para autenticar o bot.');
            }
            if (connection === 'open') {
                console.log(`🔄 Conexão aberta. Inicializando sistema de otimização...`);

                // ── Reinicializa workers de AutoMsg em TODA reconexão ──────────────
                // Os cron jobs são closures que capturam o socket antigo.
                // Sem este reset, após qualquer reconexão os jobs continuam
                // tentando enviar pelo socket morto e falham silenciosamente.
                try {
                    if (global.autoMsgCronJobs && typeof global.autoMsgCronJobs === 'object') {
                        for (const key of Object.keys(global.autoMsgCronJobs)) {
                            try { global.autoMsgCronJobs[key]?.stop(); } catch (_e) {}
                        }
                    }
                    global.autoMsgCronJobs = {};
                    global.autoMensagensWorkerStarted = false;
                    if (global.autoMensagensRefreshTimer) {
                        clearInterval(global.autoMensagensRefreshTimer);
                        global.autoMensagensRefreshTimer = null;
                    }
                    global.autoMensagensNazuRef = null;
                    console.log('[AutoMsg] 🔄 Workers de AutoMsg resetados para reconexão');
                } catch (errAutoMsg) {
                    console.error('[AutoMsg] Erro ao resetar workers:', errAutoMsg.message);
                }
                // ──────────────────────────────────────────────────────────────────

                // O gateway de comandos entra no ar assim que o WhatsApp abre.
                // Caches, migrações e workers não devem manter o bot mudo por
                // vários minutos durante um restart.
                const onlineAt = Date.now();
                // Socket do bot principal (sub-bots não mexem nele), usado depois de uma reconexão (ex.: !limparchaves todos).
                global.gameverseMainSocket = GameverseSock;
                global.globalSocket = GameverseSock;
                startGameverseBroadcastCache(GameverseSock);
                attachMessagesListener();
                startCacheCleanup(); // Inicia o sistema de limpeza de cache
                referralManager.startBackgroundValidation(GameverseSock); // Inicia validação de indicações de 48h
                console.log(`✅ Bot ${nomebot} iniciado com sucesso! Prefixo: ${prefixo} | Dono: ${nomedono}`);
                console.log(`📊 Configuração: ${messageQueue.batchSize} lotes de ${messageQueue.messagesPerBatch} mensagens (${messageQueue.batchSize * messageQueue.messagesPerBatch} msgs paralelas)`);
                console.log(`⏱️ BOOT gateway disponível: ${Date.now() - onlineAt}ms após conexão aberta`);

                void (async () => {
                    const secondaryStarted = Date.now();
                    try {
                        const cacheStarted = Date.now();
                        await initializeOptimizedCaches();
                        console.log(`⏱️ BOOT caches: ${Date.now() - cacheStarted}ms`);

                        const migrationStarted = Date.now();
                        await updateOwnerLid(GameverseSock);
                        await performMigration(GameverseSock);
                        console.log(`⏱️ BOOT identidade/migração: ${Date.now() - migrationStarted}ms`);

                        const rentalStarted = Date.now();
                        rentalExpirationManager.nazu = GameverseSock;
                        await rentalExpirationManager.initialize();
                        await rentalExpirationManager.sendStartupReportToOwner();
                        console.log(`⏱️ BOOT aluguéis: ${Date.now() - rentalStarted}ms`);

                        try {
                            const { setPokemonSocket, initAllGroupSpawns } = await import('./funcs/pokemon/index.js');
                            setPokemonSocket(GameverseSock);
                            initAllGroupSpawns(GameverseSock);
                        } catch (errPk) {
                            console.error('❌ Erro ao atualizar socket do Pokémon:', errPk.message);
                        }

                        try {
                            const { startQuizSpawnInterval } = await import('./utils/quizGameManager.js');
                            startQuizSpawnInterval(GameverseSock);
                        } catch (errQuiz) {
                            console.error('❌ Erro ao iniciar interval do Quiz:', errQuiz.message);
                        }

                        try {
                            const { startPixPoller } = await import('./utils/pixManager.js');
                            const { initAluguelPixHandler } = await import('./utils/aluguelManager.js');
                            initAluguelPixHandler(GameverseSock);
                            startPixPoller(GameverseSock);
                        } catch (errPix) {
                            console.error('❌ Erro ao inicializar poller do PIX Mercado Pago:', errPix.message);
                        }

                        try {
                            const subBotManagerModule = await import('./utils/subBotManager.js');
                            const subBotManager = subBotManagerModule.default ?? subBotManagerModule;
                            console.log('🤖 Verificando sub-bots cadastrados...');
                            setTimeout(() => {
                                void subBotManager.initializeAllSubBots().catch(error => console.error('❌ Erro ao iniciar sub-bots:', error.message));
                            }, 5000);
                        } catch (error) {
                            console.error('❌ Erro ao inicializar sub-bots:', error.message);
                        }
                        console.log(`⏱️ BOOT serviços secundários: ${Date.now() - secondaryStarted}ms`);
                    } catch (error) {
                        console.error('❌ Falha em serviço secundário de inicialização (gateway continua online):', error.message);
                    }
                })();
            }
            if (connection === 'close') {
                stopGameverseBroadcastCache(GameverseSock);
                const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
                const reasonMessage = {
                    [DisconnectReason.loggedOut]: 'Deslogado do WhatsApp',
                    401: 'Sessão expirada',
                    403: 'Acesso proibido (Forbidden)',
                    405: 'Conexão recusada pelo servidor / Versão incompatível (405)',
                    [DisconnectReason.connectionClosed]: 'Conexão fechada',
                    [DisconnectReason.connectionLost]: 'Conexão perdida',
                    [DisconnectReason.connectionReplaced]: 'Conexão substituída por outra instância',
                    [DisconnectReason.timedOut]: 'Tempo de conexão esgotado',
                    [DisconnectReason.badSession]: 'Sessão inválida',
                    [DisconnectReason.restartRequired]: 'Reinício necessário',
                } [reason] || `Código de desconexão (${reason})`;
                
                console.log(`❌ Conexão fechada. Código: ${reason} | Motivo: ${reasonMessage}`);
                
                // Limpa recursos antes de reconectar
                if (cacheCleanupInterval) {
                    clearInterval(cacheCleanupInterval);
                    cacheCleanupInterval = null;
                }
                
                // Tratamento especial para erro 403 (Forbidden) e 405 (Conexão Recusada / Token Incompatível)
                if (reason === 403 || reason === 405) {
                    forbidden403Attempts++;
                    console.log(`⚠️ Erro ${reason} detectado. Tentativa ${forbidden403Attempts}/${MAX_403_ATTEMPTS}`);
                    
                    if (forbidden403Attempts >= MAX_403_ATTEMPTS) {
                        console.log(`❌ Máximo de tentativas para erro ${reason} atingido. Limpando credenciais antigas...`);
                        await clearAuthDir(authDir);
                        console.log('🗑️ Autenticação removida para evitar bloqueio. Reinicie o bot para gerar um novo QR Code / Código.');
                        process.exit(1);
                    }
                    
                    // Aguarda antes de tentar reconectar
                    console.log('🔄 Tentando reconectar em 5 segundos...');
                    if (reconnectTimer) {
                        clearTimeout(reconnectTimer);
                    }
                    reconnectTimer = setTimeout(() => {
                        startNazu();
                    }, 5000);
                    return;
                }
                
                // Reset do contador 403 se for outro tipo de erro
                forbidden403Attempts = 0;
                
                if (reason === DisconnectReason.badSession || reason === DisconnectReason.loggedOut) {
                    await clearAuthDir(authDir);
                    console.log('🔄 Nova autenticação será necessária na próxima inicialização.');
                }
                
                // Não reconecta se conexão foi substituída (outra instância assumiu)
                if (reason === DisconnectReason.connectionReplaced) {
                    console.log('⚠️ Conexão substituída por outra instância. Não reconectando para evitar conflito.');
                    return;
                }
                
                // Delay antes de reconectar baseado no motivo
                let reconnectDelay = 5000;
                if (reason === DisconnectReason.timedOut) {
                    reconnectDelay = 3000; // Reconexão mais rápida para timeout
                } else if (reason === DisconnectReason.connectionLost) {
                    reconnectDelay = 2000; // Reconexão ainda mais rápida para perda de conexão
                } else if (reason === DisconnectReason.loggedOut || reason === DisconnectReason.badSession) {
                    reconnectDelay = 10000; // Delay maior para problemas de autenticação
                }
                
                console.log(`🔄 Aguardando ${reconnectDelay / 1000} segundos antes de reconectar...`);
                
                // Cancela timer anterior se existir
                if (reconnectTimer) {
                    clearTimeout(reconnectTimer);
                }
                
                reconnectTimer = setTimeout(() => {
                    reconnectAttempts = 0; // Reset ao reconectar por desconexão normal
                    forbidden403Attempts = 0; // Reset contador de erro 403
                    startNazu();
                }, reconnectDelay);
            }
        });
        return GameverseSock;
    } catch (err) {
        console.error(`❌ Erro ao criar socket do bot: ${err.message}`);
        throw err;
    }
}

async function startNazu() {
    // Evita múltiplas instâncias sendo criadas ao mesmo tempo
    if (isReconnecting) {
        console.log('⚠️ Reconexão já em andamento, ignorando chamada duplicada...');
        return;
    }
    
    isReconnecting = true;
    
    try {
        reconnectAttempts = 0; // Reset contador ao conectar com sucesso
        forbidden403Attempts = 0; // Reset contador de erro 403
        console.log('🚀 Iniciando Gameverse...');

        initBackupScheduler();

        await createBotSocket(AUTH_DIR);
        isReconnecting = false; // Conexão estabelecida com sucesso
    } catch (err) {
        reconnectAttempts++;
        console.error(`❌ Erro ao iniciar o bot (tentativa ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}): ${err.message}`);
        
        // Se excedeu tentativas, para de tentar
        if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
            console.error(`❌ Máximo de tentativas de reconexão alcançado (${MAX_RECONNECT_ATTEMPTS}). Parando...`);
            isReconnecting = false;
            process.exit(1);
        }
        
        if (err.message.includes('ENOSPC') || err.message.includes('ENOMEM')) {
            console.log('🧹 Tentando limpeza de emergência...');
            try {
                await performanceOptimizer.emergencyCleanup();
                console.log('✅ Limpeza de emergência concluída');
            } catch (cleanupErr) {
                console.error('❌ Falha na limpeza de emergência:', cleanupErr.message);
            }
        }
        
        // Delay exponencial (backoff) para evitar spam de conexões
        const delay = Math.min(RECONNECT_DELAY_BASE * Math.pow(1.5, reconnectAttempts - 1), 60000);
        console.log(`🔄 Aguardando ${Math.round(delay / 1000)} segundos antes de tentar novamente...`);
        
        // Cancela timer anterior se existir
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
        }
        
        // Permite nova tentativa de reconexão após o delay
        isReconnecting = false;
        reconnectTimer = setTimeout(() => {
            startNazu();
        }, delay);
    }
}

/**
 * Função unificada para desligamento gracioso
 */
async function gracefulShutdown(signal) {
    if (isShuttingDown) {
        console.log(`ℹ️ ${signal} recebido enquanto o desligamento já está em andamento.`);
        return;
    }
    isShuttingDown = true;
    const signalName = signal === 'SIGTERM' ? 'SIGTERM' : 'SIGINT';
    console.log(`📡 ${signalName} recebido, parando bot graciosamente...`);
    
    // Cancela qualquer timer de reconexão pendente
    if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
    isReconnecting = false;
    
    let shutdownTimeout;
    
    // Dá tempo para a fila drenar e o SQLite consolidar o WAL. O limite evita
    // que o painel fique preso indefinidamente em uma reinicialização.
    shutdownTimeout = setTimeout(() => {
        console.error('⚠️ Timeout de shutdown, forçando saída...');
        process.exit(1);
    }, 20000);
    
    try {
        // Desconecta sub-bots
        try {
            const subBotManagerModule = await import('./utils/subBotManager.js');
            const subBotManager = subBotManagerModule.default ?? subBotManagerModule;
            await subBotManager.disconnectAllSubBots();
            console.log('✅ Sub-bots desconectados');
        } catch (error) {
            console.error('❌ Erro ao desconectar sub-bots:', error.message);
        }
        
        // Limpa recursos
        if (cacheCleanupInterval) {
            clearInterval(cacheCleanupInterval);
            cacheCleanupInterval = null;
        }
        
        // Finaliza fila de mensagens
        await messageQueue.shutdown({ timeoutMs: 12000 });
        console.log('✅ MessageQueue finalizado');

        // O checkpoint após a drenagem reduz a janela em que dados recentes
        // ficariam apenas no arquivo WAL do SQLite durante um redeploy.
        checkpointPokemonDatabase();
        console.log('✅ Snapshot SQLite consolidado');
        
        // Finaliza otimizador
        await performanceOptimizer.shutdown();
        console.log('✅ Performance optimizer finalizado');
        
        clearTimeout(shutdownTimeout);
        console.log('✅ Desligamento concluído');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro durante desligamento:', error.message);
        clearTimeout(shutdownTimeout);
        process.exit(1);
    }
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

process.on('uncaughtException', async (error) => {
    console.error('🚨 Erro não capturado:', error.message);
    
    if (error.message.includes('ENOSPC') || error.message.includes('ENOMEM')) {
        try {
            await performanceOptimizer.emergencyCleanup();
        } catch (cleanupErr) {
            console.error('❌ Falha na limpeza de emergência:', cleanupErr.message);
        }
    }
});

export { rentalExpirationManager, messageQueue };

startNazu();
