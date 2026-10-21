import axios from 'axios';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const configPath = path.join(__dirname, '..', 'config.json');

/**
 * Obtém o Access Token do Mercado Pago a partir do config.json ou process.env
 */
export function getAccessToken() {
  try {
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (config.mercadopago_access_token) {
        return config.mercadopago_access_token;
      }
    }
  } catch (err) {
    console.error('⚠️ [MercadoPago] Erro ao ler config.json:', err.message);
  }
  return process.env.MERCADOPAGO_ACCESS_TOKEN || '';
}

/**
 * Cria uma cobrança PIX no Mercado Pago
 * @param {Object} options
 * @param {number} options.amount - Valor da cobrança em reais (ex: 5.00)
 * @param {string} [options.description] - Descrição da cobrança
 * @param {string} [options.payerEmail] - Email do pagador
 * @param {string} [options.externalReference] - Referência externa customizada (ex: userId)
 * @param {Object} [options.metadata] - Metadados adicionais
 * @returns {Promise<Object>} Dados da cobrança ou lança erro
 */
export async function createPixPayment({ amount, description = 'Pagamento PIX', payerEmail = 'cliente@bot.com', externalReference = '', metadata = {} }) {
  const token = getAccessToken();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado no config.json');
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    throw new Error('Valor do PIX deve ser um número maior que zero.');
  }

  const idempotencyKey = crypto.randomUUID ? crypto.randomUUID() : `pix_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  const body = {
    transaction_amount: Number(numAmount.toFixed(2)),
    description: description,
    payment_method_id: 'pix',
    payer: {
      email: payerEmail,
      first_name: 'Cliente'
    }
  };

  if (externalReference) {
    body.external_reference = String(externalReference);
  }

  if (metadata && Object.keys(metadata).length > 0) {
    body.metadata = metadata;
  }

  try {
    const response = await axios.post('https://api.mercadopago.com/v1/payments', body, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Idempotency-Key': idempotencyKey,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });

    const data = response.data;
    const transactionData = data.point_of_interaction?.transaction_data || {};

    return {
      success: true,
      id: data.id,
      status: data.status, // 'pending', 'approved', etc.
      statusDetail: data.status_detail,
      amount: data.transaction_amount,
      description: data.description,
      qrCode: transactionData.qr_code || '',
      qrCodeBase64: transactionData.qr_code_base64 || '',
      ticketUrl: transactionData.ticket_url || '',
      expirationDate: data.date_of_expiration || null,
      dateCreated: data.date_created || new Date().toISOString(),
      externalReference: data.external_reference || null
    };
  } catch (error) {
    const errMsg = error.response?.data?.message || error.response?.data?.error || error.message;
    console.error('❌ [MercadoPago] Erro ao criar PIX:', error.response?.data || error.message);
    return {
      success: false,
      error: errMsg,
      details: error.response?.data
    };
  }
}

/**
 * Consulta o status de um pagamento pelo ID no Mercado Pago
 * @param {string|number} paymentId 
 * @returns {Promise<Object>}
 */
export async function getPaymentStatus(paymentId, silent = false) {
  const token = getAccessToken();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }

  try {
    const response = await axios.get(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      timeout: 5000
    });

    const data = response.data;
    return {
      success: true,
      id: data.id,
      status: data.status, // 'approved', 'pending', 'cancelled', 'rejected'
      statusDetail: data.status_detail,
      amount: data.transaction_amount,
      externalReference: data.external_reference || null,
      metadata: data.metadata || {},
      dateApproved: data.date_approved || null
    };
  } catch (error) {
    const errMsg = error.response?.data?.message || error.message;
    if (!silent) {
      console.error(`❌ [MercadoPago] Erro ao consultar pagamento ${paymentId}:`, errMsg);
    }
    return {
      success: false,
      error: errMsg
    };
  }
}

/**
 * Cancela um pagamento PIX pendente no Mercado Pago
 * @param {string|number} paymentId 
 * @returns {Promise<Object>}
 */
export async function cancelPixPayment(paymentId) {
  const token = getAccessToken();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }

  try {
    const response = await axios.put(`https://api.mercadopago.com/v1/payments/${paymentId}`, 
      { status: 'cancelled' },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    return {
      success: true,
      id: response.data.id,
      status: response.data.status
    };
  } catch (error) {
    const errMsg = error.response?.data?.message || error.message;
    console.error(`❌ [MercadoPago] Erro ao cancelar pagamento ${paymentId}:`, errMsg);
    return {
      success: false,
      error: errMsg
    };
  }
}
