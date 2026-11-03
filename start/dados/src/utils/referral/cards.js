import { createCanvas, loadImage } from 'canvas';
import { fileURLToPath } from 'node:url';

export const REFERRAL_CARD_SIZE = Object.freeze({ width: 2000, height: 1500 });
let logo;
const safe = (value, fallback = 'Treinador') => String(value == null || value === '' ? fallback : value).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
function box(ctx, x, y, w, h, fill = '#101e3b', stroke = '#263b61', radius = 24) {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke();
}
function label(ctx, value, x, y, size = 30, color = '#c7d6ef', max = 1800, weight = 500, align = 'left') {
    const text = safe(value, '—'); ctx.font = `${weight} ${size}px Arial`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    let fitted = text;
    while (ctx.measureText(fitted).width > max && fitted.length > 1) fitted = fitted.slice(0, -2).trimEnd() + '…';
    ctx.fillStyle = color; ctx.fillText(fitted, x, y); ctx.textAlign = 'left';
}
function metric(ctx, x, value, title, color) {
    box(ctx, x, 470, 565, 190); label(ctx, String(value), x + 35, 560, 78, color, 490, 800); label(ctx, title, x + 35, 615, 28, '#c7d6ef', 490);
}

/** Native PNG graphics: real text and current data, without external image or font requests. */
export async function renderReferralCard(type, data = {}) {
    const { width, height } = REFERRAL_CARD_SIZE, canvas = createCanvas(width, height), ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, width, height); bg.addColorStop(0, '#061226'); bg.addColorStop(.6, '#0c1834'); bg.addColorStop(1, '#221036'); ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(1750, 120, 20, 1750, 120, 850); glow.addColorStop(0, '#164c7055'); glow.addColorStop(1, '#164c7000'); ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#122845'; ctx.lineWidth = 1; for (let i = 80; i < width; i += 120) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - 450, height); ctx.stroke(); }
    const accent = ctx.createLinearGradient(65, 0, 1935, 0); accent.addColorStop(0, '#ff39c8'); accent.addColorStop(1, '#31ddff'); ctx.fillStyle = accent; ctx.fillRect(65, 65, 1870, 7);
    label(ctx, 'GAMEVERSE  /  COMUNIDADE', 90, 135, 25, '#6eeaff', 1350, 700);
    const titles = { ranking: 'RANKING DE INDICAÇÕES', stats: 'MINHAS INDICAÇÕES', code: 'SEU CÓDIGO DE CONVITE', pending: 'INDICAÇÃO REGISTRADA' };
    label(ctx, titles[type] || titles.code, 90, 220, 59, '#ffffff', 1530, 800);
    label(ctx, data.groupName || 'Convide. Participe. Construa a comunidade.', 94, 276, 30, '#b3c9e9', 1500);
    try { logo ||= loadImage(fileURLToPath(new URL('./assets/gameverse-logo.png', import.meta.url))); ctx.drawImage(await logo, 1660, 80, 265, 265); } catch { logo = null; }
    if (type === 'ranking') {
        const ranking = (data.ranking || []).slice(0, 10);
        const valid = (data.ranking || []).reduce((sum, item) => sum + item.validCount, 0), pending = (data.ranking || []).reduce((sum, item) => sum + item.pendingCount, 0);
        label(ctx, `${valid} confirmadas    •    ${pending} em análise    •    TOP 10`, 94, 353, 30, '#7be9ff', 1800, 600);
        label(ctx, 'POSIÇÃO / TREINADOR', 116, 422, 23, '#9fb4d5', 1200, 700); label(ctx, 'VÁLIDAS', 1540, 422, 23, '#9fb4d5', 210, 700, 'center'); label(ctx, 'PENDENTES', 1785, 422, 23, '#9fb4d5', 230, 700, 'center');
        ranking.forEach((row, index) => {
            const y = 447 + index * 84, color = ['#ffd56c', '#a9eaff', '#ffa686'][index] || '#c7d6ef';
            box(ctx, 90, y, 1820, 72, index === 0 ? '#23223a' : '#101e36', index === 0 ? '#756441' : '#263754', 16);
            label(ctx, String(index + 1).padStart(2, '0'), 120, y + 48, 31, color, 100, 800); label(ctx, row.name || `Treinador ${index + 1}`, 220, y + 48, 32, '#ffffff', 1140, 600); label(ctx, row.validCount, 1540, y + 48, 34, '#61edd0', 210, 800, 'center'); label(ctx, row.pendingCount, 1785, y + 48, 30, '#f4ce80', 210, 600, 'center');
        });
        if (!ranking.length) { box(ctx, 90, 465, 1820, 430); label(ctx, 'O próximo convite pode abrir este ranking.', 1000, 645, 43, '#ffffff', 1630, 700, 'center'); label(ctx, `Use ${data.prefix || '!'}meucodigo para começar.`, 1000, 715, 32, '#8fe7ff', 1630, 500, 'center'); }
    } else if (type === 'stats') {
        label(ctx, data.name, 95, 390, 48, '#ffffff', 1750, 700);
        metric(ctx, 90, data.validCount || 0, 'INDICAÇÕES VÁLIDAS', '#63edd0'); metric(ctx, 717, data.pendingCount || 0, 'AGUARDANDO VALIDAÇÃO', '#ffd780'); metric(ctx, 1345, data.position ? `#${data.position}` : '—', 'POSIÇÃO NO RANKING', '#6ae6ff');
        box(ctx, 90, 710, 1820, 290); label(ctx, 'SEU CÓDIGO PARA CONVIDAR', 130, 772, 25, '#a9bfdf', 1400, 700); label(ctx, data.code, 130, 868, 80, '#ffffff', 1500, 800); label(ctx, `${data.cancelledCount || 0} canceladas nesta edição • Histórico protegido contra reutilização`, 130, 947, 28, '#b5c8e4', 1710);
        const state = { pending: 'Pendente', valid: 'Confirmada', cancelled: 'Cancelada' }[data.ownStatus] || 'Nenhum código registrado';
        label(ctx, `SUA ENTRADA  /  ${state}`, 95, 1070, 27, '#7ce8ff', 1740, 700);
        label(ctx, data.ownStatus === 'pending' ? `${Math.min(data.activity?.messages || 0, 5)}/5 mensagens diferentes • ${Math.min(data.activity?.days || 0, 2)}/2 dias • ${data.remainingHours || 0}h de observação restantes` : `Acompanhe os convites com ${data.prefix || '!'}rankingindicacao`, 95, 1130, 31, '#d7e4f7', 1800);
    } else {
        label(ctx, type === 'pending' ? 'Agora é só participar da comunidade.' : data.name || 'Compartilhe com seus convidados', 95, 390, 43, '#ffffff', 1750, 700);
        box(ctx, 90, 455, 1820, 320, '#101e38', '#446588'); label(ctx, type === 'pending' ? 'CÓDIGO REGISTRADO COM SUCESSO' : 'CÓDIGO PESSOAL', 1000, 526, 25, '#97dff7', 1650, 700, 'center'); label(ctx, data.code, 1000, 665, 118, '#ffffff', 1650, 800, 'center'); label(ctx, type === 'pending' ? 'PENDENTE  •  AINDA NÃO VALE PONTO' : 'QUEM ENTRAR USA SEU CÓDIGO — VOCÊ NÃO USA O PRÓPRIO', 1000, 734, 25, '#ffd67e', 1680, 700, 'center');
        const steps = [ ['01', 'REGISTRE EM ATÉ 24H', `O convidado usa ${data.prefix || '!'}codigo ${data.code} no grupo.`], ['02', 'PERMANEÇA 48 HORAS', 'A contagem depende de observação contínua pelo bot.'], ['03', 'PARTICIPE EM DOIS DIAS', '5 mensagens diferentes; comandos e repetições não contam.'] ];
        steps.forEach(([number, title, body], index) => { const y = 856 + index * 132; label(ctx, number, 105, y + 36, 40, '#67e3ff', 100, 800); label(ctx, title, 205, y + 15, 29, '#ffffff', 1630, 700); label(ctx, body, 205, y + 62, 28, '#b5c8e4', 1630); });
    }
    ctx.fillStyle = '#071325'; ctx.fillRect(65, 1340, 1870, 95); label(ctx, '24H PARA REGISTRAR   /   48H + ATIVIDADE PARA CONFIRMAR', 100, 1380, 23, '#7fdff3', 1790, 700); label(ctx, 'Saída cancela pendentes. Pausa ou reconexão reinicia a observação. Cada pessoa conta uma vez por grupo.', 100, 1417, 23, '#9eb3d0', 1790);
    return canvas.toBuffer('image/png');
}
