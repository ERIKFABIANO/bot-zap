import {renderFarmCard} from './farmCard.js';
import {renderTeamCard} from './teamCard.js';
import {drawTrainerBackground,drawTrainerBorder,getCosmeticCanvasImage} from './cosmeticLayers.js';
import {rankedProfileState,renderRankProfile} from '../ranked/cards.js';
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
  return renderRankProfile(trainer,rankedProfileState(trainer?.id),pokemonList);
}

// Logo oficial incorporada: a interface não depende de um arquivo extra no deploy.
const BATTLE_LOGO = 'data:image/png;base64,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';
let battleLogoPromise;
const battleArtCache = new Map();
const BATTLE_TYPES = { normal:'#b6b8ca',fire:'#ff9268',water:'#65caff',electric:'#ffe077',grass:'#91de91',ice:'#98e7ed',fighting:'#ed9380',poison:'#ca9aff',ground:'#dcb887',flying:'#b6b7ff',psychic:'#ff9ecb',bug:'#bfdb77',rock:'#cfc19c',ghost:'#b5a0e8',dragon:'#a9a0ff',dark:'#beb1c8',steel:'#b6d5df',fairy:'#f8b5e4' };

function battleNumber(value, fallback = 0) {
  if (value == null || value === '') return fallback;
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function battleHealth(mon) {
  const max = Math.max(1, Math.round(battleNumber(mon.stat_hp, 1)));
  const current = Math.max(0, Math.min(max, Math.round(battleNumber(mon.current_hp))));
  return {max,current,ratio:current/max};
}

function battleLabel(ctx, text, x, y, maxWidth, size, color, weight = 600, align = 'left') {
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`;
  // Recorta por pontos de código e mede antes de desenhar: nomes nunca invadem outro painel.
  const points = Array.from(String(text ?? '').replace(/[\r\n\t]/g, ' '));
  let label = points.join('');
  if (ctx.measureText(label).width > maxWidth) {
    while (points.length && ctx.measureText(points.join('') + '…').width > maxWidth) points.pop();
    label = points.join('') + '…';
  }
  ctx.fillText(label, x, y);
}

function battlePill(ctx, text, x, y, color, width) {
  ctx.font = '600 13px "Segoe UI", Arial, sans-serif';
  const w = width || Math.ceil(ctx.measureText(text).width) + 26;
  drawRoundRectHelper(ctx,x,y,w,27,13,'#101c30',color+'65',1);
  battleLabel(ctx,text,x+w/2,y+18,w-16,13,color,600,'center');
  return w;
}

function battleCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w/img.width,h/img.height);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale);
  ctx.restore();
}

async function battleArtwork(mon) {
  const id = Math.trunc(battleNumber(mon.species_id));
  if (id <= 0) return null;
  const key = `${id}:${Boolean(mon.is_shiny)}`;
  if (battleArtCache.has(key)) return battleArtCache.get(key);
  // Compartilha o carregamento entre renderizações; limite evita crescimento sem fim.
  const pending = (async () => {
    for (const url of [getOfficialArtUrl(id,Boolean(mon.is_shiny)),getSpriteUrl(id,Boolean(mon.is_shiny))]) {
      try {
        if (existsSync(url)) return await loadImage(url);
        const response = await fetch(url,{signal:AbortSignal.timeout(4500)});
        if (response.ok) return await loadImage(Buffer.from(await response.arrayBuffer()));
      } catch { /* Arte indisponível: tenta sprite e depois placeholder local. */ }
    }
    return null;
  })();
  if (battleArtCache.size >= 64) battleArtCache.delete(battleArtCache.keys().next().value);
  battleArtCache.set(key,pending);
  const result = await pending;
  if (!result) battleArtCache.delete(key); // Permite recuperar depois de uma falha de rede.
  return result;
}

/** Tela de batalha Gameverse. Apenas apresentação: não altera objetos nem regras. */
async function generateBattleScreen(myPokemon, opponentPokemon, weather = 'none', isMyTurn = true, challengerName = '', defenderName = '', options = {}) {
  const width=1280,height=800;
  const canvas=createCanvas(width,height),ctx=canvas.getContext('2d');
  const theme=options.arenaTheme ? resolveArenaTheme(options.arenaTheme) : null;
  const championship=Boolean(options.isChampionship);
  const palette=theme?.palette || {top:'#19172f',bottom:'#061423',accent:championship?'#c084fc':'#46ddff'};
  const pink='#ff4fbe',blue='#45d9ff';
  const mode=theme?.label || (championship?'CAMPEONATO POKÉMON':opponentPokemon.is_wild?'ENCONTRO SELVAGEM':'DUELO POKÉMON');
  const trainer1=challengerName || 'Treinador 1';
  const trainer2=defenderName || (opponentPokemon.is_wild?'Pokémon selvagem':'Oponente');
  // O cenário é selecionado pela modalidade, independentemente da paleta do HUD.
  // Campeonato tem prioridade; NPC/ginásio/liga conservam a arena clássica.
  const npcArena = Boolean(options.arenaTheme) || ['npc','gym','elite','champion'].includes(options.battleMode);
  const asset=championship?'arenacampeonato.png':'arena.png';
  const candidates=[];
  if (!championship && !npcArena && options.groupBiome) {
    const biomePath=getBiomeImagePath(options.groupBiome);
    if (biomePath) candidates.push(biomePath);
  }
  // Arquivo ausente ou ilegível: arena conhecida, seguida do gradiente seguro.
  candidates.push(join(process.cwd(),'dados','midias','pokemon','biomapokemon',asset),join(process.cwd(),'dados','media','pokemon','biomapokemon',asset),join(__dirname,'../../../../../biomapokemon',asset));
  let arena=null;
  for (const file of candidates) {
    if (existsSync(file)) {try {arena=await loadImage(file);break;} catch { /* Gradiente permanece disponível. */ }}
  }
  battleLogoPromise ||= loadImage(BATTLE_LOGO).catch(()=>null);
  const [art1,art2,logo]=await Promise.all([battleArtwork(myPokemon),battleArtwork(opponentPokemon),battleLogoPromise]);
  const bg=ctx.createLinearGradient(0,0,width,height);
  bg.addColorStop(0,palette.top);bg.addColorStop(.5,'#10162a');bg.addColorStop(1,palette.bottom);
  ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  if (arena) {ctx.save();ctx.globalAlpha=.95;battleCover(ctx,arena,0,0,width,height);ctx.restore();}
  const scrim=ctx.createLinearGradient(0,0,0,height);
  scrim.addColorStop(0,'rgba(3,10,22,.56)');
  scrim.addColorStop(.22,'rgba(3,10,22,.30)');
  scrim.addColorStop(.45,'rgba(3,10,22,.06)');
  scrim.addColorStop(.67,'rgba(3,10,22,.12)');
  scrim.addColorStop(1,'rgba(3,10,22,.35)');
  ctx.fillStyle=scrim;ctx.fillRect(0,0,width,height);
  // Iluminação lateral e cenário em perspectiva, com o tema da arena preservado.
  for (const [x,color] of [[250,pink],[1030,blue]]) {
    const light=ctx.createRadialGradient(x,350,10,x,350,410);
    light.addColorStop(0,color+'30');light.addColorStop(1,color+'00');
    ctx.fillStyle=light;ctx.fillRect(0,110,width,510);
  }
  ctx.save();ctx.strokeStyle='#829fcb12';ctx.lineWidth=1;
  for(let x=-640;x<1920;x+=110){ctx.beginPath();ctx.moveTo(640+(x-640)*.28,390);ctx.lineTo(x,590);ctx.stroke();}
  for(const y of [415,447,489,542,590]){ctx.beginPath();ctx.moveTo(32,y);ctx.lineTo(1248,y);ctx.stroke();}
  ctx.restore();
  // Partículas determinísticas: não há animação, aleatoriedade ou estado de jogo.
  for(let i=0;i<54;i++){
    const x=36+(i*197)%1208,y=206+(i*83)%350;
    ctx.fillStyle=i%2?pink+'55':blue+'55';ctx.fillRect(x,y,i%5===0?3:1.5,i%5===0?3:1.5);
  }
  drawRoundRectHelper(ctx,18,18,1244,764,26,null,'#9ab6df30',1);
  const topLine=ctx.createLinearGradient(40,0,1240,0);
  topLine.addColorStop(0,pink);topLine.addColorStop(.5,'#c590ff');topLine.addColorStop(1,blue);
  ctx.fillStyle=topLine;ctx.fillRect(48,18,1184,2);
  if(logo)ctx.drawImage(logo,42,28,84,84);
  battleLabel(ctx,'GAMEVERSE',142,68,310,31,'#f5f7ff',750);
  battleLabel(ctx,'POKÉMON  /  BATTLE ARENA',144,92,320,12,'#9caec9',600);
  battlePill(ctx,String(mode).toUpperCase(),895,49,palette.edge || palette.accent,337);
  ctx.fillStyle='#abc2e221';ctx.fillRect(48,124,1184,1);

  const team=options.teamCounts;
  const drawTrainer=(name,x,color,alive,total,switches)=>{
    ctx.fillStyle=color;ctx.fillRect(x,148,3,41);
    battleLabel(ctx,x===48?'DESAFIANTE':'OPONENTE',x+16,157,300,11,color,700);
    battleLabel(ctx,name,x+16,184,360,22,'#f1f5ff',650);
    if(team){
      const n=Math.min(6,Math.max(0,Math.trunc(battleNumber(total))));
      const a=Math.max(0,Math.trunc(battleNumber(alive)));
      for(let i=0;i<n;i++){
        const cx=x+400+i*21;
        ctx.beginPath();ctx.arc(cx,158,6,0,Math.PI*2);ctx.fillStyle=i<a?color:'#2c3850';ctx.fill();
        ctx.strokeStyle=i<a?color:'#53617b';ctx.lineWidth=1;ctx.stroke();
      }
      battleLabel(ctx,`EQUIPE  ${a}/${Math.max(0,Math.trunc(battleNumber(total)))}`,x+400,184,145,11,'#adbed8',600);
    } else if(championship) {
      battleLabel(ctx,'TROCAS',x+410,157,130,11,'#a4b4cc');
      battleLabel(ctx,`${Math.max(0,battleNumber(switches))} / ${Math.max(0,battleNumber(options.maxSwitches,2))}`,x+410,183,130,21,color);
    }
  };
  drawTrainer(trainer1,48,pink,team?.playerAlive,team?.playerTotal,options.challengerSwitches);
  drawTrainer(trainer2,680,blue,team?.npcAlive,team?.npcTotal,options.defenderSwitches);
  battleLabel(ctx,'VS',640,178,70,21,'#b7b1d3',700,'center');

  const weatherNames={rain:'CHUVA',sun:'SOL INTENSO',sunny:'SOL INTENSO',sandstorm:'TEMPESTADE DE AREIA',hail:'GRANIZO',snow:'NEVE',harsh_sunlight:'SOL INTENSO',heavy_rain:'CHUVA INTENSA'};
  if(weather && weather!=='none')battlePill(ctx,'CLIMA  /  '+(weatherNames[weather] || String(weather).toUpperCase()),54,214,'#becce3');
  const stage=(x,color,active)=>{
    ctx.save();
    const glow=ctx.createRadialGradient(x,534,10,x,534,245);glow.addColorStop(0,color+'35');glow.addColorStop(1,color+'00');
    ctx.fillStyle=glow;ctx.fillRect(x-250,365,500,225);
    ctx.beginPath();ctx.ellipse(x,550,225,35,0,0,Math.PI*2);ctx.fillStyle='#030a1570';ctx.fill();
    ctx.shadowBlur=active?24:10;ctx.shadowColor=color;
    for(const [rx,ry,alpha] of [[212,32,'b0'],[195,26,'38']]){ctx.beginPath();ctx.ellipse(x,542,rx,ry,0,0,Math.PI*2);ctx.strokeStyle=color+alpha;ctx.lineWidth=active?2:1;ctx.stroke();}
    ctx.restore();
  };
  stage(324,pink,isMyTurn);stage(956,blue,!isMyTurn);
  // Selo central discreto deixa a silhueta dos dois combatentes livre.
  ctx.save();ctx.translate(640,379);ctx.rotate(Math.PI/4);
  drawRoundRectHelper(ctx,-32,-32,64,64,10,'#131c32','#a9b8d02b',1);ctx.restore();
  battleLabel(ctx,'VS',640,389,58,22,'#b6c4dc',700,'center');
  const creature=(art,x,color,mon,mirror)=>{
    if(art){
      const w=405,h=345,scale=Math.min(w/art.width,h/art.height);
      const iw=art.width*scale,ih=art.height*scale;
      ctx.save();ctx.shadowBlur=20;ctx.shadowColor=color+'55';
      if(mirror){ctx.translate(x*2,0);ctx.scale(-1,1);}
      ctx.drawImage(art,x-iw/2,546-ih,iw,ih);ctx.restore();
    } else {
      ctx.save();ctx.strokeStyle=color+'80';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,389,71,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-70,389);ctx.lineTo(x+70,389);ctx.stroke();
      ctx.beginPath();ctx.arc(x,389,17,0,Math.PI*2);ctx.fillStyle='#131c32';ctx.fill();ctx.stroke();ctx.restore();
      battleLabel(ctx,'ARTE INDISPONÍVEL',x,493,300,12,'#c4cde0',600,'center');
    }
    if(mon.is_shiny)battlePill(ctx,'SHINY',x+126,221,'#ffe48d',84);
  };
  creature(art1,324,pink,myPokemon,true);creature(art2,956,blue,opponentPokemon,true);

  const drawHud=(mon,x,color,active)=>{
    const {max,current,ratio}=battleHealth(mon);
    const fill=ctx.createLinearGradient(x,590,x+552,738);fill.addColorStop(0,'rgba(17,30,48,.68)');fill.addColorStop(1,'rgba(9,19,34,.60)');
    drawRoundRectHelper(ctx,x,592,552,145,18,fill,active?color+'a0':'#9ab4da40',1.5);
    ctx.fillStyle=color;ctx.fillRect(x+22,613,3,26);
    const name=formatPokemonName(mon.nickname || mon.species_name || 'Pokémon');
    battleLabel(ctx,name,x+36,636,390,27,'#f3f6ff',700);
    battlePill(ctx,`NV. ${Math.max(1,Math.trunc(battleNumber(mon.level,1)))}`,x+447,612,'#c7d4eb',83);
    let types=Array.isArray(mon.types)?mon.types:[];
    types=types.map(t=>typeof t==='string'?t:t?.type?.name).filter(Boolean);
    if(!types.length)types=[mon.type1,mon.type2].filter(Boolean);
    let tx=x+23;
    for(const type of [...new Set(types)].slice(0,2)){
      const t=String(type).toLowerCase(),label=(TYPE_PT[t] || t).toUpperCase();
      ctx.font='600 10px "Segoe UI", Arial, sans-serif';const w=Math.min(110,ctx.measureText(label).width+20);
      drawRoundRectHelper(ctx,tx,647,w,20,6,(BATTLE_TYPES[t] || '#bbc8dd')+'16',null,0);
      battleLabel(ctx,label,tx+w/2,661,w-8,10,BATTLE_TYPES[t] || '#bbc8dd',650,'center');tx+=w+7;
    }
    const status=String(mon.status_condition || 'none').toLowerCase();
    const states={burn:['QUEIMADO','#ffad81'],poison:['ENVENENADO','#d4a6ff'],toxic:['INTOXICADO','#d4a6ff'],paralysis:['PARALISADO','#ffe289'],paralyze:['PARALISADO','#ffe289'],sleep:['DORMINDO','#bac8ff'],freeze:['CONGELADO','#93eaff'],confusion:['CONFUSO','#ffc2e6']};
    const state=current===0?['DESMAIADO','#ffa1b0']:states[status] || (status!=='none' && status!=='healthy'?[status.toUpperCase(),'#ffc9aa']:null);
    if(state)battleLabel(ctx,state[0],x+527,661,190,11,state[1],700,'right');
    const hpColor=ratio>.5?'#50edc0':ratio>.25?'#ffd778':'#ff718e';
    battleLabel(ctx,'HP',x+23,690,35,11,'#a7b6cd',700);
    battleLabel(ctx,`${current} / ${max}`,x+528,690,200,14,'#edf4ff',650,'right');
    drawRoundRectHelper(ctx,x+23,701,506,12,6,'#020b1a','#c7dcff12',1);
    if(ratio>0){const hp=ctx.createLinearGradient(x+23,0,x+529,0);hp.addColorStop(0,hpColor+'95');hp.addColorStop(1,hpColor);
      ctx.save();drawRoundRectHelper(ctx,x+23,701,506,12,6,'#020b1a',null,0);ctx.clip();ctx.fillStyle=hp;ctx.fillRect(x+23,701,506*ratio,12);ctx.restore();}
  };
  drawHud(myPokemon,48,pink,isMyTurn);drawHud(opponentPokemon,680,blue,!isMyTurn);
  const activeMon=isMyTurn?myPokemon:opponentPokemon;
  const activeName=formatPokemonName(activeMon.nickname || activeMon.species_name || 'Pokémon');
  ctx.beginPath();ctx.arc(56,760,4,0,Math.PI*2);ctx.fillStyle=isMyTurn?pink:blue;ctx.fill();
  battleLabel(ctx,`TURNO DE ${activeName.toUpperCase()}`,70,765,800,13,'#d8e3f6',650);
  battleLabel(ctx,isMyTurn?'SUA VEZ DE JOGAR':'VEZ DO OPONENTE',1230,765,350,11,isMyTurn?pink:blue,700,'right');
  // Mantém JPEG, exigido pelos envios de mídia já existentes.
  return canvas.toBuffer('image/jpeg',{quality:.92,chromaSubsampling:false});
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
  return renderTeamCard(trainer, party);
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
  return renderFarmCard(trainer, farm);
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


