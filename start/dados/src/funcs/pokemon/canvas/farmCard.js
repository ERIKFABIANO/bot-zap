import {drawReadableCardText as text} from './cardTypography.js';
import {createCanvas} from 'canvas';
import {fileURLToPath} from 'node:url';
import {FARM_PRODUCTS} from '../core/farm.js';
import {getEquippedCosmetics} from '../core/cosmetics.js';
import {drawTrainerBackground,drawTrainerBorder,getCosmeticCanvasImage} from './cosmeticLayers.js';

const scene=fileURLToPath(new URL('./assets/fazenda-gameverse.png',import.meta.url));
const logo=fileURLToPath(new URL('../ranked/assets/gameverse-logo.png',import.meta.url));
const facilities=[
  {name:'Colmeia',field:'beehive_last_harvest',minutes:30,color:'#f4cb74',icon:'hive'},
  {name:'Pescaria',field:'fishing_last_harvest',minutes:20,color:'#75d7eb',icon:'fish'},
  {name:'Mineração',field:'mining_last_harvest',minutes:25,color:'#bdadf1',icon:'gem'},
  {name:'Gerador',field:'generator_last_harvest',minutes:30,color:'#f8dd78',icon:'bolt'},
  {name:'Coletor espiritual',field:'spirit_last_harvest',minutes:30,color:'#d2a9f0',icon:'spirit'},
  {name:'Pecuária',field:'livestock_last_harvest',minutes:30,color:'#edae90',icon:'barn'}
];
const numeric=(v,fallback=0)=>v===null||v===undefined||v===''?fallback:Number.isFinite(Number(v))?Number(v):fallback;
const positive=v=>Math.max(0,numeric(v));
const amount=v=>positive(v).toLocaleString('pt-BR',{maximumFractionDigits:0});
function duration(ms){const minutes=Math.max(1,Math.ceil(ms/60000));return minutes>=60?`${Math.floor(minutes/60)}h${minutes%60?` ${minutes%60}min`:''}`:`${minutes}min`;}

// Estado somente de apresentação: não salva, planta, colhe ou concede produtos.
export function farmCardState(farm={},now=Date.now()){
  farm=farm||{};const plots=Array.isArray(farm.plots)?farm.plots:[];
  const slots=Array.from({length:10},(_,i)=>{
    const p=plots[i];if(!p)return {kind:'locked',index:i+1};
    if(!p.crop)return {kind:'empty',index:i+1};
    const product=FARM_PRODUCTS[p.crop],readyAt=numeric(p.readyAt),hasDeadline=readyAt>0;
    const ready=hasDeadline&&now>=readyAt,remaining=hasDeadline?Math.max(0,readyAt-now):null;
    const planted=numeric(p.plantedAt),growth=planted>0&&readyAt>planted?readyAt-planted:positive(product?.growthTime);
    const progress=ready?1:hasDeadline&&growth>0?Math.max(0,Math.min(1,1-remaining/growth)):0;
    return {index:i+1,kind:ready?'ready':'growing',name:product?.name||String(p.crop).replace(/_/g,' '),remaining,progress,crop:p.crop};
  });
  const activities=facilities.map(a=>{const last=positive(farm[a.field]),remaining=Math.max(0,a.minutes*60000-(now-last));return {...a,remaining,ready:remaining===0};});
  const stock=Object.entries(farm.inventory&&typeof farm.inventory==='object'?farm.inventory:{}).filter(([,qty])=>positive(qty)>0).map(([key,qty])=>({key,name:FARM_PRODUCTS[key]?.name||key.replace(/_/g,' '),quantity:positive(qty)})).sort((a,b)=>b.quantity-a.quantity);
  return {level:Math.max(1,Math.trunc(numeric(farm.level,1))),slots,activities,stock,totalStock:stock.reduce((sum,item)=>sum+item.quantity,0),unlocked:slots.filter(p=>p.kind!=='locked').length,ready:slots.filter(p=>p.kind==='ready').length,growing:slots.filter(p=>p.kind==='growing').length,empty:slots.filter(p=>p.kind==='empty').length,available:activities.filter(a=>a.ready).length};
}
function panel(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,Math.min(r,w/2,h/2));if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=1;ctx.strokeStyle=stroke;ctx.stroke();}}
function contain(ctx,img,x,y,w,h){const k=Math.min(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*k)/2,y+(h-img.height*k)/2,img.width*k,img.height*k);}
function cover(ctx,img,w,h){const k=Math.max(w/img.width,h/img.height);ctx.drawImage(img,(w-img.width*k)/2,(h-img.height*k)/2,img.width*k,img.height*k);}
function sprout(ctx,x,y,color,fruit=false){
  ctx.save();ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x,y+9);ctx.quadraticCurveTo(x-2,y+1,x+1,y-6);ctx.stroke();ctx.fillStyle=color;
  ctx.beginPath();ctx.ellipse(x-5,y-3,6,3,.5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(x+6,y-8,6,3,-.5,0,Math.PI*2);ctx.fill();
  if(fruit){ctx.fillStyle='#f795a7';for(const [dx,dy]of [[-5,3],[1,1],[5,4]]){ctx.beginPath();ctx.arc(x+dx,y+dy,3,0,Math.PI*2);ctx.fill();}}ctx.restore();
}
function icon(ctx,kind,x,y,color){
  ctx.save();ctx.translate(x,y);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.7;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  if(kind==='bolt'){ctx.moveTo(3,-10);ctx.lineTo(-7,2);ctx.lineTo(0,2);ctx.lineTo(-3,11);ctx.lineTo(8,-2);ctx.lineTo(1,-2);ctx.closePath();ctx.stroke();}
  else if(kind==='gem'){ctx.moveTo(-9,-3);ctx.lineTo(-4,-9);ctx.lineTo(5,-9);ctx.lineTo(10,-3);ctx.lineTo(0,10);ctx.closePath();ctx.moveTo(-9,-3);ctx.lineTo(10,-3);ctx.moveTo(-4,-9);ctx.lineTo(0,10);ctx.lineTo(5,-9);ctx.stroke();}
  else if(kind==='fish'){ctx.ellipse(-1,0,8,5,0,0,Math.PI*2);ctx.moveTo(6,0);ctx.lineTo(12,-5);ctx.lineTo(12,5);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(-5,-1,1,0,Math.PI*2);ctx.fill();}
  else if(kind==='hive'){for(let i=0;i<3;i++)panel(ctx,-9+i,-7+i*6,18-i*2,5,2,null,color);}
  else if(kind==='barn'){ctx.moveTo(-9,-1);ctx.lineTo(0,-9);ctx.lineTo(9,-1);ctx.lineTo(9,9);ctx.lineTo(-9,9);ctx.closePath();ctx.moveTo(-3,9);ctx.lineTo(-3,2);ctx.lineTo(3,2);ctx.lineTo(3,9);ctx.stroke();}
  else{ctx.moveTo(-8,9);ctx.lineTo(-8,-1);ctx.bezierCurveTo(-8,-13,8,-13,8,-1);ctx.lineTo(8,9);ctx.lineTo(4,6);ctx.lineTo(0,9);ctx.lineTo(-4,6);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(-3,-1,1,0,Math.PI*2);ctx.arc(3,-1,1,0,Math.PI*2);ctx.fill();}
  ctx.restore();
}

export async function renderFarmCard(trainer,farm,now=Date.now()){
  const state=farmCardState(farm,now),canvas=createCanvas(2000,1400),ctx=canvas.getContext('2d');ctx.save();ctx.scale(2,2);
  ctx.fillStyle='#10283a';ctx.fillRect(0,0,1000,700);
  const equipped=getEquippedCosmetics(trainer?.id),custom=equipped?.fundoPath?await getCosmeticCanvasImage(equipped.fundoPath):null;
  if(!custom){const scenery=await getCosmeticCanvasImage(scene);if(scenery)cover(ctx,scenery,1000,700);}
  await drawTrainerBackground(ctx,1000,700,trainer);
  const shade=ctx.createLinearGradient(0,0,1000,700);shade.addColorStop(0,'#061d2ae8');shade.addColorStop(.55,'#081d2a52');shade.addColorStop(1,'#061c29b8');ctx.fillStyle=shade;ctx.fillRect(0,0,1000,700);
  const brand=await getCosmeticCanvasImage(logo);if(brand)contain(ctx,brand,85,25,55,55);
  text(ctx,'FAZENDA POKÉMON',153,51,540,27,'#ffffff',750);
  text(ctx,trainer?.name||'Treinador',154,78,510,15,'#d1e7dc',600);
  text(ctx,'GAMEVERSE / CULTIVO E PRODUÇÃO',85,109,560,10,'#a9d5c3',650);
  panel(ctx,85,126,180,28,9,'#102f35d9','#b8dfad66');sprout(ctx,101,140,'#9be0b0');text(ctx,`FAZENDA NÍVEL ${state.level}`,117,144,140,10,'#d8f2d6',700);
  const summaries=[['COLHEITAS PRONTAS',state.ready,'#a8efb6'],['EM CRESCIMENTO',state.growing,'#f8da98'],['CANTEIROS LIVRES',state.empty,'#b8d5f0'],['INSTALAÇÕES LIVRES',`${state.available}/6`,'#b7c4ff']];
  summaries.forEach(([label,value,color],i)=>{const x=46+i*230;panel(ctx,x,172,218,61,12,'#0a2636f2',color+'44');text(ctx,value,x+15,212,56,27,color,750);text(ctx,label,x+74,198,132,9,'#c3dbd8',700);text(ctx,i===3?'Ações disponíveis':i===0?'Colha agora':i===1?'Produção em curso':'Pronto para plantar',x+74,217,132,8,'#8eafb0',500);});
  text(ctx,'CANTEIROS DE CULTIVO',46,256,520,12,'#f0f8ea',700);text(ctx,`${state.unlocked} / 10 TERRENOS LIBERADOS`,954,256,400,9,'#c0d3c9',650,'right');
  for(const plot of state.slots){
    const i=plot.index-1,x=46+(i%5)*184,y=270+Math.floor(i/5)*95,w=172,h=85;
    const color=plot.kind==='ready'?'#a4e8a8':plot.kind==='growing'?'#eed29a':plot.kind==='empty'?'#c0a989':'#8ba5a7';
    panel(ctx,x,y,w,h,11,plot.kind==='locked'?'#0b2132df':'#0b2535f0',plot.kind==='locked'?'#aac3bd2b':color+'6a');
    text(ctx,`CANTEIRO ${String(plot.index).padStart(2,'0')}`,x+12,y+18,w-24,8,plot.kind==='locked'?'#7e999b':'#b8d1c9',650);
    if(plot.kind==='locked'){
      ctx.save();ctx.strokeStyle='#8ba5a7';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x+23,y+38,4,Math.PI,0);ctx.stroke();panel(ctx,x+17,y+38,12,10,2,null,'#8ba5a7');ctx.restore();
      text(ctx,'Bloqueado',x+41,y+45,116,12,'#8da7a9',650);text(ctx,'Expanda sua fazenda',x+12,y+66,w-24,9,'#789493',500);continue;
    }
    sprout(ctx,x+23,y+43,color,plot.kind==='ready');
    text(ctx,plot.kind==='empty'?'Solo livre':plot.name,x+39,y+43,121,10,'#eef6e9',700);
    const label=plot.kind==='ready'?'PRONTO PARA COLHER':plot.kind==='empty'?'Pronto para plantar':plot.remaining===null?'Prazo indisponível':`Crescendo · ${duration(plot.remaining)}`;
    text(ctx,label,x+12,y+65,w-24,9,color,plot.kind==='ready'?750:600);
    if(plot.kind==='ready'||plot.kind==='growing'){panel(ctx,x+12,y+74,w-24,3,1.5,'#ffffff1b');if(plot.progress>0)panel(ctx,x+12,y+74,(w-24)*plot.progress,3,1.5,color);}
  }
  text(ctx,'INSTALAÇÕES E ATIVIDADES',46,477,650,12,'#eef6ed',700);text(ctx,`${state.available} / 6 DISPONÍVEIS`,954,477,290,9,'#b8d0c8',650,'right');
  state.activities.forEach((activity,i)=>{
    const x=46+(i%3)*307,y=491+Math.floor(i/3)*54,w=294;
    panel(ctx,x,y,w,44,10,'#0b2536f2',activity.ready?activity.color+'66':'#b2c6c72b');
    panel(ctx,x+9,y+8,29,28,8,activity.color+'16');icon(ctx,activity.icon,x+23.5,y+22,activity.color);
    text(ctx,activity.name,x+48,y+27,154,12,'#e5f0e9',650);
    const label=activity.ready?'PRONTO':duration(activity.remaining);panel(ctx,x+w-78,y+13,66,19,6,activity.ready?'#9ce7b51c':'#ffffff0b');text(ctx,label,x+w-45,y+26,58,9,activity.ready?'#b2edbd':'#e1d0a6',700,'center');
  });
  panel(ctx,46,605,908,48,11,'#0b2536f5','#b3d5c137');
  text(ctx,`ARMAZÉM · ${state.stock.length} TIPOS DE PRODUTO`,100,623,600,9,'#afc9bf',700);text(ctx,`${amount(state.totalStock)} ITENS`,900,623,200,10,'#dcebc8',700,'right');
  const summary=state.stock.length?state.stock.slice(0,4).map(item=>`${item.name} ${amount(item.quantity)}×`).join('   ·   ')+(state.stock.length>4?`   ·   +${state.stock.length-4} tipos`:''):'Nenhum produto armazenado. Cultive ou produza nas instalações.';
  text(ctx,summary,100,642,800,11,'#e1eee1',550);
  text(ctx,'GAMEVERSE',150,665,160,9,'#b0ccbd',750);text(ctx,'Cultive e produza pelos botões da mensagem',850,665,550,9,'#bdd3c6',500,'right');
  ctx.restore();await drawTrainerBorder(ctx,2000,1400,trainer);return canvas.toBuffer('image/png');
}
