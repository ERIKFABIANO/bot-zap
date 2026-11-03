import {createHash} from 'node:crypto';
import {profileIdentityIds} from '../core/profileIdentity.js';
import {rankFor,settleRankPoints,TIME_ZONE} from './rules.js';

export const PROGRESSION=Object.freeze({version:1,earlyBonus:20,middleBonus:10,lateBonus:5,maxShields:2});
export const usesProgression=rules=>rules?.progression?.version===1;
export const progressiveRules=rules=>({...rules,version:Math.max(2,rules.version),progression:{...PROGRESSION}});
export const victoryBonus=index=>index<3?20:index<5?10:index<8?5:0;
const calendar=new Intl.DateTimeFormat('en-CA',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit'});
export function rankDayKey(now){
 const p=Object.fromEntries(calendar.formatToParts(new Date(now)).map(p=>[p.type,p.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
export const pairScale=ordinal=>ordinal<=3?100:ordinal<=6?50:0;
// Identidades PN/LID comprovadas usam uma única chave; grupo e temporada não a alteram.
export function rankIdentity(id){const ids=profileIdentityIds(id).sort();return ids.find(s=>s.endsWith('@s.whatsapp.net'))||ids[0]||id;}
export function rankPairKey(a,b){return createHash('sha256').update(JSON.stringify([rankIdentity(a),rankIdentity(b)].sort())).digest('hex');}
export function ensureProgressionSchema(db){
 db.exec(`CREATE TABLE IF NOT EXISTS rank_progress_players(season_id INTEGER NOT NULL,user_id TEXT NOT NULL,shields INTEGER NOT NULL DEFAULT 0,qualified INTEGER NOT NULL DEFAULT 0,loss_streak INTEGER NOT NULL DEFAULT 0,free_loss_day TEXT NOT NULL DEFAULT '',peak_index INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(season_id,user_id));
 CREATE TABLE IF NOT EXISTS rank_match_progress(match_id TEXT PRIMARY KEY,season_id INTEGER NOT NULL,day_key TEXT NOT NULL,pair_key TEXT NOT NULL,ordinal INTEGER NOT NULL,scale INTEGER NOT NULL,details TEXT);
 CREATE INDEX IF NOT EXISTS rank_progress_pair_day ON rank_match_progress(day_key,pair_key);`);
}
export function migrateRankProgression(db,now=Date.now()){
 return db.transaction(()=>{
  const key='rank_progression_v2';if(db.prepare('SELECT 1 FROM rank_meta WHERE key=?').get(key))return false;
  const config=db.prepare('SELECT next_rules FROM rank_config WHERE id=1').get();
  db.prepare('UPDATE rank_config SET next_rules=? WHERE id=1').run(JSON.stringify(progressiveRules(JSON.parse(config.next_rules))));
  for(const s of db.prepare("SELECT id,rules FROM rank_seasons WHERE status='active'").all()){
   db.prepare('UPDATE rank_seasons SET rules=? WHERE id=?').run(JSON.stringify(progressiveRules(JSON.parse(s.rules))),s.id);
   for(const c of db.prepare("SELECT id FROM rank_challenges WHERE season_id=? AND status='pending'").all(s.id)){
    db.prepare("UPDATE rank_challenges SET status='expired',reason='progression_rules_updated' WHERE id=?").run(c.id);
    db.prepare("DELETE FROM rank_locks WHERE kind='challenge' AND ref=?").run(c.id);
   }
  }
  // Sem proteções retroativas: registra o maior elo já alcançado antes da ativação.
  for(const p of db.prepare("SELECT p.*,s.rules FROM rank_players p JOIN rank_seasons s ON s.id=p.season_id WHERE s.status='active'").all()){
   db.prepare('INSERT OR IGNORE INTO rank_progress_players(season_id,user_id,peak_index) VALUES(?,?,?)').run(p.season_id,rankIdentity(p.user_id),Math.max(p.peak_index,rankFor(p.rp,JSON.parse(p.rules)).index));
  }
  db.prepare('INSERT INTO rank_audit(event,ref,data,created_at) VALUES(?,?,?,?)').run('progression_rules_migrated',key,JSON.stringify({version:2,pointsPreserved:true,activeMatchesPreserved:true}),now);
  db.prepare('INSERT INTO rank_meta VALUES(?,?)').run(key,'done');return true;
 }).immediate();
}
export function progressionState(db,seasonId,userId,rankIndex=0){
 return db.transaction(()=>{
  const id=rankIdentity(userId),ids=profileIdentityIds(userId);
  const rows=db.prepare('SELECT * FROM rank_progress_players WHERE season_id=? AND user_id IN ('+ids.map(()=>'?').join(',')+')').all(seasonId,...ids);
  db.prepare('INSERT OR IGNORE INTO rank_progress_players(season_id,user_id,peak_index) VALUES(?,?,?)').run(seasonId,id,rankIndex);
  if(rows.length){
   // Unificar aliases comprovados não soma escudos nem progresso duplicado.
   const shields=Math.min(...rows.map(r=>r.shields)),qualified=Math.max(...rows.map(r=>r.qualified)),streak=Math.max(...rows.map(r=>r.loss_streak));
   const day=rows.map(r=>r.free_loss_day).sort().at(-1),peak=Math.max(rankIndex,...rows.map(r=>r.peak_index));
   db.prepare('UPDATE rank_progress_players SET shields=?,qualified=?,loss_streak=?,free_loss_day=?,peak_index=? WHERE season_id=? AND user_id=?').run(shields,qualified,streak,day,peak,seasonId,id);
   for(const row of rows)if(row.user_id!==id)db.prepare('DELETE FROM rank_progress_players WHERE season_id=? AND user_id=?').run(seasonId,row.user_id);
  }
  return db.prepare('SELECT * FROM rank_progress_players WHERE season_id=? AND user_id=?').get(seasonId,id);
 }).immediate();
}
export function reserveProgression(db,m,now){
 if(!usesProgression(m.rules))return null;
 const day=rankDayKey(now),key=rankPairKey(m.author_id,m.acceptor_id);
 const a=profileIdentityIds(m.author_id),b=profileIdentityIds(m.acceptor_id),slots=ids=>ids.map(()=>'?').join(',');
 const n=db.prepare("SELECT count(*) n FROM rank_match_progress p JOIN rank_matches m ON m.id=p.match_id WHERE p.day_key=? AND m.status<>'annulled' AND (p.pair_key=? OR (m.author_id IN ("+slots(a)+") AND m.acceptor_id IN ("+slots(b)+")) OR (m.author_id IN ("+slots(b)+") AND m.acceptor_id IN ("+slots(a)+")))").get(day,key,...a,...b,...b,...a).n+1;
 const scale=pairScale(n);
 db.prepare('INSERT INTO rank_match_progress(match_id,season_id,day_key,pair_key,ordinal,scale) VALUES(?,?,?,?,?,?)').run(m.id,m.season_id,day,key,n,scale);
 return {ordinal:n,scale,day};
}
export function matchProgression(db,id){const row=db.prepare('SELECT * FROM rank_match_progress WHERE match_id=?').get(id);return row?{...row,details:row.details?JSON.parse(row.details):null}:null;}
export function settleProgression(db,m,p,requestedDelta,won,draw,now){
 const policy=matchProgression(db,m.id);if(!policy)return {settled:settleRankPoints(p.rp,requestedDelta),notes:[],valid:m.status!=='annulled'};
 const ranked=policy.scale>0,beforeRank=rankFor(p.rp,m.rules),state=progressionState(db,m.season_id,p.user_id,Math.max(p.peak_index,beforeRank.index));
 const next={...state},notes=[];
 let delta=Math.sign(requestedDelta)*Math.floor(Math.abs(requestedDelta)*policy.scale/100);
 const qualifies=ranked&&!draw&&m.reason==='victory',day=rankDayKey(now);
 if(ranked&&!draw&&!won&&delta<0){
  next.loss_streak=qualifies&&beforeRank.index<3?next.loss_streak+1:0;
  if(qualifies&&beforeRank.index<3&&next.loss_streak>=3&&next.free_loss_day!==day){
   delta=0;next.free_loss_day=day;next.loss_streak=0;notes.push('Terceira derrota protegida (limite de uma por dia nos três primeiros elos).');
  }else if(next.shields>0&&p.rp>0){delta=0;next.shields--;notes.push('Uma proteção foi utilizada: sem perda de RP.');}
 }else if(ranked)next.loss_streak=0;
 const settled=settleRankPoints(p.rp,delta),afterRank=rankFor(settled.rp,m.rules);
 let earned=0;
 if(qualifies&&beforeRank.index>=3){next.qualified++;if(next.qualified%10===0){earned++;notes.push('Dez partidas válidas: uma proteção conquistada.');}}
 if(qualifies&&won&&afterRank.index>beforeRank.index&&afterRank.index>next.peak_index){earned+=afterRank.index-next.peak_index;notes.push('Primeira promoção na temporada: proteção por elo alcançado.');}
 if(ranked)next.peak_index=Math.max(next.peak_index,afterRank.index);
 next.shields=Math.min(PROGRESSION.maxShields,next.shields+earned);
 if(ranked)db.prepare('UPDATE rank_progress_players SET shields=?,qualified=?,loss_streak=?,free_loss_day=?,peak_index=? WHERE season_id=? AND user_id=?').run(next.shields,next.qualified,next.loss_streak,next.free_loss_day,next.peak_index,next.season_id,next.user_id);
 if(!ranked)notes.push('Amistoso por repetição: sem RP, estatísticas ranqueadas, conquistas ou avanço de proteções.');
 else if(policy.scale===50)notes.push('Repetição da dupla: ganho e perda limitados a 50%.');
 notes.push('Proteções disponíveis: '+next.shields+'/'+PROGRESSION.maxShields+'.');
 return {settled,valid:ranked,notes,state:next,qualifies};
}
export function progressionResultText(db,id){
 const p=matchProgression(db,id);if(!p)return '';
 const label=p.scale===0?'AMISTOSO POR REPETIÇÃO':p.scale===50?'PONTUAÇÃO REDUZIDA A 50%':'PONTUAÇÃO INTEGRAL';
 return label+' • confronto '+p.ordinal+' da dupla no dia (Brasília).'+(p.details?'\n'+p.details.map(d=>d.name+': '+d.notes.join(' ')).join('\n'):'');
}
