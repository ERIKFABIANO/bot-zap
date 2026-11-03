import {drawReadableCardText as text,readableCardSize} from './cardTypography.js';
import {createCanvas,loadImage} from 'canvas';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {getOfficialArtUrl,getSpriteUrl,formatPokemonName,TYPE_PT,NATURE_PT} from '../core/pokeapi.js';
import {drawTrainerBackground,drawTrainerBorder} from './cosmeticLayers.js';

const colors={normal:'#a8b3bd',fire:'#ff9954',water:'#6caeff',electric:'#ffda61',grass:'#91d86d',ice:'#86e1ea',fighting:'#f57d77',poison:'#cc8bea',ground:'#dfbd7a',flying:'#aeb3fa',psychic:'#ff8fba',bug:'#bfce68',rock:'#ccbd85',ghost:'#a794ed',dragon:'#a697ff',dark:'#b4a7a3',steel:'#b6cbd7',fairy:'#f8a8de',stellar:'#74e8d2',unknown:'#9db0c3'};
const rarityNames={comum:'COMUM',incomum:'INCOMUM',raro:'RARO',epico:'ÉPICO',ultra_raro:'ULTRA RARO',lendario:'LENDÁRIO',lendario_raro:'LENDÁRIO RARO',mitico:'MÍTICO'};
const conditions={brn:'QUEIMADO',burn:'QUEIMADO',psn:'ENVENENADO',poison:'ENVENENADO',tox:'INTOXICADO',toxic:'INTOXICADO',par:'PARALISADO',paralysis:'PARALISADO',slp:'DORMINDO',sleep:'DORMINDO',frz:'CONGELADO',freeze:'CONGELADO'};
const logo=fileURLToPath(new URL('../ranked/assets/gameverse-logo.png',import.meta.url));
const cache=new Map();
async function picture(source){
  if(!source)return null;if(cache.has(source))return cache.get(source);
  const pending=(async()=>{try{
    if(existsSync(source))return await loadImage(source);
    if(/^https?:\/\//.test(source)){
      const response=await fetch(source,{signal:AbortSignal.timeout(4000)});
      if(response.ok)return await loadImage(Buffer.from(await response.arrayBuffer()));
    }
  }catch{}return null;})();
  if(cache.size>=64)cache.delete(cache.keys().next().value);cache.set(source,pending);
  const result=await pending;if(!result)cache.delete(source);return result;
}
function number(value,fallback=0){if(value===null||value===undefined||value==='')return fallback;const n=Number(value);return Number.isFinite(n)?n:fallback;}
function shape(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,Math.min(r,w/2,h/2));
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
}
function contain(ctx,img,x,y,w,h){const scale=Math.min(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale);}
function ball(ctx,x,y,r,color){
  ctx.save();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r*.28,0,Math.PI*2);ctx.fillStyle='#10233e';ctx.fill();ctx.stroke();ctx.restore();
}
function tag(ctx,label,x,y,w,color){shape(ctx,x,y,w,18,6,color+'22',color+'55');text(ctx,label,x+w/2,y+12.5,w-8,9,color,700,'center');}

export async function renderTeamCard(trainer,party=[]){
  const canvas=createCanvas(2000,1400),ctx=canvas.getContext('2d');
  // Layout lógico 1000×700: textos e formas desenhados diretamente em 2×.
  ctx.save();ctx.scale(2,2);
  const background=ctx.createLinearGradient(0,0,1000,700);background.addColorStop(0,'#102b4c');background.addColorStop(.5,'#0c1c35');background.addColorStop(1,'#08172c');ctx.fillStyle=background;ctx.fillRect(0,0,1000,700);
  await drawTrainerBackground(ctx,1000,700,trainer);
  const shade=ctx.createLinearGradient(0,0,0,700);shade.addColorStop(0,'#07152caa');shade.addColorStop(.48,'#07152c38');shade.addColorStop(1,'#07152c99');ctx.fillStyle=shade;ctx.fillRect(0,0,1000,700);
  const slots=Array.from({length:6},(_,i)=>Array.isArray(party)?party[i]??null:null),members=slots.filter(Boolean);
  const average=members.length?Math.round(members.reduce((sum,p)=>sum+Math.max(1,number(p.level,1)),0)/members.length):null;
  const [brand,artwork]=await Promise.all([picture(logo),Promise.all(slots.map(async p=>{
    if(!p||number(p.species_id)<=0)return null;
    return await picture(getOfficialArtUrl(p.species_id,Boolean(p.is_shiny)))||await picture(getSpriteUrl(p.species_id,Boolean(p.is_shiny)));
  }))]);
  if(brand)contain(ctx,brand,85,24,58,58);
  text(ctx,'EQUIPE POKÉMON',154,49,510,25,'#ffffff',750);
  text(ctx,trainer?.name||'Treinador',155,75,510,16,'#b8cee5',600);
  text(ctx,'FORMAÇÃO',675,40,95,9,'#9cb6d1',700);text(ctx,`${members.length} / 6`,675,70,97,26,'#ffffff',750);
  ctx.fillStyle='#8ac7ff35';ctx.fillRect(783,30,1,44);
  text(ctx,'NÍVEL MÉDIO',805,40,105,9,'#9cb6d1',700);text(ctx,average??'—',805,70,103,26,'#7ce1ff',750);
  const accent=ctx.createLinearGradient(26,0,974,0);accent.addColorStop(0,'#ff49bd');accent.addColorStop(.5,'#a785ff');accent.addColorStop(1,'#46daff');ctx.fillStyle=accent;ctx.fillRect(26,102,948,2);
  text(ctx,'SEU TIME DE AVENTURA',46,122,500,10,'#b0c8df',700);
  text(ctx,'6 POSIÇÕES · A PRIMEIRA É O LÍDER',954,122,430,9,'#8caac7',600,'right');

  for(let i=0;i<6;i++){
    const x=26+(i%3)*322,y=135+Math.floor(i/3)*255,w=304,h=239,p=slots[i];
    if(!p){
      shape(ctx,x,y,w,h,16,'#0a1c33e8','#a0c3e326');
      ctx.save();ctx.setLineDash([5,6]);shape(ctx,x+10,y+10,w-20,h-20,12,null,'#91abc029');ctx.restore();
      text(ctx,`POSIÇÃO ${String(i+1).padStart(2,'0')}`,x+18,y+26,w-36,10,'#708da8',700);
      ball(ctx,x+w/2,y+99,27,'#587c9c');text(ctx,'ESPAÇO LIVRE',x+w/2,y+156,w-36,15,'#a7bdd1',650,'center');
      text(ctx,'Adicione um Pokémon da sua box',x+w/2,y+179,w-36,10,'#708da8',500,'center');
      continue;
    }
    const types=[...new Set((Array.isArray(p.types)?p.types:[p.type1,p.type2]).filter(t=>typeof t==='string'&&t))].slice(0,2);
    if(!types.length)types.push('normal');
    const color=colors[types[0]]||colors.unknown;
    shape(ctx,x,y,w,h,16,'#0a1b32ed',color+'58');
    ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.clip();
    const glow=ctx.createRadialGradient(x+238,y+76,0,x+238,y+76,160);glow.addColorStop(0,color+'24');glow.addColorStop(1,color+'00');ctx.fillStyle=glow;ctx.fillRect(x,y,w,h);
    ball(ctx,x+234,y+86,57,color+'20');ctx.fillStyle=color;ctx.fillRect(x+17,y,w-34,2);ctx.restore();
    tag(ctx,i===0?'LÍDER':`POSIÇÃO ${String(i+1).padStart(2,'0')}`,x+16,y+13,i===0?59:89,i===0?'#ffdb76':'#9dbdd8');
    if(p.is_shiny)tag(ctx,'SHINY',x+(i===0?80:110),y+13,51,'#ffe69b');
    if(p.is_alpha)tag(ctx,'ALPHA',x+(i===0?80:110)+(p.is_shiny?56:0),y+13,56,'#ff9eac');
    text(ctx,p.id==null?'':`#${p.id}`,x+w-16,y+26,66,10,'#9aafc5',600,'right');
    const name=formatPokemonName(p.nickname||p.species_name||'Pokémon');
    text(ctx,name,x+16,y+62,148,20,'#ffffff',750);
    text(ctx,`Nv. ${Math.max(1,Math.trunc(number(p.level,1)))}`,x+16,y+91,139,25,color,750);
    text(ctx,rarityNames[p.rarity]||String(p.rarity||'comum').replace(/_/g,' ').toUpperCase(),x+17,y+110,139,9,'#b6c7d9',650);
    let tx=x+16;
    for(const type of types){const label=TYPE_PT[type]||type;ctx.font=`700 ${readableCardSize(9)}px Arial,sans-serif`;const tw=Math.min(88,Math.max(43,ctx.measureText(label).width+15));tag(ctx,label,tx,y+123,tw,colors[type]||colors.unknown);tx+=tw+5;}
    if(artwork[i])contain(ctx,artwork[i],x+155,y+34,136,123);
    else{ball(ctx,x+224,y+92,32,'#a0b7cb66');text(ctx,'ARTE INDISPONÍVEL',x+224,y+145,133,8,'#90a6bf',600,'center');}
    ctx.fillStyle='#a1c4e31c';ctx.fillRect(x+16,y+160,w-32,1);
    const max=Math.max(0,number(p.stat_hp)),known=max>0&&Number.isFinite(Number(p.current_hp))&&p.current_hp!==null&&p.current_hp!==undefined;
    const hp=known?Math.min(max,Math.max(0,number(p.current_hp))):0,ratio=known?hp/max:0,hpColor=ratio>.5?'#62e5b5':ratio>.25?'#ffd27b':'#ff7d91';
    const status=!known?'SEM DADOS DE HP':hp===0?'DESMAIADO':conditions[p.status_condition]||(p.status_condition&&p.status_condition!=='none'?'COM ALTERAÇÃO':'PRONTO');
    text(ctx,status,x+16,y+181,166,9,!known?'#94abc2':hp===0?'#ff9eac':'#a6c5d9',700);
    text(ctx,known?`${Math.round(hp)} / ${Math.round(max)} HP`:'— / — HP',x+w-16,y+181,112,10,'#ecf5ff',700,'right');
    shape(ctx,x+16,y+192,w-32,7,3.5,'#ffffff16');if(ratio>0)shape(ctx,x+16,y+192,(w-32)*ratio,7,3.5,hpColor);
    text(ctx,NATURE_PT[p.nature]||formatPokemonName(p.nature||'Neutra'),x+16,y+222,118,10,'#a1b8cf',600);
    text(ctx,formatPokemonName(p.ability||'Não informada'),x+w-16,y+222,148,10,'#bbcee0',600,'right');
  }
  text(ctx,'GAMEVERSE',120,667,160,10,'#9fbbd5',750);
  text(ctx,'Gerencie seu time pelos botões da mensagem',875,667,550,10,'#8aa8c3',500,'right');
  ctx.restore();
  await drawTrainerBorder(ctx,2000,1400,trainer);
  return canvas.toBuffer('image/png');
}
