import {createCanvas,loadImage} from 'canvas';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {drawReadableCardText as text} from '../canvas/cardTypography.js';
import {rankFor,formatRankDate} from './rules.js';

export const RESULT_CARD_SIZE=Object.freeze({width:2000,height:1600});
const assets=fileURLToPath(new URL('./assets/',import.meta.url)),cache=new Map();
const clean=value=>String(value||'Treinador').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,120);
const number=value=>Number(value).toLocaleString('pt-BR',{maximumFractionDigits:0});

/** Usa exclusivamente os RP liquidados e as regras congeladas da partida. */
export function rankResultState(match,ledger,trainers={}){
  if(!match?.winner_id||match.status==='annulled')return null;
  const loser=match.winner_id===match.author_id?match.acceptor_id:match.author_id;
  const participants=[match.winner_id,loser].map((id,index)=>{
    const row=ledger.find(r=>r.user_id===id);
    if(!row||![row.before_rp,row.after_rp,row.delta].every(Number.isSafeInteger)||row.after_rp-row.before_rp!==row.delta)throw Error('Resultado de RP incompleto ou inconsistente.');
    const rank=rankFor(row.after_rp,match.rules),beforeRank=rankFor(row.before_rp,match.rules);
    const next=match.rules.ranks.find(r=>r.index>rank.index)||null;
    const trainer=trainers[id];
    return {id,name:clean(typeof trainer==='string'?trainer:trainer?.name),won:index===0,rank,beforeRank,next,before:row.before_rp,rp:row.after_rp,delta:row.delta,
      remaining:next?Math.max(0,next.minRP-row.after_rp):0,
      progress:next?Math.max(0,Math.min(1,(row.after_rp-rank.minRP)/(next.minRP-rank.minRP))):1,
      promoted:rank.index>beforeRank.index,demoted:rank.index<beforeRank.index};
  });
  return {id:String(match.id||'').toUpperCase(),seasonId:match.season_id,finishedAt:match.finished_at,reason:match.reason,friendly:match.progressPolicy?.scale===0,participants};
}
export function rankResultProgressText(player){
  return player.next?'Faltam '+number(player.remaining)+' RP para '+player.next.name+'.':'Elo máximo alcançado: '+player.rank.name+'.';
}
export function rankResultDetails(state){
  return state.participants.map(p=>p.name+': '+(p.delta>0?'+':'')+p.delta+' RP → '+p.rp+' RP ('+p.rank.name+')\n'+rankResultProgressText(p)).join('\n\n');
}
async function image(file){
  if(cache.has(file))return cache.get(file);
  const promise=loadImage(file).catch(()=>null);if(cache.size>=64)cache.delete(cache.keys().next().value);cache.set(file,promise);return promise;
}
function panel(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.2;ctx.stroke();}
}
function contain(ctx,img,x,y,w,h){
  const ratio=Math.min(w/img.width,h/img.height);
  ctx.drawImage(img,x+(w-img.width*ratio)/2,y+(h-img.height*ratio)/2,img.width*ratio,img.height*ratio);
}
function arrow(ctx,x,y,direction,color){
  ctx.save();ctx.translate(x,y);if(direction<0)ctx.rotate(Math.PI);
  ctx.strokeStyle=color;ctx.lineWidth=4;ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();
  if(direction===0){ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.moveTo(3,-6);ctx.lineTo(9,0);ctx.lineTo(3,6);}
  else{ctx.moveTo(0,13);ctx.lineTo(0,-12);ctx.moveTo(-9,-3);ctx.lineTo(0,-12);ctx.lineTo(9,-3);}
  ctx.stroke();ctx.restore();
}
function fallbackEmblem(ctx,x,y,size,color,rank){
  ctx.save();ctx.translate(x+size/2,y+size/2);ctx.rotate(Math.PI/4);
  panel(ctx,-size*.3,-size*.3,size*.6,size*.6,10,'#102844',color);ctx.restore();
  text(ctx,String(rank.index+1),x+size/2,y+size*.59,size*.5,30,color,700,'center');
}

/** PNG opaco em 2x; somente logo e emblemas locais, sem rede ou gravação no banco. */
export async function renderRankResult(state,{assetDirectory=assets}={}){
  if(!state||state.participants?.length!==2)throw Error('Resultado sem dois participantes.');
  const canvas=createCanvas(RESULT_CARD_SIZE.width,RESULT_CARD_SIZE.height),ctx=canvas.getContext('2d');ctx.scale(2,2);
  const base=ctx.createLinearGradient(0,0,1000,800);base.addColorStop(0,'#071326');base.addColorStop(.5,'#0d2340');base.addColorStop(1,'#061020');
  ctx.fillStyle=base;ctx.fillRect(0,0,1000,800);
  const glow=ctx.createRadialGradient(950,0,0,950,0,700);glow.addColorStop(0,'#23487b65');glow.addColorStop(1,'#0d234000');ctx.fillStyle=glow;ctx.fillRect(0,0,1000,800);
  ctx.strokeStyle='#64bfff0c';ctx.lineWidth=1;for(let x=-800;x<1200;x+=72){ctx.beginPath();ctx.moveTo(x,800);ctx.lineTo(x+800,0);ctx.stroke();}
  const accent=ctx.createLinearGradient(0,0,1000,0);accent.addColorStop(0,'#ff38b9');accent.addColorStop(.5,'#9b74ff');accent.addColorStop(1,'#28d9ff');ctx.fillStyle=accent;ctx.fillRect(0,0,1000,4);
  const [brand,...emblems]=await Promise.all([image(join(assetDirectory,'gameverse-logo.png')),...state.participants.map(p=>image(join(assetDirectory,'elo-'+p.rank.id+'.png')))]);
  if(brand)contain(ctx,brand,30,14,78,78);
  text(ctx,'GAMEVERSE',122,44,400,23,'#ffffff',700);
  text(ctx,state.friendly?'RESULTADO AMISTOSO • SEM RP':'RESULTADO DA RANQUEADA',122,70,500,12,'#a7d9f4',700);
  text(ctx,'PARTIDA #'+state.id,964,42,360,12,'#b1c8df',600,'right');
  text(ctx,'TEMPORADA '+state.seasonId,964,66,320,12,'#9bb2cc',600,'right');
  ctx.fillStyle='#94b9e62c';ctx.fillRect(36,104,928,1);
  for(const [i,p] of state.participants.entries()){
    const y=126+i*310,color=p.won?'#74f2c1':'#ff98ba';
    const fill=ctx.createLinearGradient(32,y,968,y+280);fill.addColorStop(0,p.won?'#102b32':'#2a1e36');fill.addColorStop(1,'#0b1b31');
    panel(ctx,32,y,936,280,20,fill,p.won?'#48be9b6b':'#ce64866b');
    panel(ctx,32,y+24,4,232,2,color);
    panel(ctx,58,y+25,132,27,8,p.won?'#174735':'#512439');
    text(ctx,p.won?'VITÓRIA':'DERROTA',124,y+44,120,12,color,700,'center');
    text(ctx,p.name+(p.won?' VENCEU':' PERDEU'),216,y+49,714,30,'#ffffff',700);
    const change=p.promoted?'  ·  SUBIU DE ELO':p.demoted?'  ·  CAIU DE ELO':'';
    text(ctx,p.rank.name.toUpperCase()+change,216,y+80,714,17,color,700);
    if(emblems[i])contain(ctx,emblems[i],52,y+82,146,146);
    else fallbackEmblem(ctx,52,y+82,146,color,p.rank);
    text(ctx,'ELO ATUAL',125,y+249,140,12,'#a8c2dc',600,'center');
    text(ctx,number(p.rp)+' RP',216,y+144,480,43,'#ffffff',700);
    text(ctx,'SALDO APÓS A PARTIDA',218,y+169,450,12,'#a8bfd7',600);
    const deltaColor=p.delta>0?'#74f2c1':p.delta<0?'#ff98ba':'#b9d6ee';
    panel(ctx,718,y+101,214,69,13,p.delta===0?'#112a44':p.won?'#133b31':'#402337',p.delta===0?'#8ac0e536':p.won?'#57d9b768':'#f08bb15c');
    arrow(ctx,745,y+135,Math.sign(p.delta),deltaColor);
    const deltaText=(p.delta>0?'+':p.delta<0?'−':'')+number(Math.abs(p.delta))+' RP';
    text(ctx,deltaText,773,y+147,146,deltaText.length>8?24:29,deltaColor,700);
    text(ctx,number(p.before)+' → '+number(p.rp)+' RP',932,y+193,240,12,'#b5cce1',600,'right');
    text(ctx,'PROGRESSO NO ELO',216,y+194,435,12,'#a8bfd7',600);
    panel(ctx,216,y+209,716,9,4,'#223b56');
    if(p.progress>0)panel(ctx,216,y+209,716*p.progress,9,Math.min(4,716*p.progress/2),color);
    const label=p.next?'Faltam '+number(p.remaining)+' RP para '+p.next.name:'ELO MÁXIMO ALCANÇADO';
    text(ctx,label,216,y+249,716,17,p.next?'#e4edf7':'#ffe1a0',700);
  }
  const reason={victory:'Vitória em combate',surrender:'Vitória por desistência',timeout:'Vitória por ausência'}[state.reason]||'Partida encerrada';
  text(ctx,reason,36,777,540,12,'#afc8df',600);
  if(state.finishedAt)text(ctx,formatRankDate(state.finishedAt)+' · Brasília',964,777,400,12,'#afc8df',600,'right');
  return canvas.toBuffer('image/png');
}
