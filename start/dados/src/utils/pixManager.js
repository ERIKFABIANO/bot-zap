import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createPixPayment, getPaymentStatus, cancelPixPayment } from './mercadopago.js';
import { ensureDirectoryExists, ensureJsonFileExists, loadJsonFileSafe, saveJsonFileSafe } from './helpers.js';
import { DATABASE_DIR } from './paths.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PIX_FILE = path.join(DATABASE_DIR, 'pix_payments.json');

// Garante existência do arquivo do BD
ensureDirectoryExists(DATABASE_DIR);
ensureJsonFileExists(PIX_FILE, { payments: {} });

let pollerInterval = null;
const paymentHandlers = [];

/**
 * Carrega a base de dados de pagamentos PIX
 */
export function loadPixData() {
  const defaultData = { payments: {} };
  try {
    const data = loadJsonFileSafe(PIX_FILE, defaultData);
    if (!data || typeof data !== 'object') return defaultData;
    if (!data.payments || typeof data.payments !== 'object') data.payments = {};
    return data;
  } catch (error) {
    console.error('❌ [PixManager] Erro ao carregar pix_payments.json:', error.message);
    return defaultData;
  }
}

/**
 * Salva a base de dados de pagamentos PIX
 */
export function savePixData(data) {
  try {
    return saveJsonFileSafe(PIX_FILE, data, true);
  } catch (error) {
    console.error('❌ [PixManager] Erro ao salvar pix_payments.json:', error.message);
    return false;
  }
}

/**
 * Registra um callback para ser notificado quando um pagamento for aprovado
 * @param {Function} callback - fn({ payment, status })
 */
export function registerPaymentHandler(callback) {
  if (typeof callback === 'function') {
    paymentHandlers.push(callback);
  }
}

/**
 * Registra um novo pagamento PIX
 */
export async function createPayment({ userId, jid, amount, description = 'Pagamento PIX', customData = {} }) {
  const result = await createPixPayment({
    amount: amount,
    description: description,
    payerEmail: `${userId.replace(/[^0-9]/g, '')}@bot.com`,
    externalReference: userId,
    metadata: { userId, jid, ...customData }
  });

  if (!result.success) {
    return result;
  }

  const db = loadPixData();
  const record = {
    id: String(result.id),
    userId: userId,
    jid: jid || userId,
    amount: result.amount,
    description: result.description,
    status: result.status, // 'pending'
    statusDetail: result.statusDetail,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64,
    ticketUrl: result.ticketUrl,
    expirationDate: result.expirationDate,
    createdAt: new Date().toISOString(),
    approvedAt: null,
    customData: customData
  };

  db.payments[record.id] = record;
  savePixData(db);

  return {
    success: true,
    payment: record,
    id: result.id,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64
  };
}

/**
 * Obtém um pagamento pelo ID
 */
export function getPaymentById(paymentId) {
  const db = loadPixData();
  return db.payments[String(paymentId)] || null;
}

/**
 * Retorna pagamentos de um usuário específico
 */
export function getUserPayments(userId) {
  const db = loadPixData();
  const userIdClean = userId.replace(/@s\.whatsapp\.net|@lid/g, '');
  
  return Object.values(db.payments).filter(p => {
    const pUserClean = (p.userId || '').replace(/@s\.whatsapp\.net|@lid/g, '');
    return pUserClean === userIdClean;
  });
}

/**
 * Retorna o pagamento pendente mais recente de um usuário
 */
export function getUserPendingPayment(userId) {
  const list = getUserPayments(userId);
  return list.find(p => p.status === 'pending') || null;
}

/**
 * Cancela um pagamento pendente
 */
export async function cancelPayment(paymentId) {
  const db = loadPixData();
  const record = db.payments[String(paymentId)];
  if (!record) {
    return { success: false, error: 'Pagamento não encontrado.' };
  }

  const result = await cancelPixPayment(paymentId);
  if (result.success) {
    record.status = 'cancelled';
    record.cancelledAt = new Date().toISOString();
    db.payments[String(paymentId)] = record;
    savePixData(db);
  }
  return result;
}

let isPollerRunning = false;

/**
 * Verifica e atualiza o status de um pagamento específico
 */
export async function checkAndUpdatePayment(paymentId, sock = null, silent = false) {
  const db = loadPixData();
  const record = db.payments[String(paymentId)];
  if (!record) {
    return { success: false, error: 'Pagamento não encontrado.' };
  }

  if (record.status === 'approved') {
    return { success: true, payment: record, alreadyApproved: true };
  }

  const mpResult = await getPaymentStatus(paymentId, silent);
  if (!mpResult.success) {
    return mpResult;
  }

  const newStatus = mpResult.status;
  if (newStatus !== record.status) {
    record.status = newStatus;
    record.statusDetail = mpResult.statusDetail;

    if (newStatus === 'approved') {
      record.approvedAt = mpResult.dateApproved || new Date().toISOString();
      db.payments[String(paymentId)] = record;
      savePixData(db);

      // Dispara handlers registrados
      for (const handler of paymentHandlers) {
        try {
          await handler({ payment: record, status: newStatus });
        } catch (e) {
          console.error(`❌ [PixManager] Erro no handler de pagamento:`, e);
        }
      }

      // Notifica o usuário no WhatsApp se a instância do socket estiver disponível (exceto aluguel que possui handler dedicado)
      if (sock && (!record.customData || record.customData.type !== 'aluguel_grupo')) {
        try {
          const formattedAmount = Number(record.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          const msg = `🎉 *PAGAMENTO PIX CONFIRMADO!* 🎉\n\n` +
                      `💵 *Valor:* ${formattedAmount}\n` +
                      `🆔 *ID:* \`${record.id}\`\n` +
                      `📝 *Descrição:* ${record.description}\n` +
                      `📅 *Data:* ${new Date(record.approvedAt).toLocaleString('pt-BR')}\n\n` +
                      `✅ *Status:* Aprovado com sucesso!`;
          await sock.sendMessage(record.jid || record.userId, { text: msg });
        } catch (err) {
          console.error(`⚠️ [PixManager] Falha ao enviar notificação de confirmação no WhatsApp:`, err.message);
        }
      }
    } else {
      db.payments[String(paymentId)] = record;
      savePixData(db);
    }
  }

  return {
    success: true,
    payment: record,
    status: record.status
  };
}

/**
 * Inicia a verificação automática (polling) de pagamentos pendentes
 * @param {Object} sock - Instância do WhatsApp Baileys
 * @param {number} [intervalMs=30000] - Intervalo de verificação em milissegundos
 */
export function startPixPoller(sock, intervalMs = 30000) {
  if (pollerInterval) {
    clearInterval(pollerInterval);
  }

  console.log(`🚀 [PixManager] Serviço de monitoramento de PIX iniciado (a cada ${intervalMs / 1000}s)`);

  pollerInterval = setInterval(async () => {
    if (isPollerRunning) return;
    isPollerRunning = true;

    try {
      const db = loadPixData();
      const pendingList = Object.values(db.payments).filter(p => p.status === 'pending');
      const now = Date.now();
      let hasChanges = false;

      for (const payment of pendingList) {
        // 1. Limpeza por expiração de tempo (se tiver mais de 30 minutos ou ultrapassou a expirationDate)
        const createdAtTime = payment.createdAt ? new Date(payment.createdAt).getTime() : 0;
        const expTime = payment.expirationDate ? new Date(payment.expirationDate).getTime() : 0;

        if ((expTime && now > expTime) || (createdAtTime && (now - createdAtTime > 30 * 60 * 1000))) {
          payment.status = 'expired';
          db.payments[payment.id] = payment;
          hasChanges = true;
          continue;
        }

        // 2. Consulta de status no MercadoPago com tolerância de falhas
        const mpResult = await checkAndUpdatePayment(payment.id, sock, true);
        if (!mpResult.success) {
          payment.failCount = (payment.failCount || 0) + 1;
          if (payment.failCount >= 3) {
            console.warn(`⚠️ [PixManager] PIX ${payment.id} cancelado após 3 falhas de comunicação com MercadoPago.`);
            payment.status = 'cancelled';
            db.payments[payment.id] = payment;
            hasChanges = true;
          }
        } else {
          if (payment.failCount) {
            payment.failCount = 0;
            db.payments[payment.id] = payment;
            hasChanges = true;
          }
        }
      }

      if (hasChanges) {
        savePixData(db);
      }
    } catch (error) {
      console.error('❌ [PixManager] Erro no loop de verificação de PIX:', error.message);
    } finally {
      isPollerRunning = false;
    }
  }, intervalMs);
}

/**
 * Para a verificação automática
 */
export function stopPixPoller() {
  if (pollerInterval) {
    clearInterval(pollerInterval);
    pollerInterval = null;
    console.log('🛑 [PixManager] Serviço de monitoramento de PIX parado.');
  }
}
