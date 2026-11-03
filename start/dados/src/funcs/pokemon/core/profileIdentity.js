import {getDB} from './database.js';
export function profileJid(value){
  const raw=String(value||'').trim();
  const full=/^([A-Za-z0-9_.-]+)(?::\d+)?@(s\.whatsapp\.net|lid)$/.exec(raw);
  if(full)return full[1]+'@'+full[2];
  const phone=raw.replace(/^@/,'').replace(/[+\s()-]/g,'');
  return /^\d+$/.test(phone)?phone+'@s.whatsapp.net':null;
}
export function profileIdentityIds(value){
  const id=profileJid(value);if(!id)return [];
  const peer=getDB().prepare('SELECT peer_id FROM profile_jid_aliases WHERE jid=?').get(id)?.peer_id;
  return [...new Set([id,peer].filter(Boolean))];
}
function rememberPair(a,b){
  if(!a||!b||a===b||a.endsWith('@lid')===b.endsWith('@lid'))return;
  const db=getDB();db.transaction(()=>{
    const oldA=db.prepare('SELECT peer_id FROM profile_jid_aliases WHERE jid=?').get(a)?.peer_id;
    const oldB=db.prepare('SELECT peer_id FROM profile_jid_aliases WHERE jid=?').get(b)?.peer_id;
    if(oldA&&oldA!==b||oldB&&oldB!==a)return;
    db.prepare('INSERT OR IGNORE INTO profile_jid_aliases(jid,peer_id) VALUES(?,?)').run(a,b);
    db.prepare('INSERT OR IGNORE INTO profile_jid_aliases(jid,peer_id) VALUES(?,?)').run(b,a);
  }).immediate();
}
export async function resolveProfileIdentity(sock,value){
  const id=profileJid(value);if(!id)return null;
  const mapping=sock?.signalRepository?.lidMapping;
  try{
    const peer=profileJid(id.endsWith('@lid')?await mapping?.getPNForLID?.(id):await mapping?.getLIDForPN?.(id));
    rememberPair(id,peer);
  }catch{/* Sem mapeamento comprovado, conserva o identificador completo. */}
  const db=getDB(),ids=profileIdentityIds(id);
  return ids.find(jid=>db.prepare('SELECT 1 FROM trainers WHERE id=?').get(jid))||id;
}
export async function resolveProfileTarget(sock,msg,args=[],fallback=null){
  let message=msg.message||{};
  for(let i=0;i<3;i++){
    const nested=message.ephemeralMessage?.message||message.viewOnceMessage?.message||message.viewOnceMessageV2?.message;
    if(!nested)break;message=nested;
  }
  const contexts=Object.values(message).map(v=>v?.contextInfo).filter(Boolean);
  const explicit=profileJid(args[0]);
  const mentioned=contexts.flatMap(c=>c.mentionedJid||[]).map(profileJid).find(Boolean);
  const replied=contexts.map(c=>profileJid(c.participant)).find(Boolean);
  return resolveProfileIdentity(sock,explicit||mentioned||replied||fallback);
}
