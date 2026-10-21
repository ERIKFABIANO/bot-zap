import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATABASE_DIR = path.join(__dirname, '..', '..', 'database');
const CODES_FILE = path.join(DATABASE_DIR, 'indicacoes_codigos.json');
const REFS_FILE = path.join(DATABASE_DIR, 'indicacoes_dados.json');

// Garante que o diretório database exista
if (!fs.existsSync(DATABASE_DIR)) {
    fs.mkdirSync(DATABASE_DIR, { recursive: true });
}

function loadJsonFile(filePath, defaultData = {}) {
    try {
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
            return defaultData;
        }
        const content = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(content);
    } catch (err) {
        console.error(`❌ Erro ao ler ${filePath}:`, err.message);
        return defaultData;
    }
}

function saveJsonFile(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
        console.error(`❌ Erro ao salvar ${filePath}:`, err.message);
    }
}

function normalizeJid(jid) {
    if (!jid) return '';
    return jid.split(':')[0].split('@')[0] + '@s.whatsapp.net';
}

function generateUniqueCode(existingCodes) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    do {
        code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
    } while (existingCodes.has(code));
    return code;
}

class ReferralManager {
    constructor() {
        this.codesData = loadJsonFile(CODES_FILE, { userToCode: {}, codeToUser: {} });
        this.refsData = loadJsonFile(REFS_FILE, { groups: {} });
        this.validationInterval = null;
    }

    saveCodes() {
        saveJsonFile(CODES_FILE, this.codesData);
    }

    saveRefs() {
        saveJsonFile(REFS_FILE, this.refsData);
    }

    /**
     * Obtém ou gera o código único de indicação para um usuário
     */
    getUserReferralCode(rawUserJid) {
        const userJid = normalizeJid(rawUserJid);
        if (!userJid) return null;

        if (this.codesData.userToCode[userJid]) {
            return this.codesData.userToCode[userJid];
        }

        const existingCodes = new Set(Object.values(this.codesData.userToCode));
        const newCode = generateUniqueCode(existingCodes);

        this.codesData.userToCode[userJid] = newCode;
        this.codesData.codeToUser[newCode] = userJid;
        this.saveCodes();

        return newCode;
    }

    /**
     * Busca o JID do dono de um código
     */
    getUserByCode(code) {
        if (!code) return null;
        const upperCode = code.trim().toUpperCase();
        return this.codesData.codeToUser[upperCode] || null;
    }

    /**
     * Registra a entrada de um membro no grupo para controle de elegibilidade
     */
    logMemberJoin(groupJid, rawUserJid) {
        const userJid = normalizeJid(rawUserJid);
        if (!groupJid || !userJid) return;

        if (!this.refsData.groups[groupJid]) {
            this.refsData.groups[groupJid] = { joinedMembers: {}, referrals: [] };
        }
        if (!this.refsData.groups[groupJid].joinedMembers) {
            this.refsData.groups[groupJid].joinedMembers = {};
        }

        // Armazena timestamp de entrada
        this.refsData.groups[groupJid].joinedMembers[userJid] = Date.now();
        this.saveRefs();
    }

    /**
     * Registra um código de indicação inserido por um novo membro
     */
    registerReferral(groupJid, rawReferredJid, inputCode) {
        const referredJid = normalizeJid(rawReferredJid);
        if (!groupJid || !referredJid || !inputCode) {
            return { success: false, reason: 'invalid_params' };
        }

        const cleanCode = inputCode.trim().toUpperCase();
        const referrerJid = this.getUserByCode(cleanCode);

        if (!referrerJid) {
            return { success: false, reason: 'code_not_found' };
        }

        if (normalizeJid(referrerJid) === referredJid) {
            return { success: false, reason: 'self_referral' };
        }

        if (!this.refsData.groups[groupJid]) {
            this.refsData.groups[groupJid] = { joinedMembers: {}, referrals: [] };
        }

        const groupObj = this.refsData.groups[groupJid];
        if (!groupObj.referrals) groupObj.referrals = [];

        // 1. Impede indicações duplicadas (a pessoa indicada já usou/registrou um código neste grupo, independente do status)
        const alreadyReferred = groupObj.referrals.some(
            ref => normalizeJid(ref.referred) === referredJid
        );
        if (alreadyReferred) {
            return { success: false, reason: 'already_referred' };
        }

        // 2. Verifica se a pessoa já estava no grupo antes do sistema/registro de entrada
        // Se ela não estiver registrada em joinedMembers ou se ela entrou há mais de 24h sem usar o código
        const joinTimestamp = groupObj.joinedMembers ? groupObj.joinedMembers[referredJid] : null;
        if (!joinTimestamp) {
            // Membro antigo (estava no grupo antes da ativação ou antes do bot registrar)
            return { success: false, reason: 'old_member' };
        }

        const referral = {
            id: `ref_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
            referrer: referrerJid,
            referred: referredJid,
            code: cleanCode,
            createdAt: Date.now(),
            status: 'pending' // 'pending', 'valid', 'cancelled'
        };

        groupObj.referrals.push(referral);
        this.saveRefs();

        return {
            success: true,
            referrerJid,
            referredJid,
            code: cleanCode,
            referral
        };
    }

    /**
     * Cancela a indicação pendente caso a pessoa saia do grupo antes das 48h
     */
    handleParticipantLeave(groupJid, rawUserJid) {
        const userJid = normalizeJid(rawUserJid);
        if (!groupJid || !userJid) return;

        const groupObj = this.refsData.groups[groupJid];
        if (!groupObj || !groupObj.referrals) return;

        let changed = false;
        for (const ref of groupObj.referrals) {
            if (normalizeJid(ref.referred) === userJid && ref.status === 'pending') {
                ref.status = 'cancelled';
                ref.cancelledAt = Date.now();
                changed = true;
                console.log(`❌ Indicação ${ref.id} cancelada pois o usuário @${userJid} saiu do grupo.`);
            }
        }

        if (changed) {
            this.saveRefs();
        }
    }

    /**
     * Valida indicações pendentes com mais de 48 horas (2 dias)
     */
    async checkAndValidateReferrals(sock) {
        const PENDING_DURATION_MS = 48 * 60 * 60 * 1000; // 48 horas
        const now = Date.now();
        let updated = false;

        for (const [groupJid, groupObj] of Object.entries(this.refsData.groups)) {
            if (!groupObj || !Array.isArray(groupObj.referrals)) continue;

            const pendingRefs = groupObj.referrals.filter(ref => ref.status === 'pending');
            if (pendingRefs.length === 0) continue;

            // Tenta obter os participantes atuais do grupo
            let currentParticipants = [];
            try {
                const metadata = await sock.groupMetadata(groupJid).catch(() => null);
                if (metadata && metadata.participants) {
                    currentParticipants = metadata.participants.map(p => normalizeJid(p.id));
                }
            } catch (err) {
                console.error(`⚠️ Erro ao verificar metadados para validação de indicações no grupo ${groupJid}:`, err.message);
                continue;
            }

            for (const ref of pendingRefs) {
                if (now - ref.createdAt >= PENDING_DURATION_MS) {
                    const referredJid = normalizeJid(ref.referred);
                    const isStillInGroup = currentParticipants.includes(referredJid);

                    if (isStillInGroup) {
                        ref.status = 'valid';
                        ref.validatedAt = now;
                        updated = true;
                        console.log(`🎉 Indicação ${ref.id} VALIDADA! Usuário @${referredJid} permaneceu 48h no grupo.`);

                        // Notifica no grupo sobre a validação
                        try {
                            const referrerName = ref.referrer.split('@')[0];
                            const referredName = referredJid.split('@')[0];
                            await sock.sendMessage(groupJid, {
                                text: `🎉 *INDICAÇÃO CONFIRMADA!* 🎉\n\n👤 @${referredName} permaneceu 48 horas no grupo!\n⭐ +1 indicação válida contabilizada para @${referrerName}!`,
                                mentions: [ref.referrer, ref.referred]
                            }).catch(() => {});
                        } catch (e) {}
                    } else {
                        ref.status = 'cancelled';
                        ref.cancelledAt = now;
                        updated = true;
                        console.log(`❌ Indicação ${ref.id} CANCELADA: usuário @${referredJid} não se encontra mais no grupo.`);
                    }
                }
            }
        }

        if (updated) {
            this.saveRefs();
        }
    }

    /**
     * Inicia o temporizador para validação automática de indicações a cada 15 minutos
     */
    startBackgroundValidation(sock) {
        if (this.validationInterval) {
            clearInterval(this.validationInterval);
        }
        // Executa imediatamente e depois a cada 15 minutos
        setTimeout(() => {
            this.checkAndValidateReferrals(sock).catch(err => {
                console.error('Erro na validação em segundo plano das indicações:', err);
            });
        }, 10000);

        this.validationInterval = setInterval(() => {
            this.checkAndValidateReferrals(sock).catch(err => {
                console.error('Erro no intervalo de validação das indicações:', err);
            });
        }, 15 * 60 * 1000);
    }

    /**
     * Estatísticas do usuário (válidas, pendentes e código)
     */
    getUserReferralStats(groupJid, rawUserJid) {
        const userJid = normalizeJid(rawUserJid);
        const code = this.getUserReferralCode(userJid);
        const groupObj = this.refsData.groups[groupJid];

        if (!groupObj || !Array.isArray(groupObj.referrals)) {
            return { code, validCount: 0, pendingCount: 0 };
        }

        let validCount = 0;
        let pendingCount = 0;

        for (const ref of groupObj.referrals) {
            if (normalizeJid(ref.referrer) === userJid) {
                if (ref.status === 'valid') validCount++;
                else if (ref.status === 'pending') pendingCount++;
            }
        }

        return { code, validCount, pendingCount };
    }

    /**
     * Obtém o ranking de indicações válidas do grupo
     */
    getGroupRanking(groupJid) {
        const groupObj = this.refsData.groups[groupJid];
        if (!groupObj || !Array.isArray(groupObj.referrals)) {
            return [];
        }

        const countsMap = new Map();

        for (const ref of groupObj.referrals) {
            const referrer = normalizeJid(ref.referrer);
            if (!countsMap.has(referrer)) {
                countsMap.set(referrer, { valid: 0, pending: 0 });
            }
            const data = countsMap.get(referrer);
            if (ref.status === 'valid') data.valid++;
            else if (ref.status === 'pending') data.pending++;
        }

        const ranking = Array.from(countsMap.entries())
            .map(([userJid, data]) => ({
                userJid,
                validCount: data.valid,
                pendingCount: data.pending
            }))
            .filter(item => item.validCount > 0 || item.pendingCount > 0)
            .sort((a, b) => b.validCount - a.validCount || b.pendingCount - a.pendingCount);

        return ranking;
    }

    /**
     * Reseta as indicações e o ranking de um grupo específico (apenas ADMs)
     */
    resetGroupReferrals(groupJid) {
        if (!groupJid) return false;
        if (this.refsData.groups[groupJid]) {
            this.refsData.groups[groupJid].referrals = [];
            this.saveRefs();
            return true;
        }
        return false;
    }
}

const referralManager = new ReferralManager();
export default referralManager;
