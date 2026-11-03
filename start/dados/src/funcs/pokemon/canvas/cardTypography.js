const panelColor=[9,28,49],inkCache=new Map();
const luminance=rgb=>rgb.map(c=>{const v=c/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const baseLuminance=luminance(panelColor);

// Clareia somente tintas escuras; mantém a matiz e os destaques claros.
export function readableCardInk(color){
  if(inkCache.has(color))return inkCache.get(color);
  let hex=String(color||'#ffffff').replace(/^#/,'');if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');
  if(!/^[0-9a-f]{6}$/i.test(hex))return color;
  const original=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));let rgb=original;
  for(let step=0;step<=20;step++){
    rgb=original.map(v=>Math.round(v+(255-v)*step/20));
    if((luminance(rgb)+.05)/(baseLuminance+.05)>=7)break;
  }
  const result='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');inkCache.set(color,result);return result;
}
export function readableCardSize(size){return size<=10?12:size<=12?size+2:size;}

// Escreve em pixels físicos: escala a posição, mas mantém a fonte proporcional.
export function drawReadableCardText(ctx,value,x,y,width,size=12,color='#ffffff',weight=600,align='left'){
  const matrix=ctx.getTransform(),sx=Math.hypot(matrix.a,matrix.b),sy=Math.hypot(matrix.c,matrix.d);
  const maxWidth=Math.max(0,width*sx),fontSize=Math.max(1,Math.round(readableCardSize(size)*Math.min(sx,sy)));
  const baselineX=Math.round(matrix.a*x+matrix.c*y+matrix.e),baselineY=Math.round(matrix.b*x+matrix.d*y+matrix.f);
  ctx.save();
  try{
    ctx.setTransform(1,0,0,1,0,0);ctx.antialias='gray';ctx.textDrawingMode='path';ctx.textBaseline='alphabetic';
    ctx.font=`${weight>=600||size<=14?700:400} ${fontSize}px Arial,sans-serif`;
    ctx.fillStyle=readableCardInk(color);ctx.textAlign=align;
    const letters=Array.from(String(value??'').replace(/[\r\n\t]/g,' '));let result=letters.join('');
    if(ctx.measureText(result).width>maxWidth){
      while(letters.length&&ctx.measureText(letters.join('')+'…').width>maxWidth)letters.pop();
      result=ctx.measureText('…').width<=maxWidth?letters.join('')+'…':'';
    }
    if(result)ctx.fillText(result,baselineX,baselineY);return result;
  }finally{ctx.restore();}
}
