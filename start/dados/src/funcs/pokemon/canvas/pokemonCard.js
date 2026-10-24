/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - GERAÇÃO DE IMAGENS (CANVAS)          ║
 * ║  Cards visuais modernos para Pokémon, perfil e batalha          ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { createCanvas, loadImage, registerFont } from 'canvas';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getSpriteUrl, getOfficialArtUrl, formatPokemonName, TYPE_PT, TYPE_EMOJI, RARITY_EMOJI, NATURE_PT } from '../core/pokeapi.js';
import { getEloDivision } from '../core/elo.js';
import { getSystemSetting, getBiomeImagePath } from '../core/database.js';
import { getEquippedCosmetics } from '../core/cosmetics.js';
import { BIOMES } from '../core/spawn.js';
import { getProfileLikesCount } from '../core/trainer.js';
import { resolveArenaTheme } from './arenaThemes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = join(__dirname, '../../../../../tmp/pokemon_cards');
if (!existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true });

const cosmeticImgCache = new Map();
async function getCosmeticCanvasImage(filePath) {
  if (!filePath) return null;
  if (cosmeticImgCache.has(filePath)) {
    return cosmeticImgCache.get(filePath);
  }
  try {
    const img = await loadImage(filePath);
    cosmeticImgCache.set(filePath, img);
    return img;
  } catch (e) {
    return null;
  }
}

async function drawTrainerBackground(ctx, width, height, trainerOrId) {
  const trainerId = typeof trainerOrId === 'string' ? trainerOrId : trainerOrId?.id;
  if (!trainerId) return;
  try {
    const cosmetics = getEquippedCosmetics(trainerId);
    if (cosmetics?.fundoPath) {
      const bgImg = await getCosmeticCanvasImage(cosmetics.fundoPath);
      if (bgImg) {
        ctx.save();
        ctx.globalAlpha = 0.6; // Opacidade diminuída para 60%
        ctx.drawImage(bgImg, 0, 0, width, height);
        ctx.restore();
      }
    }
  } catch (err) {
    console.error('[Canvas Cosmetics] Erro ao desenhar fundo:', err);
  }
}

async function drawTrainerBorder(ctx, width, height, trainerOrId) {
  const trainerId = typeof trainerOrId === 'string' ? trainerOrId : trainerOrId?.id;
  if (!trainerId) return;
  try {
    const cosmetics = getEquippedCosmetics(trainerId);
    if (cosmetics?.bordaPath) {
      const borderImg = await getCosmeticCanvasImage(cosmetics.bordaPath);
      if (borderImg) {
        ctx.save();
        ctx.globalAlpha = 1.0; // Borda em volta da imagem inteira
        ctx.drawImage(borderImg, 0, 0, width, height);
        ctx.restore();
      }
    }
  } catch (err) {
    console.error('[Canvas Cosmetics] Erro ao desenhar borda:', err);
  }
}

// Cores por tipo
const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC', stellar: '#40B5A5', unknown: '#68A090'
};

// Cores de raridade
const RARITY_COLORS = {
  comum: '#9E9E9E', incomum: '#4CAF50', raro: '#2196F3', epico: '#9C27B0',
  ultra_raro: '#FF9800', lendario: '#FFD700', lendario_raro: '#FFD700', mitico: '#FF4081'
};

/**
 * Carrega uma imagem de URL ou arquivo local com fallback
 */
async function loadImageSafe(url, fallbackColor = '#888888') {
  try {
    if (!url) return null;
    if (typeof url === 'string' && existsSync(url)) {
      return await loadImage(url);
    }
    const { default: fetch } = await import('node-fetch');
    const res = await fetch(url, { timeout: 8000 });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    return await loadImage(buffer);
  } catch (err) {
    return null;
  }
}

/**
 * Gera um card visual de Pokémon capturado
 */
async function generatePokemonCard(pokemon, trainerName = 'Treinador', trainer = null) {
  const trainerId = trainer?.id || pokemon?.owner_id;
  const cosmetics = getEquippedCosmetics(trainerId);
  // A versão torna inválidos os cards do layout legado já presentes no disco.
  const cacheKey = `card_v2_${pokemon.id}_${pokemon.is_shiny ? 'shiny' : 'normal'}_${cosmetics.fundoId || 'nobg'}_${cosmetics.bordaId || 'noborder'}.png`;
  const cachePath = join(CACHE_DIR, cacheKey);

  const width = 480;
  const height = 600;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const primaryType = pokemon.types?.[0] || 'normal';
  const typeColor = TYPE_COLORS[primaryType] || '#888888';
  const rarityColor = RARITY_COLORS[pokemon.rarity] || '#9E9E9E';
  const displayName = formatPokemonName(pokemon.nickname || pokemon.species_name);
  const statValue = key => Number(pokemon[`stat_${key}`] || 0);
  const ivValue = key => Math.max(0, Math.min(31, Number(pokemon[`iv_${key}`] || 0)));
  const totalIV = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'].reduce((sum, key) => sum + ivValue(key), 0);

  // Layout compatível com o card vertical do Pokeplex: leitura de cima para baixo.
  ctx.fillStyle = '#242427';
  ctx.fillRect(0, 0, width, height);
  await drawTrainerBackground(ctx, width, height, trainerId);

  ctx.strokeStyle = rarityColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);
  if (pokemon.is_shiny) {
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 1;
    ctx.strokeRect(9, 9, width - 18, height - 18);
  }

  // Painel de identidade.
  drawRoundRectHelper(ctx, 14, 20, width - 28, 270, 16, '#2B2B2E', null, 0);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`${displayName}${pokemon.is_shiny ? ' ✨' : ''}${pokemon.is_alpha ? ' 🔴' : ''}`, width / 2, 50);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#E5E7EB';
  ctx.font = 'bold 18px Arial';
  ctx.fillText(`Nv. ${pokemon.level || 1}`, 28, 88);
  ctx.font = 'bold 17px Arial';
  ctx.fillText(`ID #${pokemon.species_id || '?'}`, 28, 112);
  ctx.fillStyle = rarityColor;
  ctx.font = '13px Arial';
  ctx.fillText((pokemon.rarity || 'comum').replace('_', ' ').toUpperCase(), 28, 145);

  ctx.fillStyle = '#B7B7BE';
  ctx.font = '13px Arial';
  ctx.fillText('Natureza', 346, 87);
  ctx.fillStyle = '#F4F4F5';
  ctx.font = '13px Arial';
  ctx.fillText(NATURE_PT[pokemon.nature] || pokemon.nature || 'Neutra', 346, 108);
  ctx.fillStyle = '#B7B7BE';
  ctx.font = '13px Arial';
  ctx.fillText('Habilidade', 346, 143);
  ctx.fillStyle = '#F4F4F5';
  ctx.font = '13px Arial';
  ctx.fillText(formatPokemonName(pokemon.ability || 'Nenhuma'), 346, 164);

  // A arte oficial ocupa o centro e mantém o sprite como fallback.
  const artwork = await loadImageSafe(getOfficialArtUrl(pokemon.species_id, pokemon.is_shiny))
    || await loadImageSafe(getSpriteUrl(pokemon.species_id, pokemon.is_shiny));
  if (artwork) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(240, 158, 94, 0, Math.PI * 2);
    ctx.fillStyle = '#3A3A3F';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(artwork, 140, 62, 200, 200);
    ctx.restore();
  }

  const moves = (pokemon.moves || []).slice(0, 4).map(move => formatPokemonName(move.name || move)).join(' | ');
  ctx.fillStyle = '#D1D5DB';
  ctx.font = '12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(`Golpes: ${moves || 'Nenhum golpe cadastrado'}`, 28, 278);

  // Painel de status separado, com leitura idêntica ao cartão moderno do Pokeplex.
  drawRoundRectHelper(ctx, 14, 301, width - 28, 275, 16, '#2B2B2E', null, 0);
  ctx.fillStyle = '#FACC15';
  ctx.font = 'bold 17px Arial';
  ctx.fillText('STATUS', 28, 326);

  const stats = [
    { label: 'HP', key: 'hp', max: 400, color: '#FF5A67' },
    { label: 'ATK', key: 'atk', max: 300, color: '#FF9800' },
    { label: 'DEF', key: 'def', max: 300, color: '#2E9BF0' },
    { label: 'SPA', key: 'spa', max: 300, color: '#AF2CC4' },
    { label: 'SPD', key: 'spd', max: 300, color: '#18C3C8' },
    { label: 'SPE', key: 'spe', max: 300, color: '#55B954' }
  ];
  let statY = 354;
  for (const stat of stats) {
    const value = statValue(stat.key);
    const iv = ivValue(stat.key);
    ctx.fillStyle = '#E5E7EB';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(stat.label, 28, statY);
    ctx.fillStyle = '#35405B';
    ctx.fillRect(74, statY - 12, 317, 10);
    ctx.fillStyle = stat.color;
    ctx.fillRect(74, statY - 12, Math.min(317, Math.max(3, value / stat.max * 317)), 10);
    ctx.fillStyle = '#F4F4F5';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(String(value), 446, statY);
    ctx.fillStyle = '#A9A9B1';
    ctx.font = '10px Arial';
    ctx.fillText(`IV ${iv}/31`, 446, statY + 15);
    statY += 37;
  }

  ctx.fillStyle = '#FDE047';
  ctx.font = 'bold 12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(`IVs totais: ${totalIV}/186`, 28, 568);

  ctx.fillStyle = '#9898A3';
  ctx.font = '10px Arial';
  const genderSymbol = pokemon.gender === 'male' ? '♂' : pokemon.gender === 'female' ? '♀' : '⚲';
  ctx.fillText(`Treinador: ${trainerName}  •  ${genderSymbol}  •  #${String(pokemon.id || '').padStart(4, '0')}`, 28, 588);

  await drawTrainerBorder(ctx, width, height, trainerId);

  const buffer = canvas.toBuffer('image/png');
  writeFileSync(cachePath, buffer);
  return buffer;
}

/**
 * Desenha retângulo estilo vidro para painéis gráficos
 */
function drawGlassRect(ctx, x, y, width, height, fillStyle = 'rgba(15, 23, 42, 0.75)', strokeStyle = '#A855F7', lineWidth = 2, radius = 10) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Gera card visual criativo de progresso geral da Pokédex (!dex sem argumentos)
 */
async function generatePokedexOverviewCard(trainer, caughtCount, totalCount = 1025, genStats = [], leadPokemon = null) {
  const width = 850;
  const height = 520;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background base
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0a0c16');
  gradient.addColorStop(0.5, '#13182e');
  gradient.addColorStop(1, '#1b1432');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Se o treinador tiver fundo equipado, desenha com 60% opacidade
  await drawTrainerBackground(ctx, width, height, trainer);

  const trainerId = trainer?.id;
  const cosmetics = getEquippedCosmetics(trainerId);
  const hasFundo = Boolean(cosmetics?.fundoPath || cosmetics?.fundoId);

  // Auxiliar para texto com contorno preto nítido
  function drawText(text, x, y, font, fillStyle, strokeWidth = 3.5, align = 'left') {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  const percentNum = Math.min(100, Math.max(0, (caughtCount / totalCount) * 100));
  const percentStr = percentNum.toFixed(1);

  // Ranque Pokédex
  let rankTitle = '🌱 Novato Pokédex';
  let rankColor = '#94A3B8';
  if (percentNum >= 95) { rankTitle = '🌟 Mestre Supremo'; rankColor = '#F59E0B'; }
  else if (percentNum >= 75) { rankTitle = '👑 Lenda da Pokédex'; rankColor = '#EC4899'; }
  else if (percentNum >= 50) { rankTitle = '🏆 Mestre Pokédex'; rankColor = '#A855F7'; }
  else if (percentNum >= 30) { rankTitle = '⭐ Especialista Regional'; rankColor = '#3B82F6'; }
  else if (percentNum >= 15) { rankTitle = '🎒 Colecionador Experiente'; rankColor = '#10B981'; }
  else if (percentNum >= 5) { rankTitle = '🔍 Pesquisador Pokémon'; rankColor = '#06B6D4'; }

  // 1. PAINEL DE CABEÇALHO (Top)
  drawGlassRect(ctx, 20, 20, 810, 85, 'rgba(15, 23, 42, 0.75)', '#A855F7', 2);
  drawText('📖 POKÉDEX NACIONAL', 40, 52, 'bold 24px Arial', hasFundo ? '#F3E8FF' : '#A855F7', 4, 'left');
  drawText(`Treinador: ${trainer?.name || 'Treinador'}`, 40, 82, 'bold 15px Arial', '#E2E8F0', 3, 'left');

  // Badge do Ranque no canto superior direito
  drawGlassRect(ctx, 580, 35, 230, 55, 'rgba(30, 41, 59, 0.85)', rankColor, 2);
  drawText(rankTitle, 695, 68, 'bold 15px Arial', rankColor, 3.5, 'center');

  // 2. PAINEL ESQUERDO: GAUGE CIRCULAR E ESTATÍSTICAS
  drawGlassRect(ctx, 20, 115, 390, 385, 'rgba(15, 23, 42, 0.75)', '#A855F7', 2);

  // Desenhar Medidor Circular de Porcentagem
  const centerX = 215;
  const centerY = 240;
  const radius = 80;

  // Círculo de Fundo
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.6)';
  ctx.lineWidth = 16;
  ctx.stroke();

  // Círculo de Progresso Gradiente (Roxo para Ciano)
  if (percentNum > 0) {
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (percentNum / 100) * (Math.PI * 2);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    const gaugeGrad = ctx.createLinearGradient(centerX - radius, centerY, centerX + radius, centerY);
    gaugeGrad.addColorStop(0, '#A855F7');
    gaugeGrad.addColorStop(1, '#06B6D4');
    ctx.strokeStyle = gaugeGrad;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#A855F7';
    ctx.shadowBlur = 15;
    ctx.stroke();
  }
  ctx.restore();

  // Texto dentro do círculo
  drawText(`${percentStr}%`, centerX, centerY + 8, 'bold 36px Arial', '#FFFFFF', 4.5, 'center');
  drawText('CONCLUÍDO', centerX, centerY + 32, 'bold 12px Arial', '#C084FC', 3, 'center');

  // Estatísticas abaixo do círculo
  drawText(`✅ Capturados: ${caughtCount} / ${totalCount}`, centerX, centerY + 105, 'bold 18px Arial', '#F3E8FF', 3.5, 'center');

  // Pokémon Líder ou destaque no fundo da caixa esquerda
  if (leadPokemon) {
    const spriteUrl = getOfficialArtUrl(leadPokemon.species_id, leadPokemon.is_shiny);
    const sprite = await loadImageSafe(spriteUrl);
    if (sprite) {
      ctx.save();
      ctx.shadowColor = '#A855F7';
      ctx.shadowBlur = 12;
      ctx.drawImage(sprite, 40, centerY + 115, 80, 80);
      ctx.restore();
      drawText(`🎮 Líder: ${formatPokemonName(leadPokemon.species_name)}`, 130, centerY + 160, 'bold 14px Arial', '#CBD5E1', 3, 'left');
    }
  }

  // 3. PAINEL DIREITO: PROGRESSO POR GERAÇÃO
  drawGlassRect(ctx, 425, 115, 405, 385, 'rgba(15, 23, 42, 0.75)', '#A855F7', 2);
  drawText('📊 PROGRESSO POR GERAÇÃO', 627, 142, 'bold 16px Arial', '#F3E8FF', 3.5, 'center');

  const genColors = [
    '#EF4444', // Gen 1 Red
    '#F59E0B', // Gen 2 Gold
    '#10B981', // Gen 3 Emerald
    '#3B82F6', // Gen 4 Blue
    '#6366F1', // Gen 5 Indigo
    '#EC4899', // Gen 6 Pink
    '#F97316', // Gen 7 Orange
    '#14B8A6', // Gen 8 Teal
    '#8B5CF6'  // Gen 9 Violet
  ];

  let genY = 175;
  genStats.forEach((g, idx) => {
    const color = genColors[idx % genColors.length];
    
    // Nome da Gen
    drawText(g.name, 445, genY + 11, 'bold 12px Arial', '#E2E8F0', 3, 'left');
    
    // Quantidade e %
    drawText(`${g.count}/${g.total} (${g.pct}%)`, 810, genY + 11, 'bold 12px Arial', color, 3, 'right');

    // Barra de progresso da Gen
    const barX = 445;
    const barY = genY + 18;
    const barWidth = 365;
    const barHeight = 9;

    ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
    ctx.fillRect(barX, barY, barWidth, barHeight);

    const fillW = (g.count / g.total) * barWidth;
    if (fillW > 0) {
      ctx.fillStyle = color;
      ctx.fillRect(barX, barY, fillW, barHeight);
    }

    genY += 36;
  });

  // Borda decorativa do Treinador se equipada
  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card de Pokédex
 */
async function generatePokedexCard(pokeData, speciesData) {
  const width = 520;
  const height = 400;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const types = pokeData.types.map(t => t.type.name);
  const primaryType = types[0] || 'normal';
  const typeColor = TYPE_COLORS[primaryType] || '#888888';

  // Fundo
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0f0f23');
  gradient.addColorStop(1, typeColor + '44');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Borda
  ctx.strokeStyle = typeColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, width - 6, height - 6);

  // Sprite oficial
  const artUrl = getOfficialArtUrl(pokeData.id);
  const sprite = await loadImageSafe(artUrl);
  if (sprite) {
    ctx.shadowColor = typeColor;
    ctx.shadowBlur = 25;
    ctx.drawImage(sprite, 20, 30, 200, 200);
    ctx.shadowBlur = 0;
  }

  // Sprite shiny
  const shinyUrl = getOfficialArtUrl(pokeData.id, true);
  const shinySprite = await loadImageSafe(shinyUrl);
  if (shinySprite) {
    ctx.drawImage(shinySprite, 20, 240, 80, 80);
    ctx.fillStyle = '#FFD700';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Shiny', 60, 330);
  }

  // Nome e número
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(formatPokemonName(pokeData.name), 240, 60);

  ctx.fillStyle = '#888888';
  ctx.font = '16px Arial';
  ctx.fillText(`#${String(pokeData.id).padStart(4, '0')}`, 240, 85);

  // Tipos
  let typeX = 240;
  for (const type of types) {
    const color = TYPE_COLORS[type] || '#888888';
    drawRoundRectHelper(ctx, typeX, 95, 90, 24, 12, color);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${TYPE_EMOJI[type] || ''} ${TYPE_PT[type] || type}`, typeX + 45, 112);
    typeX += 100;
  }

  // Estatísticas base
  ctx.textAlign = 'left';
  const baseStats = pokeData.stats;
  let statY = 140;
  ctx.fillStyle = '#CCCCCC';
  ctx.font = 'bold 14px Arial';
  ctx.fillText('Base Stats:', 240, statY);
  statY += 20;

  for (const stat of baseStats) {
    const statName = stat.stat.name.replace('-', ' ').toUpperCase().substring(0, 6);
    const value = stat.base_stat;
    const maxVal = 255;
    const barWidth = 220;
    const fillWidth = (value / maxVal) * barWidth;

    ctx.fillStyle = '#888888';
    ctx.font = '11px Arial';
    ctx.fillText(statName, 240, statY);

    ctx.fillStyle = '#333333';
    ctx.fillRect(290, statY - 10, barWidth, 10);

    const color = value >= 100 ? '#4CAF50' : value >= 60 ? '#FF9800' : '#F44336';
    ctx.fillStyle = color;
    ctx.fillRect(290, statY - 10, fillWidth, 10);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(value, 520, statY);
    ctx.textAlign = 'left';

    statY += 18;
  }

  // Informações adicionais
  const height_m = ((pokeData.height || 0) / 10).toFixed(1);
  const weight_kg = ((pokeData.weight || 0) / 10).toFixed(1);

  ctx.fillStyle = '#AAAAAA';
  ctx.font = '13px Arial';
  ctx.fillText(`📏 ${height_m}m | ⚖️ ${weight_kg}kg`, 240, statY + 10);

  // Habilidades
  const rawAbilities = Array.isArray(pokeData.abilities) ? pokeData.abilities : [];
  const abilitiesStr = rawAbilities.map(a => {
    if (typeof a === 'string') return formatPokemonName(a);
    const name = a.name || a.ability?.name || 'Desconhecida';
    return `${formatPokemonName(name)}${a.is_hidden ? ' (Oculta)' : ''}`;
  }).join(', ') || 'Nenhuma';
  ctx.fillText(`✨ ${abilitiesStr}`, 20, 350);

  // Lore (flavor text)
  const flavor = speciesData?.flavorText || speciesData?.flavor_text || (speciesData?.flavor_text_entries?.find(f => f.language?.name === 'en' || f.language?.name === 'pt-BR')?.flavor_text);
  if (flavor) {
    ctx.fillStyle = '#888888';
    ctx.font = '11px Arial';
    const text = String(flavor).replace(/[\r\n\f]/g, ' ').substring(0, 110) + '...';
    ctx.fillText(text, 20, 375);
  }

  return canvas.toBuffer('image/png');
}

/**
 * Gera card de perfil do treinador
 */
async function generateTrainerProfile(trainer, pokemonList = []) {
  const width = 500;
  const height = 350;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#1a1a2e');
  gradient.addColorStop(1, '#16213e');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  const trainerId = trainer?.id;
  const cosmetics = getEquippedCosmetics(trainerId);
  const hasFundo = Boolean(cosmetics?.fundoPath || cosmetics?.fundoId);

  // Cores dinâmicas: escritas na cor roxa elegante ao usar qualquer fundo
  const titleColor = hasFundo ? '#F3E8FF' : '#FFFFFF';
  const headerColor = hasFundo ? '#E9D5FF' : '#FFFFFF';
  const levelColor = hasFundo ? '#C084FC' : '#4A90D9';
  const xpBarColor = hasFundo ? '#A855F7' : '#4A90D9';
  const xpTextColor = hasFundo ? '#D8B4FE' : '#888888';
  const labelColor = hasFundo ? '#C084FC' : '#AAAAAA';
  const valueColor = hasFundo ? '#F3E8FF' : '#FFFFFF';
  const pvpColor = hasFundo ? '#D8B4FE' : '#FFD700';

  // Função auxiliar para desenhar texto com contorno preto (borda preta)
  function drawText(text, x, y, fillStyle, strokeWidth = 3, strokeStyle = '#000000') {
    if (hasFundo) {
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
      ctx.strokeText(text, x, y);
      ctx.restore();
    }
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, x, y);
  }

  // Borda dourada para campeão ou padrão
  ctx.strokeStyle = trainer.is_champion ? '#FFD700' : (hasFundo ? '#A855F7' : '#4A90D9');
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, width - 6, height - 6);

  // Avatar
  const avatarPath = trainer.avatar_url || trainer.photo_url;
  let avatarImg = null;
  if (avatarPath && existsSync(avatarPath)) {
    try {
      avatarImg = await loadImage(avatarPath);
    } catch (e) {
      avatarImg = null;
    }
  } else if (avatarPath && (avatarPath.startsWith('http://') || avatarPath.startsWith('https://'))) {
    avatarImg = await loadImageSafe(avatarPath);
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(70, 80, 55, 0, Math.PI * 2);
  ctx.clip();

  if (avatarImg) {
    ctx.drawImage(avatarImg, 15, 25, 110, 110);
  } else {
    ctx.fillStyle = '#2d2d4e';
    ctx.fillRect(15, 25, 110, 110);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🧑', 70, 95);
  }
  ctx.restore();

  // Borda do avatar
  ctx.beginPath();
  ctx.arc(70, 80, 55, 0, Math.PI * 2);
  ctx.strokeStyle = trainer.is_champion ? '#FFD700' : (hasFundo ? '#A855F7' : '#4A90D9');
  ctx.lineWidth = 3;
  ctx.stroke();

  // Nome do treinador
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'left';
  drawText(trainer.name || 'Treinador', 145, 55, headerColor, 4);

  if (trainer.is_champion) {
    ctx.font = 'bold 14px Arial';
    drawText('👑 CAMPEÃO POKÉMON', 145, 78, hasFundo ? '#E9D5FF' : '#FFD700', 3);
  }

  // Level e XP
  ctx.font = 'bold 16px Arial';
  drawText(`Nível ${trainer.level}`, 145, 100, levelColor, 3);

  // Barra de XP
  const xpNeeded = Math.pow(trainer.level, 2) * 50;
  const xpProgress = Math.min(1, trainer.exp / xpNeeded);
  ctx.fillStyle = '#333333';
  ctx.fillRect(145, 108, 200, 10);
  ctx.fillStyle = xpBarColor;
  ctx.fillRect(145, 108, 200 * xpProgress, 10);
  ctx.font = '11px Arial';
  drawText(`${trainer.exp}/${xpNeeded} XP`, 145, 130, xpTextColor, 2.5);

  // Estatísticas
  const likesCount = getProfileLikesCount(trainerId);
  const stats = [
    { label: '🎯 Capturas', value: trainer.total_catches || 0 },
    { label: '✨ Shinies', value: trainer.total_shinies || 0 },
    { label: '⭐ Lendários', value: trainer.total_legendaries || 0 },
    { label: '⚔️ Vitórias', value: trainer.battles_won || 0 },
    { label: '💰 PokéCoins', value: (trainer.pokecoins || 0).toLocaleString() },
    { label: '🏅 Badges', value: (trainer.badges || []).length + '/8' },
    { label: '❤️ Curtidas', value: likesCount || 0 }
  ];

  let statX = 20;
  let statY = 155;
  for (let i = 0; i < stats.length; i++) {
    if (i === 3) { statX = 260; statY = 155; }
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    drawText(stats[i].label, statX, statY, labelColor, 3);
    ctx.font = 'bold 13px Arial';
    drawText(String(stats[i].value), statX, statY + 15, valueColor, 3);
    statY += 32;
  }

  // Pokémon do time
  ctx.font = 'bold 14px Arial';
  ctx.textAlign = 'left';
  drawText('🎮 Time:', 20, 295, labelColor, 3);

  const party = (pokemonList || []).filter(p => p && p.in_party).slice(0, 6);
  let partyX = 80;
  for (const p of party) {
    const spriteUrl = getSpriteUrl(p.species_id, p.is_shiny);
    const sprite = await loadImageSafe(spriteUrl);
    if (sprite) {
      ctx.drawImage(sprite, partyX, 275, 55, 55);
    } else {
      ctx.fillStyle = '#333333';
      ctx.fillRect(partyX, 275, 55, 55);
    }
    partyX += 65;
  }

  // PvP Rating
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'right';
  drawText(`⚔️ PvP Rating: ${trainer.pvp_rating || 1000}`, width - 20, 340, pvpColor, 3);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera imagem de tela de batalha com banner Nick vs Nick
 * Suporta o visual especial de Modo Campeonato quando options.isChampionship é verdadeiro
 */
async function generateBattleScreen(myPokemon, opponentPokemon, weather = 'none', isMyTurn = true, challengerName = '', defenderName = '', options = {}) {
  const width = 600;
  const height = 400;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const isChampionship = Boolean(options.isChampionship);
  const challengerSwitches = options.challengerSwitches ?? 0;
  const defenderSwitches = options.defenderSwitches ?? 0;
  const maxSwitches = options.maxSwitches ?? 2;

  // `arenaTheme`/`battleMode` (Ginásio/Elite Four/Campeão/Ranqueada futura) tomam
  // prioridade sobre o antigo booleano `isChampionship`, que é mantido só para
  // não quebrar as telas de PvP/Campeonato já existentes quando nenhum tema é
  // informado. A arena continua sendo o cenário principal; o HUD só melhora a
  // leitura, nunca substitui o fundo.
  const arenaTheme = options.arenaTheme ? resolveArenaTheme(options.arenaTheme) : null;
  const palette = arenaTheme
    ? arenaTheme.palette
    : (isChampionship
      ? { edge: '#c084fc', accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.30)', top: '#241138', bottom: '#0d1020' }
      : { edge: '#4ade80', accent: '#f8d65d', glow: 'rgba(74, 222, 128, 0.20)', top: '#1e2536', bottom: '#101827' });
  const bgFilename = arenaTheme ? arenaTheme.backgroundFile : (isChampionship ? 'arenacampeonato.png' : 'arena.png');
  const midiasBiomeDir = join(process.cwd(), 'dados', 'midias', 'pokemon', 'biomapokemon');
  const arenaCandidates = [
    join(midiasBiomeDir, bgFilename),
    join(__dirname, '../../../../../biomapokemon', bgFilename),
    // Fallback final: se o asset específico do tema ainda não existir (ex.: antes
    // de publicar no R2), tenta a arena clássica antes de cair no gradiente puro.
    join(midiasBiomeDir, 'arena.png')
  ];
  let arenaImg = null;
  for (const arenaPath of arenaCandidates) {
    if (!arenaImg && existsSync(arenaPath)) {
      try { arenaImg = await loadImage(arenaPath); } catch (error) { /* fallback abaixo */ }
    }
  }

  if (arenaImg) {
    ctx.drawImage(arenaImg, 0, 0, width, height);
  } else {
    const arenaFallback = ctx.createLinearGradient(0, 0, width, height);
    arenaFallback.addColorStop(0, palette.top);
    arenaFallback.addColorStop(0.56, '#171c2b');
    arenaFallback.addColorStop(1, palette.bottom);
    ctx.fillStyle = arenaFallback;
    ctx.fillRect(0, 0, width, height);
  }

  // Vinheta leve: conserva a arena e cria contraste para os nomes e barras.
  const vignette = ctx.createLinearGradient(0, 0, 0, height);
  vignette.addColorStop(0, 'rgba(5, 9, 18, 0.46)');
  vignette.addColorStop(0.35, 'rgba(5, 9, 18, 0.04)');
  vignette.addColorStop(1, 'rgba(5, 9, 18, 0.38)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  drawRoundRectHelper(ctx, 7, 7, width - 14, height - 14, 16, null, palette.edge, 3);

  // Banner Superior: Nick VS Nick + Banner de Campeonato
  if (challengerName || defenderName || isChampionship) {
    const p1 = (challengerName || 'Treinador 1').toUpperCase();
    const p2 = (defenderName || (opponentPokemon.is_wild ? `${formatPokemonName(opponentPokemon.species_name)} (Selvagem)` : 'Oponente')).toUpperCase();
    
    ctx.save();
    if (isChampionship) {
      // Banner Duplo Roxo
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#A855F7';
      drawRoundRectHelper(ctx, width / 2 - 230, 6, 460, 38, 10, 'rgba(40, 10, 65, 0.95)', '#A855F7', 2);

      // Fundo Roxo destacado para a escrita MODO CAMPEONATO POKÉMON
      drawRoundRectHelper(ctx, width / 2 - 145, 8, 290, 16, 6, '#7E22CE', '#C084FC', 1.5);

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🏆 MODO CAMPEONATO POKÉMON 🏆`, width / 2, 20);

      ctx.fillStyle = '#E0AAFF';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(`⚔️  ${p1}   VS   ${p2}  ⚔️`, width / 2, 37);
    } else {
      const vsText = `⚔️  ${p1}   VS   ${p2}  ⚔️`;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#FFD700';

      ctx.beginPath();
      drawRoundRectHelper(ctx, width / 2 - 210, 8, 420, 30, 8, 'rgba(15, 23, 42, 0.85)', '#FFD700', 1.5);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(vsText, width / 2, 28);
    }
    ctx.restore();
  }

  // Plataformas em camadas deixam os sprites legíveis sem reproduzir a arena legada.
  const drawPlatform = (x, y, radiusX, radiusY, active) => {
    ctx.save();
    ctx.shadowBlur = active ? 22 : 8;
    ctx.shadowColor = active ? palette.accent : 'rgba(0, 0, 0, 0.7)';
    ctx.fillStyle = active ? 'rgba(40, 54, 83, 0.92)' : 'rgba(26, 35, 55, 0.92)';
    ctx.strokeStyle = active ? palette.accent : 'rgba(184, 196, 220, 0.45)';
    ctx.lineWidth = active ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.ellipse(x, y - 5, radiusX * 0.70, radiusY * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawPlatform(450, 200, 92, 24, !isMyTurn);
  drawPlatform(150, 320, 112, 30, isMyTurn);

  // Sprites
  const mySprite = await loadImageSafe(getSpriteUrl(myPokemon.species_id, myPokemon.is_shiny));
  const oppSprite = await loadImageSafe(getSpriteUrl(opponentPokemon.species_id, opponentPokemon.is_shiny));

  if (mySprite) ctx.drawImage(mySprite, 50, 180, 200, 200);
  if (oppSprite) ctx.drawImage(oppSprite, 370, 80, 160, 160);

  // HP Bar - Meu Pokémon
  drawHPBar(ctx, 30, isChampionship ? 320 : 330, 250, myPokemon.species_name, myPokemon.current_hp, myPokemon.stat_hp, myPokemon.level, false, isChampionship);

  // HP Bar - Oponente
  drawHPBar(ctx, 320, isChampionship ? 45 : 35, 250, opponentPokemon.species_name, opponentPokemon.current_hp, opponentPokemon.stat_hp, opponentPokemon.level, true, isChampionship);

  // Exibir Badges de Trocas se for campeonato
  if (isChampionship) {
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.font = 'bold 11px Arial';
    
    // Trocas P1
    drawRoundRectHelper(ctx, 30, 380, 140, 16, 4, 'rgba(15, 5, 25, 0.85)', '#A855F7', 1);
    ctx.fillStyle = '#E0AAFF';
    ctx.textAlign = 'center';
    ctx.fillText(`🔄 Trocas: ${challengerSwitches}/${maxSwitches}`, 100, 392);

    // Trocas P2
    drawRoundRectHelper(ctx, 430, 10, 140, 16, 4, 'rgba(15, 5, 25, 0.85)', '#A855F7', 1);
    ctx.fillStyle = '#E0AAFF';
    ctx.textAlign = 'center';
    ctx.fillText(`🔄 Trocas: ${defenderSwitches}/${maxSwitches}`, 500, 22);
  }

  // Contador de sobreviventes (Ginásio/Elite Four/Campeão/Ranqueada com equipe
  // completa). Só aparece quando `teamCounts` é informado; não afeta PvP 1x1.
  if (options.teamCounts) {
    const { playerAlive, playerTotal, npcAlive, npcTotal } = options.teamCounts;
    ctx.save();
    ctx.font = 'bold 11px Arial';
    drawRoundRectHelper(ctx, 30, 355, 110, 18, 5, 'rgba(10, 14, 24, 0.82)', palette.accent, 1);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(`🧬 Vivos: ${playerAlive}/${playerTotal}`, 85, 368);

    drawRoundRectHelper(ctx, 460, 245, 110, 18, 5, 'rgba(10, 14, 24, 0.82)', palette.accent, 1);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`🧬 Vivos: ${npcAlive}/${npcTotal}`, 515, 258);
    ctx.restore();
  }

  // Indicador de Turno
  ctx.save();
  const turnOwner = isMyTurn ? myPokemon.species_name : opponentPokemon.species_name;
  const turnTitle = isChampionship ? `👑 TURNO DE ${formatPokemonName(turnOwner).toUpperCase()} 👑` : `✨ TURNO DE ${formatPokemonName(turnOwner).toUpperCase()} ✨`;

  if (isChampionship) {
    drawRoundRectHelper(ctx, width / 2 - 160, height - 26, 320, 22, 6, 'rgba(126, 34, 206, 0.92)', '#C084FC', 1.5);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(turnTitle, width / 2, height - 10);
  } else {
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 10;
    ctx.fillText(turnTitle, width / 2, height - 15);
  }
  ctx.restore();

  // Clima
  if (weather !== 'none') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`☁️ Clima: ${weather.toUpperCase()}`, 20, 25);
  }

  return canvas.toBuffer('image/jpeg');
}

/**
 * Desenha uma barra de HP
 */
function drawHPBar(ctx, x, y, width, name, currentHp, maxHp, level, isOpponent, isChampionship = false) {
  const hpPercent = Math.max(0, currentHp / maxHp);
  const hpColor = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FF9800' : '#F44336';

  // Fundo do card (Com borda roxa se for campeonato)
  const bgFill = isChampionship ? 'rgba(20, 8, 30, 0.85)' : 'rgba(0,0,0,0.7)';
  const strokeColor = isChampionship ? '#A855F7' : null;
  drawRoundRectHelper(ctx, x, y, width, 60, 8, bgFill, strokeColor, isChampionship ? 1.5 : 0);

  // Nome e nível
  ctx.fillStyle = isChampionship ? '#E0AAFF' : '#FFFFFF';
  ctx.font = 'bold 14px Arial';
  ctx.textAlign = isOpponent ? 'right' : 'left';
  const prefixIcon = isChampionship ? '👑 ' : '';
  ctx.fillText(`${prefixIcon}${formatPokemonName(name)}`, isOpponent ? x + width - 5 : x + 5, y + 18);

  ctx.fillStyle = '#CCCCCC';
  ctx.font = '12px Arial';
  ctx.fillText(`Nv.${level}`, isOpponent ? x + width - 5 : x + 5, y + 32);

  // Barra de HP
  ctx.fillStyle = '#222222';
  ctx.fillRect(x + 5, y + 38, width - 10, 10);
  ctx.fillStyle = hpColor;
  ctx.fillRect(x + 5, y + 38, (width - 10) * hpPercent, 10);

  if (isChampionship) {
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 5, y + 38, width - 10, 10);
  }

  // HP texto
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '11px Arial';
  ctx.textAlign = 'right';
  ctx.fillText(`${currentHp}/${maxHp}`, x + width - 5, y + 58);
}

function drawRoundRectHelper(ctx, x, y, width, height, radius, fillStyle, strokeStyle, lineWidth) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth || 1;
    ctx.stroke();
  }
}

/**
 * Gera um card visual elegante com a tabela do Ranking Global
 */
async function generateGlobalRankingCard(trainers = [], titleText = 'RANKING GLOBAL ELO', fieldName = 'elo') {
  const width = 680;
  const height = 540;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo com gradiente elegante estilo Dark Gaming
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0b0c1b');
  gradient.addColorStop(0.5, '#161936');
  gradient.addColorStop(1, '#090a16');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Moldura externa elegante com gradiente dourado
  const borderGradient = ctx.createLinearGradient(0, 0, width, height);
  borderGradient.addColorStop(0, '#FFD700');
  borderGradient.addColorStop(0.5, '#4A90D9');
  borderGradient.addColorStop(1, '#FFD700');
  ctx.strokeStyle = borderGradient;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);

  // Brilho interior
  ctx.strokeStyle = 'rgba(255, 215, 0, 0.15)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  // Banner Header
  const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
  headerGrad.addColorStop(0, 'rgba(255, 215, 0, 0.1)');
  headerGrad.addColorStop(0.5, 'rgba(255, 215, 0, 0.4)');
  headerGrad.addColorStop(1, 'rgba(255, 215, 0, 0.1)');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(15, 15, width - 30, 55);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#FFD700';
  ctx.shadowBlur = 10;
  ctx.fillText(`🏆 ${titleText.toUpperCase()} 🏆`, width / 2, 48);
  ctx.shadowBlur = 0;

  // Linha divisória abaixo do header
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 75);
  ctx.lineTo(width - 30, 75);
  ctx.stroke();

  // Lista dos TOP 10
  const topList = trainers.slice(0, 10);
  let rowY = 90;
  const rowHeight = 38;
  const spacing = 5;

  const medalColors = [
    { fill: '#FFD700', text: '#000000', label: '1º' },
    { fill: '#C0C0C0', text: '#000000', label: '2º' },
    { fill: '#CD7F32', text: '#FFFFFF', label: '3º' }
  ];

  for (let i = 0; i < topList.length; i++) {
    const t = topList[i];
    const elo = t.elo || 1000;
    const div = getEloDivision ? getEloDivision(elo) : { name: 'Bronze', emoji: '🥉' };
    const rawName = t.name || t.id?.split('@')[0] || 'Treinador';
    const trainerName = rawName.length > 18 ? rawName.substring(0, 16) + '..' : rawName;
    const level = t.level || 1;
    const coins = (t.pokecoins || 0).toLocaleString();

    // Background da linha
    const isTop3 = i < 3;
    const rowBg = isTop3 ? 'rgba(255, 215, 0, 0.09)' : 'rgba(255, 255, 255, 0.03)';
    drawRoundRectHelper(ctx, 20, rowY, width - 40, rowHeight, 6, rowBg, 'rgba(255, 255, 255, 0.1)', 1);

    // Badge de Posição
    const medal = medalColors[i] || { fill: '#232742', text: '#A0A5D0', label: `${i + 1}º` };
    drawRoundRectHelper(ctx, 25, rowY + 4, 38, rowHeight - 8, 4, medal.fill);

    ctx.fillStyle = medal.text;
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(medal.label, 44, rowY + 23);

    // Avatar do Treinador ao lado do nick
    const avatarPath = t.avatar_url || t.photo_url;
    let avatarImg = null;
    if (avatarPath && existsSync(avatarPath)) {
      try { avatarImg = await loadImage(avatarPath); } catch (e) { avatarImg = null; }
    } else if (avatarPath && (avatarPath.startsWith('http://') || avatarPath.startsWith('https://'))) {
      avatarImg = await loadImageSafe(avatarPath);
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(82, rowY + 19, 13, 0, Math.PI * 2);
    ctx.clip();
    if (avatarImg) {
      ctx.drawImage(avatarImg, 69, rowY + 6, 26, 26);
    } else {
      ctx.fillStyle = '#2d2d4e';
      ctx.fillRect(69, rowY + 6, 26, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(trainerName.substring(0, 1).toUpperCase(), 82, rowY + 23);
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(82, rowY + 19, 13, 0, Math.PI * 2);
    ctx.strokeStyle = isTop3 ? '#FFD700' : '#4A90D9';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Divisão Emoji + Nome do Treinador (deslocado para a direita do avatar)
    ctx.fillStyle = isTop3 ? '#FFFFFF' : '#E0E0E0';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`${div.emoji} ${trainerName}`, 104, rowY + 24);

    // Nível do Treinador Badge
    ctx.fillStyle = '#4A90D9';
    ctx.font = 'bold 12px Arial';
    ctx.fillText(`Nv. ${level}`, 310, rowY + 24);

    // ELO Division & Points
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 13px Arial';
    ctx.fillText(`ELO: ${elo} (${div.name})`, 385, rowY + 24);

    // Stat extra à direita
    ctx.fillStyle = '#FFCA28';
    ctx.font = '13px Arial';
    ctx.textAlign = 'right';
    const valText = fieldName === 'total_catches' ? `🎯 ${t.total_catches || 0} caps` :
                    fieldName === 'battles_won' ? `⚔️ ${t.battles_won || 0} vits` :
                    fieldName === 'total_shinies' ? `✨ ${t.total_shinies || 0} shinies` :
                    `💰 ${coins}`;
    ctx.fillText(valText, width - 35, rowY + 24);

    rowY += rowHeight + spacing;
  }

  // Footer do Card
  ctx.fillStyle = '#888888';
  ctx.font = '11px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🎮 Pokémon MMORPG • Liga Ranqueada Global • Atualizado em Tempo Real', width / 2, height - 12);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card visual do time do treinador (6 slots com os pokémon do time)
 */
async function generateTeamCard(trainer, party = []) {
  const width = 660;
  const height = 440;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo com gradiente elegante estilo Dark Gaming
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0c1022');
  gradient.addColorStop(0.5, '#182245');
  gradient.addColorStop(1, '#0b0e1d');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  // Moldura externa azul/dourada
  ctx.strokeStyle = '#4A90D9';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);

  // Header Banner
  const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
  headerGrad.addColorStop(0, 'rgba(74, 144, 217, 0.1)');
  headerGrad.addColorStop(0.5, 'rgba(74, 144, 217, 0.35)');
  headerGrad.addColorStop(1, 'rgba(74, 144, 217, 0.1)');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(15, 12, width - 30, 48);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#4A90D9';
  ctx.shadowBlur = 10;
  const rawTrainerName = trainer.name || trainer.id?.split('@')[0] || 'Treinador';
  ctx.fillText(`⚡ TIME POKÉMON DE ${rawTrainerName.toUpperCase()} (${party.length}/6) ⚡`, width / 2, 43);
  ctx.shadowBlur = 0;

  ctx.strokeStyle = '#4A90D9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 64);
  ctx.lineTo(width - 30, 64);
  ctx.stroke();

  // Grid de 6 slots (2 linhas, 3 colunas)
  const cardW = 194;
  const cardH = 165;
  const startX = 25;
  const startY = 78;
  const gapX = 14;
  const gapY = 14;

  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    const p = party[i];
    if (p) {
      const primaryType = p.types?.[0] || 'normal';
      const typeColor = TYPE_COLORS[primaryType] || '#888888';
      const rarityColor = RARITY_COLORS[p.rarity] || '#9E9E9E';

      // Card do Pokémon
      drawRoundRectHelper(ctx, x, y, cardW, cardH, 8, 'rgba(20, 26, 50, 0.9)', typeColor + 'aa', 2);

      // Badge Slot / Líder
      const slotBadge = i === 0 ? '👑 LÍDER' : `SLOT ${i + 1}`;
      const badgeBg = i === 0 ? '#FFD700' : '#334155';
      const badgeTxt = i === 0 ? '#000000' : '#FFFFFF';
      drawRoundRectHelper(ctx, x + 8, y + 8, 65, 18, 4, badgeBg);
      ctx.fillStyle = badgeTxt;
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(slotBadge, x + 40, y + 21);

      // ID
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(`#${p.id}`, x + cardW - 8, y + 21);

      // Sprite do Pokémon
      const spriteUrl = getSpriteUrl(p.species_id, p.is_shiny);
      const sprite = await loadImageSafe(spriteUrl);
      if (sprite) {
        ctx.drawImage(sprite, x + 8, y + 30, 75, 75);
      } else {
        ctx.fillStyle = '#333333';
        ctx.fillRect(x + 8, y + 30, 75, 75);
      }

      // Nome do Pokémon
      const pName = formatPokemonName(p.species_name);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`${pName}${p.is_shiny ? ' ✨' : ''}${p.is_alpha ? ' 🔴' : ''}`, x + 88, y + 45);

      // Nível e Raridade
      ctx.fillStyle = rarityColor;
      ctx.font = 'bold 11px Arial';
      ctx.fillText(`Nv.${p.level}`, x + 88, y + 63);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px Arial';
      ctx.fillText(`${RARITY_EMOJI[p.rarity] || '⚪'} ${p.rarity || 'comum'}`, x + 88, y + 78);

      // Barra de HP
      const hpPercent = Math.max(0, p.current_hp / p.stat_hp);
      const hpColor = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FF9800' : '#F44336';
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x + 10, y + 112, cardW - 20, 8);
      ctx.fillStyle = hpColor;
      ctx.fillRect(x + 10, y + 112, (cardW - 20) * hpPercent, 8);

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '10px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`HP: ${p.current_hp}/${p.stat_hp}`, x + 10, y + 134);

      // Nature & Ability
      ctx.fillStyle = '#94A3B8';
      ctx.font = '9px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(`${p.nature || 'neutro'}`, x + cardW - 10, y + 134);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '9px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`Hab: ${p.ability || 'Normal'}`, x + 10, y + 152);
    } else {
      // Slot Vazio
      drawRoundRectHelper(ctx, x, y, cardW, cardH, 8, 'rgba(15, 20, 35, 0.5)', 'rgba(255, 255, 255, 0.1)', 1);
      ctx.fillStyle = '#475569';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🔒 Slot ${i + 1} Vazio`, x + cardW / 2, y + cardH / 2);
    }
  }

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '11px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🎮 Pokémon MMORPG • Gerencie seu time com !pk lider ou !pk guardar', width / 2, height - 12);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card visual do Box do treinador (grid de Pokémon armazenados)
 */
async function generateBoxCard(trainer, boxList = [], page = 1, totalPages = 1, search = '') {
  // Mesmo grid arejado usado no Pokeplex: 15 Pokémon legíveis por página.
  const width = 1080;
  const height = 820;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo com gradiente azul cyan dark
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#192E4A');
  gradient.addColorStop(1, '#0A111E');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  // Moldura externa cyan
  ctx.strokeStyle = '#00BCD4';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'left';
  const rawTrainerName = trainer.name || trainer.id?.split('@')[0] || 'Treinador';
  const searchText = String(search || '').trim();
  ctx.fillText('POKÉMON BOX', 30, 58);
  ctx.fillStyle = '#A8C4ED';
  ctx.font = '16px Arial';
  ctx.fillText(`${rawTrainerName} • Página ${page}/${totalPages} • ${boxList.length} nesta página`, 30, 88);

  if (searchText) {
    ctx.fillStyle = '#A5F3FC';
    ctx.font = '16px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Busca: ${searchText}`, 30, 118);
  }

  // Grid 3 × 5. Cada slot oferece contexto suficiente para decisão rápida.
  const cardW = 196;
  const cardH = 206;
  const startX = 20;
  const startY = searchText ? 150 : 135;
  const gapX = 14;
  const gapY = 14;

  for (let i = 0; i < 15; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    const p = boxList[i];
    if (p) {
      const primaryType = p.types?.[0] || 'normal';
      const typeColor = TYPE_COLORS[primaryType] || '#888888';
      const rarityColor = RARITY_COLORS[p.rarity] || '#9E9E9E';

      drawRoundRectHelper(ctx, x, y, cardW, cardH, 12, '#202C44', rarityColor, 3);

      // Sprite do Pokémon
      const spriteUrl = getSpriteUrl(p.species_id, p.is_shiny);
      const sprite = await loadImageSafe(spriteUrl);
      if (sprite) {
        ctx.drawImage(sprite, x + 48, y + 18, 100, 100);
      } else {
        ctx.fillStyle = '#333333';
        ctx.fillRect(x + 48, y + 18, 100, 100);
      }

      // ID e nome nunca se cruzam: ocupam faixas próprias.
      ctx.fillStyle = rarityColor;
      ctx.font = '15px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(`#${p.id}`, x + cardW - 10, y + 22);

      const pName = formatPokemonName(p.species_name);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 19px Arial';
      ctx.textAlign = 'left';
      const shortName = pName.length > 17 ? `${pName.slice(0, 15)}…` : pName;
      ctx.fillText(`${shortName}${p.is_shiny ? ' ✨' : ''}`, x + 10, y + 142);
      ctx.fillStyle = '#BAD0ED';
      ctx.font = '16px Arial';
      ctx.fillText(`Nv.${p.level || 1}${p.is_favorite ? ' • FAVORITO' : ''}`, x + 10, y + 168);
      ctx.fillStyle = rarityColor;
      ctx.font = '14px Arial';
      ctx.fillText((p.rarity || 'comum').replace('_', ' ').toUpperCase(), x + 10, y + 189);

      const hpPercent = Math.max(0, Math.min(1, Number(p.current_hp || 0) / Math.max(1, Number(p.stat_hp || 0))));
      const hpColor = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FF9800' : '#F44336';
      ctx.fillStyle = '#101727';
      ctx.fillRect(x + 10, y + 194, cardW - 20, 5);
      ctx.fillStyle = hpColor;
      if (hpPercent) ctx.fillRect(x + 10, y + 194, (cardW - 20) * hpPercent, 5);
    } else {
      drawRoundRectHelper(ctx, x, y, cardW, cardH, 12, '#142039', '#304865', 2);
      ctx.fillStyle = '#B2BED0';
      ctx.font = '15px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`Slot ${i + 1} vazio`, x + (cardW / 2), y + (cardH / 2));
    }
  }

  ctx.fillStyle = '#C3CEE0';
  ctx.font = '14px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Gerencie seu time com !pk equipar <id> ou !pk guardar <id>', width / 2, height - 18);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card visual ilustrado da Fazenda Pokémon (PKFazenda)
 */
async function generateFarmCard(trainer, farm) {
  const width = 700;
  const height = 480;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const now = Date.now();

  // Fundo tom verde rural escuro
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#13351d');
  gradient.addColorStop(0.5, '#1e4d2b');
  gradient.addColorStop(1, '#0e2414');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  // Moldura verde/dourada
  ctx.strokeStyle = '#4CAF50';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);

  ctx.strokeStyle = '#81C784';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  // Header Banner
  const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
  headerGrad.addColorStop(0, 'rgba(76, 175, 80, 0.1)');
  headerGrad.addColorStop(0.5, 'rgba(76, 175, 80, 0.35)');
  headerGrad.addColorStop(1, 'rgba(76, 175, 80, 0.1)');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(15, 12, width - 30, 48);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#4CAF50';
  ctx.shadowBlur = 10;
  const rawTrainerName = trainer?.name || trainer?.id?.split('@')[0] || 'Treinador';
  ctx.fillText(`👨‍🌾 FAZENDA POKÉMON • NÍVEL ${farm.level || 1} (${rawTrainerName.toUpperCase()}) 👨‍🌾`, width / 2, 43);
  ctx.shadowBlur = 0;

  ctx.strokeStyle = '#4CAF50';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 64);
  ctx.lineTo(width - 30, 64);
  ctx.stroke();

  // Seção 1: Grid de Canteiros (2 linhas x 5 colunas = até 10 terrenos)
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(`🌾 CANTEIROS DE CULTIVO (${farm.plots.length} Terrenos):`, 25, 84);

  const cardW = 124;
  const cardH = 80;
  const startX = 22;
  const startY = 94;
  const gapX = 10;
  const gapY = 10;

  for (let i = 0; i < 10; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    const plot = farm.plots[i];
    if (plot) {
      if (!plot.crop) {
        // Canteiro Vazio
        drawRoundRectHelper(ctx, x, y, cardW, cardH, 6, 'rgba(60, 40, 20, 0.7)', '#8D6E63', 1.5);
        ctx.fillStyle = '#D7CCC8';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`[#${i + 1}] 🟫 VAZIO`, x + cardW / 2, y + cardH / 2 - 4);
        ctx.fillStyle = '#A1887F';
        ctx.font = '9px Arial';
        ctx.fillText('Pronto p/ plantar', x + cardW / 2, y + cardH / 2 + 12);
      } else {
        const isReady = now >= plot.readyAt;
        const bg = isReady ? 'rgba(46, 125, 50, 0.85)' : 'rgba(27, 94, 32, 0.7)';
        const border = isReady ? '#81C784' : '#4CAF50';
        drawRoundRectHelper(ctx, x, y, cardW, cardH, 6, bg, border, 1.5);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        const cropName = plot.crop.replace('_', ' ').toUpperCase();
        const shortName = cropName.length > 10 ? cropName.substring(0, 9) + '.' : cropName;
        ctx.fillText(`[#${i + 1}] ${shortName}`, x + cardW / 2, y + 24);

        if (isReady) {
          ctx.fillStyle = '#FFD700';
          ctx.font = 'bold 10px Arial';
          ctx.fillText('✅ PRONTO!', x + cardW / 2, y + 50);
        } else {
          const mins = Math.ceil((plot.readyAt - now) / 60000);
          ctx.fillStyle = '#E8F5E9';
          ctx.font = '10px Arial';
          ctx.fillText(`⏳ ${mins}m rest.`, x + cardW / 2, y + 50);
        }
      }
    } else {
      // Terreno Bloqueado
      drawRoundRectHelper(ctx, x, y, cardW, cardH, 6, 'rgba(20, 30, 20, 0.4)', 'rgba(255, 255, 255, 0.1)', 1);
      ctx.fillStyle = '#666666';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🔒 Bloqueado`, x + cardW / 2, y + cardH / 2);
    }
  }

  // Seção 2: Instalações e Atividades Especiais
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('🛠️ INSTALAÇÕES & ATIVIDADES:', 25, 290);

  const activities = [
    { key: 'colmeia', name: 'Colmeia', emoji: '🍯', field: 'beehive_last_harvest', cd: 30 },
    { key: 'pescar', name: 'Pescaria', emoji: '🎣', field: 'fishing_last_harvest', cd: 20 },
    { key: 'minerar', name: 'Mineração', emoji: '⛏️', field: 'mining_last_harvest', cd: 25 },
    { key: 'gerador', name: 'Gerador', emoji: '⚡', field: 'generator_last_harvest', cd: 30 },
    { key: 'coletar', name: 'Coletor', emoji: '👻', field: 'spirit_last_harvest', cd: 30 },
    { key: 'pecuaria', name: 'Pecuária', emoji: '🥩', field: 'livestock_last_harvest', cd: 30 }
  ];

  const actW = 200;
  const actH = 42;
  const actStartX = 22;
  const actStartY = 302;
  const actGapX = 14;
  const actGapY = 8;

  for (let i = 0; i < activities.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = actStartX + col * (actW + actGapX);
    const y = actStartY + row * (actH + actGapY);

    const act = activities[i];
    const last = farm[act.field] || 0;
    const elapsed = now - last;
    const totalCdMs = act.cd * 60 * 1000;
    const isReady = elapsed >= totalCdMs;

    const bg = isReady ? 'rgba(56, 142, 60, 0.8)' : 'rgba(33, 33, 33, 0.6)';
    const border = isReady ? '#FFD700' : '#555555';
    drawRoundRectHelper(ctx, x, y, actW, actH, 6, bg, border, 1);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`${act.emoji} ${act.name}`, x + 10, y + 25);

    ctx.textAlign = 'right';
    if (isReady) {
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('✅ PRONTO!', x + actW - 10, y + 25);
    } else {
      const mins = Math.ceil((totalCdMs - elapsed) / 60000);
      ctx.fillStyle = '#AAAAAA';
      ctx.font = '11px Arial';
      ctx.fillText(`⏳ ${mins}m`, x + actW - 10, y + 25);
    }
  }

  // Seção 3: Resumo de Produtos do Inventário
  const invItems = Object.entries(farm.inventory || {}).filter(([_, qty]) => qty > 0);
  ctx.fillStyle = '#E8F5E9';
  ctx.font = '11px Arial';
  ctx.textAlign = 'left';
  const summaryStr = invItems.length > 0
    ? `📦 Estoque da Fazenda: ${invItems.slice(0, 5).map(([k, q]) => `${k.replace('_', ' ')} (${q}x)`).join(' | ')}${invItems.length > 5 ? '...' : ''}`
    : '📦 Estoque da Fazenda: Nenhum produto armazenado.';
  ctx.fillText(summaryStr, 25, 420);

  // Footer
  ctx.fillStyle = '#81C784';
  ctx.font = '11px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🎮 MMORPG Pokémon • Escolha uma atividade ou selecione a ação nos botões abaixo', width / 2, height - 12);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card visual ilustrado do PokéPet com barras de saúde, fome, sede, felicidade e sprite do Pokémon
 */
async function generatePetCard(trainer, pet, pokemon) {
  const width = 650;
  const height = 400;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  if (!pet || !pokemon) {
    // Card Sem Pet Equipado
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#1c1917');
    gradient.addColorStop(1, '#0c0a09');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, width - 8, height - 8);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🐾 NENHUM POKÉPET EQUIPADO', width / 2, 160);

    ctx.fillStyle = '#A8A29E';
    ctx.font = '14px Arial';
    ctx.fillText('Você não tem nenhum companheiro equipado no momento.', width / 2, 200);
    ctx.fillText('💡 Use o menu interativo abaixo para equipar um Pokémon do seu time/box!', width / 2, 230);

    return canvas.toBuffer('image/png');
  }

  // Fallback para tipos do Pokémon
  let pTypes = pokemon.types;
  if (typeof pTypes === 'string') {
    try { pTypes = JSON.parse(pTypes); } catch (e) { pTypes = null; }
  }
  if (!pTypes || !Array.isArray(pTypes) || pTypes.length === 0) {
    try {
      const localData = localPokeApi.getPokemon(pokemon.species_name || pokemon.species_id);
      if (localData?.types) pTypes = localData.types;
    } catch (e) {}
  }
  if (!pTypes || !Array.isArray(pTypes)) pTypes = ['normal'];
  pokemon.types = pTypes;

  // Cor principal por tipo
  const primaryType = pokemon.types[0] || 'normal';
  const typeColor = TYPE_COLORS[primaryType] || '#F59E0B';
  const rarityColor = RARITY_COLORS[pokemon.rarity] || '#9E9E9E';

  // Fundo com gradiente estilizado
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0f172a');
  gradient.addColorStop(0.5, '#1e293b');
  gradient.addColorStop(1, '#020617');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  // Moldura temática da raridade/tipo
  ctx.strokeStyle = typeColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, width - 8, height - 8);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  // Header Banner
  const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
  headerGrad.addColorStop(0, 'rgba(245, 158, 11, 0.1)');
  headerGrad.addColorStop(0.5, typeColor + '55');
  headerGrad.addColorStop(1, 'rgba(245, 158, 11, 0.1)');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(15, 12, width - 30, 48);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = typeColor;
  ctx.shadowBlur = 10;
  const pName = pokemon.nickname || formatPokemonName(pokemon.species_name);
  const trainerName = trainer?.name || trainer?.id?.split('@')[0] || 'Treinador';
  ctx.fillText(`🐾 POKÉPET • ${pName.toUpperCase()} (Nv.${pokemon.level}) 🐾`, width / 2, 43);
  ctx.shadowBlur = 0;

  ctx.strokeStyle = typeColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 64);
  ctx.lineTo(width - 30, 64);
  ctx.stroke();

  // Esquerda: Sprite oficial do Pokémon
  const spriteUrl = getSpriteUrl(pokemon.species_id, pokemon.is_shiny);
  const sprite = await loadImageSafe(spriteUrl);
  if (sprite) {
    ctx.shadowColor = typeColor;
    ctx.shadowBlur = 20;
    ctx.drawImage(sprite, 25, 85, 170, 170);
    ctx.shadowBlur = 0;
  } else {
    ctx.fillStyle = '#334155';
    ctx.fillRect(25, 85, 170, 170);
  }

  // Nome e tipo sob a imagem
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`${pName}${pokemon.is_shiny ? ' ✨' : ''}`, 110, 275);

  ctx.fillStyle = rarityColor;
  ctx.font = '12px Arial';
  ctx.fillText(`Treinador: ${trainerName}`, 110, 295);

  // Direita: Barras de Status Vital (Saúde, Fome, Sede, Felicidade)
  const bars = [
    { label: '❤️ Saúde', val: pet.health, key: 'health' },
    { label: '🍖 Fome', val: pet.hunger, key: 'hunger' },
    { label: '💧 Sede', val: pet.thirst, key: 'thirst' },
    { label: '😊 Felicidade', val: pet.happiness, key: 'happiness' }
  ];

  let barY = 90;
  const barX = 220;
  const barWidth = 395;
  const barHeight = 18;

  for (const b of bars) {
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 13px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`${b.label}: ${b.val}%`, barX, barY);

    // Fundo da barra
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(barX, barY + 6, barWidth, barHeight);

    // Cor do preenchimento
    let fillColor = '#22c55e'; // verde
    if (b.val < 30) fillColor = '#ef4444'; // vermelho
    else if (b.val < 60) fillColor = '#eab308'; // amarelo

    ctx.fillStyle = fillColor;
    ctx.fillRect(barX, barY + 6, (barWidth * (b.val / 100)), barHeight);

    // Moldura da barra
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX, barY + 6, barWidth, barHeight);

    barY += 46;
  }

  // Indicador de XP Passivo
  const isActiveXP = pet.health >= 60;
  const xpStatusColor = isActiveXP ? '#22c55e' : '#ef4444';
  const petXpRate = parseInt(getSystemSetting('pet_xp_rate', 5000)) || 5000;
  const xpStatusTxt = isActiveXP ? `🟢 XP PASSIVO ATIVO (+${petXpRate} XP/h)` : '🔴 XP INATIVO (Saúde < 60%)';

  drawRoundRectHelper(ctx, 220, 275, barWidth, 34, 6, 'rgba(15, 23, 42, 0.8)', xpStatusColor, 1.5);
  ctx.fillStyle = xpStatusColor;
  ctx.font = 'bold 12px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(xpStatusTxt, 220 + (barWidth / 2), 296);

  // Warning Banner de Perma-Death
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 11px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('⚠️ ATENÇÃO: Mantenha a saúde acima de 0%! Se a saúde chegar a 0%, o Pokémon MORRE permanentemente!', width / 2, 345);

  // Footer: XP para Subir de Nível e XP Gerado
  const nextLevelTotalExp = 5 * Math.pow(pokemon.level, 3);
  const currentExp = pokemon.exp || 0;
  const remExp = Math.max(0, nextLevelTotalExp - currentExp);
  const xpLvlTxt = pokemon.level >= 100 
    ? `📈 Nível 100 (MÁXIMO)`
    : `📈 XP Nível: ${currentExp.toLocaleString()}/${nextLevelTotalExp.toLocaleString()} (Faltam ${remExp.toLocaleString()} XP p/ Nv.${pokemon.level + 1})`;

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px Arial';
  ctx.fillText(`${xpLvlTxt} • Total XP Gerado: +${(pet.total_xp_generated || 0).toLocaleString()} XP`, width / 2, 380);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera um card visual elegante do Inventário do Treinador
 */
async function generateInventoryCard(trainer = {}, inventory = {}) {
  const width = 800;
  const height = 540;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo com gradiente elegante (Slate/Indigo Cyberpunk)
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#0f172a');
  bgGrad.addColorStop(0.5, '#1e1b4b');
  bgGrad.addColorStop(1, '#090d16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  await drawTrainerBackground(ctx, width, height, trainer);

  // Efeitos de luz neon / brilhos sutis no fundo
  const glow1 = ctx.createRadialGradient(width - 100, 80, 10, width - 100, 80, 200);
  glow1.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
  glow1.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(100, height - 80, 10, 100, height - 80, 200);
  glow2.addColorStop(0, 'rgba(139, 92, 246, 0.2)');
  glow2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // Moldura principal
  ctx.strokeStyle = '#6366f1';
  ctx.lineWidth = 3;
  ctx.strokeRect(5, 5, width - 10, height - 10);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(9, 9, width - 18, height - 18);

  // Header Banner Superior
  const headerY = 16;
  const headerHeight = 62;
  ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
  ctx.fillRect(16, headerY, width - 32, headerHeight);

  ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(16, headerY, width - 32, headerHeight);

  // Título e Ícone
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('🎒 INVENTÁRIO DO TREINADOR', 32, headerY + 39);

  // Nome do Treinador e Saldo em PokéCoins
  const coinsText = (trainer.pokecoins || 0).toLocaleString();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 15px Arial';
  ctx.textAlign = 'right';
  ctx.fillText(`👤 ${trainer.name || 'Treinador'}   |   💰 ${coinsText} PokéCoins`, width - 32, headerY + 39);
  ctx.textAlign = 'left';

  // Configuração dos Cards de Categorias (3 colunas x 2 linhas)
  const categoryDefs = [
    { key: 'balls', title: '🔴 POKÉBOLAS', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.4)' },
    { key: 'berries', title: '🍓 BERRIES & FRUTAS', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.4)' },
    { key: 'stones', title: '🪨 PEDRAS EVOLUTIVAS', color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', border: 'rgba(234, 179, 8, 0.4)' },
    { key: 'medicine', title: '💊 MEDICINA & CURA', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)' },
    { key: 'special', title: '⭐ ITENS ESPECIAIS', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.4)' },
    { key: 'lootbox', title: '📦 LOOTBOXES', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.4)' }
  ];

  const colWidth = 244;
  const rowHeight = 195;
  const gapX = 16;
  const gapY = 14;
  const startX = 18;
  const startY = 92;

  categoryDefs.forEach((cat, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const boxX = startX + col * (colWidth + gapX);
    const boxY = startY + row * (rowHeight + gapY);

    // Box Container
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.fillRect(boxX, boxY, colWidth, rowHeight);

    ctx.strokeStyle = cat.border;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxX, boxY, colWidth, rowHeight);

    // Header Pill da Categoria
    ctx.fillStyle = cat.bg;
    ctx.fillRect(boxX + 4, boxY + 4, colWidth - 8, 28);

    ctx.strokeStyle = cat.border;
    ctx.lineWidth = 1;
    ctx.strokeRect(boxX + 4, boxY + 4, colWidth - 8, 28);

    ctx.fillStyle = cat.color;
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(cat.title, boxX + 12, boxY + 22);

    // Renderização dos Itens
    const items = inventory[cat.key] || [];
    if (items.length === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = 'italic 12px Arial';
      ctx.fillText('Nenhum item', boxX + 14, boxY + 60);
    } else {
      const maxDisplay = 5;
      const displayItems = items.slice(0, maxDisplay);
      const remainingCount = items.length - maxDisplay;

      displayItems.forEach((item, itemIdx) => {
        const itemY = boxY + 54 + (itemIdx * 26);

        // Pontinho / Bullet colorido
        ctx.fillStyle = cat.color;
        ctx.beginPath();
        ctx.arc(boxX + 14, itemY - 4, 3, 0, Math.PI * 2);
        ctx.fill();

        // Nome do Item (truncado se necessário)
        let name = item.name || item.key;
        if (name.length > 17) name = name.substring(0, 15) + '..';

        ctx.fillStyle = '#f1f5f9';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(name, boxX + 24, itemY);

        // Badge de Quantidade
        const badgeX = boxX + colWidth - 10;
        ctx.textAlign = 'right';

        // Fundo do badge
        const badgeWidth = 42;
        const badgeHeight = 18;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(badgeX - badgeWidth, itemY - 13, badgeWidth, badgeHeight);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.strokeRect(badgeX - badgeWidth, itemY - 13, badgeWidth, badgeHeight);

        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 11px Arial';
        ctx.fillText(`${item.quantity}x`, badgeX - 6, itemY);
        ctx.textAlign = 'left';
      });

      if (remainingCount > 0) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'italic 11px Arial';
        ctx.fillText(`+ ${remainingCount} outro(s)...`, boxX + 24, boxY + 182);
      }
    }
  });

  // Footer / Dica
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('💡 Dica: Use !pk shop para comprar novos itens ou !pk lootbox para abrir caixas de prêmios!', width / 2, height - 14);

  await drawTrainerBorder(ctx, width, height, trainer);

  return canvas.toBuffer('image/png');
}

/**
 * Gera card visual de spawn de Pokémon selvagem com fundo do bioma atual (opacidade 60%)
 */
async function generateSpawnCard(spawn) {
  const width = 500;
  const height = 350;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Fundo base escuro
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0f172a');
  gradient.addColorStop(1, '#1e293b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Fundo do bioma atual do grupo com 60% de opacidade
  const biomeKey = spawn?.biome || 'floresta';
  const biomeImgPath = getBiomeImagePath(biomeKey);
  if (biomeImgPath && existsSync(biomeImgPath)) {
    try {
      const biomeImg = await getCosmeticCanvasImage(biomeImgPath);
      if (biomeImg) {
        ctx.save();
        ctx.globalAlpha = 0.6; // Opacidade de 60% do bioma
        ctx.drawImage(biomeImg, 0, 0, width, height);
        ctx.restore();
      }
    } catch (e) {
      console.error('[Canvas SpawnCard] Erro ao carregar fundo do bioma:', e);
    }
  }

  // Cor da borda por raridade / shiny
  const rarityColors = {
    comum: '#9E9E9E', incomum: '#4CAF50', raro: '#2196F3', epico: '#9C27B0',
    ultra_raro: '#FF9800', lendario: '#FFD700', lendario_raro: '#FFD700', mitico: '#FF4081'
  };
  const borderColor = spawn.isShiny ? '#FFD700' : (rarityColors[spawn.rarity] || '#4A90D9');
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, width - 6, height - 6);

  // Imagem do Pokémon selvagem (Artwork oficial com fallback de sprite)
  const speciesId = spawn.speciesId || spawn.species_id;
  const artUrl = spawn.officialArtUrl || getOfficialArtUrl(speciesId, spawn.isShiny);
  let pokeImg = await loadImageSafe(artUrl);
  if (!pokeImg) {
    const spriteUrl = spawn.spriteUrl || getSpriteUrl(speciesId, spawn.isShiny);
    pokeImg = await loadImageSafe(spriteUrl);
  }

  if (pokeImg) {
    const pSize = 220;
    const pX = (width - pSize) / 2;
    const pY = (height - pSize) / 2 + 5;
    ctx.drawImage(pokeImg, pX, pY, pSize, pSize);
  }

  // Função auxiliar para desenhar texto com contorno preto (3px)
  function drawText(text, x, y, font, fillStyle, strokeWidth = 3, align = 'left') {
    ctx.font = font;
    ctx.textAlign = align;
    ctx.save();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.strokeText(text, x, y);
    ctx.restore();
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, x, y);
  }

  // Título do Spawn
  let title = '🌿 POKÉMON SELVAGEM APARECEU!';
  if (spawn.isShiny) title = '✨ POKÉMON SHINY APARECEU! ✨';
  else if (spawn.isMythical) title = '🌟 POKÉMON MÍTICO APARECEU! 🌟';
  else if (spawn.isLegendary) title = '⭐ POKÉMON LENDÁRIO APARECEU! ⭐';
  else if (spawn.isAlpha) title = '🔴 POKÉMON ALPHA APARECEU! 🔴';

  const titleColor = spawn.isShiny ? '#FDE047' : '#F3E8FF';
  drawText(title, width / 2, 32, 'bold 16px Arial', titleColor, 4, 'center');

  // Nome do Pokémon e Nível
  const rawName = spawn.speciesName || spawn.name || 'Pokémon';
  const nameFormatted = formatPokemonName(rawName);
  drawText(`${nameFormatted} (Niv. ${spawn.level})`, 20, height - 20, 'bold 20px Arial', '#FFFFFF', 4, 'left');

  // Informações do Bioma no Canto Superior Direito
  const biomeData = BIOMES[biomeKey] || { name: biomeKey, emoji: '🌍' };
  drawText(`${biomeData.emoji || '🌍'} ${biomeData.name || biomeKey}`, width - 20, 32, 'bold 14px Arial', '#E2E8F0', 3, 'right');

  // Raridade no Canto Inferior Direito
  const rarityEmoji = RARITY_EMOJI[spawn.rarity] || '⚪';
  const rarityName = (spawn.rarity || 'comum').replace('_', ' ').toUpperCase();
  drawText(`${rarityEmoji} ${rarityName}`, width - 20, height - 20, 'bold 13px Arial', borderColor, 3, 'right');

  return canvas.toBuffer('image/png');
}

export {
  generatePokemonCard, generatePokedexCard, generatePokedexOverviewCard, generateTrainerProfile, generateBattleScreen, generateGlobalRankingCard, generateTeamCard, generateBoxCard, generateFarmCard, generatePetCard, generateInventoryCard, generateSpawnCard,
  TYPE_COLORS, RARITY_COLORS
};


