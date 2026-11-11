import {sendRankTutorial} from './tutorial.js';
import {claimGameReward} from './rewardGrants.js';
import {usesProgression,victoryBonus,progressionResultText,matchProgression} from './progression.js';
import {rankResultState,rankResultDetails,renderRankResult,RESULT_CARD_SIZE} from './resultCard.js';
import {formatCombatResult} from '../battle/combatEngine.js';
import {buildCombatView,sendCombatTurn,getCombatSceneOptions} from '../battle/combatPresentation.js';
import {createHash} from 'node:crypto';
import {prepareWAMessageMedia} from 'whaileys';
import {getOrCreateTrainer} from '../core/trainer.js';
import {getSystemSetting,setSystemSetting} from '../core/database.js';
import {giveCosmetic,equipCosmetic,getEquippedCosmetics} from '../core/cosmetics.js';
import {DEFAULT_RULES,rankFor,windowState,parseRankWindows,formatRankDate,requireRank,RankError,RANK_MAX_SWITCHES} from './rules.js';
import {rankedDB,config,season,player,lockFor,teamIds,saveTeam,loadTeam,challengeById,matchById,maintenance,cancelOwnChallenge,topPlayers,rewards,claimReward,configure,closeSeason,audit,finishMatch,json,correctPoints,rewardHold,rankGroups,isRankGroupEnabled,setRankGroup,healRankTeam} from './store.js';
import {openRankChallenge,joinRankChallenge,performRankAction} from './battle.js';
import {renderRankCard} from './cards.js';
import {rankInvites,peerMentions,setRankSocket,resolveRankChallengeTarget} from './identity.js';
const quick=(text,id)=>({name:'quick_reply',buttonParamsJson:JSON.stringify({display_text:text,id})});
const list=(title,sections)=>({name:'single_select',buttonParamsJson:JSON.stringify({title,sections})});
const clean=name=>String(name||'Treinador').replace(/[*_~`\r\n]/g,'').slice(0,90);
const rankSubcommand=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const scheduleHelp=prefix=>`Para alterar, o dono deve usar:\n${prefix}pokedono rank horarios 12:00-14:00 18:00-20:00 21:00-00:00\n\nDefina exatamente três intervalos sem sobreposição, no horário de Brasília. Vale para todos os grupos ranqueados. A mudança é imediata; partidas iniciadas podem terminar.`;
const self=userId=>getOrCreateTrainer(userId);
const home=prefix=>quick('🏆 MENU RANK',prefix+'menurank');
const acceptanceHelp=prefix=>`Toque em ACEITAR para jogar.\nTambém é possível aceitar marcando o autor: ${prefix}pkrank aceitar @pessoa\nOu responda a qualquer mensagem do autor com: ${prefix}pkrank aceitar`;
export async function sendRankMessage(sock,jid,text,buttons=[],image=null,options={}){
  const opts={...(options.messageId?{messageId:options.messageId}:{}),...(options.quoted?.key?.remoteJid===jid?{quoted:options.quoted}:{})};
  let header={hasMediaAttachment:false};
  if(image&&sock.waUploadToServer)try{const media=await prepareWAMessageMedia({image,mimetype:options.mimetype||'image/jpeg',...(options.imageWidth?{width:options.imageWidth,height:options.imageHeight}:{})},{upload:sock.waUploadToServer});header={hasMediaAttachment:true,imageMessage:media.imageMessage};}catch{/* O mesmo envio continua com texto e botões. */}
  const mentions=options.mentions||[];
  try{return await sock.sendMessage(jid,{interactiveMessage:{header,body:{text},footer:{text:'Gameverse • Ranqueada Pokémon'},nativeFlowMessage:{buttons,messageVersion:1},...(mentions.length?{contextInfo:{mentionedJid:mentions}}:{})}},opts);}
  catch(error){
    const commands=buttons.flatMap(button=>{const p=JSON.parse(button.buttonParamsJson);return button.name==='quick_reply'?[`${p.display_text}: ${p.id}`]:(p.sections||[]).flatMap(section=>section.rows.map(row=>`${row.title}: ${row.id}`));});
    const fallback=text+(commands.length?'\n\n'+commands.join('\n'):'');
    return await sock.sendMessage(jid,{...(image?{image,mimetype:options.mimetype||'image/jpeg',caption:fallback}:{text:fallback}),...(mentions.length?{mentions}:{})},opts);
  }
}
function scheduleText(c,now=Date.now()){
  const w=windowState(now,c.windows);
  return `Horários: ${c.windows.join(' | ')} (Brasília)\n${w.open?'Aberta até '+formatRankDate(w.current.end):'Próxima abertura: '+formatRankDate(w.next.start)}`;
}
async function showRankGroups(sock,msg,prefix,page=1){
  const result=await rankInvites(sock,page),c=config();
  const links=result.invites.map((invite,i)=>`${(result.page-1)*5+i+1}. *${clean(invite.name)}*\n${invite.url||invite.error}`).join('\n\n');
  const text='🏟️ *GRUPOS DA RANQUEADA*\n\n'+(result.total?`Jogue nos grupos com modorankeado ativo pelo dono.\nPágina ${result.page}/${result.pages} • ${result.total} grupo(s) ativo(s)\n\n${links}`:'Nenhum grupo está com modorankeado ativo. O dono pode usar modorankeado on dentro de cada grupo.')+'\n\n'+scheduleText(c);
  const buttons=result.invites.filter(i=>i.url).slice(0,3).map(i=>({name:'cta_url',buttonParamsJson:JSON.stringify({display_text:clean(i.name).slice(0,35),url:i.url,merchant_url:i.url})}));
  if(result.page>1)buttons.push(quick('ANTERIOR',`${prefix}pkrank grupos ${result.page-1}`));
  if(result.page<result.pages)buttons.push(quick('PRÓXIMA',`${prefix}pkrank grupos ${result.page+1}`));
  buttons.push(quick('HORÁRIOS',prefix+'pkrank horarios'),quick('REGRAS',prefix+'pkrank regras'),quick('📖 TUTORIAL',prefix+'pkrank tutorial'));
  return sendRankMessage(sock,msg.key.remoteJid,text,buttons,null,{quoted:msg});
}
async function entryAllowed(sock,msg,groupId,prefix){
  const c=config();
  if(!isRankGroupEnabled(groupId)){
    await showRankGroups(sock,msg,prefix);return false;
  }
  const w=windowState(Date.now(),c.windows);
  if(!c.enabled||!w.open){await sendRankMessage(sock,groupId,(!c.enabled?'A ranqueada está desativada.':'A ranqueada está fechada.')+'\n\n'+scheduleText(c),[home(prefix),quick('HORÁRIOS',prefix+'pkrank horarios')],null,{quoted:msg});return false;}
  return true;
}
async function menu(sock,msg,userId,groupId,prefix){
  const c=config(),s=season(),p={...player(userId,s),seasonId:s?.id},trainer=self(userId),l=lockFor(userId);
  const text=`🏆 *RANQUEADA POKÉMON*\n\n${clean(trainer.name)} • ${p.rank.name}\n${p.rp} RP • Pokémon até nv. ${p.rank.maxLevel}\nTemporada: ${s?.id||'aguardando ativação'}\n${p.wins} vitórias / ${p.losses} derrotas\n${p.protection?`🛡️ Proteções: ${p.protection.shields}/2 • progresso: ${p.protection.qualified%10}/10 partidas válidas\n`:''}\n${scheduleText(c)}\n${!c.enabled?'Modo desativado.\n':''}${l?'Você possui '+(l.kind==='match'?'partida em andamento.':'convite pendente.')+'\n':''}\nUse ${prefix}pkrank buscar, time, top, conquistas, historico, horarios ou regras.`;
  const rows=[['⚔️ Buscar batalha','buscar'],['🧬 Meu time competitivo','time'],['❤️ Curar time competitivo','curar'],['📋 Convites disponíveis','convites'],['🏆 Ranking','top'],['🎖️ Conquistas e resgates','conquistas'],['🗒️ Histórico','historico'],['🕒 Horários','horarios'],['📖 Regras','regras'],['🏟️ Grupos da ranqueada','grupos']].map(([title,cmd])=>({title,id:prefix+'pkrank '+cmd}));
  if(l)rows.unshift({title:l.kind==='match'?'▶️ Retomar partida':'📨 Meu convite',id:prefix+'pkrank status'});
  let image=null;try{image=await renderRankCard({trainer,profile:p,config:c});}catch{}
  return sendRankMessage(sock,groupId,text,[list('ABRIR RANQUEADA',[{title:'Liga Pokémon',rows}]),quick('📖 TUTORIAL',prefix+'pkrank tutorial')],image,{quoted:msg});
}
async function teamMenu(sock,msg,userId,groupId,args,prefix){
  const s=season(),p=player(userId,s),rules=s?.rules||DEFAULT_RULES;
  let cap=p.rank.maxLevel;
  if(args[0]==='escolher'||args[0]==='slot'){
    cap=Number(args[1]);const slot=Number(args[2]),page=Math.max(1,Number(args[3])||1);
    requireRank(rules.ranks.some(r=>r.maxLevel===cap)&&slot>=1&&slot<=3,'Teto ou espaço inválido.');
    if(args[0]==='slot'){
      const id=Number(args[3]),ids=teamIds(userId,cap);requireRank(Number.isSafeInteger(id)&&id>0,'ID inválido.');requireRank(slot<=ids.length+1,'Preencha os espaços em ordem.');ids[slot-1]=id;saveTeam(userId,cap,ids);
    }else{
      const mons=rankedDB().prepare('SELECT id,species_name,level FROM pokemon WHERE owner_id=? AND level<=? ORDER BY level DESC,id LIMIT 15 OFFSET ?').all(userId,cap,(page-1)*15);
      const rows=mons.map(mon=>({title:`#${mon.id} ${mon.species_name} nv. ${mon.level}`,description:`Espaço ${slot} do time até nv. ${cap}`,id:`${prefix}pkrank time slot ${cap} ${slot} ${mon.id}`}));
      requireRank(rows.length,'Você não tem Pokémon nesta página dentro do limite. Capture Pokémon de nível mais baixo; os níveis reais não são reduzidos.');
      const buttons=[list('ESCOLHER POKÉMON',[{title:`Time nv. ${cap} • espaço ${slot}`,rows}])];
      if(page>1)buttons.push(quick('ANTERIOR',`${prefix}pkrank time escolher ${cap} ${slot} ${page-1}`));
      if(mons.length===15)buttons.push(quick('PRÓXIMA',`${prefix}pkrank time escolher ${cap} ${slot} ${page+1}`));
      buttons.push(home(prefix));return sendRankMessage(sock,groupId,'Escolha um Pokémon que você possui. O time será revalidado ao buscar ou aceitar batalha.',buttons,null,{quoted:msg});
    }
  }else if(args[0]==='usar'){
    const values=args.slice(1).map(Number);requireRank(values.length===3||values.length===4,`Use ${prefix}pkrank time usar [teto] ID1 ID2 ID3.`);
    if(values.length===4)cap=values.shift();saveTeam(userId,cap,values);
  }else if(args[0]){cap=Number(args[0]);requireRank(rules.ranks.some(r=>r.maxLevel===cap),'Escolha um teto de elo válido.');}
  const ids=teamIds(userId,cap),db=rankedDB();
  const lines=ids.map((id,i)=>{const mon=db.prepare('SELECT species_name,level FROM pokemon WHERE id=? AND owner_id=?').get(id,userId);return `${i+1}. #${id} ${mon?.species_name||'indisponível'} • nv. ${mon?.level||'—'}`;});
  const buttons=[];for(let slot=1;slot<=Math.min(3,ids.length+1);slot++)buttons.push(quick(`ESPAÇO ${slot}`,`${prefix}pkrank time escolher ${cap} ${slot} 1`));
  if(ids.length)buttons.push(quick('❤️ CURAR TIME',prefix+'pkrank curar'));
  buttons.push(list('OUTRO LIMITE',[{title:'Presets por teto',rows:rules.ranks.map(r=>({title:`${r.name} • nv. ${r.maxLevel}`,id:`${prefix}pkrank time ${r.maxLevel}`}))}]));
  return sendRankMessage(sock,groupId,`🧬 *TIME COMPETITIVO • ATÉ NV. ${cap}*\n\n${lines.join('\n')||'Nenhum Pokémon selecionado.'}\n\nTrês espécies diferentes, vivos e sem item equipado. Transformações especiais ficam desativadas nesta versão.\n\nComando: ${prefix}pkrank time usar ${cap} ID1 ID2 ID3\nO time ativo de aventuras não é reorganizado.`,buttons,null,{quoted:msg});
}
export async function showMatch(sock,m,prefix,notice='',messageId){
  const author=m.turn_user===m.author_id,ownTeam=author?m.teamA:m.teamB,enemyTeam=author?m.teamB:m.teamA;
  const own=ownTeam[author?m.active_a:m.active_b],enemy=enemyTeam[author?m.active_b:m.active_a];
  const ownName=self(m.turn_user).name,enemyName=self(author?m.acceptor_id:m.author_id).name;
  const commands={attack:n=>`${prefix}pkrank atacar ${m.id} ${m.version} ${n}`,switch:p=>`${prefix}pkrank trocar ${m.id} ${m.version} ${p.id}`,flee:`${prefix}pkrank fugir ${m.id} ${m.version}`,status:prefix+'pkrank status'};
  const policy=matchProgression(rankedDB(),m.id),policyNotice=policy?`${policy.scale===0?'AMISTOSO: sem RP, estatísticas ranqueadas e proteções':policy.scale===50?'Dupla com pontuação reduzida a 50%':'Pontuação integral'} • confronto ${policy.ordinal} do dia.`:'';
  const fainted=own.current_hp<=0,switchesLeft=Math.max(0,RANK_MAX_SWITCHES-(Number(author?m.switches_a:m.switches_b)||0));
  const switchNotice=fainted?`💀 Seu Pokémon desmaiou: escolha o próximo em 🔄 TROCAR (não gasta troca).`:`🔄 Trocas restantes: ${switchesLeft}/${RANK_MAX_SWITCHES}`;
  const view=await buildCombatView({own,enemy,party:ownTeam,ownName,enemyName,notice:[policyNotice,switchNotice,notice||m.battleLog.slice(-5).join('\n\n')].filter(Boolean).join('\n\n'),turn:m.turn_no,expiresAt:m.expires_at,commands,itemsAllowed:false,canSwitch:fainted||switchesLeft>0,modeLabel:`🏆 Ranqueada • ${m.id.toUpperCase()} • até nv. ${m.terms.cap}`});
  return sendCombatTurn(sock,m.group_id,view,{own,enemy,ownName,enemyName,scene:getCombatSceneOptions(rankedDB(),m.group_id,{type:'pvp'}),messageId});
}
let flushing=false;
export async function flushRankOutbox(sock){
  if(flushing||!sock?.sendMessage)return;flushing=true;
  try{
    const db=rankedDB(),prefix=getSystemSetting('rank_command_prefix','!');
    for(const event of db.prepare("SELECT * FROM rank_outbox WHERE status='pending' ORDER BY rowid LIMIT 12").all()){
      try{
        const messageId=createHash('sha256').update('gameverse-rank:'+event.id).digest('hex').slice(0,32).toUpperCase();
        const payload=json(event.payload)||{};
        if(event.kind==='challenge'){
          const c=challengeById(event.ref);if(c?.status!=='pending'){db.prepare("UPDATE rank_outbox SET status='obsolete' WHERE id=?").run(event.id);continue;}
          const trainer=self(c.author_id),profile={...player(c.author_id,{id:c.season_id,rules:c.rules}),rank:rankFor(c.author_rp,c.rules)};
          let image=null;try{image=await renderRankCard({kind:'challenge',trainer,profile,challenge:c,config:config()});}catch{}
          const text=`⚔️ *${clean(trainer.name)} SOLICITA BATALHA*\n${profile.rank.name} • ${c.author_rp} RP • time até nv. ${c.cap}\nDesafio: ${c.id}\nVálido até ${formatRankDate(c.expires_at)} (Brasília)\n${usesProgression(c.rules)?'Todos os elos podem aceitar. O menor teto de nível vale para ambos; mantenha seu time preparado nesse teto. A pontuação depende da diferença de elo e da repetição da dupla.':'Mesmo elo ou exatamente um acima podem aceitar.'}\n\n${acceptanceHelp(prefix)}\n\nPor código: ${prefix}pkrank aceitar ${c.id}`;
          await sendRankMessage(sock,c.group_id,text,[quick('ACEITAR',`${prefix}pkrank aceitar ${c.id}`),quick('MEU TIME',`${prefix}pkrank time ${c.cap}`),quick('CANCELAR MEU CONVITE',prefix+'pkrank cancelar')],image,{messageId});
          db.prepare("UPDATE rank_outbox SET status='sent',sent_at=? WHERE id=?").run(Date.now(),event.id);
        }else if(event.kind==='mention_scan'){
          const c=challengeById(event.ref);
          if(c?.status==='pending'){
            requireRank(db.prepare('SELECT status FROM rank_outbox WHERE id=?').get('challenge:'+c.id)?.status==='sent','Aguardando publicação do convite.');
            const mentions=await peerMentions(sock,c),trainer=self(c.author_id);
            for(let offset=0;offset<mentions.length;offset+=40){const ids=mentions.slice(offset,offset+40);db.prepare('INSERT OR IGNORE INTO rank_outbox(id,kind,ref,group_id,payload) VALUES(?,?,?,?,?)').run(`mention:${c.id}:${offset}`,'mention',c.id,c.group_id,JSON.stringify({ids,author:trainer.name}));}
          }
        }else if(event.kind==='mention'){
          const c=challengeById(event.ref);
          if(c?.status==='pending'){
            const text=`⚔️ ${clean(payload.author)} abriu um desafio de batalha.\n\n${acceptanceHelp(prefix)}\n\nPor código: ${prefix}pkrank aceitar ${c.id}`;
            await sendRankMessage(sock,event.group_id,text,[quick('ACEITAR',`${prefix}pkrank aceitar ${c.id}`)],null,{messageId,mentions:payload.ids||[]});
          }
        }else if(event.kind==='turn'){
          const m=matchById(event.ref);if(m?.status==='active'&&m.version===payload.version)await showMatch(sock,m,prefix,payload.notice||'',messageId);
        }else if(event.kind==='result'){
          const m=matchById(event.ref),ledger=db.prepare('SELECT * FROM rank_point_ledger WHERE match_id=?').all(m.id);
          const state=rankResultState({...m,progressPolicy:matchProgression(db,m.id)},ledger,Object.fromEntries(ledger.map(row=>[row.user_id,self(row.user_id).name])));
          let resultImage=null;
          if(state)try{resultImage=await renderRankResult(state);}catch(error){audit(null,'result_card_failed',m.id,{message:error.message});}
          const text=formatCombatResult({winnerName:m.winner_id?self(m.winner_id).name:null,loserName:m.winner_id?self(m.winner_id===m.author_id?m.acceptor_id:m.author_id).name:null,turn:m.turn_no,reason:m.status==='annulled'?'annulled':m.reason,modeLabel:matchProgression(db,m.id)?.scale===0?'⚔️ Amistoso por repetição':'🏆 Ranqueada',details:[progressionResultText(db,m.id),state?rankResultDetails(state):ledger.map(row=>`${clean(self(row.user_id).name)}: ${row.delta>=0?'+':''}${row.delta} RP → ${row.after_rp} RP (${rankFor(row.after_rp,m.rules).name})`).join('\n'),`${prefix}pkrank conquistas • ${prefix}pkrank historico`]});
          await sendRankMessage(sock,m.group_id,text,[quick('❤️ CURAR TIME',prefix+'pkrank curar'),quick('NOVA PARTIDA',prefix+'pkrank buscar'),quick('RANKING',prefix+'pkrank top'),quick('CONQUISTAS',prefix+'pkrank conquistas')],resultImage,{messageId,mimetype:'image/png',imageWidth:RESULT_CARD_SIZE.width,imageHeight:RESULT_CARD_SIZE.height});
        }
        db.prepare("UPDATE rank_outbox SET status='sent',sent_at=?,attempts=attempts+1 WHERE id=?").run(Date.now(),event.id);
      }catch(error){db.prepare('UPDATE rank_outbox SET attempts=attempts+1 WHERE id=?').run(event.id);audit(null,'notification_failed',event.ref,{message:error.message});}
    }
  }finally{flushing=false;}
}
let runtimeSocket=null,runtimeTimer=null;
export function startRankedRuntime(sock){
  if(!sock)return;runtimeSocket=sock;setRankSocket(sock);
  if(!runtimeTimer)runtimeTimer=setInterval(async()=>{try{maintenance();await flushRankOutbox(runtimeSocket);}catch(error){console.error('[Ranked] Manutenção:',error.message);}},5000).unref();
}
export async function guardRankMutation(sock,msg,userId,command,args=[],prefix='!'){
  maintenance();const lock=lockFor(userId);if(!lock)return false;
  if(lock.kind==='match'&&['statusbatalha','historicobatalha'].includes(command)){
    await handleRankCommand(sock,msg,userId,msg.key.remoteJid,['status'],prefix);return true;
  }
  const readonly=new Set(['pokemon','pk','perfil','pkperfil','perfilpk','box','pokedex','dex','pkinfo','comparar','compare','time','party','shop','loja','inventario','inv','bag','ranking','top','rankglobal','topglobal','conquistas','achievements','missoes','quests','titulos','title','titulo','bioma','biome','menupoke','menupokemon','menupk','pkmenu','pokemenu','pokemonmenu','pkhelp','pkajuda','pokedono','statusbatalha','historicobatalha']);
  if(readonly.has(command))return false;
  if(lock.kind==='match'&&['atacar','attack','trocar','switch','fugir','run'].includes(command)){
    await handleRankCommand(sock,msg,userId,msg.key.remoteJid,[command==='attack'?'atacar':command==='switch'?'trocar':command==='run'?'fugir':command,...args],prefix);return true;
  }
  await sendRankMessage(sock,msg.key.remoteJid,lock.kind==='match'?'Termine a partida ranqueada antes de alterar Pokémon, time ou iniciar outra batalha.':'Cancele seu convite ranqueado antes de alterar o time ou iniciar outro combate.',[quick(lock.kind==='match'?'STATUS':'CANCELAR CONVITE',prefix+'pkrank '+(lock.kind==='match'?'status':'cancelar')),home(prefix)],null,{quoted:msg});return true;
}
export async function handleRankCommand(sock,msg,userId,groupId,args=[],prefix='!'){
  startRankedRuntime(sock);setSystemSetting('rank_command_prefix',prefix);maintenance();
  const cmd=rankSubcommand(args[0]||'menu'),rest=args.slice(1);
  try{
    if(cmd==='tutorial'){const c=config(),s=season(Date.now(),false);return await sendRankTutorial(sock,msg,{rules:s?.rules||c.nextRules,windows:c.windows,prefix});}
    if(cmd==='grupos'||cmd==='menu'&&!isRankGroupEnabled(groupId))return await showRankGroups(sock,msg,prefix,rest[0]);
    if(['buscar','aceitar','convites'].includes(cmd)&&!await entryAllowed(sock,msg,groupId,prefix))return;
    if(cmd==='buscar'){
      const l=lockFor(userId);if(l?.kind==='challenge'){const c=challengeById(l.ref);return sendRankMessage(sock,groupId,`Você já tem o convite ${c.id}. Use ${prefix}pkrank cancelar para refazer.`,[quick('CANCELAR',prefix+'pkrank cancelar'),home(prefix)]);}
      await openRankChallenge(userId,groupId);await flushRankOutbox(sock);return;
    }
    if(cmd==='aceitar'){const id=await resolveRankChallengeTarget(sock,msg,rest,groupId,prefix);await joinRankChallenge(id,userId,groupId);await flushRankOutbox(sock);return;}
    if(cmd==='cancelar'){cancelOwnChallenge(userId);return sendRankMessage(sock,groupId,'Convite cancelado sem perda de RP.',[home(prefix)],null,{quoted:msg});}
    if(cmd==='time')return await teamMenu(sock,msg,userId,groupId,rest,prefix);
    if(['curar','cura','heal'].includes(cmd)){
      const healed=healRankTeam(userId);
      return sendRankMessage(sock,groupId,`❤️ *TIME COMPETITIVO CURADO*\n\n${healed.map(name=>'• '+name).join('\n')}\n\nHP, status e PP restaurados. A cura da ranqueada não tem tempo de espera e vale só para os Pokémon dos seus times competitivos.`,[quick('⚔️ BUSCAR BATALHA',prefix+'pkrank buscar'),quick('MEU TIME',prefix+'pkrank time'),home(prefix)],null,{quoted:msg});
    }
    if(cmd==='status'){
      const l=lockFor(userId);requireRank(l,'Você não tem convite ou partida ativa.');
      if(l.kind==='match'){const m=matchById(l.ref);requireRank(groupId===m.group_id,'Retome a partida no grupo em que ela foi iniciada.');return showMatch(sock,m,prefix);}
      const c=challengeById(l.ref);return sendRankMessage(sock,groupId,`Convite ${c.id} • até nv. ${c.cap}\nValidade: ${formatRankDate(c.expires_at)}\n${prefix}pkrank aceitar ${c.id}`,[quick('CANCELAR',prefix+'pkrank cancelar'),home(prefix)]);
    }
    if(['atacar','trocar','fugir'].includes(cmd)){
      const l=lockFor(userId);requireRank(l?.kind==='match','Você não está em uma partida ranqueada.');const current=matchById(l.ref);
      const explicit=rest.length>=(cmd==='fugir'?2:3),id=explicit?rest[0]:current.id,version=explicit?Number(rest[1]):current.version,value=explicit?rest.slice(2).join(' '):rest.join(' ');
      performRankAction(userId,groupId,id,version,cmd,value);await flushRankOutbox(sock);return;
    }
    if(cmd==='convites'){
      const s=season(),p=player(userId,s),page=Math.max(1,Number(rest[0])||1);
      const rows=rankedDB().prepare("SELECT c.*,t.name FROM rank_challenges c JOIN trainers t ON t.id=c.author_id WHERE c.status='pending' AND c.author_id<>? AND c.group_id=? ORDER BY c.created_at DESC").all(userId,groupId).filter(c=>{if(usesProgression(json(c.rules)))return true;const r=rankFor(c.author_rp,json(c.rules));return r.index===p.rank.index||r.index===p.rank.index-1;}).slice((page-1)*10,page*10).map(c=>({title:clean(c.name),description:`${rankFor(c.author_rp,json(c.rules)).name} • até nv. ${c.cap}`,id:`${prefix}pkrank aceitar ${c.id}`}));
      return sendRankMessage(sock,groupId,rows.length?'Escolha um convite para aceitar. Os dois times serão revalidados.':'Nenhum convite compatível agora.',[...(rows.length?[list('ACEITAR DESAFIO',[{title:'Convites abertos',rows}])]:[]),quick('PRÓXIMA PÁGINA',`${prefix}pkrank convites ${page+1}`),home(prefix)],null,{quoted:msg});
    }
    if(['horarios','horario','agenda'].includes(cmd))return sendRankMessage(sock,groupId,(rest.length?'⚠️ Este comando consulta a agenda; os horários não foram alterados.\n\n':'')+scheduleText(config())+'\n\n'+scheduleHelp(prefix),[home(prefix)]);
    if(cmd==='regras'){
      const rules=season()?.rules||DEFAULT_RULES;
      if(usesProgression(rules))return sendRankMessage(sock,groupId,'📖 *REGRAS DA RANQUEADA*\n\n'+rules.ranks.map(r=>`${r.name}: ${r.minRP} RP • nv. ${r.maxLevel} • mesmo elo: +${r.basePoints+victoryBonus(r.index)}/−${r.basePoints}`).join('\n')+'\n\nPiso de 0 RP: ninguém fica com pontuação negativa. Aceite manual por botão, menção ou resposta; todos os elos podem se enfrentar. O menor teto de nível vale para os dois, usando presets de time nesse teto, sem reduzir níveis reais. Vencer elo inferior rende menos; vencer superior rende até 45% de bônus. Os valores são congelados no aceite.\n\nDupla por dia de Brasília, contando todos os grupos: 1ª–3ª partidas 100%; 4ª–6ª 50% para ganho e perda; 7ª em diante amistoso, sem RP, estatísticas ranqueadas, conquistas ou progresso de proteções. A faixa é reservada ao aceitar, inclusive se a partida terminar no dia seguinte. Empate e abandono ocupam a faixa; anulação libera.\n\n🛡️ Máximo de duas proteções guardadas. Nos três primeiros elos, a terceira derrota seguida por combate é protegida, no máximo uma vez por dia. Nos demais, cada dez partidas válidas concedem uma proteção. Primeira promoção a cada elo na temporada também concede proteção: cair e subir não repete. Vitória ou empate encerra a sequência de derrotas. Abandono, ausência e amistoso não avançam proteções. Ganhos no limite de duas não ficam pendentes. Uma proteção disponível evita uma perda de RP e é consumida; o resultado continua sendo derrota.\n\nTrês espécies diferentes, vivos e sem itens equipados ou mega/gigantamax/tera. Até '+RANK_MAX_SWITCHES+' trocas voluntárias por jogador em cada partida; quando um Pokémon desmaia, você escolhe o próximo (com uma só reserva, ela entra sozinha) e essa troca não conta. Motor de combate compartilhado com PvP; não é simulação completa dos jogos. 60s por turno e uma tolerância de 120s por partida. Padrões de abandono são registrados para revisão, sem punição automática. Prêmios de elo (cosméticos, Pokémon e itens) exigem resgate em pkrank conquistas.\n\n'+scheduleText(config()),[home(prefix)]);
      return sendRankMessage(sock,groupId,'📖 *REGRAS DA RANQUEADA*\n\n'+rules.ranks.map(r=>`${r.name}: ${r.minRP} RP • nv. ${r.maxLevel} • +${r.basePoints}/−${r.basePoints}`).join('\n')+'\n\nNovato tem piso de 0 RP: a pontuação nunca fica negativa. Ao perder, desconta apenas o saldo disponível até zerar. Mesmo elo ou exatamente um acima aceita; o menor teto vale para os dois. O superior ganha metade da base do inferior ao vencer e perde a própria base integral ao perder.\n\nTrês espécies diferentes, vivos, sem itens equipados nem mega/gigantamax/tera nesta versão. IVs/EVs naturais são preservados. Troca voluntária consome o turno; até '+RANK_MAX_SWITCHES+' por partida. Quando um Pokémon desmaia, você escolhe o próximo (com uma só reserva, ela entra sozinha) e essa troca não conta. Golpes usam o motor local (tipo, STAB, precisão, crítico, PP e estados); não é um simulador completo de todas as habilidades e efeitos dos jogos.\n\n60s por turno e uma única tolerância de 120s por partida. Desistência e ausência contam como derrota. Não há cota diária ou limite por adversário. Prêmios permanentes de elo exigem resgate em pkrank conquistas.\n\n'+scheduleText(config()),[home(prefix)]);
    }
    if(cmd==='top'){
      const page=Math.max(1,Number(rest[0])||1),rows=topPlayers(page),text=rows.map((p,i)=>`${(page-1)*10+i+1}. ${clean(p.name)} • ${p.rank.name} • ${p.rp} RP\n${p.wins}V/${p.losses}D (${p.wins+p.losses} partidas; ${p.wins+p.losses?Math.round(p.wins/(p.wins+p.losses)*100):0}% vitórias)`).join('\n\n');
      return sendRankMessage(sock,groupId,`🏆 *RANKING • PÁGINA ${page}*\n\n${text||'Nenhum jogador nesta página.'}`,[...(page>1?[quick('ANTERIOR',`${prefix}pkrank top ${page-1}`)]:[]),...(rows.length===10?[quick('PRÓXIMA',`${prefix}pkrank top ${page+1}`)]:[]),home(prefix)]);
    }
    if(cmd==='historico'){
      const page=Math.max(1,Number(rest[0])||1),rows=rankedDB().prepare('SELECT m.*,l.delta,l.after_rp FROM rank_matches m JOIN rank_point_ledger l ON l.match_id=m.id AND l.user_id=? WHERE m.author_id=? OR m.acceptor_id=? ORDER BY m.started_at DESC LIMIT 10 OFFSET ?').all(userId,userId,userId,(page-1)*10);
      return sendRankMessage(sock,groupId,'🗒️ *SUAS PARTIDAS*\n\n'+(rows.map(m=>`${m.id} • T${m.season_id} • ${formatRankDate(m.finished_at)}\n${m.reason}: ${m.delta>=0?'+':''}${m.delta} RP → ${m.after_rp}`).join('\n\n')||'Sem partidas liquidadas nesta página.'),[...(page>1?[quick('ANTERIOR',`${prefix}pkrank historico ${page-1}`)]:[]),...(rows.length===10?[quick('PRÓXIMA',`${prefix}pkrank historico ${page+1}`)]:[]),home(prefix)]);
    }
    if(cmd==='conquistas'){
      const all=rewards(userId),equipped=getEquippedCosmetics(userId);
      const available=all.filter(r=>r.unlocked&&(!r.claimed||r.kind==='cosmetic')).sort((a,b)=>Number(a.kind==='cosmetic')-Number(b.kind==='cosmetic'));
      const pages=Math.max(1,Math.ceil(available.length/8)),page=Math.min(pages,Math.max(1,Number(rest[0])||1));
      const rows=available.slice((page-1)*8,page*8).map(r=>({title:r.name,description:r.claimed?(equipped.bordaId===r.id||equipped.fundoId===r.id?'Equipada':'Resgatada • tocar para equipar'):`Disponível • ${r.tier} • resgate único`,id:`${prefix}pkrank ${r.claimed?'equipar':'resgatar'} ${r.id}`}));
      if(page>1)rows.unshift({title:'← PÁGINA ANTERIOR',id:`${prefix}pkrank conquistas ${page-1}`});
      if(page<pages)rows.push({title:'PRÓXIMA PÁGINA →',id:`${prefix}pkrank conquistas ${page+1}`});
      const text=all.map(r=>`${r.unlocked?(r.claimed?'✅':'🎁'):'🔒'} ${r.name} [${r.id}] — ${r.unlocked?(r.claimed?'resgatada':'disponível'):'bloqueada'}`).join('\n');
      return sendRankMessage(sock,groupId,'🎖️ *CONQUISTAS PERMANENTES*\n\n'+text+`\n\nAbra RESGATAR / EQUIPAR (página ${page}/${pages}). Pokémon e itens são resgatados uma vez por conta e não renovam com a temporada. Pokémon vão para a Box; itens vão para o inventário. Bordas e fundos podem ser equipados após o resgate.\n\nNovato libera após uma partida ranqueada válida, seguindo as conquistas. Mega Steelix é entregue na forma Mega; as restrições atuais de Mega na ranqueada continuam.\n\nComandos: ${prefix}pkrank resgatar ID • ${prefix}pkrank equipar ID`,[...(rows.length?[list('RESGATAR / EQUIPAR',[{title:'Suas conquistas',rows}])]:[]),home(prefix)]);
    }
    if(cmd==='resgatar'){
      const id=rest[0]==='elo'?rest[1]:rest[0],item=rewards(userId).find(r=>r.id===id||r.tier===id);
      requireRank(item,'Recompensa não encontrada. Abra o menu de conquistas.');
      const prize=item.kind==='cosmetic'?claimReward(userId,item.id,reward=>giveCosmetic(userId,reward,1)):await claimGameReward(userId,groupId,item.id);
      const text=(prize.alreadyClaimed?'Prêmio já resgatado: ':'Prêmio recebido: ')+prize.name+(prize.kind==='pokemon'?`\nPokémon #${prize.receipt?.pokemonId||'—'} entregue na Box.`:prize.kind==='item'?'\nItens adicionados ao inventário.':'');
      const buttons=[prize.kind==='cosmetic'?quick('EQUIPAR',`${prefix}pkrank equipar ${prize.id}`):prize.kind==='pokemon'?quick('ABRIR BOX',prefix+'pk box'):quick('INVENTÁRIO',prefix+'pk inventario'),quick('CONQUISTAS',prefix+'pkrank conquistas'),home(prefix)];
      return sendRankMessage(sock,groupId,text,buttons);
    }
    if(cmd==='equipar'){
      const id=rest[0]==='fundogameverse'?'rank_fundogameverse':rest[0],prize=rewards(userId).find(r=>r.id===id||r.tier===id);requireRank(prize?.kind==='cosmetic','Somente bordas e fundos usam EQUIPAR; Pokémon estão na Box e itens no inventário.');requireRank(prize?.claimed,'Resgate sua conquista antes de equipar.');const result=equipCosmetic(userId,prize.id);requireRank(result.success,result.message);return sendRankMessage(sock,groupId,result.message,[quick('MEU PERFIL',prefix+'pk perfil'),home(prefix)]);
    }
    return await menu(sock,msg,userId,groupId,prefix);
  }catch(error){
    if(!(error instanceof RankError)){audit(userId,'command_error',null,{cmd,message:error.message});console.error('[Ranked]',error.message);}
    const text=error instanceof RankError?error.message:'Não foi possível concluir agora. O estado foi preservado; tente novamente.';
    return sendRankMessage(sock,groupId,'⚠️ '+text,[quick('MEU TIME',prefix+'pkrank time'),quick('STATUS',prefix+'pkrank status'),home(prefix)],null,{quoted:msg});
  }
}
export async function handleRankModeCommand(sock,msg,args,userId,isOwner,prefix='!'){
  const groupId=msg.key.remoteJid;
  if(!isOwner)return sendRankMessage(sock,groupId,'Apenas o dono cadastrado do bot pode ativar ou desativar modorankeado.');
  try{
    requireRank(groupId?.endsWith('@g.us'),`Use ${prefix}modorankeado on/off dentro do grupo que deseja configurar.`);
    const sub=String(args[0]||'status').toLowerCase();
    const on=['on','ativar','1'].includes(sub),off=['off','desativar','0'].includes(sub);
    requireRank(on||off||sub==='status',`Use ${prefix}modorankeado on, off ou status.`);
    if(on||off){
      let name='';if(on&&sock.groupMetadata)try{name=(await sock.groupMetadata(groupId))?.subject||'';}catch{}
      setRankGroup(userId,groupId,on,name);
    }
    const enabled=isRankGroupEnabled(groupId);
    return sendRankMessage(sock,groupId,`⚙️ *MODO RANQUEADO DO GRUPO*\n\nNeste grupo: ${enabled?'ativo':'desativado'}\nGrupos ativos: ${rankGroups().length}\n\nO RP e as temporadas são compartilhados. Desativar este grupo cancela seus convites; partidas já iniciadas podem terminar.\n\n${prefix}modorankeado on | off | status`,[quick(enabled?'DESATIVAR AQUI':'ATIVAR AQUI',prefix+'modorankeado '+(enabled?'off':'on')),quick('GRUPOS DA RANQUEADA',prefix+'pkrank grupos'),home(prefix)],null,{quoted:msg});
  }catch(error){return sendRankMessage(sock,groupId,'⚠️ '+error.message);}
}
export async function handleRankAdmin(sock,msg,args,userId,isOwner,prefix='!'){
  if(!isOwner)return sendRankMessage(sock,msg.key.remoteJid,'Apenas o dono cadastrado do bot pode configurar a ranqueada.');
  try{
    const sub=rankSubcommand(args[0]||'status');
    if(sub==='ativar'||sub==='desativar')return handleRankModeCommand(sock,msg,[sub],userId,isOwner,prefix);
    else if(sub==='grupo'){
      return sendRankMessage(sock,msg.key.remoteJid,`A ranqueada agora aceita vários grupos, sem depender do grupo oficial Pokémon. Use ${prefix}modorankeado on neste grupo e repita nos demais.`,[quick('ATIVAR NESTE GRUPO',prefix+'modorankeado on')]);
    }else if(['horarios','horario','agenda'].includes(sub)){
      if(args.length===1)return sendRankMessage(sock,msg.key.remoteJid,scheduleText(config())+'\n\n'+scheduleHelp(prefix),[quick('STATUS',prefix+'pokedono rank status')]);
      try{
        const updated=configure(userId,{windows:parseRankWindows(args.slice(1))});
        return sendRankMessage(sock,msg.key.remoteJid,'✅ *HORÁRIOS ATUALIZADOS*\n\n'+scheduleText(updated)+'\n\nAgenda global salva e aplicada imediatamente. Convites incompatíveis são cancelados; partidas já iniciadas continuam.',[quick('VER HORÁRIOS',prefix+'pkrank horarios'),quick('STATUS',prefix+'pokedono rank status')],null,{quoted:msg});
      }catch(error){if(error instanceof RankError)return sendRankMessage(sock,msg.key.remoteJid,'⚠️ '+error.message+'\n\n'+scheduleHelp(prefix),[quick('VER HORÁRIOS',prefix+'pkrank horarios')]);throw error;}
    }
    else if(sub==='temporada'&&args[1]==='dias')configure(userId,{nextRules:{seasonDays:Number(args[2])}});
    else if(sub==='temporada'&&args[1]==='encerrar'){
      if(args[2]!=='confirmar')return sendRankMessage(sock,msg.key.remoteJid,'Encerrar fecha os convites desta temporada e preserva as partidas em andamento e os cosméticos. Ao terminar, inicia outra temporada com RP zero.\nConfirme somente se deseja essa operação.',[quick('CONFIRMAR ENCERRAMENTO',`${prefix}pokedono rank temporada encerrar confirmar`),quick('VOLTAR',prefix+'pokedono rank status')]);
      closeSeason(userId);
    }else if(sub==='anular'){
      const m=matchById(args[1]);requireRank(m?.status==='active','Partida ativa não encontrada.');requireRank(args.slice(2).join(' ').length>=8,'Informe o ID da partida e um motivo claro para a anulação.');audit(userId,'admin_annulment',m.id,{reason:args.slice(2).join(' ')});finishMatch(m.id,null,'annulled');
    }else if(sub==='auditoria'){
      if(args[1]){const event=rankedDB().prepare('SELECT * FROM rank_audit WHERE id=?').get(Number(args[1]));requireRank(event,'Registro de auditoria não encontrado.');return sendRankMessage(sock,msg.key.remoteJid,`🗒️ *REGISTRO ${event.id}*\n${event.event} • ${formatRankDate(event.created_at)}\nRef: ${event.ref||'—'}\n\n${JSON.stringify(json(event.data),null,2).slice(0,6000)}`,[quick('AUDITORIA',prefix+'pokedono rank auditoria')]);}
      const events=rankedDB().prepare('SELECT * FROM rank_audit ORDER BY id DESC LIMIT 15').all();return sendRankMessage(sock,msg.key.remoteJid,`🗒️ *AUDITORIA RANQUEADA*\nDetalhes: ${prefix}pokedono rank auditoria ID\n\n`+events.map(e=>`${e.id} • ${formatRankDate(e.created_at)} • ${e.event}\nRef: ${e.ref||'—'} • Autor: ${e.actor_id||'sistema'}`).join('\n\n'),[quick('STATUS',prefix+'pokedono rank status')]);
    }else if(sub==='pontos'){
      const next=config().nextRules,ranks=next.ranks.map(r=>r.id===args[1]?{...r,basePoints:Number(args[2])}:r);requireRank(next.ranks.some(r=>r.id===args[1]),'Informe um ID de elo válido.');configure(userId,{nextRules:{ranks}});
    }else if(sub==='corrigir'){
      const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||args[1];const delta=Number(args[2]);const rp=correctPoints(userId,target,delta,args.slice(3).join(' '));return sendRankMessage(sock,msg.key.remoteJid,`Correção auditada. Saldo atual: ${rp} RP.`,[quick('AUDITORIA',prefix+'pokedono rank auditoria')]);
    }else if(sub==='congelar'||sub==='liberar'){
      const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||args[1];rewardHold(userId,target,args.slice(2).join(' '),sub==='congelar');
    }
    requireRank(['status','temporada','anular','pontos','congelar','liberar'].includes(sub),`Opção desconhecida: ${sub}. Use ${prefix}pokedono rank horarios para editar a agenda.`);
    const c=config(),s=season();
    const text=`⚙️ *ADMINISTRAÇÃO RANQUEADA*\n\nEstado: ${c.enabled?'ativada':'desativada'}\nNeste grupo: ${isRankGroupEnabled(msg.key.remoteJid)?'ativo':'desativado'}\nGrupos ativos: ${c.groups.length}\n${scheduleText(c)}\nTemporada: ${s?.id||'não iniciada'}${s?' • '+s.status+' • fim '+formatRankDate(s.ends_at):''}\n\n${prefix}modorankeado on | off | status (neste grupo)\n${prefix}pkrank grupos\n${prefix}pokedono rank horarios 12:00-14:00 18:00-20:00 21:00-00:00\n${prefix}pokedono rank temporada dias 30 (próxima temporada)\n${prefix}pokedono rank temporada encerrar\n${prefix}pokedono rank anular ID motivo\n${prefix}pokedono rank auditoria`;
    return sendRankMessage(sock,msg.key.remoteJid,text,[quick(isRankGroupEnabled(msg.key.remoteJid)?'DESATIVAR AQUI':'ATIVAR AQUI',prefix+'modorankeado '+(isRankGroupEnabled(msg.key.remoteJid)?'off':'on')),quick('GRUPOS DA RANQUEADA',prefix+'pkrank grupos'),quick('AUDITORIA',prefix+'pokedono rank auditoria')],null,{quoted:msg});
  }catch(error){return sendRankMessage(sock,msg.key.remoteJid,'⚠️ '+error.message,[quick('STATUS',prefix+'pokedono rank status')]);}
}
