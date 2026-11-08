import { createCanvas, loadImage } from 'canvas';
import axios from 'axios';
import { readPerfumeAsset } from './r2Asset.js';

const LOGO = new URL('./assets/gameverse.png', import.meta.url);
const photoCache = new Map();
const palette = {
  citrus: ['Cítrico', '#e6ec69'], musky: ['Almiscarado', '#c1a8f2'],
  amber: ['Âmbar', '#f8ad5b'], woody: ['Amadeirado', '#c8996b'],
  powdery: ['Atalcado', '#e8d3db'], aromatic: ['Aromático', '#69d5bd'],
  'fresh spicy': ['Especiado fresco', '#83e5a1'], 'warm spicy': ['Especiado quente', '#f28471'],
  'soft spicy': ['Especiado suave', '#e7ae91'], sweet: ['Doce', '#ff76bd'],
  fruity: ['Frutado', '#ffad6b'], floral: ['Floral', '#eaa5f3'],
  'white floral': ['Floral branco', '#e8e5f4'], vanilla: ['Baunilha', '#f6e3a0'],
  rose: ['Rosa', '#f68fae'], leather: ['Couro', '#cda88d'], oud: ['Oud', '#bb9980'],
  aquatic: ['Aquático', '#65d9ed'], marine: ['Marinho', '#5ebdff'],
  green: ['Verde', '#93d585'], fresh: ['Fresco', '#8beddf'], smoky: ['Defumado', '#b8b0c9'],
  earthy: ['Terroso', '#c4a980'], balsamic: ['Balsâmico', '#d8a378'],
  lavender: ['Lavanda', '#b8a0f9'], tropical: ['Tropical', '#ffbb72'],
  coconut: ['Coco', '#ebddc3'], coffee: ['Café', '#c5977d'], tobacco: ['Tabaco', '#d5ad78'],
  patchouli: ['Patchouli', '#a3b77e'], ozonic: ['Ozônico', '#86dcea'],
  animalic: ['Animálico', '#dbb3a0'], mossy: ['Musgoso', '#a2bf77'],
  'yellow floral': ['Floral amarelo', '#edd66b'], lactonic: ['Lactônico', '#e8ddcf'],
  cinnamon: ['Canela', '#df9a73'], honey: ['Mel', '#edbc62'],
  almond: ['Amêndoa', '#dfba8d'], nutty: ['Castanhas', '#dbb98a'],
  metallic: ['Metálico', '#b9cad9'], mineral: ['Mineral', '#bfd0da'],
  iris: ['Íris', '#c0b4e7'], violet: ['Violeta', '#b49aea'],
  tuberose: ['Tuberosa', '#eee1cd'], 'salty': ['Salgado', '#a3d0dc'],
  'caramel': ['Caramelo', '#dca875'], 'chocolate': ['Chocolate', '#bc927b'],
  'cacao': ['Cacau', '#c69783'], 'cannabis': ['Cannabis', '#91b984'],
  'cherry': ['Cereja', '#eb839d'], 'rum': ['Rum', '#d5a678'],
  alcohol: ['Alcoólico', '#dbb897'], aldehydic: ['Aldeídico', '#a6dce2'],
  anis: ['Anis', '#bee2ae'], asphault: ['Asfalto', '#adb0c2'],
  beeswax: ['Cera de abelha', '#e4bf73'], bitter: ['Amargo', '#b6b486'],
  'brown scotch tape': ['Fita adesiva', '#c6a475'], camphor: ['Canforado', '#b5dfd7'],
  champagne: ['Champanhe', '#f0d59b'], clay: ['Argila', '#d8bba5'],
  'coca-cola': ['Cola', '#c48d77'], conifer: ['Coníferas', '#80bd99'],
  creamy: ['Cremoso', '#edddbb'], gasoline: ['Gasolina', '#b3c8bf'],
  gourmand: ['Gourmand', '#e9b78e'], herbal: ['Herbal', '#a1d199'],
  'hot iron': ['Ferro quente', '#c4b4ba'], 'industrial glue': ['Cola industrial', '#b4bbc9'],
  oily: ['Oleoso', '#c5c79d'], oriental: ['Oriental', '#d7a174'],
  paper: ['Papel', '#dcd8ca'], plastic: ['Plástico', '#ccd7de'],
  rubber: ['Borracha', '#b0a8bf'], sand: ['Areia', '#ddc79a'],
  savory: ['Salgado / umami', '#d1bd94'], soapy: ['Sabonete', '#b4e1ea'],
  sour: ['Ácido', '#cfe29a'], spicy: ['Especiado', '#e2ac81'],
  terpenic: ['Terpênico', '#abd3a6'], vinyl: ['Vinil', '#b4adc5'],
  vodka: ['Vodca', '#d2e0e8'], whiskey: ['Uísque', '#dbac6c'], wine: ['Vinho', '#d99bad']
};
const noteNames = { bergamot: 'Bergamota', mandarin: 'Mandarina', 'mandarin orange': 'Mandarina',
  'pink pepper': 'Pimenta rosa', pepper: 'Pimenta', lemon: 'Limão', lavender: 'Lavanda',
  musk: 'Almíscar', amber: 'Âmbar', ambergris: 'Âmbar-cinzento', vanilla: 'Baunilha',
  cedar: 'Cedro', sandalwood: 'Sândalo', jasmine: 'Jasmim', rose: 'Rosa',
  'lily-of-the-valley': 'Lírio-do-vale', vetiver: 'Vetiver', patchouli: 'Patchouli',
  pineapple: 'Abacaxi', apple: 'Maçã', pear: 'Pera', mint: 'Hortelã', tonka: 'Fava tonka',
  'tonka bean': 'Fava tonka', 'orange blossom': 'Flor de laranjeira', cinnamon: 'Canela',
  grapefruit: 'Toranja', ambroxan: 'Ambroxan', geranium: 'Gerânio', nutmeg: 'Noz-moscada',
  tobacco: 'Tabaco', ginger: 'Gengibre', cardamom: 'Cardamomo', iris: 'Íris',
  'calabrian bergamot': 'Bergamota da Calábria', 'sichuan pepper': 'Pimenta de Sichuan',
  elemi: 'Elemi', labdanum: 'Ládano',
  leather: 'Couro', 'white musk': 'Almíscar branco', oakmoss: 'Musgo de carvalho' };

function round(ctx, x, y, w, h, r = 20) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function panel(ctx, x, y, w, h, stroke = '#30304e') {
  round(ctx, x, y, w, h); ctx.fillStyle = '#131325'; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke();
}
function label(ctx, text, x, y, size = 24, color = '#f5f4ff', weight = 'normal', maxWidth) {
  ctx.font = `${weight} ${size}px Arial, sans-serif`; ctx.fillStyle = color;
  while (maxWidth && ctx.measureText(text).width > maxWidth && size > 14) {
    size--; ctx.font = `${weight} ${size}px Arial, sans-serif`;
  }
  ctx.fillText(text, x, y, maxWidth);
}
function wrap(ctx, text, x, y, width, size = 23, lines = 3, color = '#dad7ee') {
  ctx.font = `${size}px Arial, sans-serif`;
  const words = text.split(/\s+/); let line = ''; let n = 0;
  for (let i = 0; i < words.length; i++) {
    const next = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(next).width > width && line) {
      if (n === lines - 1) { label(ctx, `${line.replace(/[ ,·]+$/, '')}…`, x, y + n * 31, size, color, 'normal', width); return; }
      label(ctx, line, x, y + n++ * 31, size, color); line = words[i];
    } else line = next;
  }
  if (line) label(ctx, line, x, y + n * 31, size, color, 'normal', width);
}
function contain(ctx, image, x, y, w, h) {
  const scale = Math.min(w / image.width, h / image.height);
  ctx.drawImage(image, x + (w - image.width * scale) / 2, y + (h - image.height * scale) / 2,
    image.width * scale, image.height * scale);
}

export async function downloadPhoto(id) {
  if (!/^\d+$/.test(String(id))) return null;
  const cached = photoCache.get(String(id));
  if (cached && Date.now() - cached.time < 3600000) return cached.buffer;
  try {
    const response = await axios.get(`https://fimgs.net/mdimg/perfume/375x500.${id}.jpg`, {
      responseType: 'arraybuffer', timeout: 12000, maxContentLength: 5 * 1024 * 1024,
      maxRedirects: 0, headers: { 'User-Agent': 'GameVerse-Perfume/1.0', Accept: 'image/*' }
    });
    if (!String(response.headers['content-type']).startsWith('image/')) return null;
    const buffer = Buffer.from(response.data);
    await loadImage(buffer); // Validate before caching; never try to decode an HTML error as a photo.
    if (photoCache.size >= 24) photoCache.delete(photoCache.keys().next().value);
    photoCache.set(String(id), { buffer, time: Date.now() });
    return buffer;
  } catch { return null; }
}

let logoPromise;
export async function renderPerfumeCard(perfume, options = {}) {
  const photo = options.photo === undefined ? await downloadPhoto(perfume.id) : options.photo;
  const canvas = createCanvas(1200, 1120); const ctx = canvas.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 1200, 1120);
  bg.addColorStop(0, '#170b2c'); bg.addColorStop(.5, '#090b1b'); bg.addColorStop(1, '#071c31');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 1120);
  ctx.strokeStyle = '#ffffff06'; ctx.lineWidth = 1;
  for (let x = -1200; x < 1200; x += 52) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 1120, 1120); ctx.stroke(); }
  const neon = ctx.createLinearGradient(0, 0, 1200, 0);
  neon.addColorStop(0, '#ff26c7'); neon.addColorStop(.5, '#8d52ff'); neon.addColorStop(1, '#24dfff');
  ctx.fillStyle = neon; ctx.fillRect(0, 0, 1200, 6);
  label(ctx, 'GAMEVERSE / PERFUMARIA', 48, 65, 19, '#55dff8', 'bold');
  label(ctx, perfume.name, 48, 133, 52, '#ffffff', 'bold', 790);
  label(ctx, perfume.brand, 50, 174, 26, '#c9bfdc', 'normal', 790);
  const gender = { unisex: 'Compartilhável', men: 'Masculino', women: 'Feminino' }[perfume.gender] || 'Perfume';
  label(ctx, `${gender}${perfume.year ? `  /  ${perfume.year}` : ''}`, 50, 210, 19, '#938ba9');
  // Sem logo (R2 indisponível) o card usa o texto; a próxima chamada tenta de novo.
  if (!logoPromise) logoPromise = readPerfumeAsset(LOGO).then(buffer => loadImage(buffer)).catch(() => { logoPromise = undefined; return null; });
  const logo = await logoPromise;
  if (logo) contain(ctx, logo, 875, 26, 280, 184);
  else label(ctx, 'GAMEVERSE', 906, 102, 26, '#49deff', 'bold');

  panel(ctx, 48, 248, 370, 566, '#7b2b93');
  // The original product photo stays intact on a light photographic plate.
  round(ctx, 68, 268, 330, 444, 15); ctx.fillStyle = '#ffffff'; ctx.fill();
  if (photo) {
    try { contain(ctx, await loadImage(photo), 78, 280, 310, 420); }
    catch { label(ctx, 'Foto indisponível', 120, 492, 23, '#696277'); }
  } else label(ctx, 'Foto indisponível', 120, 492, 23, '#696277');
  label(ctx, 'FRAGRÂNCIA EM DESTAQUE', 76, 753, 17, '#ed8cd6', 'bold');
  label(ctx, `CATÁLOGO #${perfume.id}`, 76, 788, 19, '#aba1c1');

  panel(ctx, 442, 248, 710, 566, '#254d73');
  label(ctx, 'PRINCIPAIS ACORDES', 474, 293, 25, '#ffffff', 'bold');
  label(ctx, 'Do mais predominante ao menos predominante', 474, 325, 18, '#a39ab7');
  const accords = (perfume.accords || []).slice(0, 5);
  if (!accords.length) label(ctx, 'Acordes não informados no catálogo', 474, 420, 23, '#aba1c1');
  accords.forEach((accord, index) => {
    const key = String(accord).toLowerCase();
    const [name, color] = palette[key] || [accord, '#92cde9'];
    const y = 356 + index * 80;
    round(ctx, 474, y, 646, 62, 12); ctx.fillStyle = '#232238'; ctx.fill();
    // Rank is all the source provides. Do not label these as percentages or concentration.
    round(ctx, 474, y, 646 * (1 - index * .13), 62, 12);
    const bar = ctx.createLinearGradient(474, y, 1120, y);
    bar.addColorStop(0, color); bar.addColorStop(1, `${color}b0`);
    ctx.fillStyle = bar; ctx.fill();
    label(ctx, name, 495, y + 40, 26, '#131121', 'bold', 480);
    label(ctx, `0${index + 1}`, 1070, y + 39, 21, index ? '#bbb0d0' : '#131121', 'bold');
  });
  label(ctx, 'Barras por posição no catálogo; não são porcentagens.', 474, 794, 17, '#a39ab7');

  const groups = [['SAÍDA', perfume.top, '#ff71d9'], ['CORAÇÃO', perfume.middle, '#af98ff'], ['FUNDO', perfume.base, '#59dcff']];
  groups.forEach(([title, notes, color], i) => {
    const x = 48 + i * 376;
    panel(ctx, x, 840, 352, 180);
    ctx.fillStyle = color; ctx.fillRect(x + 22, 865, 4, 23);
    label(ctx, title, x + 39, 885, 19, color, 'bold');
    const translated = (notes || []).map(note => noteNames[String(note).toLowerCase()] || note);
    wrap(ctx, translated.length ? translated.join(' · ') : 'Não informado', x + 24, 927, 304, 22, 3);
  });
  ctx.fillStyle = neon; ctx.fillRect(48, 1046, 1104, 2);
  label(ctx, 'SEU UNIVERSO, SUA ESSÊNCIA.', 48, 1084, 18, '#d7c6eb', 'bold');
  label(ctx, 'Fonte: catálogo Fragrantica / Kaggle', 763, 1084, 17, '#968ba9');
  return canvas.toBuffer('image/png');
}
