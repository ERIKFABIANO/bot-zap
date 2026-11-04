import {drawReadableCardText as profileText} from '../canvas/cardTypography.js';
import {getOfficialArtUrl,getSpriteUrl,formatPokemonName} from '../core/pokeapi.js';
import {createCanvas,loadImage} from 'canvas';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {drawTrainerBackground,drawTrainerBorder} from '../canvas/cosmeticLayers.js';
import {getPokedexCount} from '../core/trainer.js';
import {countAchievements} from '../economy/achievements.js';
import {rankedDB,player,season} from './store.js';
import {formatRankDate} from './rules.js';
const directory=join(dirname(fileURLToPath(import.meta.url)),'assets');
const cache=new Map();
async function image(file,fresh=false){
  if(!file)return null;if(fresh)cache.delete(file);if(cache.has(file))return cache.get(file);
  const pending=(async()=>{try{if(existsSync(file))return await loadImage(file);if(/^https?:/.test(file)){const res=await fetch(file,{signal:AbortSignal.timeout(4000)});if(res.ok)return await loadImage(Buffer.from(await res.arrayBuffer()));}}catch{}return null;})();
  if(cache.size>=64)cache.delete(cache.keys().next().value);cache.set(file,pending);
  const result=await pending;if(!result)cache.delete(file);return result;
}
export function fit(ctx,value,x,y,width,size,color='#ffffff',weight=600){
  ctx.fillStyle=color;ctx.textAlign='left';ctx.font=`${weight} ${size}px "Segoe UI",Arial,sans-serif`;
  const letters=Array.from(String(value??'').replace(/[\r\n\t]/g,' '));let text=letters.join('');
  if(ctx.measureText(text).width>width){while(letters.length&&ctx.measureText(letters.join('')+'…').width>width)letters.pop();text=letters.join('')+'…';}ctx.fillText(text,x,y);
}
function cover(ctx,img,w,h){const scale=Math.max(w/img.width,h/img.height);ctx.drawImage(img,(w-img.width*scale)/2,(h-img.height*scale)/2,img.width*scale,img.height*scale);}
export async function renderRankCard({kind='menu',trainer,profile,challenge,config,notice='',now=Date.now()}){
  const c=createCanvas(1600,900),ctx=c.getContext('2d');
  const base=await image(join(directory,kind==='challenge'?'card-desafio-base.png':'menu-rank-base.png'));
  ctx.fillStyle='#081629';ctx.fillRect(0,0,1600,900);if(base)cover(ctx,base,1600,900);
  const shade=ctx.createLinearGradient(0,0,1200,0);shade.addColorStop(0,'#041027e6');shade.addColorStop(1,'#04102700');ctx.fillStyle=shade;ctx.fillRect(0,0,1600,900);
  const brand=await image(join(directory,'gameverse-logo.png'));if(brand)ctx.drawImage(brand,72,65,90,90);
  fit(ctx,'GAMEVERSE / POKÉMON',185,125,800,31,'#9ae6ff');
  fit(ctx,trainer.name||'Treinador',80,265,880,76,'#fff',700);
  fit(ctx,kind==='challenge'?'SOLICITA BATALHA':'LIGA RANQUEADA',80,370,890,54,'#fff',650);
  fit(ctx,`${profile.rank.name.toUpperCase()}  /  ${profile.rp} RP`,80,460,880,38,'#ffd18a');
  fit(ctx,`TIME DE 3  •  ATÉ NÍVEL ${challenge?.cap||profile.rank.maxLevel}`,80,525,900,31,'#dbe6fa');
  const emblem=await image(join(directory,'elo-'+profile.rank.id+'.png'));if(emblem){ctx.save();ctx.shadowColor='#75cfff80';ctx.shadowBlur=30;ctx.drawImage(emblem,1080,225,400,400);ctx.restore();}
  if(kind==='challenge'){
    fit(ctx,`DESAFIO ${challenge.id.toUpperCase()}`,80,675,1000,30,'#9ae6ff');
    fit(ctx,`Válido até ${formatRankDate(challenge.expires_at)} (Brasília)`,80,735,1120,26,'#e0eafa');
  }else{
    fit(ctx,`Temporada ${profile.seasonId||'—'}  •  Vitórias: ${profile.wins} / Derrotas: ${profile.losses}`,80,650,980,29,'#e0eafa');
    fit(ctx,config.windows.join('  |  ')+'  (Brasília)',80,720,1390,27,'#b8d9f7');
  }
  fit(ctx,notice||'Escolha uma ação nos botões da mensagem.',80,827,1420,24,'#c7d7ed');
  return c.toBuffer('image/jpeg',{quality:.9,chromaSubsampling:false});
}
export function rankedProfileState(userId){
  const s=season(Date.now(),false);if(!s)return null;
  const db=rankedDB();if(!db.prepare('SELECT 1 FROM rank_players WHERE season_id=? AND user_id=?').get(s.id,userId))return null;
  return {...player(userId,s,false),seasonId:s.id};
}
function panel(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
}
const number=value=>Number.isFinite(Number(value))?Math.max(0,Number(value)):0;
const amount=value=>number(value).toLocaleString('pt-BR',{maximumFractionDigits:0});
function contain(ctx,img,x,y,w,h){const scale=Math.min(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale);}
function trophy(ctx,x,y,size,color){
  ctx.save();ctx.translate(x,y);ctx.scale(size/24,size/24);ctx.fillStyle=color;
  ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(19,0);ctx.lineTo(19,8);ctx.bezierCurveTo(19,14,15,17,12,17);ctx.bezierCurveTo(9,17,5,14,5,8);ctx.closePath();ctx.fill();
  ctx.fillRect(10.5,16,3,4);ctx.fillRect(6,20,12,3);
  ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(5,2);ctx.lineTo(1,2);ctx.lineTo(1,6);ctx.bezierCurveTo(1,9,3,10,5,10);ctx.moveTo(19,2);ctx.lineTo(23,2);ctx.lineTo(23,6);ctx.bezierCurveTo(23,9,21,10,19,10);ctx.stroke();ctx.restore();
}
export function trainerProfileMetrics(trainer,profile=null){
  const level=Math.max(1,Math.min(1000,Math.trunc(number(trainer.level)||1))),xp=number(trainer.exp);
  const start=50*Math.pow(level-1,2),end=50*Math.pow(level,2);
  const badges=Array.isArray(trainer.badges)?trainer.badges:(()=>{try{return JSON.parse(trainer.badges||'[]');}catch{return [];}})();
  return {level,xp,xpStart:start,xpEnd:end,xpProgress:level>=1000?1:Math.max(0,Math.min(1,(xp-start)/(end-start))),achievements:countAchievements(trainer),captures:number(trainer.total_catches),shinies:number(trainer.total_shinies),coins:number(trainer.pokecoins),legendaries:number(trainer.total_legendaries),badges:Array.isArray(badges)?badges.length:0,pokedex:getPokedexCount(trainer.id),streak:number(trainer.streak_count),wins:number(profile?.wins??trainer.battles_won),losses:number(profile?.losses)};
}
export async function renderRankProfile(trainer,profile=null,pokemonList=[]){
  const c=createCanvas(2000,1400),ctx=c.getContext('2d'),metrics=trainerProfileMetrics(trainer,profile);
  // Desenha texto e formas diretamente em 2x, preservando o layout lógico.
  ctx.save();ctx.scale(2,2);
  // Base opaca azul também sustenta fundos equipados semitransparentes.
  const blue=ctx.createLinearGradient(0,0,1000,700);
  blue.addColorStop(0,'#123d70');blue.addColorStop(.5,'#102c55');blue.addColorStop(1,'#071a37');
  ctx.fillStyle=blue;ctx.fillRect(0,0,1000,700);
  await drawTrainerBackground(ctx,1000,700,trainer);
  // Painel ocupa a tela inteira; conteúdo ampliado deixa só uma margem útil.
  ctx.fillStyle='#06172b30';ctx.fillRect(0,0,1000,700);
  ctx.save();
  ctx.translate(26,26);ctx.scale(948/828,648/534);ctx.translate(-86,-84);
  panel(ctx,86,77,828,62,12,'#081b34e8');
  panel(ctx,86,154,828,155,14,'#081b34e8');
  // Reserva o canto superior esquerdo para o emblema da borda equipada.
  const brand=await image(join(directory,'gameverse-logo.png'));if(brand)contain(ctx,brand,142,84,54,54);
  profileText(ctx,'GAMEVERSE',209,112,293,23,'#fff',750);
  profileText(ctx,'PERFIL DO TREINADOR',692,112,225,12,'#9ebad5',600);
  const accent=ctx.createLinearGradient(86,0,914,0);accent.addColorStop(0,'#ff41bd');accent.addColorStop(.5,'#a273ff');accent.addColorStop(1,'#28ddff');ctx.fillStyle=accent;ctx.fillRect(86,143,828,2);
  const avatar=await image(trainer.avatar_url||trainer.photo_url,true);
  ctx.save();ctx.beginPath();ctx.arc(156,226,62,0,Math.PI*2);ctx.clip();ctx.fillStyle='#1a2b49';ctx.fillRect(94,164,124,124);
  if(avatar){ctx.save();ctx.translate(94,164);cover(ctx,avatar,124,124);ctx.restore();}
  else if(brand)contain(ctx,brand,100,170,112,112);
  ctx.restore();ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.beginPath();ctx.arc(156,226,65,0,Math.PI*2);ctx.stroke();
  panel(ctx,119,276,74,24,12,'#101d38','#7cdfff88');profileText(ctx,'NV. '+metrics.level,132,293,58,12,'#d5f6ff',750);
  profileText(ctx,trainer.name||'Treinador',246,207,425,36,'#fff',750);
  profileText(ctx,trainer.is_champion?'CAMPEÃO POKÉMON':'SUA JORNADA, SUA EQUIPE',247,232,425,12,trainer.is_champion?'#ffd687':'#afbdd4',650);
  profileText(ctx,'NÍVEL '+metrics.level+'  ·  PROGRESSO DO TREINADOR',247,254,421,12,'#9dceef');
  panel(ctx,247,265,419,7,3,'#ffffff17');if(metrics.xpProgress>0)panel(ctx,247,265,419*metrics.xpProgress,7,Math.min(3,419*metrics.xpProgress/2),accent);
  profileText(ctx,metrics.level>=1000?'Nível máximo':amount(metrics.xp)+' / '+amount(metrics.xpEnd)+' XP',247,292,419,13,'#d1dcf2');
  panel(ctx,700,164,214,136,14,'#12304de8','#5db7ed30');
  if(profile?.rank){
    const emblem=await image(join(directory,'elo-'+profile.rank.id+'.png'));if(emblem)contain(ctx,emblem,709,176,62,62);
    profileText(ctx,'ELO ATUAL',784,191,119,10,'#9cbedb',650);
    profileText(ctx,profile.rank.name,784,214,117,15,'#ffdb9a',700);
    profileText(ctx,String(profile.rp)+' RP',716,260,180,28,'#fff',750);
    profileText(ctx,'T'+profile.seasonId+'  ·  '+metrics.wins+'V / '+metrics.losses+'D',716,284,185,13,'#b6d4ed');
  }else{
    if(brand)contain(ctx,brand,709,173,57,57);
    profileText(ctx,'JORNADA',780,193,120,11,'#9cbedb');profileText(ctx,'POKÉMON',780,214,122,16,'#d5edff',700);
    profileText(ctx,metrics.badges+' / 8',716,259,180,29,'#fff',750);profileText(ctx,'INSÍGNIAS CONQUISTADAS',716,284,185,11,'#b6d4ed');
  }
  const stats=[['CONQUISTAS',metrics.achievements.unlocked+'/'+metrics.achievements.total,'#ff70c8'],['CAPTURAS',metrics.captures,'#71e4ff'],['SHINIES',metrics.shinies,'#ffe18e'],['POKÉCOINS',metrics.coins,'#c6b2ff']];
  stats.forEach(([label,value,color],i)=>{
    const x=86+i*210;panel(ctx,x,319,198,76,12,'#10233bf2',i===0?'#ff65c155':'#85c8ff24');
    profileText(ctx,label,x+15,340,164,11,'#a6b9d2',650);profileText(ctx,amount(value),x+15,378,164,30,color,750);
    if(i===0)trophy(ctx,x+158,333,17,color);
  });
  panel(ctx,86,411,828,43,10,'#07172bf2','#85c8ff19');
  const facts=[['INSÍGNIAS',metrics.badges+'/8'],['POKÉDEX',amount(metrics.pokedex)],['LENDÁRIOS',amount(metrics.legendaries)],['SEQUÊNCIA',amount(metrics.streak)+' dias']];
  facts.forEach(([label,value],i)=>{const x=100+i*207;profileText(ctx,label,x,427,180,9,'#819fba',650);profileText(ctx,value,x,445,180,15,'#d9eafa',700);});
  const party=(pokemonList||[]).filter(p=>p&&p.in_party!==0&&p.in_party!==false).slice(0,6);
  profileText(ctx,'EQUIPE DE AVENTURA',86,481,420,12,'#afc9df',650);
  profileText(ctx,party.length+' / 6 POKÉMON',782,481,132,11,'#80a9c5');
  const artwork=await Promise.all(party.map(async mon=>(await image(getOfficialArtUrl(mon.species_id,Boolean(mon.is_shiny))))||(await image(getSpriteUrl(mon.species_id,Boolean(mon.is_shiny))))));
  for(let i=0;i<6;i++){
    const x=86+i*140;panel(ctx,x,493,128,103,12,'#11243df2','#81bdff23');const mon=party[i];
    if(mon){
      if(artwork[i])contain(ctx,artwork[i],x+26,499,76,65);
      else{ctx.strokeStyle='#6696b74d';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+64,530,21,0,Math.PI*2);ctx.stroke();}
      profileText(ctx,formatPokemonName(mon.nickname||mon.species_name||'Pokémon'),x+8,576,112,11,mon.is_shiny?'#ffe19a':'#dcecff',650);
      profileText(ctx,'NV. '+(mon.level||1),x+8,590,112,9,'#87adc7');
    }else{profileText(ctx,'—',x+57,546,40,21,'#51718b');profileText(ctx,'ESPAÇO LIVRE',x+19,578,100,9,'#67839b');}
  }
  profileText(ctx,profile?'Seu elo atual e seus cosméticos, do seu jeito.':'Cada captura faz parte da sua história.',86,618,828,11,'#86a7c0');
  ctx.restore();
  ctx.restore();
  await drawTrainerBorder(ctx,2000,1400,trainer);
  return c.toBuffer('image/png');
}
