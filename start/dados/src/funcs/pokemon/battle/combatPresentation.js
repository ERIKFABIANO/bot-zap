// Uma apresentação para PvP e ranqueada; os adaptadores fornecem comandos e regras.
import {prepareWAMessageMedia} from 'whaileys';
import {getMove,formatPokemonName,TYPE_EMOJI,TYPE_PT} from '../core/pokeapi.js';
import {generateBattleScreen} from '../canvas/pokemonCard.js';
export function getCombatSceneOptions(db,groupId,battle){
  const npc=['npc','gym','elite','champion'].includes(battle?.type)||String(battle?.defender_id||'').startsWith('npc_');
  if(npc)return {battleMode:'npc'};
  const settings=db.prepare('SELECT biome FROM group_settings WHERE group_id = ?').get(groupId);
  return {battleMode:'pvp',groupBiome:settings?.biome||'floresta'};
}
const clean=value=>String(value||'Treinador').replace(/[*_~`\r\n]/g,'').slice(0,90);
const list=(title,section,rows)=>({name:'single_select',buttonParamsJson:JSON.stringify({title,sections:[{title:section,rows}]})});
export async function buildCombatView({own,enemy,party,ownName,enemyName,notice='',turn=1,expiresAt,modeLabel='',commands,items=[],itemsAllowed=true,canSwitch=true}){
  const buttons=[];
  if(own.current_hp>0){
    const rows=(await Promise.all((own.moves||[]).map(async(m,i)=>{
      if(m.pp<=0)return null;
      const data=m.type?m:await getMove(m.name).catch(()=>null);
      const type=typeof data?.type==='string'?data.type:data?.type?.name||'normal',emoji=TYPE_EMOJI[type]||'⚔️';
      return {header:`${emoji} ${(TYPE_PT[type]||type).toUpperCase()} • Slot ${i+1}`,title:`${emoji} ${formatPokemonName(m.name)}`,description:`PP: ${m.pp}/${m.maxPp??m.pp}`,id:commands.attack(i+1)};
    }))).filter(Boolean);
    if(!rows.length)rows.push({title:'⚔️ Struggle',description:'Sem PP nos demais golpes',id:commands.attack('struggle')});
    buttons.push(list('⚔️ ATACAR','Seus Movimentos',rows));
  }
  const reserves=party.filter(p=>p.current_hp>0&&String(p.id)!==String(own.id)).map(p=>({header:`❤️ HP: ${p.current_hp}/${p.stat_hp}`,title:formatPokemonName(p.species_name),description:`Nv. ${p.level} | Nature: ${p.nature||'Normal'}`,id:commands.switch(p)}));
  if(canSwitch&&reserves.length)buttons.push(list('🔄 TROCAR','Seu Time',reserves));
  const itemRows=itemsAllowed?(items.length?items:[{title:'Sem itens medicinais',description:'Consulte a loja Pokémon',id:commands.shop}]):[{title:'Itens bloqueados neste modo',description:'A ranqueada não permite usar itens de mochila.',id:commands.status}];
  buttons.push(list('🎒 ITENS','Itens Medicinais',itemRows));
  buttons.push({name:'quick_reply',buttonParamsJson:JSON.stringify({display_text:'🏃 FUGIR',id:commands.flee})});
  const status={none:'Sem alteração',burn:'Queimadura',poison:'Veneno',bad_poison:'Veneno grave',sleep:'Sono',freeze:'Congelamento',paralysis:'Paralisia',confusion:'Confusão'};
  const hp=p=>`❤️ *${formatPokemonName(p.species_name)}:* ${p.current_hp}/${p.stat_hp} HP • ${status[p.status_condition||'none']||p.status_condition}`;
  const deadline=expiresAt?new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date(expiresAt)):'';
  const text=[`⚔️ *BATALHA POKÉMON*`,`${clean(ownName)} 🆚 ${clean(enemyName)}`,modeLabel,notice,`👉 *Turno ${turn}: ${clean(ownName)}*`,deadline?`⏱️ Prazo: ${deadline} (Brasília)`:'',hp(own),hp(enemy),'Escolha uma ação nos botões abaixo.'].filter(Boolean).join('\n\n');
  return {text,buttons,footer:`⚔️ ${clean(ownName)} VS ${clean(enemyName)} • Turno: ${formatPokemonName(own.species_name)}`};
}
export async function sendCombatTurn(sock,jid,view,{own,enemy,ownName,enemyName,weather='none',scene={},teamCounts,messageId,quoted,render=generateBattleScreen}={}){
  const options={...(messageId?{messageId}:{}),...(quoted?.key?.remoteJid===jid?{quoted}:{})};
  let header={title:'⚔️ BATALHA POKÉMON',hasMediaAttachment:false};
  if(sock.waUploadToServer)try{
    const image=await render(own,enemy,weather,true,ownName,enemyName,{...scene,...(teamCounts?{teamCounts}:{})});
    const media=await prepareWAMessageMedia({image,mimetype:'image/jpeg'},{upload:sock.waUploadToServer});
    if(media.imageMessage)header={...header,hasMediaAttachment:true,imageMessage:media.imageMessage};
  }catch(error){console.error('[Pokémon] Imagem de combate indisponível:',error.message);}
  try{return await sock.sendMessage(jid,{interactiveMessage:{header,body:{text:view.text},footer:{text:view.footer},nativeFlowMessage:{buttons:view.buttons,messageVersion:1}}},options);}
  catch(error){
    const commands=view.buttons.flatMap(b=>{const p=JSON.parse(b.buttonParamsJson);return b.name==='quick_reply'?[`${p.display_text}: ${p.id}`]:p.sections.flatMap(s=>s.rows.map(r=>`${r.title}: ${r.id}`));});
    return sock.sendMessage(jid,{text:view.text+'\n\n'+commands.join('\n')},options);
  }
}
