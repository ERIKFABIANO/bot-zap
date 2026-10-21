import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import cron from 'node-cron';
import { getGroupRentalPrice } from './aluguelManager.js';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class RentalExpirationManager {
  constructor(nazu, config = {}) {
    this.nazu = nazu;
    this.ownerNumber = config.ownerNumber || null;
    this.ownerName = config.ownerName || 'Dono do Bot';
    this.config = {
      checkInterval: config.checkInterval || '0 */4 * * *', // A cada 4 horas
      warningDays: config.warningDays || 3,
      finalWarningDays: config.finalWarningDays || 1,
      cleanupDelayHours: config.cleanupDelayHours || 24,
      enableNotifications: config.enableNotifications !== false,
      enableAutoCleanup: config.enableAutoCleanup !== false,
      logFile: config.logFile || path.join(__dirname, '../logs/rental_expiration.log'),
      ...config
    };
    
    this.isRunning = false;
    this.lastCheckTime = null;
    this.stats = {
      totalChecks: 0,
      warningsSent: 0,
      finalWarningsSent: 0,
      expiredProcessed: 0,
      errors: 0
    };
  }

  async initialize() {
    try {
      // Garante diretório de logs
      const logDir = path.dirname(this.config.logFile);
      await fs.mkdir(logDir, { recursive: true });
      
      // Inicia agendador
      this.startScheduler();
      
      await this.log('RentalExpirationManager inicializado com sucesso.');
      return true;
    } catch (error) {
      console.error('❌ Falha ao inicializar RentalExpirationManager:', error);
      return false;
    }
  }

  startScheduler() {
    if (this.isRunning) {
      console.warn('⚠️ RentalExpirationManager já está rodando');
      return;
    }

    this.cronJob = cron.schedule(this.config.checkInterval, async () => {
      await this.checkExpiredRentals();
    }, {
      scheduled: false,
      timezone: 'America/Sao_Paulo'
    });

    this.cronJob.start();
    this.isRunning = true;
    
    this.log('Agendador de aluguel rodando com intervalo: ' + this.config.checkInterval);
  }

  stopScheduler() {
    if (!this.isRunning) {
      return;
    }

    if (this.cronJob) {
      this.cronJob.stop();
    }
    
    this.isRunning = false;
    this.log('Agendador de aluguel parado.');
  }

  async checkExpiredRentals() {
    try {
      const startTime = Date.now();
      await this.log('Iniciando checagem de expiração de aluguel...');
      
      this.stats.totalChecks++;
      this.lastCheckTime = new Date();

      // Carrega dados de aluguel
      const rentalData = await this.loadRentalData();
      if (!rentalData) {
        await this.log('Nenhum dado de aluguel encontrado.');
        return;
      }
      if (!rentalData.groups) {
        rentalData.groups = {};
      }

      const now = new Date();
      let processedCount = 0;
      let warningCount = 0;
      let finalWarningCount = 0;
      let expiredCount = 0;

      // Busca todos os grupos em que o bot está participando atualmente no WhatsApp
      let participatingGroupsMap = {};
      if (this.nazu && typeof this.nazu.groupFetchAllParticipating === 'function') {
        try {
          participatingGroupsMap = await this.nazu.groupFetchAllParticipating().catch(() => ({}));
        } catch (e) {
          console.error('❌ Erro ao buscar grupos participantes:', e.message);
        }
      }

      // Adiciona grupos em que o bot é participante que ainda não possuem registro de aluguel (ignorando comunidades)
      for (const [groupId, groupMeta] of Object.entries(participatingGroupsMap)) {
        if (groupMeta && (groupMeta.isCommunity || groupMeta.isCommunityAnnounce)) {
          continue;
        }
        if (!rentalData.groups[groupId]) {
          rentalData.groups[groupId] = {
            groupName: groupMeta.subject || groupId,
            lastNotified: null,
            expiredAtTimestamp: null
          };
        }
      }

      for (const [groupId, groupInfo] of Object.entries(rentalData.groups)) {
        try {
          if (groupInfo.permanent || groupInfo.expiresAt === 'permanent') continue;

          // Ignora contêineres e canais de avisos de comunidade
          if (this.nazu && typeof this.nazu.groupMetadata === 'function') {
            const metaCheck = await this.nazu.groupMetadata(groupId).catch(() => null);
            if (metaCheck && (metaCheck.isCommunity || metaCheck.isCommunityAnnounce)) {
              await this.log(`Removendo contêiner de comunidade do registro de aluguéis: ${groupId}`);
              delete rentalData.groups[groupId];
              continue;
            }
          }

          let daysUntilExpiry = -1;
          if (groupInfo.expiresAt) {
            const expiresAt = new Date(groupInfo.expiresAt);
            if (!isNaN(expiresAt.getTime())) {
              const timeUntilExpiry = expiresAt - now;
              daysUntilExpiry = Math.ceil(timeUntilExpiry / (1000 * 60 * 60 * 24));
            }
          }

          if (!groupInfo.expiresAt || daysUntilExpiry <= 0) {
            // Aluguel não ativo ou expirado -> processa janela de 24 horas e aviso de saída
            await this.processExpiredRental(groupId, groupInfo, rentalData);
            expiredCount++;
          } else if (daysUntilExpiry <= this.config.finalWarningDays) {
            // Último aviso (1 dia)
            if (groupInfo.lastNotified !== 'final') {
              await this.sendExpirationNotification(groupId, 'final', daysUntilExpiry);
              groupInfo.lastNotified = 'final';
              finalWarningCount++;
            }
          } else if (daysUntilExpiry <= this.config.warningDays) {
            // Aviso prévio carinhoso (3 dias)
            if (groupInfo.lastNotified !== 'warning') {
              await this.sendExpirationNotification(groupId, 'warning', daysUntilExpiry);
              groupInfo.lastNotified = 'warning';
              warningCount++;
            }
          }

          processedCount++;
        } catch (error) {
          console.error(`❌ Erro ao processar aluguel do grupo ${groupId}:`, error);
          await this.log(`Erro ao processar grupo ${groupId}: ${error.message}`);
          this.stats.errors++;
        }
      }

      // Salva dados atualizados
      await this.saveRentalData(rentalData);

      this.stats.warningsSent += warningCount;
      this.stats.finalWarningsSent += finalWarningCount;
      this.stats.expiredProcessed += expiredCount;

      const duration = Date.now() - startTime;
      await this.log(`Checagem concluída. Processados: ${processedCount}, Avisos: ${warningCount}, Expirados: ${expiredCount}. Duração: ${duration}ms`);

    } catch (error) {
      console.error('❌ Erro crítico na checagem de aluguéis:', error);
      await this.log(`Erro crítico na checagem: ${error.message}`);
      this.stats.errors++;
    }
  }

  async processExpiredRental(groupId, groupInfo, rentalData) {
    try {
      const groupMetadata = await this.nazu.groupMetadata(groupId).catch(() => null);
      
      if (!groupMetadata || groupMetadata.isCommunity || groupMetadata.isCommunityAnnounce) {
        await this.log(`Grupo ${groupId} não encontrado ou é comunidade, limpando dados de expiração`);
        if (groupInfo.rentalPrice && groupMetadata && !groupMetadata.isCommunity && !groupMetadata.isCommunityAnnounce) {
          rentalData.groups[groupId] = {
            rentalPrice: groupInfo.rentalPrice,
            ...(groupInfo.groupName ? { groupName: groupInfo.groupName } : {})
          };
        } else {
          delete rentalData.groups[groupId];
        }
        return;
      }

      const now = Date.now();
      if (!groupInfo.expiredAtTimestamp) {
        groupInfo.expiredAtTimestamp = now;
        // Notifica o dono no privado sobre a entrada do grupo na tolerância de 24h
        await this.notifyOwnerRentalEvent({
          type: 'expired_warning',
          groupId: groupId,
          groupName: groupMetadata.subject,
          expiredAt: groupInfo.expiresAt || new Date(now).toISOString(),
          price: groupInfo.rentalPrice || 20
        });
      }

      const hoursPassed = (now - groupInfo.expiredAtTimestamp) / (1000 * 60 * 60);

      // Janela de 24 horas pós-expiração
      if (hoursPassed < 24) {
        // Envia notificação carinhosa informando que o aluguel expirou e faltam X horas para sair
        const hoursLeft = Math.max(1, Math.round(24 - hoursPassed));
        await this.sendExpirationNotification(groupId, 'expired', 0, hoursLeft);
        await this.log(`Aviso carinhoso de expiração enviado ao grupo ${groupMetadata.subject} (${hoursLeft}h restantes)`);
      } else {
        // Passaram 24 horas sem renovação -> realiza saída do grupo e limpa a expiração mantendo o preço configurado
        await this.performAutoCleanup(groupId, groupMetadata);
        if (groupInfo.rentalPrice) {
          rentalData.groups[groupId] = {
            rentalPrice: groupInfo.rentalPrice,
            ...(groupInfo.groupName ? { groupName: groupInfo.groupName } : {})
          };
        } else {
          delete rentalData.groups[groupId];
        }
      }
    } catch (error) {
      console.error(`❌ Erro ao processar aluguel expirado do grupo ${groupId}:`, error);
      await this.log(`Erro ao processar aluguel expirado do grupo ${groupId}: ${error.message}`);
    }
  }

  async sendExpirationNotification(groupId, type, daysUntilExpiry = 0, hoursLeft = 24) {
    try {
      const groupMetadata = await this.nazu.groupMetadata(groupId).catch(() => null);
      if (!groupMetadata || groupMetadata.isCommunity || groupMetadata.isCommunityAnnounce) return;

      const ownerInfo = await this.getOwnerInfo();
      const rentalPrice = getGroupRentalPrice(groupId);
      const groupName = groupMetadata.subject;
      const ownerName = ownerInfo.name;
      const formattedPrice = Number(rentalPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

      let title = '';
      let message = '';

      switch (type) {
        case 'warning':
          title = `💖 Aluguel Vencendo em ${daysUntilExpiry} Dia(s)`;
          message = `O aluguel do grupo *${groupName}* vence em *${daysUntilExpiry} dia(s)*!\n` +
                    `Estou adorando interagir com vocês todos os dias! ✨\n` +
                    `Para garantir que o bot continue ativo sem interrupções, você pode renovar a qualquer momento.`;
          break;

        case 'final':
          title = `⏳ Último Dia de Aluguel`;
          message = `O aluguel do grupo *${groupName}* vence *hoje*!\n` +
                    `Renove agora para não ficar sem os comandos do bot! ✨`;
          break;

        case 'expired':
          title = `❤️ Aluguel Expirado`;
          message = `O aluguel do grupo *${groupName}* expirou! ❤️\n\n` +
                    `Vocês têm *${hoursLeft} hora(s)* para renovar o aluguel antes que o bot precise se despedir deste grupo.`;
          break;

        default:
          title = `📢 Status do Aluguel`;
          message = `Atualização sobre o aluguel do grupo *${groupName}*.`;
      }

      const bodyText = `${message}\n\n` +
        `📞 *Dono do Bot:* ${ownerName}\n\n` +
        `Escolha uma das opções nos botões abaixo:`;

      const interactiveMessage = {
        header: {
          title: title,
          hasMediaAttachment: false
        },
        body: {
          text: bodyText
        },
        footer: {
          text: `✨ Sistema de Aluguel`
        },
        nativeFlowMessage: {
          messageVersion: 1,
          buttons: [
            {
              name: 'quick_reply',
              buttonParamsJson: JSON.stringify({
                display_text: '⚡ Gerar PIX',
                id: '!gerarpixaluguel'
              })
            },
            {
              name: 'quick_reply',
              buttonParamsJson: JSON.stringify({
                display_text: '📞 Falar com Dono',
                id: '!falarcomdono'
              })
            }
          ]
        }
      };

      try {
        await this.nazu.sendMessage(groupId, { interactiveMessage });
      } catch (errInteractive) {
        const fallbackText = `*${title}*\n\n` +
          `${bodyText}\n\n` +
          `💡 *Como Renovar:*\n` +
          `⚡ Digite *!gerarpixaluguel* para receber o QR Code e chave Copia e Cola.\n` +
          `📞 Digite *!falarcomdono* para entrar em contato com o dono (*${ownerName}*).`;

        await this.nazu.sendMessage(groupId, { text: fallbackText });
      }

      await this.log(`Notificação (${type}) enviada ao grupo: ${groupMetadata.subject} (${groupId})`);
    } catch (error) {
      console.error(`❌ Erro ao enviar notificação (${type}) para o grupo ${groupId}:`, error);
      await this.log(`Erro ao enviar notificação (${type}) para grupo ${groupId}: ${error.message}`);
    }
  }

  async performAutoCleanup(groupId, groupMetadata) {
    try {
      const goodbyeMessage = `
👋 *ATÉ LOGO, ${groupMetadata.subject.toUpperCase()}!*

O prazo de 24 horas após o vencimento do aluguel se encerrou e o bot está se despedindo agora.

💖 *Agradeço imensamente o tempo em que estivemos juntos!*

📞 *Para reativar o bot no grupo:*
• Fale com o dono: *${await this.getOwnerName()}*
• Número: *${await this.getOwnerNumber()}*

✨ *Até a próxima!* ✨`;

      await this.nazu.sendMessage(groupId, {
        text: goodbyeMessage
      });

      // Notifica o dono sobre a saída do grupo
      await this.notifyOwnerRentalEvent({
        type: 'auto_leave',
        groupId: groupId,
        groupName: groupMetadata.subject,
        price: 20
      });

      // Sai do grupo
      await this.nazu.groupLeave(groupId);
      await this.log(`Bot saiu do grupo ${groupId} após 24h do aluguel expirado.`);
    } catch (error) {
      console.error(`❌ Erro ao realizar auto-cleanup no grupo ${groupId}:`, error);
      await this.log(`Erro durante auto-cleanup no grupo ${groupId}: ${error.message}`);
    }
  }

  async getGroupInviteLink(groupId) {
    if (!this.nazu) return 'Indisponível (Sem conexão)';
    try {
      const code = await this.nazu.groupInviteCode(groupId).catch(() => null);
      if (code) {
        return `https://chat.whatsapp.com/${code}`;
      }
    } catch (e) {}
    return 'Indisponível (Bot não é admin do grupo)';
  }

  async notifyOwnerRentalEvent(data) {
    try {
      if (!this.nazu) return;
      const ownerInfo = await this.getOwnerInfo();
      const ownerJid = ownerInfo.contact;
      const link = await this.getGroupInviteLink(data.groupId);
      const groupName = data.groupName || data.groupId;
      const formattedPrice = Number(data.price || 20).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

      let text = '';
      if (data.type === 'renewed' || data.type === 'added') {
        const expDate = data.newExpiresAt ? new Date(data.newExpiresAt).toLocaleDateString('pt-BR') : 'Indefinida';
        text = `🎉 *NOTIFICAÇÃO DE ALUGUEL RENOVADO / ATIVADO* 🎉\n\n` +
               `🏷️ *Grupo:* ${groupName}\n` +
               `🆔 *ID:* \`${data.groupId}\`\n` +
               `🔗 *Link:* ${link}\n` +
               `💰 *Valor:* ${formattedPrice}\n` +
               `📅 *Nova Expiração:* ${expDate}\n` +
               `⚡ *Origem:* ${data.source || 'Renovação no sistema'}\n\n` +
               `✨ O aluguel foi registrado e o grupo continua ativo!`;
      } else if (data.type === 'expired_warning') {
        const expDate = data.expiredAt ? new Date(data.expiredAt).toLocaleDateString('pt-BR') : 'Hoje';
        text = `⚠️ *ALERTA DE ALUGUEL EXPIRADO — TOLERÂNCIA DE 24H* ⚠️\n\n` +
               `🏷️ *Grupo:* ${groupName}\n` +
               `🆔 *ID:* \`${data.groupId}\`\n` +
               `🔗 *Link:* ${link}\n` +
               `💰 *Valor do Aluguel:* ${formattedPrice}\n` +
               `📅 *Data de Expiração:* ${expDate}\n` +
               `⏳ *Tempo de Tolerância:* 24 horas iniciadas\n\n` +
               `📢 Notificação de cobrança enviada ao grupo!`;
      } else if (data.type === 'auto_leave') {
        text = `🔴 *NOTIFICAÇÃO DE SAÍDA DO BOT (ALUGUEL EXPIRADO)* 🔴\n\n` +
               `🏷️ *Grupo:* ${groupName}\n` +
               `🆔 *ID:* \`${data.groupId}\`\n` +
               `🔗 *Link:* ${link}\n` +
               `⏳ *Motivo:* Prazo de 24 horas pós-expiração encerrado sem renovação.\n\n` +
               `👋 O bot enviou a mensagem de despedida e saiu do grupo automaticamente.`;
      }

      if (text) {
        await this.nazu.sendMessage(ownerJid, { text }).catch(e => console.error('Erro ao notificar dono:', e.message));
      }
    } catch (error) {
      console.error('❌ Erro em notifyOwnerRentalEvent:', error);
    }
  }

  async sendStartupReportToOwner() {
    try {
      if (!this.nazu) return;
      const ownerInfo = await this.getOwnerInfo();
      const ownerJid = ownerInfo.contact;
      const ownerName = ownerInfo.name;

      const rentalData = await this.loadRentalData();
      const groups = rentalData?.groups || {};
      const now = new Date();

      let activeCount = 0;
      let permanentCount = 0;
      let warningCount = 0;
      let expiredCount = 0;
      let unrentedCount = 0;

      // Busca grupos participantes do socket WhatsApp
      let participatingMap = {};
      if (typeof this.nazu.groupFetchAllParticipating === 'function') {
        try {
          participatingMap = await this.nazu.groupFetchAllParticipating().catch(() => ({}));
        } catch (e) {}
      }

      const totalParticipating = Object.keys(participatingMap).length;

      for (const [groupId, groupInfo] of Object.entries(groups)) {
        // Ignora contêineres de comunidades
        if (this.nazu && typeof this.nazu.groupMetadata === 'function') {
          const meta = await this.nazu.groupMetadata(groupId).catch(() => null);
          if (meta && (meta.isCommunity || meta.isCommunityAnnounce)) {
            continue;
          }
        }

        if (groupInfo.expiresAt === 'permanent' || groupInfo.permanent) {
          permanentCount++;
          continue;
        }
        if (!groupInfo.expiresAt) {
          unrentedCount++;
          continue;
        }
        const expiresAt = new Date(groupInfo.expiresAt);
        if (isNaN(expiresAt.getTime())) {
          unrentedCount++;
          continue;
        }

        const daysLeft = Math.ceil((expiresAt - now) / (1000 * 60 * 60 * 24));
        if (daysLeft <= 0) {
          expiredCount++;
        } else if (daysLeft <= 3) {
          warningCount++;
          activeCount++;
        } else {
          activeCount++;
        }
      }

      // Grupos no WhatsApp que não estão cadastrados em alugueis.json
      for (const [pGroupId, pGroupMeta] of Object.entries(participatingMap)) {
        if (pGroupMeta && (pGroupMeta.isCommunity || pGroupMeta.isCommunityAnnounce)) {
          continue;
        }
        if (!groups[pGroupId]) {
          unrentedCount++;
        }
      }

      const totalRegistered = Object.keys(groups).length;

      // Mensagem carinhosa de inicialização
      const greetingMessage =
        `💖 *OLÁ, ${ownerName.toUpperCase()}! O BOT ESTÁ ONLINE!* 💖\n\n` +
        `Estou passando para te avisar que me conectei com sucesso e estou pronto para gerenciar seus grupos! ✨\n\n` +
        `Desejo a você um excelente trabalho e um dia repleto de sucesso! 🚀\n\n` +
        `╭━━━📊 *PAINEL GERAL DE ALUGUÉIS* ━━━╮\n` +
        `│ 🟢 *Ativos:* ${activeCount} grupo(s)\n` +
        `│ ♾️ *Permanentes:* ${permanentCount} grupo(s)\n` +
        `│ ⏳ *Vencendo em breve (≤3d):* ${warningCount} grupo(s)\n` +
        `│ 🔴 *Expirados / Tolerância:* ${expiredCount} grupo(s)\n` +
        `│ ⚠️ *Sem aluguel ativo:* ${unrentedCount} grupo(s)\n` +
        `│ 👥 *Total no WhatsApp:* ${totalParticipating || totalRegistered} grupo(s)\n` +
        `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n` +
        `📈 *Abaixo preparei um gráfico estatístico para você:*`;

      // Gerar gráfico via QuickChart API
      const chartConfig = {
        type: 'doughnut',
        data: {
          labels: ['Ativos', 'Permanentes', 'Vencendo em Breve', 'Expirados / Tolerância'],
          datasets: [{
            data: [activeCount, permanentCount, warningCount, expiredCount],
            backgroundColor: ['#2ecc71', '#3498db', '#f1c40f', '#e74c3c']
          }]
        },
        options: {
          plugins: {
            legend: { position: 'bottom', labels: { font: { size: 14 } } },
            title: { display: true, text: '📊 Status Geral dos Aluguéis do Bot', font: { size: 18, weight: 'bold' } }
          }
        }
      };

      const chartUrl = `https://quickchart.io/chart?c=${encodeURIComponent(JSON.stringify(chartConfig))}&w=600&h=400&bkg=white`;

      try {
        const response = await axios.get(chartUrl, { responseType: 'arraybuffer', timeout: 8000 });
        const imageBuffer = Buffer.from(response.data);

        await this.nazu.sendMessage(ownerJid, {
          image: imageBuffer,
          caption: greetingMessage
        });
      } catch (errChart) {
        console.error('⚠️ Não foi possível gerar a imagem do gráfico, enviando relatório em texto:', errChart.message);
        await this.nazu.sendMessage(ownerJid, { text: greetingMessage });
      }

      await this.log('Relatório carinhoso de inicialização com gráfico enviado ao dono com sucesso.');
    } catch (error) {
      console.error('❌ Erro ao enviar relatório de inicialização ao dono:', error);
    }
  }

  async getOwnerInfo() {
    try {
      const name = this.ownerName || process.env.OWNER_NAME || 'Dono do Bot';
      const number = this.ownerNumber || process.env.OWNER_NUMBER || '5516993563248';
      let contact = `${number}@s.whatsapp.net`;

      return { name, number, contact };
    } catch (error) {
      return {
        name: this.ownerName || 'Dono do Bot',
        number: this.ownerNumber || '5516993563248',
        contact: '5516993563248@s.whatsapp.net'
      };
    }
  }

  async getOwnerName() {
    const ownerInfo = await this.getOwnerInfo();
    return ownerInfo.name;
  }

  async getOwnerNumber() {
    const ownerInfo = await this.getOwnerInfo();
    return ownerInfo.number;
  }

  async loadRentalData() {
    try {
      const DONO_DIR = path.join(__dirname, '../../database/dono');
      const ALUGUEIS_FILE = path.join(DONO_DIR, 'alugueis.json');
      
      try {
        await fs.access(ALUGUEIS_FILE);
      } catch {
        const defaultData = { globalMode: true, groups: {} };
        await fs.writeFile(ALUGUEIS_FILE, JSON.stringify(defaultData, null, 2));
        return defaultData;
      }

      const data = await fs.readFile(ALUGUEIS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('❌ Erro ao carregar alugueis.json:', error);
      return { globalMode: true, groups: {} };
    }
  }

  async saveRentalData(data) {
    try {
      const DONO_DIR = path.join(__dirname, '../../database/dono');
      const ALUGUEIS_FILE = path.join(DONO_DIR, 'alugueis.json');
      
      await fs.writeFile(ALUGUEIS_FILE, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('❌ Erro ao salvar alugueis.json:', error);
      return false;
    }
  }

  async log(message) {
    try {
      const timestamp = new Date().toISOString();
      const logEntry = `[${timestamp}] ${message}\n`;
      await fs.appendFile(this.config.logFile, logEntry, 'utf8');
    } catch (error) {
      console.error('❌ Erro ao gravar arquivo de log:', error);
    }
  }
}

export default RentalExpirationManager;
