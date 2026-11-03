import manager from '../referralManager.js';

export async function trackReferralParticipants(sock, event, loadSettings, service = manager) {
    const gid = event.id || event.jid;
    if (!gid?.endsWith('@g.us') || !Array.isArray(event.participants)) return;
    // Cancel before any network request, including when groupMetadata is unavailable.
    if (event.action === 'remove') {
        for (const participant of event.participants) service.handleParticipantLeave(gid, participant);
        for (const participant of event.participants) { const jid = await service.resolveIdentity(sock, participant); if (jid) service.handleParticipantLeave(gid, jid); }
        return;
    }
    if (event.action !== 'add') return;
    const settings = await loadSettings(gid);
    const incoming = [];
    for (const participant of event.participants) { const jid = await service.resolveIdentity(sock, participant); if (jid) incoming.push(jid); }
    let group = service.state(gid);
    if (settings?.modoindicacao && !group?.enabled) {
        // A first activation snapshot must exclude the members of this add event.
        const metadata = await sock.groupMetadata(gid);
        const members = await service.resolveMetadata(sock, metadata);
        service.syncGroup(gid, true, members, new Set(incoming.map(jid => service.tx(() => service.person(jid)))));
    } else if (!settings?.modoindicacao) service.syncGroup(gid, false);
    for (const jid of incoming) service.logMemberJoin(gid, jid);
}

export async function trackReferralMessage(sock, info, prefix = '!', service = manager) {
    const gid = info?.key?.remoteJid;
    if (!gid?.endsWith('@g.us') || info.key.fromMe || !service.state(gid)?.enabled) return false;
    let message = info.message;
    for (let depth = 0; depth < 5; depth++) {
        const inner = message?.ephemeralMessage?.message || message?.viewOnceMessage?.message || message?.viewOnceMessageV2?.message;
        if (!inner) break; message = inner;
    }
    const text = message?.conversation || message?.extendedTextMessage?.text || message?.imageMessage?.caption || message?.videoMessage?.caption || '';
    const participant = info.key.participant; if (!participant) return false;
    const jid = await service.resolveIdentity(sock, { id: participant, lid: info.key.participantAlt });
    service.setDisplayName(jid, info.pushName);
    const timestamp = Number(info.messageTimestamp);
    return service.recordActivity(gid, jid, { text, id: info.key.id, at: Number.isFinite(timestamp) ? timestamp * 1000 : 0, prefix });
}
