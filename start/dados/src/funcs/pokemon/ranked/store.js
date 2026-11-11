import {profileIdentityIds} from '../core/profileIdentity.js';
import {RANK_GAME_REWARDS} from './rewardCatalog.js';
import {ensureProgressionSchema,migrateRankProgression,usesProgression,progressionState,reserveProgression,matchProgression,settleProgression,rankIdentity} from './progression.js';
import {randomBytes,createHash} from 'node:crypto';
import {getDB,getSystemSetting} from '../core/database.js';
import {DEFAULT_RULES,DEFAULT_WINDOWS,rankFor,matchTerms,settleRankPoints,windowState,formatRankDate,validateWindows,validateRules,validateTeam,requireRank} from './rules.js';
const initialized=new WeakSet();
export const json=value=>JSON.parse(value||'null');
export const uid=()=>randomBytes(7).toString('hex');
export function rankedDB(){
  const db=getDB();if(initialized.has(db))return db;
  db.exec(`
    CREATE TABLE IF NOT EXISTS rank_config(id INTEGER PRIMARY KEY CHECK(id=1),enabled INTEGER NOT NULL DEFAULT 0,windows TEXT NOT NULL,next_rules TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_groups(group_id TEXT PRIMARY KEY,enabled INTEGER NOT NULL DEFAULT 0,name TEXT NOT NULL DEFAULT '',actor_id TEXT,updated_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_seasons(id INTEGER PRIMARY KEY AUTOINCREMENT,started_at INTEGER NOT NULL,ends_at INTEGER NOT NULL,status TEXT NOT NULL,rules TEXT NOT NULL,closed_at INTEGER);
    CREATE UNIQUE INDEX IF NOT EXISTS rank_one_open_season ON rank_seasons((1)) WHERE status IN ('active','closing');
    CREATE TABLE IF NOT EXISTS rank_players(season_id INTEGER NOT NULL,user_id TEXT NOT NULL,rp INTEGER NOT NULL DEFAULT 0,wins INTEGER NOT NULL DEFAULT 0,losses INTEGER NOT NULL DEFAULT 0,draws INTEGER NOT NULL DEFAULT 0,technical_losses INTEGER NOT NULL DEFAULT 0,peak_index INTEGER NOT NULL DEFAULT 0,reached_at INTEGER NOT NULL,PRIMARY KEY(season_id,user_id));
    CREATE TABLE IF NOT EXISTS rank_teams(user_id TEXT NOT NULL,cap INTEGER NOT NULL,ids TEXT NOT NULL,updated_at INTEGER NOT NULL,PRIMARY KEY(user_id,cap));
    CREATE TABLE IF NOT EXISTS rank_challenges(id TEXT PRIMARY KEY,season_id INTEGER NOT NULL,group_id TEXT NOT NULL,author_id TEXT NOT NULL,status TEXT NOT NULL,author_rp INTEGER NOT NULL,cap INTEGER NOT NULL,rules TEXT NOT NULL,team TEXT NOT NULL,fingerprint TEXT NOT NULL,created_at INTEGER NOT NULL,expires_at INTEGER NOT NULL,reason TEXT);
    CREATE TABLE IF NOT EXISTS rank_matches(id TEXT PRIMARY KEY,challenge_id TEXT NOT NULL UNIQUE,season_id INTEGER NOT NULL,group_id TEXT NOT NULL,author_id TEXT NOT NULL,acceptor_id TEXT NOT NULL,status TEXT NOT NULL,rules TEXT NOT NULL,terms TEXT NOT NULL,team_a TEXT NOT NULL,team_b TEXT NOT NULL,active_a INTEGER NOT NULL DEFAULT 0,active_b INTEGER NOT NULL DEFAULT 0,turn_user TEXT NOT NULL,turn_no INTEGER NOT NULL DEFAULT 1,version INTEGER NOT NULL DEFAULT 1,expires_at INTEGER NOT NULL,grace_used INTEGER NOT NULL DEFAULT 0,log TEXT NOT NULL DEFAULT '[]',winner_id TEXT,reason TEXT,started_at INTEGER NOT NULL,finished_at INTEGER);
    CREATE TABLE IF NOT EXISTS rank_locks(user_id TEXT PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_locked_pokemon(pokemon_id INTEGER PRIMARY KEY,match_id TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_point_ledger(match_id TEXT NOT NULL,user_id TEXT NOT NULL,season_id INTEGER NOT NULL,delta INTEGER NOT NULL,before_rp INTEGER NOT NULL,after_rp INTEGER NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(match_id,user_id));
    CREATE TABLE IF NOT EXISTS rank_achievements(user_id TEXT NOT NULL,tier_id TEXT NOT NULL,tier_index INTEGER NOT NULL,season_id INTEGER NOT NULL,unlocked_at INTEGER NOT NULL,PRIMARY KEY(user_id,tier_id));
    CREATE TABLE IF NOT EXISTS rank_reward_claims(user_id TEXT NOT NULL,reward_id TEXT NOT NULL,claimed_at INTEGER NOT NULL,PRIMARY KEY(user_id,reward_id));
    CREATE TABLE IF NOT EXISTS rank_reward_receipts(user_id TEXT NOT NULL,reward_id TEXT NOT NULL,result TEXT NOT NULL,claimed_at INTEGER NOT NULL,PRIMARY KEY(user_id,reward_id));
    CREATE TABLE IF NOT EXISTS rank_reward_holds(user_id TEXT PRIMARY KEY,actor_id TEXT NOT NULL,reason TEXT NOT NULL,created_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id TEXT,event TEXT NOT NULL,ref TEXT,data TEXT NOT NULL,created_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS rank_outbox(id TEXT PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL,group_id TEXT NOT NULL,payload TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',attempts INTEGER NOT NULL DEFAULT 0,sent_at INTEGER);
    CREATE INDEX IF NOT EXISTS rank_challenge_pending ON rank_challenges(status,expires_at);
    CREATE INDEX IF NOT EXISTS rank_match_active ON rank_matches(status,expires_at);
    CREATE INDEX IF NOT EXISTS rank_matches_users ON rank_matches(author_id,acceptor_id,started_at);
    CREATE TRIGGER IF NOT EXISTS rank_pokemon_busy_update BEFORE UPDATE OF owner_id,species_id,type1,type2,level,exp,nature,ability,current_hp,status_condition,moves,stat_hp,stat_atk,stat_def,stat_spa,stat_spd,stat_spe,iv_hp,iv_atk,iv_def,iv_spa,iv_spd,iv_spe,ev_hp,ev_atk,ev_def,ev_spa,ev_spd,ev_spe,held_item,is_mega,is_gigantamax,is_tera,in_party,in_box,party_slot ON pokemon
      WHEN EXISTS(SELECT 1 FROM rank_locked_pokemon WHERE pokemon_id=OLD.id)
      BEGIN SELECT RAISE(ABORT,'Pokémon reservado em batalha ranqueada. Termine a partida antes de alterá-lo.'); END;
    CREATE TRIGGER IF NOT EXISTS rank_pokemon_busy_delete BEFORE DELETE ON pokemon WHEN EXISTS(SELECT 1 FROM rank_locked_pokemon WHERE pokemon_id=OLD.id)
      BEGIN SELECT RAISE(ABORT,'Pokémon reservado em batalha ranqueada.'); END;
    CREATE TRIGGER IF NOT EXISTS rank_pokemon_busy_market BEFORE INSERT ON market_listings WHEN EXISTS(SELECT 1 FROM rank_locked_pokemon WHERE pokemon_id=NEW.pokemon_id)
      BEGIN SELECT RAISE(ABORT,'Pokémon reservado em batalha ranqueada.'); END;
    CREATE TRIGGER IF NOT EXISTS rank_pokemon_busy_trade BEFORE INSERT ON trade_sessions WHEN EXISTS(SELECT 1 FROM rank_locked_pokemon WHERE pokemon_id IN (NEW.proposer_pokemon_id,NEW.recipient_pokemon_id))
      BEGIN SELECT RAISE(ABORT,'Pokémon reservado em batalha ranqueada.'); END;
  `);
  db.prepare('INSERT OR IGNORE INTO rank_config(id,windows,next_rules) VALUES(1,?,?)').run(JSON.stringify(DEFAULT_WINDOWS),JSON.stringify(DEFAULT_RULES));
  db.transaction(()=>{
    if(db.prepare("SELECT 1 FROM rank_meta WHERE key='multigroup_v1'").get())return;
    const legacy=db.prepare('SELECT enabled FROM rank_config WHERE id=1').get(),groupId=getSystemSetting('pokemon_official_group_id','');
    if(legacy.enabled&&groupId.endsWith('@g.us')){
      db.prepare("INSERT OR IGNORE INTO rank_groups(group_id,enabled,name,updated_at) VALUES(?,1,'Grupo ranqueado',?)").run(groupId,Date.now());
      db.prepare('INSERT INTO rank_audit(event,ref,data,created_at) VALUES(?,?,?,?)').run('rank_group_migrated',groupId,JSON.stringify({source:'single_group_v1'}),Date.now());
    }
    db.prepare("INSERT INTO rank_meta VALUES('multigroup_v1','done')").run();
    db.prepare('UPDATE rank_config SET enabled=EXISTS(SELECT 1 FROM rank_groups WHERE enabled=1) WHERE id=1').run();
  }).immediate();
  resetRankTeamsOnce(db);
  // Contador de trocas voluntárias de cada lado (limite RANK_MAX_SWITCHES).
  for(const column of ['switches_a','switches_b'])if(!db.prepare('PRAGMA table_info(rank_matches)').all().some(c=>c.name===column))db.exec(`ALTER TABLE rank_matches ADD COLUMN ${column} INTEGER NOT NULL DEFAULT 0`);
  ensureProgressionSchema(db);
  migrateRankPointFloor(db);
  migrateRankProgression(db);
  initialized.add(db);return db;
}
/** Normaliza uma vez o saldo atual; temporadas encerradas e histórico são preservados. */
export function migrateRankPointFloor(db,now=Date.now()){
  return db.transaction(()=>{
    const key='rp_floor_zero_v1';
    if(db.prepare('SELECT 1 FROM rank_meta WHERE key=?').get(key))return 0;
    const rows=db.prepare("SELECT p.season_id,p.user_id,p.rp FROM rank_players p JOIN rank_seasons s ON s.id=p.season_id WHERE s.status IN ('active','closing') AND p.rp<0").all();
    for(const row of rows){
      const ref='floor-zero:'+row.season_id+':'+row.user_id;
      db.prepare('INSERT INTO rank_point_ledger VALUES(?,?,?,?,?,?,?)').run(ref,row.user_id,row.season_id,-row.rp,row.rp,0,now);
      db.prepare('UPDATE rank_players SET rp=0,reached_at=? WHERE season_id=? AND user_id=?').run(now,row.season_id,row.user_id);
      // Convite congela RP do autor: precisa ser refeito após a normalização.
      const invites=db.prepare("SELECT id FROM rank_challenges WHERE season_id=? AND author_id=? AND status='pending'").all(row.season_id,row.user_id);
      for(const c of invites){
        db.prepare("UPDATE rank_challenges SET status='expired',reason='rp_floor_normalized' WHERE id=?").run(c.id);
        db.prepare("DELETE FROM rank_locks WHERE kind='challenge' AND ref=?").run(c.id);
      }
      db.prepare('INSERT INTO rank_audit(event,ref,data,created_at) VALUES(?,?,?,?)').run('points_floor_normalized',ref,JSON.stringify({before:row.rp,after:0,delta:-row.rp,expiredChallenges:invites.length,policy:key}),now);
    }
    db.prepare('INSERT INTO rank_meta VALUES(?,?)').run(key,'done');
    return rows.length;
  }).immediate();
}
export function audit(actor,event,ref,data={},now=Date.now()){rankedDB().prepare('INSERT INTO rank_audit(actor_id,event,ref,data,created_at) VALUES(?,?,?,?,?)').run(actor||null,event,ref||null,JSON.stringify(data),now);}
export function enqueue(id,kind,ref,group,payload={}){rankedDB().prepare('INSERT OR IGNORE INTO rank_outbox(id,kind,ref,group_id,payload) VALUES(?,?,?,?,?)').run(id,kind,ref,group,JSON.stringify(payload));}
export function rankGroups(){return rankedDB().prepare('SELECT group_id,name,updated_at FROM rank_groups WHERE enabled=1 ORDER BY updated_at,group_id').all();}
export function isRankGroupEnabled(groupId){return Boolean(groupId&&rankedDB().prepare('SELECT 1 FROM rank_groups WHERE group_id=? AND enabled=1').get(groupId));}
export function config(){const c=rankedDB().prepare('SELECT * FROM rank_config WHERE id=1').get(),groups=rankGroups();return {...c,enabled:groups.length>0,groups,windows:json(c.windows),nextRules:json(c.next_rules)};}
export function setRankGroup(actor,groupId,enabled,name='',now=Date.now()){
  requireRank(typeof groupId==='string'&&groupId.endsWith('@g.us'),'Use modorankeado dentro do grupo que deseja configurar.');
  requireRank(typeof enabled==='boolean','Informe on ou off.');
  const db=rankedDB();return db.transaction(()=>{
    const before=isRankGroupEnabled(groupId),title=String(name||'').replace(/[\r\n]/g,' ').slice(0,120);
    db.prepare("INSERT INTO rank_groups(group_id,enabled,name,actor_id,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(group_id) DO UPDATE SET enabled=excluded.enabled,name=CASE WHEN excluded.name<>'' THEN excluded.name ELSE rank_groups.name END,actor_id=excluded.actor_id,updated_at=excluded.updated_at").run(groupId,enabled?1:0,title,actor,now);
    db.prepare('UPDATE rank_config SET enabled=EXISTS(SELECT 1 FROM rank_groups WHERE enabled=1) WHERE id=1').run();
    if(!enabled)cancelChallenges('group_disabled',now,row=>row.group_id===groupId);
    audit(actor,'rank_group_changed',groupId,{before,enabled},now);
    if(enabled)season(now);return {groupId,enabled,activeGroups:rankGroups().length};
  }).immediate();
}
export function season(now=Date.now(),create=true){
  const db=rankedDB();let s=db.prepare("SELECT * FROM rank_seasons WHERE status IN ('active','closing') ORDER BY id DESC LIMIT 1").get();
  if(s&&now>=s.ends_at&&s.status==='active'){db.prepare("UPDATE rank_seasons SET status='closing' WHERE id=?").run(s.id);cancelChallenges('season_close',now);s.status='closing';}
  if(s?.status==='closing'&&!db.prepare("SELECT 1 FROM rank_matches WHERE season_id=? AND status='active'").get(s.id)){
    db.prepare("UPDATE rank_seasons SET status='closed',closed_at=? WHERE id=?").run(now,s.id);audit(null,'season_closed',String(s.id),{},now);s=null;
  }
  if(!s&&create&&config().enabled){const rules=config().nextRules;const id=db.prepare("INSERT INTO rank_seasons(started_at,ends_at,status,rules) VALUES(?,?,'active',?)").run(now,now+rules.seasonDays*86400000,JSON.stringify(rules)).lastInsertRowid;s=db.prepare('SELECT * FROM rank_seasons WHERE id=?').get(id);audit(null,'season_started',String(id),{},now);}
  return s?{...s,rules:json(s.rules)}:null;
}
export function player(userId,s=season(),create=true,now=Date.now()){
  const rules=s?.rules||DEFAULT_RULES;
  if(s&&create)rankedDB().prepare('INSERT OR IGNORE INTO rank_players(season_id,user_id,reached_at) VALUES(?,?,?)').run(s.id,userId,now);
  const row=s?rankedDB().prepare('SELECT * FROM rank_players WHERE season_id=? AND user_id=?').get(s.id,userId):null;
  const rank=rankFor(row?.rp??0,rules);
  return {...(row||{user_id:userId,rp:0,wins:0,losses:0,draws:0,peak_index:0}),rank,...(s&&create&&usesProgression(rules)?{protection:progressionState(rankedDB(),s.id,userId,Math.max(row?.peak_index||0,rank.index))}:{})};
}
export function lockFor(userId){return rankedDB().prepare('SELECT * FROM rank_locks WHERE user_id=?').get(userId)||null;}
export function requireNoOtherBattle(userId,now=Date.now()){
  const db=rankedDB();
  const trainer=db.prepare('SELECT settings FROM trainers WHERE id=?').get(userId);
  requireRank(trainer,'Abra o menu Pokémon para cadastrar seu treinador.');
  requireRank(!json(trainer.settings||'{}')?.banned,'Seu treinador está bloqueado para participar. Procure o dono do bot.');
  requireRank(!db.prepare("SELECT 1 FROM battles WHERE status IN ('active','pending') AND (challenger_id=? OR defender_id=?)").get(userId,userId),'Você já tem batalha ou convite PvP/NPC pendente.');
  requireRank(!db.prepare("SELECT 1 FROM npc_battles WHERE user_id=? AND status='active'").get(userId),'Termine a batalha de ginásio/liga antes de jogar ranqueada.');
  // Um status antigo não mantém participação ativa depois do prazo da raid.
  const raid=db.prepare("SELECT raids.id,raids.status,raids.expires_at FROM raids,json_each(raids.participants) p WHERE raids.status IN ('waiting','active') AND raids.expires_at>? AND CASE WHEN p.type='object' THEN json_extract(p.value,'$.userId') WHEN p.type='text' THEN p.value END=? ORDER BY raids.expires_at LIMIT 1").get(now,userId);
  requireRank(!raid,raid?`Você ainda participa da raid #${raid.id} (${raid.status==='waiting'?'aguardando jogadores':'em andamento'}), válida até ${formatRankDate(raid.expires_at)} (Brasília). Aguarde o encerramento ou a expiração antes de jogar ranqueada.`:'');
}
/**
 * Reset único (2026-11-08, pedido do dono): apaga todos os times competitivos
 * salvos para que cada jogador monte o seu com os próprios Pokémon. Convites
 * pendentes dependem do time salvo e são encerrados; partidas em andamento
 * guardam o time nelas mesmas e não são afetadas.
 */
export function resetRankTeamsOnce(db,now=Date.now()){
  db.transaction(()=>{
    if(db.prepare("SELECT 1 FROM rank_meta WHERE key='teams_reset_20261108'").get())return;
    const teams=db.prepare('SELECT COUNT(*) n FROM rank_teams').get().n;
    const pending=db.prepare("SELECT id,author_id FROM rank_challenges WHERE status='pending'").all();
    for(const c of pending){
      db.prepare("UPDATE rank_challenges SET status='expired',reason='teams_reset' WHERE id=? AND status='pending'").run(c.id);
      db.prepare("DELETE FROM rank_locks WHERE kind='challenge' AND ref=?").run(c.id);
    }
    db.prepare('DELETE FROM rank_teams').run();
    db.prepare('INSERT INTO rank_audit(event,ref,data,created_at) VALUES(?,?,?,?)').run('rank_teams_reset',null,JSON.stringify({teams,pendingChallenges:pending.length}),now);
    db.prepare("INSERT INTO rank_meta VALUES('teams_reset_20261108',?)").run(String(now));
  }).immediate();
}
/** IDs de todos os presets competitivos do jogador (todos os tetos). */
export function allRankTeamIds(userId){
  const ids=new Set();
  for(const row of rankedDB().prepare('SELECT ids FROM rank_teams WHERE user_id=?').all(userId))for(const id of json(row.ids)||[])ids.add(Number(id));
  return [...ids];
}
/**
 * Cura da ranqueada: sem cooldown, restaura HP, status e PP somente dos
 * Pokémon que estão em algum time competitivo do jogador.
 */
export function healRankTeam(userId){
  const db=rankedDB();return db.transaction(()=>{
    requireRank(!lockFor(userId),'Cancele o convite ou termine a partida antes de curar o time competitivo.');
    const ids=allRankTeamIds(userId);
    requireRank(ids.length,'Você ainda não montou um time competitivo. Use pkrank time para escolher seus Pokémon.');
    const healed=[];
    for(const id of ids){
      const mon=db.prepare('SELECT id,species_name,moves FROM pokemon WHERE id=? AND owner_id=?').get(id,userId);if(!mon)continue;
      const moves=(json(mon.moves)||[]).map(move=>({...move,pp:move.maxPp??move.pp}));
      db.prepare("UPDATE pokemon SET current_hp=stat_hp,status_condition='none',moves=? WHERE id=? AND owner_id=?").run(JSON.stringify(moves),id,userId);
      healed.push(mon.species_name);
    }
    requireRank(healed.length,'Os Pokémon do seu time competitivo não estão mais com você. Monte o time novamente.');
    audit(userId,'rank_team_healed',null,{count:healed.length});
    return healed;
  }).immediate();
}
export function teamIds(userId,cap){return json(rankedDB().prepare('SELECT ids FROM rank_teams WHERE user_id=? AND cap=?').get(userId,cap)?.ids)||[];}
export function saveTeam(userId,cap,ids,now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{requireRank(!lockFor(userId),'Cancele o convite ou termine a partida antes de trocar o time competitivo.');
  requireRank((season(now)?.rules||DEFAULT_RULES).ranks.some(r=>r.maxLevel===cap),'Escolha um dos tetos de nível dos elos.');
  requireRank(ids.length<=3&&new Set(ids.map(String)).size===ids.length,'Escolha até três Pokémon diferentes.');
  for(const id of ids)requireRank(db.prepare('SELECT 1 FROM pokemon WHERE id=? AND owner_id=?').get(id,userId),'Você só pode escolher Pokémon que possui.');
  db.prepare('INSERT INTO rank_teams(user_id,cap,ids,updated_at) VALUES(?,?,?,?) ON CONFLICT(user_id,cap) DO UPDATE SET ids=excluded.ids,updated_at=excluded.updated_at').run(userId,cap,JSON.stringify(ids),now);
  return ids;}).immediate();
}
export function loadTeam(userId,cap,rules=DEFAULT_RULES){
  const db=rankedDB(),ids=teamIds(userId,cap);
  const members=ids.map(id=>{
    const p=db.prepare('SELECT * FROM pokemon WHERE id=? AND owner_id=?').get(id,userId);requireRank(p,'Um Pokémon do time não pertence mais a você. Monte o time novamente.');
    const listed=db.prepare("SELECT 1 FROM market_listings WHERE pokemon_id=? AND status='active'").get(id);
    const trade=db.prepare("SELECT 1 FROM trade_sessions WHERE status='pending' AND (proposer_pokemon_id=? OR recipient_pokemon_id=?) AND expires_at>?").get(id,id,Date.now());
    const pet=db.prepare('SELECT 1 FROM pokemon_pets WHERE pokemon_id=?').get(id);
    return {...p,moves:json(p.moves)||[],busy:listed?'no mercado':trade?'em troca pendente':pet?'equipado como PokéPet':null};
  });
  return validateTeam(members,userId,cap,rules);
}
export function fingerprint(team){return createHash('sha256').update(JSON.stringify(team)).digest('hex');}
export function gate(groupId,now=Date.now()){
  const c=config();requireRank(isRankGroupEnabled(groupId),'A ranqueada acontece nos grupos com modorankeado ativo pelo dono.','RANK_GROUP');
  requireRank(c.enabled,'A ranqueada está desativada.','RANK_DISABLED');const s=season(now);
  requireRank(s?.status==='active'&&now<s.ends_at,'A temporada está em fechamento.','RANK_SEASON');
  const w=windowState(now,c.windows);requireRank(w.open,'A ranqueada está fechada neste horário.','RANK_CLOSED');return {c,s,w};
}
export function cancelChallenges(reason='cancelled',now=Date.now(),predicate=()=>true){
  const db=rankedDB();for(const row of db.prepare("SELECT * FROM rank_challenges WHERE status='pending'").all()){
    if(!predicate(row))continue;db.prepare("UPDATE rank_challenges SET status='expired',reason=? WHERE id=? AND status='pending'").run(reason,row.id);
    db.prepare("DELETE FROM rank_locks WHERE kind='challenge' AND ref=?").run(row.id);audit(row.author_id,'challenge_expired',row.id,{reason},now);
  }
}
export function challengeById(id){const r=rankedDB().prepare('SELECT * FROM rank_challenges WHERE id=?').get(id);return r?{...r,rules:json(r.rules),team:json(r.team)}:null;}
export function createChallenge(userId,groupId,rawTeam,team,now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{
    const {s,w}=gate(groupId,now);requireNoOtherBattle(userId,now);requireRank(!lockFor(userId),'Você já possui convite ou partida ranqueada.');
    const p=player(userId,s),current=loadTeam(userId,p.rank.maxLevel,s.rules);
    requireRank(fingerprint(current)===fingerprint(rawTeam),'Seu time mudou durante a preparação. Tente novamente.');
    const id=uid(),end=Math.min(now+s.rules.challengeMs,w.current.end,s.ends_at);
    db.prepare("INSERT INTO rank_challenges(id,season_id,group_id,author_id,status,author_rp,cap,rules,team,fingerprint,created_at,expires_at) VALUES(?,?,?,?,'pending',?,?,?,?,?,?,?)").run(id,s.id,groupId,userId,p.rp,p.rank.maxLevel,JSON.stringify(s.rules),JSON.stringify(team),fingerprint(current),now,end);
    db.prepare("INSERT INTO rank_locks VALUES(?,'challenge',?)").run(userId,id);enqueue('challenge:'+id,'challenge',id,groupId);enqueue('mentions:'+id,'mention_scan',id,groupId);audit(userId,'challenge_created',id,{tier:p.rank.id,cap:p.rank.maxLevel},now);return challengeById(id);
  }).immediate();
}
export function cancelOwnChallenge(userId){
  const db=rankedDB();return db.transaction(()=>{const l=lockFor(userId);requireRank(l?.kind==='challenge','Você não tem convite pendente para cancelar.');db.prepare("UPDATE rank_challenges SET status='cancelled',reason='author_cancelled' WHERE id=? AND status='pending'").run(l.ref);db.prepare('DELETE FROM rank_locks WHERE user_id=?').run(userId);audit(userId,'challenge_cancelled',l.ref);}).immediate();
}
export function matchById(id){const r=rankedDB().prepare('SELECT * FROM rank_matches WHERE id=?').get(id);return r?{...r,rules:json(r.rules),terms:json(r.terms),teamA:json(r.team_a),teamB:json(r.team_b),battleLog:json(r.log)}:null;}
export function acceptChallenge(id,userId,groupId,preparedTeam,rawTeam,now=Date.now(),authorPreparation=null){
  const db=rankedDB();return db.transaction(()=>{
    const {s}=gate(groupId,now),c=challengeById(id);
    requireRank(c?.status==='pending','Este desafio já foi aceito, cancelado ou expirou.');
    requireRank(c.group_id===groupId&&c.season_id===s.id&&now<c.expires_at,'Este desafio expirou.');
    requireRank(rankIdentity(c.author_id)!==rankIdentity(userId),'Você não pode aceitar seu próprio convite.');
    requireRank(!lockFor(userId),'Cancele seu convite ou termine sua partida antes de aceitar.');
    requireNoOtherBattle(userId,now);
    try{requireNoOtherBattle(c.author_id,now);}catch(error){requireRank(false,error.message,'RANK_AUTHOR_CHANGED');}
    const a=player(c.author_id,s),b=player(userId,s),terms=matchTerms(a.rp,b.rp,c.rules);
    requireRank(a.rp===c.author_rp,'O elo do autor mudou; abra outro convite.','RANK_AUTHOR_CHANGED');
    let authorTeam;try{authorTeam=loadTeam(c.author_id,c.cap,c.rules);}catch(error){requireRank(false,error.message,'RANK_AUTHOR_CHANGED');}
    requireRank(fingerprint(authorTeam)===c.fingerprint,'O time do autor mudou. O convite precisa ser refeito.','RANK_AUTHOR_CHANGED');
    const acceptorTeam=loadTeam(userId,terms.cap,c.rules);
    let authorBattleTeam=c.team;
    if(terms.cap!==c.cap){
      const current=loadTeam(c.author_id,terms.cap,c.rules);
      requireRank(authorPreparation?.cap===terms.cap&&fingerprint(current)===fingerprint(authorPreparation.raw),'O autor precisa preparar seu time no teto inferior; tente aceitar novamente.','RANK_AUTHOR_CHANGED');
      authorBattleTeam=authorPreparation.prepared;authorTeam=current;
    }
    requireRank(fingerprint(rawTeam)===fingerprint(acceptorTeam),'Seu time mudou; tente aceitar novamente.');
    const matchId=uid();db.prepare("INSERT INTO rank_matches(id,challenge_id,season_id,group_id,author_id,acceptor_id,status,rules,terms,team_a,team_b,turn_user,expires_at,started_at) VALUES(?,?,?,?,?,?,'active',?,?,?,?,?,?,?)").run(matchId,id,s.id,groupId,c.author_id,userId,JSON.stringify(c.rules),JSON.stringify(terms),JSON.stringify(authorBattleTeam),JSON.stringify(preparedTeam),userId,now+c.rules.turnMs,now);
    db.prepare("UPDATE rank_challenges SET status='accepted' WHERE id=? AND status='pending'").run(id);
    db.prepare("UPDATE rank_locks SET kind='match',ref=? WHERE user_id=? AND ref=?").run(matchId,c.author_id,id);
    db.prepare("INSERT INTO rank_locks VALUES(?,'match',?)").run(userId,matchId);
    for(const p of [...authorTeam,...acceptorTeam])db.prepare('INSERT INTO rank_locked_pokemon VALUES(?,?)').run(p.id,matchId);
    reserveProgression(db,{id:matchId,season_id:s.id,author_id:c.author_id,acceptor_id:userId,rules:c.rules},now);
    enqueue('turn:'+matchId+':1','turn',matchId,groupId,{version:1});audit(userId,'challenge_accepted',id,{matchId,terms},now);return matchById(matchId);
  }).immediate();
}
export function persistMatch(m,now=Date.now(),notice=""){
  rankedDB().prepare('UPDATE rank_matches SET team_a=?,team_b=?,active_a=?,active_b=?,turn_user=?,turn_no=?,version=?,expires_at=?,grace_used=?,log=?,switches_a=?,switches_b=? WHERE id=? AND status=\'active\'').run(JSON.stringify(m.teamA),JSON.stringify(m.teamB),m.active_a,m.active_b,m.turn_user,m.turn_no,m.version,m.expires_at,m.grace_used,JSON.stringify(m.battleLog.slice(-60)),m.switches_a||0,m.switches_b||0,m.id);
  enqueue('turn:'+m.id+':'+m.version,'turn',m.id,m.group_id,{version:m.version,notice});return matchById(m.id);
}
export function finishMatch(id,winnerId,reason='victory',now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{
    const m=matchById(id);requireRank(m,'Partida inexistente.');if(m.status!=='active')return m;
    requireRank(!winnerId||[m.author_id,m.acceptor_id].includes(winnerId),'Vencedor não pertence à partida.');
    const s={id:m.season_id,rules:m.rules};
    const annulled=reason==='annulled',draw=!winnerId||annulled,policy=matchProgression(db,m.id),progressDetails=[];
    for(const [user,isAuthor] of [[m.author_id,true],[m.acceptor_id,false]]){
      const p=player(user,s),won=winnerId===user;
      const requestedDelta=draw?0:(won?(isAuthor?m.terms.authorWin:m.terms.acceptorWin):(isAuthor?m.terms.authorLoss:m.terms.acceptorLoss));
      const calculation=!annulled&&policy?settleProgression(db,{...m,reason},p,requestedDelta,won,draw,now):null;
      const {rp,delta}=calculation?.settled||settleRankPoints(p.rp,requestedDelta),tier=rankFor(rp,m.rules),valid=!annulled&&(calculation?.valid??true);
      if(calculation)progressDetails.push({userId:user,name:db.prepare('SELECT name FROM trainers WHERE id=?').get(user)?.name||'Treinador',notes:calculation.notes});
      db.prepare('INSERT INTO rank_point_ledger VALUES(?,?,?,?,?,?,?)').run(id,user,m.season_id,delta,p.rp,rp,now);
      db.prepare('UPDATE rank_players SET rp=?,wins=wins+?,losses=losses+?,draws=draws+?,technical_losses=technical_losses+?,peak_index=MAX(peak_index,?),reached_at=? WHERE season_id=? AND user_id=?').run(rp,valid&&won?1:0,valid&&!draw&&!won?1:0,valid&&draw?1:0,valid&&!draw&&!won&&reason==='timeout'?1:0,valid?tier.index:p.peak_index,delta===0?p.reached_at:now,m.season_id,user);
      if(valid)for(const r of m.rules.ranks.filter(r=>r.index<=Math.max(tier.index,p.peak_index)))db.prepare('INSERT OR IGNORE INTO rank_achievements VALUES(?,?,?,?,?)').run(user,r.id,r.index,m.season_id,now);
    }
    if(policy)db.prepare('UPDATE rank_match_progress SET details=? WHERE match_id=?').run(JSON.stringify(progressDetails),id);
    db.prepare('DELETE FROM rank_locked_pokemon WHERE match_id=?').run(id);
    // O estado final aplica HP/status/PP uma vez; anulação não altera os Pokémon.
    if(!annulled)for(const mon of [...m.teamA,...m.teamB])db.prepare('UPDATE pokemon SET current_hp=?,status_condition=?,moves=? WHERE id=? AND owner_id=?').run(mon.current_hp,mon.status_condition||'none',JSON.stringify(mon.moves.map(move=>({name:move.name,pp:move.pp,maxPp:move.maxPp}))),mon.id,mon.owner_id);
    db.prepare("UPDATE rank_matches SET status=?,winner_id=?,reason=?,finished_at=? WHERE id=?").run(annulled?'annulled':draw?'draw':'finished',winnerId||null,reason,now,id);
    db.prepare("DELETE FROM rank_locks WHERE kind='match' AND ref=?").run(id);
    enqueue('result:'+id,'result',id,m.group_id);audit(null,'match_finished',id,{winnerId,reason,durationMs:now-m.started_at,turns:m.turn_no},now);
    const repeated=db.prepare("SELECT id,winner_id,reason,started_at,finished_at FROM rank_matches WHERE status IN ('finished','draw') AND ((author_id=? AND acceptor_id=?) OR (author_id=? AND acceptor_id=?)) ORDER BY started_at DESC LIMIT 8").all(m.author_id,m.acceptor_id,m.acceptor_id,m.author_id);
    if(repeated.length>=3)audit(null,'recurring_pair_review',id,{players:[m.author_id,m.acceptor_id],matches:repeated},now);
    const technical=repeated.filter(r=>['surrender','timeout'].includes(r.reason));
    if(policy&&technical.length>=3)audit(null,'rank_result_pattern_review',id,{technicalResults:technical.length,sameWinner:technical.every(r=>r.winner_id===technical[0].winner_id),action:'review_only'},now);
    return matchById(id);
  }).immediate();
}
export function maintenance(now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{const c=config();
  cancelChallenges('expired',now,row=>row.expires_at<=now||!isRankGroupEnabled(row.group_id)||!windowState(now,c.windows).open);
  for(const row of db.prepare("SELECT id,expires_at,grace_used,turn_user,author_id,acceptor_id,rules FROM rank_matches WHERE status='active' AND expires_at<=?").all(now)){
    const rules=json(row.rules);
    if(!row.grace_used){const version=db.prepare('SELECT version FROM rank_matches WHERE id=?').get(row.id).version+1;db.prepare('UPDATE rank_matches SET grace_used=1,expires_at=?,version=? WHERE id=? AND status=\'active\'').run(row.expires_at+rules.reconnectMs,version,row.id);enqueue('turn:'+row.id+':'+version,'turn',row.id,db.prepare('SELECT group_id FROM rank_matches WHERE id=?').get(row.id).group_id,{version,notice:'Prazo do turno esgotado. Últimos 120 segundos para reconectar ou agir; não haverá nova pausa.'});}
    if(now>=row.expires_at+(row.grace_used?0:rules.reconnectMs))finishMatch(row.id,row.turn_user===row.author_id?row.acceptor_id:row.author_id,'timeout',now);
  }
  season(now,c.enabled);}).immediate();
}
export function configure(actor,change,now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{
    const before=config();
    requireRank(change.enabled===undefined&&change.groupId===undefined,'Ative ou desative cada grupo com modorankeado on/off.');
    if(change.windows){validateWindows(change.windows);db.prepare('UPDATE rank_config SET windows=? WHERE id=1').run(JSON.stringify(change.windows));cancelChallenges('schedule_changed',now,row=>{const w=windowState(row.created_at,change.windows);return !w.open||row.expires_at>w.current.end||!windowState(now,change.windows).open;});}
    if(change.nextRules){const r=validateRules({...before.nextRules,...change.nextRules,version:before.nextRules.version+1});db.prepare('UPDATE rank_config SET next_rules=? WHERE id=1').run(JSON.stringify(r));}
    audit(actor,'config_changed',null,{before,change},now);return config();
  }).immediate();
}
export function closeSeason(actor,now=Date.now()){
  const s=season(now,false);requireRank(s,'Não há temporada em andamento.');rankedDB().prepare("UPDATE rank_seasons SET status='closing',ends_at=MIN(ends_at,?) WHERE id=?").run(now,s.id);cancelChallenges('season_close',now);audit(actor,'season_close_requested',String(s.id),{},now);return season(now,false);
}
export function topPlayers(page=1,now=Date.now()){
  const s=season(now);if(!s)return [];
  return rankedDB().prepare(`SELECT p.*,t.name FROM rank_players p LEFT JOIN trainers t ON t.id=p.user_id WHERE p.season_id=? ORDER BY p.rp DESC,p.wins DESC,CASE WHEN p.wins+p.losses>0 THEN 1.0*p.wins/(p.wins+p.losses) ELSE 0 END DESC,p.technical_losses ASC,p.reached_at ASC,p.user_id ASC LIMIT 10 OFFSET ?`).all(s.id,(Math.max(1,page)-1)*10).map(p=>({...p,rank:rankFor(p.rp,s.rules)}));
}
export function rewards(userId){
  const db=rankedDB(),ids=profileIdentityIds(userId),members=ids.length?ids:[userId],slots=members.map(()=>'?').join(',');
  const unlocked=db.prepare('SELECT * FROM rank_achievements WHERE user_id IN ('+slots+') ORDER BY tier_index').all(...members),claims=new Set(db.prepare('SELECT reward_id FROM rank_reward_claims WHERE user_id IN ('+slots+')').all(...members).map(r=>r.reward_id));
  const receipts=new Map(db.prepare('SELECT reward_id,result FROM rank_reward_receipts WHERE user_id IN ('+slots+') ORDER BY claimed_at').all(...members).map(r=>[r.reward_id,json(r.result)]));
  return [...RANK_REWARDS].map(r=>({...r,unlocked:unlocked.some(a=>a.tier_index>=r.index),claimed:claims.has(r.id),...(receipts.has(r.id)?{receipt:receipts.get(r.id)}:{})}));
}
export const RANK_REWARDS=DEFAULT_RULES.ranks.map(r=>({id:'rank_borda_'+r.id.replaceAll('-','_'),name:'Borda '+r.name,kind:'cosmetic',index:r.index,tier:r.id})).concat([{id:'rank_fundogameverse',name:'Fundo Gameverse',kind:'cosmetic',index:9,tier:'mestre-pokemon'}],RANK_GAME_REWARDS);
export function claimReward(userId,rewardId,grant,now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{
    const item=rewards(userId).find(r=>r.id===rewardId||r.tier===rewardId);requireRank(item?.unlocked,'Conquista ainda bloqueada.');
    if(item.claimed)return {...item,alreadyClaimed:true};
    const identities=profileIdentityIds(userId),members=identities.length?identities:[userId];
    requireRank(!db.prepare('SELECT 1 FROM rank_reward_holds WHERE user_id IN ('+members.map(()=>'?').join(',')+')').get(...members),'Seu resgate está em revisão administrativa. O restante do modo continua disponível.');
    const result=grant(item.id);requireRank(result?.success&&!result?.then,result?.message||'Não foi possível entregar a recompensa.');
    if(item.kind==='pokemon'){
      const pokemon=db.prepare('SELECT * FROM pokemon WHERE id=? AND owner_id=?').get(result.pokemonId,userId);
      requireRank(pokemon&&pokemon.species_id===item.speciesId&&pokemon.level===item.level&&Boolean(pokemon.is_shiny)===item.isShiny&&Boolean(pokemon.is_mega)===item.isMega,'O Pokémon entregue não corresponde à recompensa.');
    }
    if(item.kind!=='cosmetic')db.prepare('INSERT INTO rank_reward_receipts VALUES(?,?,?,?)').run(userId,item.id,JSON.stringify(result),now);
    db.prepare('INSERT INTO rank_reward_claims VALUES(?,?,?)').run(userId,item.id,now);
    audit(userId,'reward_claimed',item.id,item.kind==='cosmetic'?{}:result,now);
    return {...item,claimed:true,...(item.kind!=='cosmetic'?{receipt:result}:{})};
  }).immediate();
}
export function rewardHold(actorId,userId,reason,hold=true,now=Date.now()){
  requireRank(reason.length>=8,'Informe um motivo claro para a decisão administrativa.');
  if(hold)rankedDB().prepare('INSERT OR REPLACE INTO rank_reward_holds VALUES(?,?,?,?)').run(userId,actorId,reason,now);else rankedDB().prepare('DELETE FROM rank_reward_holds WHERE user_id=?').run(userId);
  audit(actorId,hold?'reward_hold':'reward_hold_removed',userId,{reason},now);
}
export function correctPoints(actorId,userId,delta,reason,now=Date.now()){
  requireRank(Number.isSafeInteger(delta)&&Math.abs(delta)<=100000&&reason.length>=8,'Informe jogador, ajuste inteiro de RP e motivo.');
  const db=rankedDB();return db.transaction(()=>{requireRank(!lockFor(userId),'O jogador não pode ter convite ou partida durante a correção.');requireRank(db.prepare('SELECT 1 FROM trainers WHERE id=?').get(userId),'Treinador não cadastrado.');const s=season(now);requireRank(s,'Não há temporada.');const p=player(userId,s),ref='admin:'+uid(),settled=settleRankPoints(p.rp,delta);db.prepare('INSERT INTO rank_point_ledger VALUES(?,?,?,?,?,?,?)').run(ref,userId,s.id,settled.delta,p.rp,settled.rp,now);db.prepare('UPDATE rank_players SET rp=?,reached_at=? WHERE season_id=? AND user_id=?').run(settled.rp,settled.delta===0?p.reached_at:now,s.id,userId);audit(actorId,'points_corrected',ref,{userId,before:p.rp,after:settled.rp,requestedDelta:delta,appliedDelta:settled.delta,reason},now);return settled.rp;}).immediate();
}
