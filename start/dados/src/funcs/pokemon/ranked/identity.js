import {usesProgression} from './progression.js';
import {profileIdentityIds,resolveProfileTarget} from '../core/profileIdentity.js';
import {getSystemSetting,setSystemSetting} from '../core/database.js';
import {rankedDB,player,season,audit,rankGroups,isRankGroupEnabled} from './store.js';
import {requireRank,rankFor} from './rules.js';
let activeSocket=null;
export const setRankSocket=sock=>{if(sock)activeSocket=sock;};
async function currentInvite(sock,groupId){
  if(!sock?.groupInviteCode)return {groupId,url:null,error:'Convite indisponível. Confira o acesso do bot ao grupo.'};
  try{
    const code=await sock.groupInviteCode(groupId);
    requireRank(typeof code==='string'&&/^[A-Za-z0-9_-]+$/.test(code),'Convite inválido.');
    return {groupId,url:'https://chat.whatsapp.com/'+code};
  }catch{return {groupId,url:null,error:'Não foi possível consultar o convite vigente. O bot pode precisar de permissão no grupo.'};}
}
export async function rankInvites(sock=activeSocket,page=1){
  const groups=rankGroups(),pages=Math.max(1,Math.ceil(groups.length/5)),current=Math.min(pages,Math.max(1,Number.isSafeInteger(Number(page))?Number(page):1));
  const invites=await Promise.all(groups.slice((current-1)*5,current*5).map(async(group,index)=>{
    if(!isRankGroupEnabled(group.group_id))return null;
    const invite=await currentInvite(sock,group.group_id);
    if(!isRankGroupEnabled(group.group_id))return null;
    return {...invite,name:group.name||'Grupo ranqueado '+((current-1)*5+index+1)};
  }));
  return {page:current,pages,total:rankGroups().length,invites:invites.filter(Boolean)};
}
// O menu Pokémon mantém sua referência oficial; a ranqueada usa somente rank_groups.
export async function officialInvite(sock=activeSocket){
  const groupId=getSystemSetting('pokemon_official_group_id','');
  if(!groupId)return {groupId,url:null,error:'Grupo oficial Pokémon não configurado.'};
  const invite=await currentInvite(sock,groupId);
  if(invite.url)setSystemSetting('pokemon_group_url',invite.url);
  return invite;
}
export async function updateOfficialLink(sock,actorId,url){
  const match=/^https:\/\/chat\.whatsapp\.com\/([A-Za-z0-9_-]+)(?:[/?].*)?$/.exec(String(url));
  requireRank(match&&sock?.groupGetInviteInfo,'Use um link de convite WhatsApp válido.');
  let info;try{info=await sock.groupGetInviteInfo(match[1]);}catch{requireRank(false,'O convite não pôde ser validado. Confira o link antes de salvar.');}
  requireRank(info?.id?.endsWith('@g.us'),'O convite não identifica um grupo válido.');
  const db=rankedDB();return db.transaction(()=>{
    const previousGroupId=getSystemSetting('pokemon_official_group_id','');
    setSystemSetting('pokemon_group_url',url);setSystemSetting('pokemon_official_group_id',info.id);
    audit(actorId,'official_group_link_updated',info.id,{previousGroupId});
    return {groupId:info.id,url};
  }).immediate();
}
export async function menuInvite(){
  if(getSystemSetting('pokemon_official_group_id',''))return (await officialInvite()).url;
  const url=getSystemSetting('pokemon_group_url','');return /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+/.test(url)?url:null;
}


export async function peerMentions(sock,challenge){
  if(!sock?.groupMetadata)return [];
  const meta=await sock.groupMetadata(challenge.group_id),s=season(Date.now(),false);
  if(!s||s.id!==challenge.season_id)return [];
  const ownRank=rankFor(challenge.author_rp,challenge.rules),members=[];
  for(const p of meta?.participants||[]){
    const identities=[p.id,p.jid,p.lid?(String(p.lid).includes('@')?String(p.lid):String(p.lid)+'@lid'):null,p.phoneNumber,p.phone_number].filter(v=>typeof v==='string').map(v=>/^\d+$/.test(v)?v+'@s.whatsapp.net':v);
    // Usa os identificadores reconciliados da integração, sem inventar JIDs a partir de nomes.
    for(const id of [...identities])if(id.endsWith('@lid')&&sock.signalRepository?.lidMapping?.getPNForLID){try{const pn=await sock.signalRepository.lidMapping.getPNForLID(id);if(pn)identities.push(pn);}catch{}}
    if(identities.includes(challenge.author_id))continue;
    const registered=identities.find(id=>rankedDB().prepare('SELECT 1 FROM trainers WHERE id=?').get(id));
    if(!registered)continue;
    if(!usesProgression(challenge.rules)&&player(registered,s,false).rank.index!==ownRank.index)continue;
    const mention=p.id||p.jid;if(mention)members.push(mention);
  }
  return [...new Set(members)];
}

/** Resolve código, menção ou resposta sem escolher convite de outro grupo. */
export async function resolveRankChallengeTarget(sock,msg,args,groupId,prefix='!',now=Date.now()){
  const token=String(args[0]||'').trim();
  // O código explícito sempre prevalece sobre a pessoa da mensagem respondida.
  if(token&&!token.startsWith('@')&&!token.includes('@'))return token.toLowerCase();
  const author=await resolveProfileTarget(sock,msg,args);
  requireRank(author,`Toque em ACEITAR, use ${prefix}pkrank aceitar @pessoa marcando o autor ou responda a uma mensagem dele com ${prefix}pkrank aceitar. Também pode informar o código do desafio.`);
  const ids=profileIdentityIds(author);
  requireRank(ids.length,'Não foi possível identificar o autor. Marque a pessoa pelo WhatsApp ou informe o código.');
  const s=season(now,false);
  const candidates=rankedDB().prepare(`SELECT id FROM rank_challenges WHERE author_id IN (${ids.map(()=>'?').join(',')}) AND group_id=? AND season_id=? AND status='pending' AND expires_at>? ORDER BY created_at DESC LIMIT 2`).all(...ids,groupId,s?.id??-1,now);
  requireRank(candidates.length,'Essa pessoa não tem desafio ranqueado aberto neste grupo. Solicite um novo convite.');
  requireRank(candidates.length===1,'Há mais de um convite para essa identidade. Use o botão ACEITAR ou informe o código do desafio desejado.');
  return candidates[0].id;
}
