import {getPokemon,getMove} from '../core/pokeapi.js';
import {normalizeCombatMove, selectCombatMove, STRUGGLE, resolveCombatMove, resolveCombatTurn, resolveCombatSwitch} from '../battle/combatEngine.js';
import {rankedDB,matchById,persistMatch,finishMatch,requireNoOtherBattle,loadTeam,createChallenge,acceptChallenge,challengeById,player,gate,cancelChallenges,audit} from './store.js';
import {requireRank,RankError,matchTerms,RANK_MAX_SWITCHES} from './rules.js';
const clone=value=>JSON.parse(JSON.stringify(value));
export async function prepareTeam(members){
  return Promise.all(members.map(async mon=>{
    let types=[mon.type1,mon.type2].filter(Boolean);
    if(!types.length){const data=await getPokemon(mon.species_id);types=(data?.types||[]).map(t=>typeof t==='string'?t:t?.type?.name).filter(Boolean);}
    const moves=await Promise.all((mon.moves||[]).slice(0,4).map(async entry=>{
      const data=await getMove(entry.name);
      requireRank(data?.name,`Não foi possível carregar o golpe ${entry.name}. Tente novamente.`,'RANK_MOVE_DATA');
      return normalizeCombatMove(entry,data);
    }));
    requireRank(moves.length>0,`${mon.species_name} não tem movimentos cadastrados.`);
    return {...clone(mon),types:types.length?types:['normal'],moves,stat_stages:{},sleep_turns:0};
  }));
}
export async function openRankChallenge(userId,groupId,now){
  const clock=()=>now??Date.now();
  const entryAt=clock(),{s}=gate(groupId,entryAt);requireNoOtherBattle(userId,entryAt);
  const p=player(userId,s),raw=loadTeam(userId,p.rank.maxLevel,s.rules),prepared=await prepareTeam(raw);
  return createChallenge(userId,groupId,raw,prepared,clock());
}
export async function joinRankChallenge(id,userId,groupId,now){
  const clock=()=>now??Date.now();
  gate(groupId,clock());const c=challengeById(id);requireRank(c?.status==='pending','Este desafio já foi aceito ou expirou.');
  const {s}=gate(groupId,clock()),terms=matchTerms(c.author_rp,player(userId,s).rp,c.rules);
  const raw=loadTeam(userId,terms.cap,c.rules),prepared=await prepareTeam(raw);
  let authorPreparation=null;
  if(terms.cap!==c.cap){
    const authorRaw=loadTeam(c.author_id,terms.cap,c.rules);
    authorPreparation={cap:terms.cap,raw:authorRaw,prepared:await prepareTeam(authorRaw)};
  }
  try{return acceptChallenge(id,userId,groupId,prepared,raw,clock(),authorPreparation);}
  catch(e){if(e.code==='RANK_AUTHOR_CHANGED')cancelChallenges('author_team_changed',clock(),row=>row.id===id);throw e;}
}
export function resolveRankMove(attacker,defender,input,random=Math.random){return resolveCombatMove(attacker,defender,input,{random}).messages;}
export function performRankAction(userId,groupId,id,version,action,value,now=Date.now()){
  const db=rankedDB();return db.transaction(()=>{
    const m=matchById(id);requireRank(m?.status==='active','Esta partida já terminou.');
    requireRank(m.group_id===groupId&&[m.author_id,m.acceptor_id].includes(userId),'Você não participa desta partida neste grupo.');
    requireRank(Number(version)===m.version,'Este botão é de um turno anterior. Abra o status atual.','RANK_STALE');
    requireRank(now<m.expires_at,'O prazo deste turno terminou. Atualize o status.','RANK_STALE');
    if(action==='fugir'){audit(userId,'battle_action',m.id,{turn:m.turn_no,version:m.version,action},now);return finishMatch(m.id,userId===m.author_id?m.acceptor_id:m.author_id,'surrender',now);}
    requireRank(m.turn_user===userId,'Agora é a vez do oponente.');
    const author=userId===m.author_id,own=author?m.teamA:m.teamB,enemy=author?m.teamB:m.teamA;
    const ownKey=author?'active_a':'active_b',enemyKey=author?'active_b':'active_a';
    let attacker=own[m[ownKey]],defender=enemy[m[enemyKey]];
    const opponent=author?m.acceptor_id:m.author_id;
    let notice='';
    if(action==='trocar'){
      const index=own.findIndex(p=>String(p.id)===String(value));requireRank(index>=0&&own[index].current_hp>0&&index!==m[ownKey],'Escolha uma reserva viva do seu time competitivo.');
      // Troca depois de desmaio é obrigatória e não conta; as voluntárias são limitadas.
      const forced=own[m[ownKey]].current_hp<=0,switchKey=author?'switches_a':'switches_b';
      if(!forced){
        requireRank((m[switchKey]||0)<RANK_MAX_SWITCHES,`Você já usou as ${RANK_MAX_SWITCHES} trocas desta partida. Agora só é possível trocar quando um Pokémon desmaiar.`);
        m[switchKey]=(m[switchKey]||0)+1;
      }
      audit(userId,'battle_action',m.id,{turn:m.turn_no,version:m.version,action,value},now);
      const switched=resolveCombatSwitch(own,m[ownKey],index);m[ownKey]=switched.index;m.battleLog.push(switched.message);
      notice=switched.message;
      m.turn_user=switched.nextActor==='own'?userId:opponent;
    }else{
      requireRank(action==='atacar','Ação de batalha inválida.');
      requireRank(attacker.current_hp>0,'Seu Pokémon desmaiou. Escolha uma reserva.');
      const move=selectCombatMove(attacker,value);
      requireRank(move&&(move===STRUGGLE||move.pp>0),'Golpe inválido ou sem PP.');
      audit(userId,'battle_action',m.id,{turn:m.turn_no,version:m.version,action,value},now);
      const result=resolveCombatTurn(own,enemy,m[ownKey],m[enemyKey],move,{autoSwitch:false});
      m.battleLog.push(...result.messages);m[ownKey]=result.ownIndex;m[enemyKey]=result.enemyIndex;
      notice=result.messages.join('\n\n');
      if(result.winner){persistMatch(m,now);return finishMatch(m.id,result.winner==='own'?userId:opponent,'victory',now);}
      m.turn_user=result.nextActor==='own'?userId:opponent;
    }
    m.turn_no++;m.version++;m.expires_at=now+m.rules.turnMs;
    return persistMatch(m,now,notice);
  }).immediate();
}
