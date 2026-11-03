import manager from '../referralManager.js';
import { renderReferralCard } from './cards.js';

const modeCommands = new Set(['modoindicacao','modoindicação','modoindicaçao','modoindicacoes']);
const rankCommands = new Set(['rankingindicacao','topindicacoes','rankindicacao','topindicacao','rankindicacoes','topindica']);
const statsCommands = new Set(['minhasindicacoes','minhasindicaçoes','indicacoes','minhasindicacao']);
const resetCommands = new Set(['resetarindicacoes','resetarrankingindicacao','resetarankindicacao','resetarindicacao','resetindicacoes']);
const codeCommands = new Set(['meucodigo','cadastrarindicacao','meucodigoindicacao','meucodigoindicaçao']);
const errors = {
    code_not_found: 'Código inválido. Confira o código do amigo que convidou você.',
    self_referral: 'Você não pode usar seu próprio código, mesmo com número e LID diferentes.',
    already_referred: 'Você já registrou um código neste grupo. Sair, voltar ou resetar o ranking não libera outro registro.',
    old_member: 'Só a primeira entrada de um novo membro, com o modo ativo, pode gerar indicação. Membros já presentes não são novos convidados.',
    registration_expired: 'O prazo de 24 horas desde sua primeira entrada terminou.',
    not_in_group: 'Você e o dono do código precisam estar neste grupo com identificação confirmada. Tente novamente se o WhatsApp ainda estiver sincronizando os identificadores.',
    mode_disabled: 'O modo de indicações está pausado neste grupo.',
    metadata_unavailable: 'O WhatsApp não disponibilizou os participantes agora. Nenhuma indicação foi registrada; tente novamente em alguns minutos.'
};
const rules = 'Registre o código em até 24h da primeira entrada. Para confirmar: 48h de observação e 5 mensagens diferentes em pelo menos 2 dias (intervalo mínimo de 10min). Comandos, repetidas, mensagens antigas e enviadas pelo bot não contam. Saída cancela pendentes; pausa ou reconexão reinicia as 48h, preservando a atividade já registrada.';

export async function sendReferralImage(sock, gid, type, data, text, { quoted, mentions = [], render = renderReferralCard } = {}) {
    try {
        const image = await render(type, data);
        return await sock.sendMessage(gid, { image, mimetype: 'image/png', caption: text, mentions }, quoted ? { quoted } : undefined);
    } catch (error) {
        console.warn('Imagem de indicações indisponível; enviando texto:', error.message);
        return sock.sendMessage(gid, { text, mentions }, quoted ? { quoted } : undefined);
    }
}

export async function handleReferralCommand(context, service = manager) {
    const { command, sock, from, sender, target, isGroup, isAdmin, q = '', prefix = '!', groupData = {}, reply, persistMode, getName = () => 'Treinador', quoted, render } = context;
    const needsGroup = !codeCommands.has(command);
    if (needsGroup && !isGroup) return reply('❌ Este comando só pode ser usado em grupos!');
    if ((modeCommands.has(command) || resetCommands.has(command)) && !isAdmin) return reply('❌ Apenas administradores do grupo podem usar este comando!');
    try {
        if (modeCommands.has(command)) {
            const enabled = !groupData.modoindicacao;
            let members = new Set();
            if (enabled) members = await service.resolveMetadata(sock, await sock.groupMetadata(from));
            await persistMode(enabled);
            try { service.syncGroup(from, enabled, members); } catch (error) { await persistMode(!enabled); throw error; }
            return reply(enabled ? `✅ *Modo de indicações ATIVADO*\n\n${rules}\n\n${prefix}meucodigo — cartão de convite\n${prefix}rankingindicacao — ranking em imagem\n${prefix}minhasindicacoes — estatísticas e progresso\n\nPersonalização: ${prefix}legendaindicacao e ${prefix}fotoindicacao.` : '⏸️ *Modo de indicações pausado.* Novos registros e confirmações estão suspensos. Ao reativar, as pendentes precisam de novas 48h de observação; a atividade e o histórico permanecem salvos.');
        }
        if (resetCommands.has(command)) {
            return reply(service.resetGroupReferrals(from) ? '🔄 Nova edição do ranking iniciada. Pendentes anteriores foram canceladas; histórico e bloqueio de reutilização foram preservados. Membros antigos continuam sem poder registrar outro código.' : '⚠️ Não existe ranking de indicações para resetar neste grupo.');
        }
        const user = await service.resolveIdentity(sock, sender);
        service.setDisplayName(user, quoted?.pushName);
        let metadata = null;
        if (isGroup) {
            const state = service.state(from);
            if (Boolean(state?.enabled) !== Boolean(groupData.modoindicacao)) {
                if (groupData.modoindicacao) { metadata = await sock.groupMetadata(from); const ids = await service.resolveMetadata(sock, metadata); service.syncGroup(from, true, ids); }
                else service.syncGroup(from, false);
            }
        }
        const image = async (type, data, text, mentions = []) => sendReferralImage(sock, from, type, { prefix, ...data }, text, { quoted, mentions, render });
        const nameOf = async jid => { const name = service.getDisplayName(jid) || await getName(jid); return name && !/^\d+(?::\d+)?(?:@(?:lid|s\.whatsapp\.net))?$/.test(String(name)) ? String(name) : `Treinador · ${jid.split('@')[0].slice(-4)}`; };
        if (rankCommands.has(command)) {
            const ranking = service.getGroupRanking(from);
            const rows = await Promise.all(ranking.slice(0, 10).map(async (item, i) => ({ ...item, name: await nameOf(item.userJid), position: i + 1 })));
            const text = `🏆 *RANKING DE INDICAÇÕES DO GRUPO*\n\n${rows.length ? rows.map((r, i) => `${i + 1}. ${r.name} — ${r.validCount} válida(s) | ${r.pendingCount} pendente(s)`).join('\n') : 'Ainda não há indicações nesta edição.'}\n\nPendentes não valem pontos. ${prefix}meucodigo para convidar; ${prefix}minhasindicacoes para acompanhar.\n${rules}`;
            return image('ranking', { ranking: rows, groupName: metadata?.subject || 'Ranking deste grupo' }, text, rows.map(r => r.userJid));
        }
        if (statsCommands.has(command)) {
            const jid = target ? await service.resolveIdentity(sock, target) : user;
            const stats = service.getUserReferralStats(from, jid), name = await nameOf(jid);
            return image('stats', { ...stats, name }, `📊 *INDICAÇÕES — ${name}*\n\n✅ Válidas: ${stats.validCount}\n⏳ Pendentes: ${stats.pendingCount}\n❌ Canceladas nesta edição: ${stats.cancelledCount}\n🏷️ Código para convidar: *${stats.code}*\n${stats.ownStatus === 'pending' ? `\nSua entrada: ${stats.activity.messages}/5 mensagens; ${stats.activity.days}/2 dias; ${stats.remainingHours}h de observação restantes.\n` : ''}\nPasse seu código aos convidados; eles usam ${prefix}codigo ${stats.code}.\n${rules}`, [jid]);
        }
        if (codeCommands.has(command) || !q.trim()) {
            const code = service.getUserReferralCode(user), name = await nameOf(user);
            return image('code', { code, name }, `🏷️ *SEU CÓDIGO DE CONVITE: ${code}*\n\nCompartilhe com os convidados. Ao entrar, o convidado usa *${prefix}codigo ${code}* no grupo. Você não deve usar seu próprio código.\n\n${rules}\n\n${prefix}rankingindicacao • ${prefix}minhasindicacoes`, [user]);
        }
        if (!groupData.modoindicacao) return reply(`⏸️ ${errors.mode_disabled}`);
        const result = await service.registerReferral(from, user, q, sock);
        if (!result.success) return reply(`⚠️ ${errors[result.reason] || 'Não foi possível registrar a indicação.'}`);
        return image('pending', { code: result.code }, `✅ *INDICAÇÃO REGISTRADA*\n\nSeu código foi salvo e está pendente. Ainda não vale ponto.\n${rules}\n\nAcompanhe: ${prefix}minhasindicacoes.`, [result.referrerJid, result.referredJid]);
    } catch (error) {
        console.error('Falha no sistema de indicações:', error.message);
        return reply('❌ Não foi possível concluir a operação de indicação. Confira novamente antes de repetir; nenhum sucesso foi confirmado.');
    }
}
