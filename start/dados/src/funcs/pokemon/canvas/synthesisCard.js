/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║      POKÉMON MMORPG - CARD VISUAL DE SÍNTESE (CANVAS)           ║
 * ║  Gera artes escandalosas e vibrantes ao realizar fusão/síntese  ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { createCanvas, loadImage } from 'canvas';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  getOfficialArtUrl, getSpriteUrl, formatPokemonName,
  TYPE_PT, TYPE_EMOJI, RARITY_EMOJI
} from '../core/pokeapi.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = join(__dirname, '../../../../../tmp/synthesis_cards');
if (!existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true });

// Cores temáticas por raridade
const RARITY_THEMES = {
  comum:      { bg1: '#1a1a24', bg2: '#2b2b3d', accent: '#9E9E9E', glow: 'rgba(158,158,158,0.6)' },
  incomum:    { bg1: '#0d2417', bg2: '#163d27', accent: '#4CAF50', glow: 'rgba(76,175,80,0.7)' },
  raro:       { bg1: '#0a1d33', bg2: '#123259', accent: '#2196F3', glow: 'rgba(33,150,243,0.8)' },
  epico:      { bg1: '#230a33', bg2: '#3d1259', accent: '#9C27B0', glow: 'rgba(156,39,176,0.85)' },
  ultra_raro: { bg1: '#33190a', bg2: '#592b12', accent: '#FF9800', glow: 'rgba(255,152,0,0.9)' },
  lendario:   { bg1: '#332b0a', bg2: '#594b12', accent: '#FFD700', glow: 'rgba(255,215,0,0.95)' }
};

// Cores de Tipos
const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC'
};

/**
 * Desenha um retângulo com bordas arredondadas e efeito de vidro (glassmorphism)
 */
function drawGlassRect(ctx, x, y, w, h, radius, fillStyle, strokeStyle, lineWidth = 2) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Desenha partículas escandalosas e auras de energia ao fundo
 */
function drawEnergyEffects(ctx, width, height, centerX, centerY, theme, isUpgrade, isSuperUpgrade) {
  ctx.save();

  // Aura Radial Pulsante
  const radius = 220;
  const gradient = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, radius);
  gradient.addColorStop(0, theme.glow);
  gradient.addColorStop(0.5, theme.glow.replace(/[\d\.]+\)$/, '0.3)'));
  gradient.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  // Se for Upgrade ou Super Upgrade (Lendário/Épico), desenhar feixes de luz escandalosos!
  const beamCount = isSuperUpgrade ? 16 : isUpgrade ? 10 : 6;
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = isSuperUpgrade ? 4 : 2;

  for (let i = 0; i < beamCount; i++) {
    const angle = (i * (Math.PI * 2 / beamCount)) + (Math.random() * 0.1);
    const length = 180 + Math.random() * 80;
    const x2 = centerX + Math.cos(angle) * length;
    const y2 = centerY + Math.sin(angle) * length;

    ctx.save();
    ctx.globalAlpha = 0.2 + Math.random() * 0.5;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Partículas Brilhantes / Faíscas
  const particleCount = isSuperUpgrade ? 40 : 20;
  for (let i = 0; i < particleCount; i++) {
    const px = centerX + (Math.random() - 0.5) * 360;
    const py = centerY + (Math.random() - 0.5) * 360;
    const pSize = Math.random() * 4 + 2;

    ctx.save();
    ctx.fillStyle = isSuperUpgrade ? '#FFFFFF' : theme.accent;
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(px, py, pSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Gera a imagem em Canvas da Síntese Pokémon
 */
async function generateSynthesisCard({
  trainerName,
  pokemon,
  inputRarity,
  outcomeRarity,
  isUpgrade = false,
  isSuperUpgrade = false
}) {
  const width = 900;
  const height = 550;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const theme = RARITY_THEMES[outcomeRarity] || RARITY_THEMES.comum;

  // 1. Fundo Gradiente Principal
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, theme.bg1);
  bgGrad.addColorStop(1, theme.bg2);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Padronagem de fundo futurista (linhas sutis)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i < width; i += 30) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 200, height);
    ctx.stroke();
  }

  // 2. Auras e Partículas Escandalosas de Fusão
  const pokeCenterX = 600;
  const pokeCenterY = 270;
  drawEnergyEffects(ctx, width, height, pokeCenterX, pokeCenterY, theme, isUpgrade, isSuperUpgrade);

  // 3. Painel Lateral Esquerdo (Info e Status)
  drawGlassRect(ctx, 30, 30, 360, 490, 20, 'rgba(0, 0, 0, 0.55)', theme.accent, 2);

  // Cabeçalho do Painel Lateral
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('🧬 SÍNTESE CONCLUÍDA', 50, 70);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.font = '15px sans-serif';
  ctx.fillText(`Treinador: @${trainerName}`, 50, 95);

  // Divisória
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  ctx.moveTo(50, 110);
  ctx.lineTo(360, 110);
  ctx.stroke();

  // Nome do Pokémon Gerado
  const pokeName = formatPokemonName(pokemon.species_name);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(pokeName, 50, 150);

  // Level & Shiny Tag
  ctx.fillStyle = theme.accent;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`Nível ${pokemon.level} ${pokemon.is_shiny ? '✨ SHINY' : ''}`, 50, 178);

  // Badge de Raridade
  const rEmoji = RARITY_EMOJI[outcomeRarity] || '⚪';
  const rLabel = String(outcomeRarity).toUpperCase().replace('_', ' ');
  drawGlassRect(ctx, 50, 195, 180, 35, 10, theme.glow, theme.accent, 1.5);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(`${rEmoji} ${rLabel}`, 65, 218);

  // Tipos do Pokémon
  let typeX = 50;
  const types = [pokemon.type1, pokemon.type2].filter(Boolean);
  for (const t of types) {
    const tColor = TYPE_COLORS[t] || '#777777';
    const tName = TYPE_PT[t] || t;
    const tEmoji = TYPE_EMOJI[t] || '';

    drawGlassRect(ctx, typeX, 245, 110, 30, 8, tColor, '#FFFFFF', 1);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`${tEmoji} ${tName.toUpperCase()}`, typeX + 10, 265);
    typeX += 120;
  }

  // Caixa de Estatísticas Base
  drawGlassRect(ctx, 50, 295, 320, 205, 12, 'rgba(255, 255, 255, 0.06)', 'rgba(255, 255, 255, 0.15)', 1);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('📊 ESTATÍSTICAS DA FUSÃO', 65, 320);

  const stats = [
    { name: 'HP', val: pokemon.stat_hp || pokemon.hp || 50, max: 200, color: '#FF5252' },
    { name: 'ATK', val: pokemon.stat_atk || pokemon.atk || 50, max: 200, color: '#FF7043' },
    { name: 'DEF', val: pokemon.stat_def || pokemon.def || 50, max: 200, color: '#FFA726' },
    { name: 'SpA', val: pokemon.stat_spa || pokemon.spa || 50, max: 200, color: '#29B6F6' },
    { name: 'SpD', val: pokemon.stat_spd || pokemon.spd || 50, max: 200, color: '#66BB6A' },
    { name: 'SPE', val: pokemon.stat_spe || pokemon.spe || 50, max: 200, color: '#AB47BC' }
  ];

  let statY = 345;
  for (const s of stats) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(s.name, 65, statY);

    // Barra de Stat
    drawGlassRect(ctx, 110, statY - 10, 190, 10, 5, 'rgba(255, 255, 255, 0.1)', null);
    const barWidth = Math.min(190, Math.max(10, (s.val / s.max) * 190));
    drawGlassRect(ctx, 110, statY - 10, barWidth, 10, 5, s.color, null);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px sans-serif';
    ctx.fillText(String(s.val), 310, statY);

    statY += 24;
  }

  // 4. Banner de Banner Escandaloso no Topo Direito (Se for Upgrade / Super Upgrade)
  if (isSuperUpgrade || isUpgrade) {
    const bannerText = isSuperUpgrade
      ? (outcomeRarity === 'lendario' ? '🌟 SÚPER UPGRADE 1% LENDÁRIO! 🌟' : '🎉 UPGRADE ÉPICO / ULTRA RARO! 🎉')
      : '✨ LUCK ROLL! UPGRADE RARO! ✨';

    drawGlassRect(ctx, 420, 30, 450, 45, 12, isSuperUpgrade ? '#FFD700' : '#FF9800', '#FFFFFF', 2);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(bannerText, 645, 58);
    ctx.textAlign = 'left';
  } else {
    // Banner Normal
    drawGlassRect(ctx, 420, 30, 450, 45, 12, 'rgba(0, 0, 0, 0.4)', theme.accent, 1.5);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`FUSÃO CONCLUÍDA (${inputRarity.toUpperCase()} ➔ ${outcomeRarity.toUpperCase()})`, 645, 58);
    ctx.textAlign = 'left';
  }

  // 5. Carregar e Desenhar Arte Oficial do Pokémon Gerado
  try {
    const artUrl = getOfficialArtUrl(pokemon.species_id, pokemon.is_shiny);
    const pokeImg = await loadImage(artUrl);

    ctx.save();
    // Efeito de sombra projetada para o Pokémon destacar
    ctx.shadowColor = theme.glow;
    ctx.shadowBlur = 30;
    ctx.drawImage(pokeImg, pokeCenterX - 170, pokeCenterY - 150, 340, 340);
    ctx.restore();
  } catch (e) {
    // Fallback para sprite simples caso a artwork oficial falhe
    try {
      const spriteUrl = getSpriteUrl(pokemon.species_id, pokemon.is_shiny);
      const spriteImg = await loadImage(spriteUrl);
      ctx.drawImage(spriteImg, pokeCenterX - 120, pokeCenterY - 100, 240, 240);
    } catch (err) {}
  }

  // 6. Rodapé do Card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = '12px sans-serif';
  ctx.fillText('🧬 Pokémon MMORPG - Sistema de Síntese V2', 430, 510);

  // Salvar imagem no cache local
  const fileName = `synthesis_${pokemon.id}_${Date.now()}.png`;
  const filePath = join(CACHE_DIR, fileName);
  const buffer = canvas.toBuffer('image/png');
  writeFileSync(filePath, buffer);

  return filePath;
}

export { generateSynthesisCard };
