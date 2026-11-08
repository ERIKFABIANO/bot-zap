import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, randomUUID, createHash } from 'node:crypto';
import Database from 'better-sqlite3';
import { DATABASE_DIR } from './paths.js';

export const REFERRAL_RULES = Object.freeze({ registrationHours: 24, validationHours: 48, messages: 5, days: 2, messageCooldownMinutes: 10, checkpointMinutes: 30 });
const HOUR = 3600000;
export function normalizeReferralJid(raw) {
    const value = typeof raw === 'string' ? raw.trim() : raw?.id || raw?.lid || raw?.jid || '';
    const match = /^(\d+)(?::\d+)?@(s\.whatsapp\.net|lid)$/.exec(value);
    return match ? `${match[1]}@${match[2]}` : '';
}
const readLegacy = file => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) : null;
const dayOf = time => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(time);

/** Dedicated transactional store. Construction/import never opens production storage. */
export class ReferralManager {
    constructor({ directory = DATABASE_DIR, filename, now = Date.now } = {}) {
        this.directory = directory; this.filename = filename || path.join(directory, 'indicacoes.sqlite'); this.now = now;
        this.db = null; this.validationRun = null; this.initialTimer = null; this.validationInterval = null;
    }
    open() {
        if (this.db) return this.db;
        if (this.filename !== ':memory:') fs.mkdirSync(path.dirname(this.filename), { recursive: true });
        const db = new Database(this.filename); db.pragma('busy_timeout = 5000'); db.pragma('journal_mode = WAL'); db.pragma('synchronous = FULL');
        db.exec(`CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY,value TEXT);
          CREATE TABLE IF NOT EXISTS people(id TEXT PRIMARY KEY,display_jid TEXT NOT NULL,display_name TEXT);
          CREATE TABLE IF NOT EXISTS aliases(jid TEXT PRIMARY KEY,person TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS codes(code TEXT PRIMARY KEY,person TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS groups_state(gid TEXT PRIMARY KEY,enabled INTEGER NOT NULL DEFAULT 0,season INTEGER NOT NULL DEFAULT 1,checkpoint INTEGER NOT NULL DEFAULT 0);
          CREATE TABLE IF NOT EXISTS members(gid TEXT,person TEXT,first_seen INTEGER,last_join INTEGER,present INTEGER,eligible INTEGER,version INTEGER DEFAULT 1,PRIMARY KEY(gid,person));
          CREATE TABLE IF NOT EXISTS referrals(id TEXT PRIMARY KEY,gid TEXT,season INTEGER,referrer TEXT,referred TEXT,code TEXT,created_at INTEGER,verify_since INTEGER,entry_version INTEGER,status TEXT,reason TEXT,validated_at INTEGER,cancelled_at INTEGER);
          CREATE INDEX IF NOT EXISTS refs_group ON referrals(gid,status,referred);
          CREATE TABLE IF NOT EXISTS activity(gid TEXT,person TEXT,digest TEXT,day TEXT,at INTEGER,message_id TEXT,PRIMARY KEY(gid,person,digest),UNIQUE(gid,message_id));`);
        if (!db.prepare('PRAGMA table_info(people)').all().some(column => column.name === 'display_name')) db.exec('ALTER TABLE people ADD COLUMN display_name TEXT');
        this.db = db;
        try { this.migrate(); } catch (error) { db.close(); this.db = null; throw error; }
        return db;
    }
    tx(fn) { const db = this.open(); return db.transaction(fn).immediate(); }
    person(raw) {
        const jid = normalizeReferralJid(raw); if (!jid) throw new Error('Identificador de participante inválido.');
        const db = this.open(), found = db.prepare('SELECT person FROM aliases WHERE jid=?').get(jid);
        if (found) return found.person;
        const id = randomUUID(); db.prepare('INSERT INTO people(id,display_jid) VALUES(?,?)').run(id, jid); db.prepare('INSERT INTO aliases VALUES(?,?)').run(jid, id); return id;
    }
    jid(person) { return this.open().prepare('SELECT display_jid FROM people WHERE id=?').get(person)?.display_jid || ''; }
    setDisplayName(raw, value) {
        if (!normalizeReferralJid(raw) || typeof value !== 'string') return;
        const name = value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
        if (!name || /^\d+(?:@.*)?$/.test(name)) return;
        this.tx(() => this.open().prepare('UPDATE people SET display_name=? WHERE id=?').run(name, this.person(raw)));
    }
    getDisplayName(raw) { return this.open().prepare('SELECT p.display_name FROM people p JOIN aliases a ON a.person=p.id WHERE a.jid=?').get(normalizeReferralJid(raw))?.display_name || ''; }
    cachedIdentity(jid) {
        const file = path.join(this.directory, 'jid_lid_cache.json'); if (!fs.existsSync(file)) return null;
        const stamp = fs.statSync(file).mtimeMs;
        if (stamp !== this.identityCacheStamp) {
            const data = readLegacy(file), mapping = new Map();
            for (const [rawPN, rawLid] of Object.entries(data?.mappings || {})) {
                const pn = normalizeReferralJid(rawPN), lid = normalizeReferralJid(rawLid);
                if (pn.endsWith('@s.whatsapp.net') && lid.endsWith('@lid')) { mapping.set(pn, lid); mapping.set(lid, pn); }
            }
            this.identityMappings = mapping; this.identityCacheStamp = stamp;
        }
        return this.identityMappings?.get(jid) || null;
    }
    linkIdentities(a, b) {
        const first = normalizeReferralJid(a), second = normalizeReferralJid(b);
        if (!first || !second || first.split('@')[1] === second.split('@')[1]) return;
        this.tx(() => {
            const db = this.open(), keep = this.person(first), drop = this.person(second);
            if (keep === drop) return;
            for (const m of db.prepare('SELECT * FROM members WHERE person=?').all(drop)) {
                const existing = db.prepare('SELECT * FROM members WHERE gid=? AND person=?').get(m.gid, keep);
                if (!existing) db.prepare('UPDATE members SET person=? WHERE gid=? AND person=?').run(keep, m.gid, drop);
                else { db.prepare('UPDATE members SET first_seen=?,last_join=?,present=?,eligible=?,version=? WHERE gid=? AND person=?').run(Math.min(m.first_seen, existing.first_seen), Math.max(m.last_join, existing.last_join), Math.max(m.present, existing.present), Math.min(m.eligible, existing.eligible), Math.max(m.version, existing.version) + 1, m.gid, keep); db.prepare('DELETE FROM members WHERE gid=? AND person=?').run(m.gid, drop); }
            }
            db.prepare('UPDATE aliases SET person=? WHERE person=?').run(keep, drop); db.prepare('UPDATE codes SET person=? WHERE person=?').run(keep, drop);
            db.prepare('UPDATE referrals SET referrer=? WHERE referrer=?').run(keep, drop); db.prepare('UPDATE referrals SET referred=? WHERE referred=?').run(keep, drop);
            db.prepare('INSERT OR IGNORE INTO activity SELECT gid,?,digest,day,at,message_id FROM activity WHERE person=?').run(keep, drop); db.prepare('DELETE FROM activity WHERE person=?').run(drop);
            db.prepare('UPDATE people SET display_jid=?,display_name=COALESCE(display_name,(SELECT display_name FROM people WHERE id=?)) WHERE id=?').run(first.endsWith('@lid') ? first : second, drop, keep); db.prepare('DELETE FROM people WHERE id=?').run(drop);
            db.prepare("UPDATE referrals SET status='cancelled',reason='identity_conflict',cancelled_at=? WHERE status='pending' AND (referrer=referred OR id IN (SELECT r.id FROM referrals r WHERE EXISTS(SELECT 1 FROM referrals earlier WHERE earlier.gid=r.gid AND earlier.referred=r.referred AND (earlier.created_at<r.created_at OR (earlier.created_at=r.created_at AND earlier.id<r.id)))))").run(this.now());
        });
    }
    async resolveIdentity(sock, raw, { lookup = true } = {}) {
        const jid = normalizeReferralJid(raw); if (!jid) return '';
        const pair = typeof raw === 'object' ? [raw.id, raw.lid, raw.jid, raw.phoneNumber].map(normalizeReferralJid).filter(Boolean) : [jid];
        let mapped;
        try {
            const mapping = sock?.signalRepository?.lidMapping;
            const known = this.open().prepare('SELECT other.jid FROM aliases a JOIN aliases other ON other.person=a.person WHERE a.jid=? AND other.jid!=a.jid LIMIT 1').get(jid);
            mapped = known?.jid || this.cachedIdentity(jid);
            if (!mapped && pair.length < 2) mapped = jid.endsWith('@lid') ? await mapping?.getPNForLID?.(jid) : await mapping?.getLIDForPN?.(jid);
            if (!mapped && lookup && pair.length < 2 && jid.endsWith('@s.whatsapp.net') && sock?.onWhatsApp) mapped = (await sock.onWhatsApp(jid))?.[0]?.lid;
        } catch { /* Missing proof keeps IDs distinct; membership registration fails closed if ambiguous. */ }
        if (normalizeReferralJid(mapped)) pair.push(normalizeReferralJid(mapped));
        const pn = pair.find(id => id.endsWith('@s.whatsapp.net')), lid = pair.find(id => id.endsWith('@lid'));
        if (pn && lid) this.linkIdentities(pn, lid);
        this.tx(() => this.person(jid));
        if (typeof raw === 'object') this.setDisplayName(jid, raw.notify || raw.name);
        return jid;
    }
    async resolveMetadata(sock, metadata) {
        if (!metadata || !Array.isArray(metadata.participants) || !metadata.participants.length) throw new Error('Lista de participantes indisponível.');
        // Metadata fields and SDK mapping are authoritative; never fabricate a PN from a LID.
        const ids = [];
        for (const participant of metadata.participants) {
            const raw = typeof participant === 'string' ? participant : participant;
            const id = await this.resolveIdentity(sock, raw, { lookup: false }); if (id) ids.push(id);
        }
        return new Set(ids.map(id => this.tx(() => this.person(id))));
    }
    migrate() {
        const db = this.open(); if (db.prepare("SELECT value FROM meta WHERE key='legacy_v1'").get()) return;
        // Parse every source before committing; corrupt legacy data must never silently become empty.
        const codes = readLegacy(path.join(this.directory, 'indicacoes_codigos.json')) || {};
        const refs = readLegacy(path.join(this.directory, 'indicacoes_dados.json')) || {};
        const cache = readLegacy(path.join(this.directory, 'jid_lid_cache.json')) || {};
        this.tx(() => {
            for (const [pn, lid] of Object.entries(cache.mappings || {})) if (normalizeReferralJid(pn) && normalizeReferralJid(lid)) this.linkIdentities(pn, lid);
            for (const [jid, code] of Object.entries(codes.userToCode || {})) if (normalizeReferralJid(jid) && /^[A-Z0-9]{4,16}$/.test(code)) db.prepare('INSERT OR IGNORE INTO codes VALUES(?,?)').run(code, this.person(jid));
            for (const [code, jid] of Object.entries(codes.codeToUser || {})) if (normalizeReferralJid(jid) && /^[A-Z0-9]{4,16}$/.test(code)) db.prepare('INSERT OR IGNORE INTO codes VALUES(?,?)').run(code, this.person(jid));
            for (const [gid, group] of Object.entries(refs.groups || {})) {
                db.prepare('INSERT OR IGNORE INTO groups_state(gid) VALUES(?)').run(gid);
                for (const [jid, at] of Object.entries(group.joinedMembers || {})) if (normalizeReferralJid(jid)) db.prepare('INSERT OR IGNORE INTO members VALUES(?,?,?,?,0,0,1)').run(gid, this.person(jid), Number(at) || this.now(), Number(at) || this.now());
                for (const r of group.referrals || []) if (normalizeReferralJid(r.referrer) && normalizeReferralJid(r.referred)) db.prepare('INSERT INTO referrals VALUES(?,?,1,?,?,?,?,?,0,?,?,?,?)').run(randomUUID(), gid, this.person(r.referrer), this.person(r.referred), String(r.code || ''), Number(r.createdAt) || this.now(), this.now(), ['valid','cancelled'].includes(r.status) ? r.status : 'pending', 'legacy_import', r.validatedAt || null, r.cancelledAt || null);
            }
            db.prepare("INSERT INTO meta VALUES('legacy_v1',?)").run(String(this.now()));
        });
    }
    getUserReferralCode(raw) {
        return this.tx(() => {
            const db = this.open(), person = this.person(raw), existing = db.prepare('SELECT code FROM codes WHERE person=? ORDER BY rowid LIMIT 1').get(person); if (existing) return existing.code;
            let code; do { code = randomBytes(5).toString('hex').toUpperCase(); } while (db.prepare('SELECT 1 FROM codes WHERE code=?').get(code));
            db.prepare('INSERT INTO codes VALUES(?,?)').run(code, person); return code;
        });
    }
    getUserByCode(code) { const row = this.open().prepare('SELECT person FROM codes WHERE code=?').get(String(code || '').trim().toUpperCase()); return row ? this.jid(row.person) : null; }
    state(gid) { return this.open().prepare('SELECT * FROM groups_state WHERE gid=?').get(gid); }
    syncGroup(gid, enabled, memberIds = new Set(), exclude = new Set()) {
        return this.tx(() => {
            const db = this.open(); let group = this.state(gid);
            if (!group) { db.prepare('INSERT INTO groups_state(gid) VALUES(?)').run(gid); group = this.state(gid); }
            if (enabled && !group.enabled) {
                for (const person of memberIds) if (!exclude.has(person)) db.prepare('INSERT INTO members VALUES(?,?,?,?,1,0,1) ON CONFLICT(gid,person) DO UPDATE SET present=1').run(gid, person, this.now(), this.now());
                db.prepare("UPDATE referrals SET verify_since=? WHERE gid=? AND status='pending'").run(this.now(), gid);
            }
            db.prepare('UPDATE groups_state SET enabled=?,checkpoint=? WHERE gid=?').run(enabled ? 1 : 0, group.enabled !== Number(Boolean(enabled)) ? this.now() : group.checkpoint, gid); return this.state(gid);
        });
    }
    logMemberJoin(gid, raw) {
        if (!normalizeReferralJid(raw)) return;
        this.tx(() => {
            const db = this.open(), person = this.person(raw), group = this.state(gid), existing = db.prepare('SELECT * FROM members WHERE gid=? AND person=?').get(gid, person);
            if (!existing) db.prepare('INSERT INTO members VALUES(?,?,?,?,1,?,1)').run(gid, person, this.now(), this.now(), group?.enabled ? 1 : 0);
            else {
                // A duplicate event cannot renew the 24h window. A real rejoin cannot become a new referral.
                if (existing.present && this.now() - existing.last_join < 60000) return;
                db.prepare("UPDATE referrals SET status='cancelled',reason='member_rejoined',cancelled_at=? WHERE gid=? AND referred=? AND status='pending'").run(this.now(), gid, person);
                db.prepare('UPDATE members SET last_join=?,present=1,eligible=0,version=version+1 WHERE gid=? AND person=?').run(this.now(), gid, person);
            }
        });
    }
    handleParticipantLeave(gid, raw) {
        if (!normalizeReferralJid(raw)) return;
        this.tx(() => {
            const db = this.open(), person = this.person(raw);
            db.prepare('UPDATE members SET present=0,eligible=0,version=version+1 WHERE gid=? AND person=?').run(gid, person);
            db.prepare("UPDATE referrals SET status='cancelled',reason=CASE WHEN referred=? THEN 'member_left' ELSE 'referrer_left' END,cancelled_at=? WHERE gid=? AND status='pending' AND (referred=? OR referrer=?)").run(person, this.now(), gid, person, person);
        });
    }
    async registerReferral(gid, raw, input, sock) {
        if (!this.state(gid)?.enabled) return { success: false, reason: 'mode_disabled' };
        const jid = await this.resolveIdentity(sock, raw);
        const owner = this.getUserByCode(input); if (!owner) return { success: false, reason: 'code_not_found' };
        await this.resolveIdentity(sock, owner);
        let members; try { members = await this.resolveMetadata(sock, await sock.groupMetadata(gid)); } catch { return { success: false, reason: 'metadata_unavailable' }; }
        return this.tx(() => {
            const db = this.open(), group = this.state(gid), referred = this.person(jid), referrer = this.person(owner);
            const fail = reason => ({ success: false, reason });
            if (!group?.enabled) return fail('mode_disabled'); if (referred === referrer) return fail('self_referral');
            if (!members.has(referred) || !members.has(referrer)) return fail('not_in_group');
            // Como no oficial (2026-11): só bloqueia se já houver indicação pendente ou válida;
            // uma indicação cancelada não impede registrar o código de novo.
            if (db.prepare("SELECT 1 FROM referrals WHERE gid=? AND referred=? AND status IN ('pending','valid')").get(gid, referred)) return fail('already_referred');
            const member = db.prepare('SELECT * FROM members WHERE gid=? AND person=?').get(gid, referred);
            if (!member?.present || !member.eligible) return fail('old_member');
            if (this.now() - member.first_seen > REFERRAL_RULES.registrationHours * HOUR || this.now() < member.first_seen) return fail('registration_expired');
            const id = randomUUID(), code = String(input).trim().toUpperCase();
            db.prepare("INSERT INTO referrals VALUES(?,?,?,?,?,?,?,?,?,'pending',NULL,NULL,NULL)").run(id, gid, group.season, referrer, referred, code, this.now(), this.now(), member.version);
            return { success: true, referrerJid: this.jid(referrer), referredJid: this.jid(referred), code, id };
        });
    }
    recordActivity(gid, raw, { text = '', id = '', at = this.now(), prefix = '!', fromMe = false } = {}) {
        if (fromMe || !id || !normalizeReferralJid(raw) || !this.state(gid)?.enabled || Math.abs(this.now() - at) > 5 * 60000) return false;
        const clean = String(text).normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
        if (clean.length < 12 || clean.startsWith(prefix) || /^[!/#.$]/.test(clean) || !/[\p{L}]{3}/u.test(clean)) return false;
        return this.tx(() => {
            const db = this.open(), person = this.person(raw), ref = db.prepare("SELECT 1 FROM referrals WHERE gid=? AND referred=? AND status='pending'").get(gid, person); if (!ref) return false;
            const stats = db.prepare('SELECT COUNT(*) AS n,MAX(at) AS last,COUNT(DISTINCT day) AS days FROM activity WHERE gid=? AND person=?').get(gid, person);
            if ((stats.n >= REFERRAL_RULES.messages && stats.days >= REFERRAL_RULES.days) || stats.n >= 20 || (stats.last && this.now() - stats.last < REFERRAL_RULES.messageCooldownMinutes * 60000)) return false;
            const digest = createHash('sha256').update(clean).digest('hex');
            return db.prepare('INSERT OR IGNORE INTO activity VALUES(?,?,?,?,?,?)').run(gid, person, digest, dayOf(this.now()), this.now(), id).changes > 0;
        });
    }
    checkAndValidateReferrals(sock) {
        if (this.validationRun) return this.validationRun;
        this.validationRun = this.validate(sock).finally(() => { this.validationRun = null; }); return this.validationRun;
    }
    async validate(sock) {
        const db = this.open(), notifications = [];
        for (const group of db.prepare('SELECT * FROM groups_state WHERE enabled=1').all()) {
            let settings;
            try { settings = readLegacy(path.join(this.directory, 'grupos', `${group.gid}.json`)); } catch { continue; }
            // Optional in-memory tests have no external config; production always consults the flag.
            if (this.filename !== ':memory:' && settings?.modoindicacao !== true) { if (settings) this.syncGroup(group.gid, false); continue; }
            let members; try { members = await this.resolveMetadata(sock, await sock.groupMetadata(group.gid)); } catch { continue; }
            this.tx(() => {
                const current = this.state(group.gid); if (!current?.enabled) return;
                if (this.now() - current.checkpoint > REFERRAL_RULES.checkpointMinutes * 60000) db.prepare("UPDATE referrals SET verify_since=? WHERE gid=? AND status='pending'").run(this.now(), group.gid);
                db.prepare('UPDATE groups_state SET checkpoint=? WHERE gid=?').run(this.now(), group.gid);
                for (const ref of db.prepare("SELECT * FROM referrals WHERE gid=? AND season=? AND status='pending'").all(group.gid, current.season)) {
                    const member = db.prepare('SELECT * FROM members WHERE gid=? AND person=?').get(group.gid, ref.referred);
                    if (!members.has(ref.referred) || !members.has(ref.referrer) || (member && (!member.present || (ref.entry_version && member.version !== ref.entry_version)))) {
                        db.prepare("UPDATE referrals SET status='cancelled',reason='membership_changed',cancelled_at=? WHERE id=? AND status='pending'").run(this.now(), ref.id); continue;
                    }
                    const activity = db.prepare('SELECT COUNT(*) AS n,COUNT(DISTINCT day) AS days FROM activity WHERE gid=? AND person=?').get(group.gid, ref.referred);
                    if (this.now() - ref.verify_since < REFERRAL_RULES.validationHours * HOUR || activity.n < REFERRAL_RULES.messages || activity.days < REFERRAL_RULES.days) continue;
                    if (db.prepare("UPDATE referrals SET status='valid',validated_at=? WHERE id=? AND status='pending'").run(this.now(), ref.id).changes) notifications.push({ gid: group.gid, referrer: this.jid(ref.referrer), referred: this.jid(ref.referred) });
                }
            });
        }
        for (const item of notifications) {
            try { await sock.sendMessage(item.gid, { text: '✅ *Indicação confirmada!*\nO convidado cumpriu 48h e a atividade mínima. +1 indicação válida para quem convidou.', mentions: [item.referrer, item.referred] }); } catch { /* Credit is committed; a failed notification must never duplicate it. */ }
        }
        return notifications.length;
    }
    async initializeGroups(sock) {
        const directory = path.join(this.directory, 'grupos'); if (!fs.existsSync(directory)) return;
        for (const file of fs.readdirSync(directory).filter(name => /^\d+(?:-\d+)?@g\.us\.json$/.test(name))) {
            let settings; try { settings = readLegacy(path.join(directory, file)); } catch { continue; }
            if (!settings?.modoindicacao) continue;
            const gid = file.slice(0, -5);
            try { const ids = await this.resolveMetadata(sock, await sock.groupMetadata(gid)); this.syncGroup(gid, true, ids); } catch { /* Retry on the next tick; no guessed baseline. */ }
        }
    }
    startBackgroundValidation(sock) {
        this.stopBackgroundValidation();
        // Reconnect/offline intervals do not establish continuous observed membership.
        this.tx(() => this.open().prepare("UPDATE referrals SET verify_since=? WHERE status='pending'").run(this.now()));
        const tick = async () => { try { await this.initializeGroups(sock); await this.checkAndValidateReferrals(sock); } catch (error) { console.error('Falha na verificação de indicações:', error.message); } };
        this.initialTimer = setTimeout(tick, 10000); this.initialTimer.unref?.(); this.validationInterval = setInterval(tick, 15 * 60000); this.validationInterval.unref?.();
    }
    stopBackgroundValidation() { clearTimeout(this.initialTimer); clearInterval(this.validationInterval); this.initialTimer = null; this.validationInterval = null; }
    getGroupRanking(gid) {
        const group = this.state(gid); if (!group) return [];
        // Canonical referred identities can contribute at most once, including imported history.
        const rows = this.open().prepare("SELECT referrer, SUM(status='valid') AS validCount,SUM(status='pending') AS pendingCount FROM (SELECT *,ROW_NUMBER() OVER(PARTITION BY referred ORDER BY CASE status WHEN 'valid' THEN 0 WHEN 'pending' THEN 1 ELSE 2 END,created_at,id) AS pos FROM referrals WHERE gid=? AND season=? AND referrer!=referred) WHERE pos=1 AND status IN ('valid','pending') GROUP BY referrer ORDER BY validCount DESC,pendingCount DESC,referrer ASC").all(gid, group.season);
        return rows.map(r => ({ userJid: this.jid(r.referrer), validCount: r.validCount, pendingCount: r.pendingCount }));
    }
    getUserReferralStats(gid, raw) {
        const person = this.tx(() => this.person(raw)), code = this.getUserReferralCode(raw), canonical = this.jid(person), ranking = this.getGroupRanking(gid), entry = ranking.find(r => r.userJid === canonical);
        const db = this.open(), group = this.state(gid), own = db.prepare('SELECT * FROM referrals WHERE gid=? AND referred=? ORDER BY created_at DESC LIMIT 1').get(gid, person);
        const activity = db.prepare('SELECT COUNT(*) AS messages,COUNT(DISTINCT day) AS days FROM activity WHERE gid=? AND person=?').get(gid, person);
        const cancelledCount = group ? db.prepare("SELECT COUNT(*) AS n FROM referrals WHERE gid=? AND season=? AND referrer=? AND status='cancelled'").get(gid, group.season, person).n : 0;
        return { code, validCount: entry?.validCount || 0, pendingCount: entry?.pendingCount || 0, cancelledCount, position: entry ? ranking.indexOf(entry) + 1 : null, ownStatus: own?.status || null, activity, remainingHours: own?.status === 'pending' ? Math.max(0, Math.ceil((REFERRAL_RULES.validationHours * HOUR - (this.now() - own.verify_since)) / HOUR)) : 0 };
    }
    resetGroupReferrals(gid) {
        return this.tx(() => { const db = this.open(); if (!this.state(gid)) return false; db.prepare("UPDATE referrals SET status='cancelled',reason='ranking_reset',cancelled_at=? WHERE gid=? AND status='pending'").run(this.now(), gid); db.prepare('UPDATE groups_state SET season=season+1 WHERE gid=?').run(gid); return true; });
    }
    close() { this.stopBackgroundValidation(); this.db?.close(); this.db = null; }
}
export default new ReferralManager();
