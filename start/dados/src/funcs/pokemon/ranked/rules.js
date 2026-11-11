export const TIME_ZONE = 'America/Sao_Paulo';
export const DEFAULT_WINDOWS = ['12:00-14:00','18:00-20:00','21:00-00:00'];
export const RANKS = [
  ['novato','Novato',0,20,20],['aprendiz','Aprendiz',200,30,24],
  ['treinador','Treinador',450,40,28],['especialista','Especialista',750,50,32],
  ['veterano','Veterano',1100,60,36],['as-pokemon','Ás Pokémon',1500,70,40],
  ['lider-de-ginasio','Líder de Ginásio',1950,80,44],['elite-dos-quatro','Elite dos Quatro',2450,90,48],
  ['campeao','Campeão',3000,95,52],['mestre-pokemon','Mestre Pokémon',3600,100,56]
].map(([id,name,minRP,maxLevel,basePoints],index)=>Object.freeze({id,name,minRP,maxLevel,basePoints,index}));
/** Trocas voluntárias por jogador em cada partida (troca após desmaio não conta). */
export const RANK_MAX_SWITCHES = 5;
export const DEFAULT_RULES = { version:1, ranks:RANKS, teamSize:3, seasonDays:30, challengeMs:300000, turnMs:60000, reconnectMs:120000, bannedForms:['is_mega','is_gigantamax','is_tera'], bannedSpecies:[], allowHeldItems:false };
export class RankError extends Error { constructor(message,code='RANK_INVALID'){super(message);this.name='RankError';this.code=code;} }
export const requireRank=(condition,message,code)=>{if(!condition)throw new RankError(message,code);};
export function rankFor(rp,rules=DEFAULT_RULES){return [...rules.ranks].reverse().find(r=>Number(rp)>=r.minRP)||rules.ranks[0];}
export function matchTerms(authorRP,acceptorRP,rules=DEFAULT_RULES){
  const a=rankFor(authorRP,rules),b=rankFor(acceptorRP,rules);
  if(rules.progression?.version===1){
    const points=(own,opponent)=>{
      const bonus=own.index<3?20:own.index<5?10:own.index<8?5:0;
      const gap=opponent.index-own.index,base=own.basePoints+bonus;
      return Math.max(1,Math.round(gap<0?base/(1-gap):base*(1+Math.min(3,gap)*.15)));
    };
    return {cap:Math.min(a.maxLevel,b.maxLevel),authorRank:a,acceptorRank:b,authorWin:points(a,b),authorLoss:-a.basePoints,acceptorWin:points(b,a),acceptorLoss:-b.basePoints,progressionVersion:1};
  }
  requireRank(b.index===a.index||b.index===a.index+1,'Você precisa estar no mesmo elo do autor ou exatamente um elo acima.','RANK_TIER');
  return {cap:a.maxLevel,authorRank:a,acceptorRank:b,authorWin:a.basePoints,authorLoss:-a.basePoints,acceptorWin:b.index===a.index?a.basePoints:a.basePoints/2,acceptorLoss:-b.basePoints};
}
function minute(text){requireRank(/^\d{2}:\d{2}$/.test(text),'Use horários HH:MM.');const [h,m]=text.split(':').map(Number);requireRank(h<24&&m<60,'Horário inválido.');return h*60+m;}
export function validateWindows(windows){
  requireRank(Array.isArray(windows)&&windows.length===3,'Defina exatamente três janelas.');
  const used=new Set();
  return windows.map(window=>{
    requireRank(typeof window==='string'&&window.split('-').length===2,'Use HH:MM-HH:MM.');
    const [s,e]=window.split('-'),start=minute(s),end=minute(e);
    requireRank(start!==end,'Janela vazia ou de 24 horas não é permitida.');
    for(let m=start;m<(end<=start?end+1440:end);m++){requireRank(!used.has(m%1440),'As janelas não podem se sobrepor.');used.add(m%1440);}
    return {text:window,start,end};
  });
}
// Normaliza somente a entrada do comando; a validação das três janelas permanece.
export function parseRankWindows(input){
  let source=(Array.isArray(input)?input.join(' '):String(input??'')).trim();
  source=source.replace(/[‐‑‒–—−]/g,'-').replace(/\s+(?:às|as|até|ate)\s+/gi,'-').replace(/\s*-\s*/g,'-').replace(/[;,|]+/g,' ').trim();
  const windows=source?source.split(/\s+/).map(window=>{
    const match=/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/.exec(window);
    requireRank(match,'Use HH:MM-HH:MM em cada intervalo.');
    const start=match[1].padStart(2,'0')+':'+match[2];
    const end=Number(match[3])===24&&match[4]==='00'?'00:00':match[3].padStart(2,'0')+':'+match[4];
    return start+'-'+end;
  }):[];
  validateWindows(windows);return windows;
}
const formatter=new Intl.DateTimeFormat('en-CA',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function parts(time){return Object.fromEntries(formatter.formatToParts(new Date(time)).filter(p=>p.type!=='literal').map(p=>[p.type,Number(p.value)]));}
function localEpoch(year,month,day,minutes){
  const desired=Date.UTC(year,month-1,day,0,minutes);let time=desired;
  for(let i=0;i<3;i++){const p=parts(time);const represented=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);time+=desired-represented;}
  return time;
}
export function windowState(now=Date.now(),windows=DEFAULT_WINDOWS){
  const list=validateWindows(windows),p=parts(now),intervals=[];
  for(let offset=-1;offset<=2;offset++)for(const w of list){
    const d=new Date(Date.UTC(p.year,p.month-1,p.day+offset));
    const start=localEpoch(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),w.start);
    const end=localEpoch(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),w.end<=w.start?w.end+1440:w.end);
    intervals.push({start,end,text:w.text});
  }
  const current=intervals.find(w=>now>=w.start&&now<w.end);
  return {open:Boolean(current),current:current||null,next:intervals.filter(w=>w.start>now).sort((a,b)=>a.start-b.start)[0],timeZone:TIME_ZONE};
}
export const formatRankDate=time=>new Intl.DateTimeFormat('pt-BR',{timeZone:TIME_ZONE,dateStyle:'short',timeStyle:'short'}).format(new Date(time));
export function validateRules(rules){
  requireRank(rules.teamSize===3&&Number.isSafeInteger(rules.seasonDays)&&rules.seasonDays>=1&&rules.seasonDays<=365,'Regras inválidas: três membros e temporada de 1 a 365 dias inteiros.');
  requireRank(Array.isArray(rules.ranks)&&rules.ranks.length===10,'Configure exatamente dez elos.');
  if(rules.progression)requireRank(rules.progression.version===1&&rules.version>=2,'Versão de progressão inválida.');
  rules.ranks.forEach((r,i)=>{
    requireRank(r.id===RANKS[i].id&&r.index===i,'Os identificadores e a ordem dos elos devem ser preservados.');
    requireRank(Number.isSafeInteger(r.basePoints)&&r.basePoints>0&&r.basePoints<=1000&&r.basePoints%2===0,'Pontos-base precisam ser positivos, pares e até 1000.');
    requireRank(Number.isSafeInteger(r.minRP)&&(i===0?r.minRP===0:r.minRP>rules.ranks[i-1].minRP),'Faixas de RP precisam estar em ordem crescente.');
    requireRank(Number.isSafeInteger(r.maxLevel)&&r.maxLevel>=1&&r.maxLevel<=100&&(i===0||r.maxLevel>rules.ranks[i-1].maxLevel),'Tetos de nível precisam estar em ordem crescente até 100.');
  });return rules;
}
export function validateTeam(members,owner,cap,rules=DEFAULT_RULES){
  requireRank(members.length===rules.teamSize,`Selecione exatamente ${rules.teamSize} Pokémon para o time competitivo.`, 'RANK_TEAM');
  requireRank(new Set(members.map(p=>String(p.id))).size===members.length,'Um Pokémon não pode ocupar dois espaços.');
  requireRank(new Set(members.map(p=>Number(p.species_id))).size===members.length,'O time competitivo não permite espécies repetidas.');
  const invalid=[];
  for(const p of members){
    if(p.owner_id!==owner)invalid.push(`#${p.id}: não pertence a você`);
    if(!Number.isFinite(Number(p.level))||Number(p.level)<1||Number(p.level)>cap)invalid.push(`${p.species_name} nv. ${p.level} (máximo ${cap})`);
    if(Number(p.current_hp)<=0)invalid.push(`${p.species_name}: desmaiado`);
    if((rules.bannedForms||[]).some(field=>Number(p[field])===1))invalid.push(`${p.species_name}: transformação não permitida nesta temporada`);
    if(!rules.allowHeldItems&&p.held_item)invalid.push(`${p.species_name}: retire o item equipado`);
    if((rules.bannedSpecies||[]).includes(Number(p.species_id)))invalid.push(`${p.species_name}: espécie restrita`);
    if(p.busy)invalid.push(`${p.species_name}: ${p.busy}`);
  }
  requireRank(!invalid.length,`Time inválido para o limite nv. ${cap}:\n• ${invalid.join('\n• ')}`,'RANK_TEAM');
  return members;
}

/** Piso absoluto de RP; o ledger recebe a variação efetivamente aplicada. */
export function settleRankPoints(before,requestedDelta){
  requireRank(Number.isSafeInteger(before)&&Number.isSafeInteger(requestedDelta)&&Number.isSafeInteger(before+requestedDelta),'Saldo ou variação de RP inválidos.');
  const rp=Math.max(0,before+requestedDelta);
  return {rp,delta:rp-before};
}
