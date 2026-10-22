import path from 'path';
import { loadJsonFileSafe, saveJsonFileSafe } from './helpers.js';
import { ALUGUEIS_FILE, DONO_DIR, GRUPOS_DIR } from './paths.js';
import { registerPaymentHandler } from './pixManager.js';

const DEFAULT_RENTAL_PRICE = 20.00; // Valor padrão por grupo: R$ 20,00

/**
 * Carrega os dados de aluguéis de forma segura
 */
export function loadAlugueisData() {
  const defaultData = { globalMode: true, groups: {} };
  return loadJsonFileSafe(ALUGUEIS_FILE, defaultData);
}

/**
 * Salva os dados de aluguéis de forma segura
 */
export function saveAlugueisData(data) {
  return saveJsonFileSafe(ALUGUEIS_FILE, data, true);
}

/**
 * Tenta resolver o nome do grupo a partir de várias fontes
 */
function resolveGroupName(groupId, groupInfo, allParticipatingMap = {}) {
  // 1. Tenta pegar do mapa de grupos participantes do socket (se disponível)
  if (allParticipatingMap[groupId]?.subject) {
    return allParticipatingMap[groupId].subject;
  }

  // 2. Tenta pegar do próprio registro do aluguel se salvo anteriormente
  if (groupInfo?.groupName) return groupInfo.groupName;
  if (groupInfo?.subject) return groupInfo.subject;

  // 3. Tenta carregar do arquivo local do grupo em dados/database/grupos
  try {
    const file1 = path.join(GRUPOS_DIR, `${groupId}.json`);
    const file2 = path.join(GRUPOS_DIR, `${groupId.replace('@g.us', '')}.json`);

    const data1 = loadJsonFileSafe(file1, null);
    if (data1?.groupName) return data1.groupName;
    if (data1?.subject) return data1.subject;

    const data2 = loadJsonFileSafe(file2, null);
    if (data2?.groupName) return data2.groupName;
    if (data2?.subject) return data2.subject;
  } catch (e) {}

  return groupId;
}

export function normalizeGroupId(groupId) {
  if (!groupId) return '';
  const clean = String(groupId).trim();
  if (clean.endsWith('@g.us')) return clean;
  if (/^\d+$/.test(clean) || clean.includes('-')) return `${clean}@g.us`;
  return clean;
}

/**
 * Obtém o valor do aluguel configurado para um grupo (padrão R$ 20,00)
 * @param {string} groupId 
 * @returns {number}
 */
export function getGroupRentalPrice(groupId) {
  if (!groupId) return DEFAULT_RENTAL_PRICE;
  const data = loadAlugueisData();
  const normId = normalizeGroupId(groupId);
  const rawId = String(groupId).replace('@g.us', '');

  const group = data.groups?.[normId] || data.groups?.[groupId] || data.groups?.[rawId];
  if (group && typeof group.rentalPrice === 'number' && group.rentalPrice > 0) {
    return group.rentalPrice;
  }
  return DEFAULT_RENTAL_PRICE;
}

/**
 * Define o valor mensal do aluguel de um grupo específico
 * @param {string} groupId 
 * @param {number|string} price 
 */
export function setGroupRentalPrice(groupId, price) {
  const numPrice = parseFloat(String(price).replace(',', '.'));
  if (!Number.isFinite(numPrice) || numPrice <= 0) {
    return { success: false, error: 'Valor inválido. Insira um número maior que zero.' };
  }

  const normId = normalizeGroupId(groupId);
  const rawId = String(groupId).replace('@g.us', '');

  const data = loadAlugueisData();
  if (!data.groups) data.groups = {};

  const existingKey = data.groups[normId] ? normId : (data.groups[rawId] ? rawId : normId);
  const existingObj = data.groups[existingKey] || {};

  data.groups[normId] = {
    ...existingObj,
    rentalPrice: Number(numPrice.toFixed(2))
  };

  if (existingKey !== normId && data.groups[existingKey]) {
    delete data.groups[existingKey];
  }

  saveAlugueisData(data);

  return {
    success: true,
    groupId: normId,
    price: data.groups[normId].rentalPrice
  };
}

// Variável para armazenar o socket ativo e evitar múltiplos registros do listener de PIX
let activeNazuSocket = null;
let isPixHandlerInitialized = false;
const processedPaymentIds = new Set();

/**
 * Adiciona dias de aluguel a um grupo (padrão 30 dias)
 * @param {string} groupId 
 * @param {number} days 
 * @param {string} [groupName] Opcional: nome do grupo para atualização
 * @param {string} [source] Opcional: origem da renovação (ex: "PIX #123" ou "Manual")
 */
export function addGroupRentalDays(groupId, days = 30, groupName = null, source = null) {
  const normalizedDays = Number(days);
  if (!Number.isInteger(normalizedDays) || normalizedDays <= 0) {
    return { success: false, error: 'Quantidade de dias inválida. Informe um número inteiro maior que zero.' };
  }

  const normId = normalizeGroupId(groupId);
  const rawId = String(groupId).replace('@g.us', '');

  const data = loadAlugueisData();
  if (!data.groups) data.groups = {};
  
  const existingKey = data.groups[normId] ? normId : (data.groups[rawId] ? rawId : normId);
  const existingObj = data.groups[existingKey] || {};

  const now = new Date();
  let currentExpiration = null;

  if (existingObj.expiresAt && existingObj.expiresAt !== 'permanent') {
    const expDate = new Date(existingObj.expiresAt);
    if (!isNaN(expDate.getTime()) && expDate > now) {
      currentExpiration = expDate;
    }
  }

  // Se já tinha expiração futura, soma os dias a ela. Senão, soma a partir de agora.
  const baseDate = currentExpiration || now;
  const newExpiration = new Date(baseDate.getTime() + normalizedDays * 24 * 60 * 60 * 1000);

  data.groups[normId] = {
    ...existingObj,
    expiresAt: newExpiration.toISOString(),
    lastNotified: null,
    expiredAtTimestamp: null, // reseta timestamp de expiração se houver
    ...(source ? { lastRenovationSource: source, lastRenovationAt: new Date().toISOString() } : {})
  };

  if (existingKey !== normId && data.groups[existingKey]) {
    delete data.groups[existingKey];
  }

  if (groupName) {
    data.groups[normId].groupName = groupName;
  }

  saveAlugueisData(data);

  if (activeNazuSocket) {
    import('./rentalExpirationManager.js').then(({ default: RentalExpirationManager }) => {
      const mgr = new RentalExpirationManager(activeNazuSocket);
      mgr.notifyOwnerRentalEvent({
        type: 'renewed',
        groupId: normId,
        groupName: data.groups[normId]?.groupName,
        durationDays: normalizedDays,
        newExpiresAt: newExpiration.toISOString(),
        price: data.groups[normId]?.rentalPrice || 20,
        source: source || 'Renovação no sistema'
      }).catch(e => console.error('Erro ao notificar dono:', e.message));
    }).catch(() => {});
  }

  return {
    success: true,
    groupId: normId,
    daysAdded: normalizedDays,
    newExpiration: newExpiration.toISOString()
  };
}

/**
 * Remove a expiração do aluguel de um grupo, mantendo o preço customizado se configurado
 * @param {string} groupId 
 */
export function removeGroupRental(groupId) {
  const normId = normalizeGroupId(groupId);
  const rawId = String(groupId).replace('@g.us', '');
  const data = loadAlugueisData();
  if (!data.groups) return { success: true, groupId: normId };

  const key = data.groups[normId] ? normId : (data.groups[rawId] ? rawId : normId);
  const groupObj = data.groups[key];

  if (groupObj) {
    if (groupObj.rentalPrice) {
      data.groups[normId] = {
        rentalPrice: groupObj.rentalPrice,
        ...(groupObj.groupName ? { groupName: groupObj.groupName } : {})
      };
    } else {
      delete data.groups[normId];
    }

    if (key !== normId && data.groups[key]) {
      delete data.groups[key];
    }

    saveAlugueisData(data);
  }

  return { success: true, groupId: normId };
}

/**
 * Retorna todos os grupos ordenados pela data de expiração mais próxima
 * @param {Object} [nazu] Instância do socket Baileys para buscar nome dos grupos
 */
export async function getGroupsOrderedByExpiration(nazu = null) {
  const data = loadAlugueisData();
  const groupsObj = data.groups || {};

  let allParticipatingMap = {};
  if (nazu && typeof nazu.groupFetchAllParticipating === 'function') {
    try {
      allParticipatingMap = await nazu.groupFetchAllParticipating().catch(() => ({}));
    } catch (e) {}
  }

  const now = Date.now();
  const resultList = [];
  let dataUpdated = false;

  for (const [groupId, groupInfo] of Object.entries(groupsObj)) {
    // Se estiver no mapa de participantes e for comunidade ou canal de avisos da comunidade, remove dos aluguéis
    const partMeta = allParticipatingMap[groupId];
    if (partMeta && (partMeta.isCommunity || partMeta.isCommunityAnnounce)) {
      delete groupsObj[groupId];
      dataUpdated = true;
      continue;
    }

    let subject = resolveGroupName(groupId, groupInfo, allParticipatingMap);

    // Se ainda for apenas o ID, tenta via nazu.groupMetadata se disponível
    if (subject === groupId && nazu && typeof nazu.groupMetadata === 'function') {
      try {
        const meta = await nazu.groupMetadata(groupId).catch(() => null);
        if (meta) {
          if (meta.isCommunity || meta.isCommunityAnnounce) {
            delete groupsObj[groupId];
            dataUpdated = true;
            continue;
          }
          if (meta.subject) {
            subject = meta.subject;
          }
        }
      } catch (e) {}
    }

    // Se encontramos o nome do grupo e ele ainda não estava salvo no objeto, salva para consultas futuras
    if (subject !== groupId && (!groupInfo.groupName || groupInfo.groupName !== subject)) {
      groupInfo.groupName = subject;
      dataUpdated = true;
    }

    const price = typeof groupInfo.rentalPrice === 'number' && groupInfo.rentalPrice > 0 ? groupInfo.rentalPrice : DEFAULT_RENTAL_PRICE;

    if (groupInfo.expiresAt === 'permanent') {
      resultList.push({
        groupId,
        subject,
        expiresAt: 'Permanente',
        isPermanent: true,
        daysRemaining: Infinity,
        statusText: '♾️ Permanente',
        price
      });
      continue;
    }

    const expDate = new Date(groupInfo.expiresAt);
    if (isNaN(expDate.getTime())) {
      resultList.push({
        groupId,
        subject,
        expiresAt: 'Sem data',
        isPermanent: false,
        daysRemaining: -999,
        statusText: '⚠️ Sem data configurada',
        price
      });
      continue;
    }

    const diffMs = expDate.getTime() - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    let statusText = '';
    if (diffMs < 0) {
      const absDays = Math.abs(diffDays);
      statusText = `❌ Expirado há ${absDays === 0 ? 'algumas horas' : `${absDays} dia(s)`}`;
    } else if (diffDays === 0) {
      statusText = `⚠️ Vence HOJE!`;
    } else {
      statusText = `⏳ Vence em ${diffDays} dia(s)`;
    }

    resultList.push({
      groupId,
      subject,
      expiresAt: expDate.toISOString(),
      timestamp: expDate.getTime(),
      isPermanent: false,
      daysRemaining: diffDays,
      statusText,
      price
    });
  }

  if (dataUpdated) {
    saveAlugueisData(data);
  }

  // Ordena: Expirados e com vencimento mais próximo primeiro. Permanentes no final.
  resultList.sort((a, b) => {
    if (a.isPermanent && !b.isPermanent) return 1;
    if (!a.isPermanent && b.isPermanent) return -1;
    if (a.isPermanent && b.isPermanent) return 0;
    return (a.timestamp || 0) - (b.timestamp || 0);
  });

  return resultList;
}

/**
 * Inicializa o listener de pagamento PIX para automação de renovação de aluguel (+30 dias)
 * Possui travas de segurança contra duplicação e múltiplos registros de handlers em reconexões.
 */
export function initAluguelPixHandler(nazu = null) {
  if (nazu) {
    activeNazuSocket = nazu;
  }

  if (isPixHandlerInitialized) {
    return; // Evita registrar múltiplos listeners idênticos em reconexões do socket
  }

  isPixHandlerInitialized = true;

  registerPaymentHandler(async ({ payment, status }) => {
    if (status !== 'approved') return;

    // Verifica se o pagamento é do tipo aluguel_grupo
    const customData = payment.customData || {};
    if (customData.type === 'aluguel_grupo' && customData.groupId) {
      const groupId = customData.groupId;
      const paymentId = String(payment.id);

      // TRAVA DE IDEMPOTÊNCIA: Verifica se o pagamento já foi processado para este aluguel
      if (processedPaymentIds.has(paymentId) || customData.processedAt) {
        console.warn(`⚠️ [AluguelManager] PIX #${paymentId} já foi processado anteriormente. Ignorando duplicação de dias.`);
        return;
      }

      // Marca o pagamento como processado
      processedPaymentIds.add(paymentId);
      customData.processedAt = new Date().toISOString();

      console.log(`🎉 [AluguelManager] PIX de aluguel #${paymentId} aprovado para o grupo ${groupId}. Adicionando 30 dias...`);
      
      const res = addGroupRentalDays(groupId, 30, null, `PIX #${paymentId}`);
      
      const sock = activeNazuSocket || nazu;
      if (res.success && sock) {
        try {
          const fmtVal = Number(payment.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          const newExpDate = new Date(res.newExpiration).toLocaleDateString('pt-BR');

          const msgText = `╭━━━✨ *🎉 PAGAMENTO CONFIRMADO COM SUCESSO! 🎉* ✨━━━╮\n\n` +
                          `💖 *MUITO OBRIGADO PELA PREFERÊNCIA E APOIO!* 💖\n\n` +
                          `✨ O pagamento do aluguel foi confirmado com sucesso!\n` +
                          `📅 *+30 Dias de aluguel foram adicionados ao grupo com sucesso!*\n` +
                          `🗓️ *Válido até:* ${newExpDate}\n` +
                          `💰 *Valor Pago:* ${fmtVal}\n` +
                          `🆔 *ID da Transação:* \`${payment.id}\`\n\n` +
                          `🥰 *É uma alegria imensa ter o nosso bot com vocês! Aproveitem todas as funcionalidades ao máximo!* ✨\n` +
                          `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;

          await sock.sendMessage(groupId, { text: msgText });
        } catch (errMsg) {
          console.error(`❌ Erro ao enviar mensagem de renovação no grupo ${groupId}:`, errMsg.message);
        }
      }
    }
  });
}

