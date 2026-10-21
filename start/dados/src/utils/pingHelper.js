import { createCanvas, loadImage } from 'canvas';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PING_MEDIA_DIR = path.join(__dirname, '..', '..', 'midias', 'ping');
const characterImageCache = new Map();
let backgroundImageCache = null;
let isPreloading = false;

/**
 * Carrega a imagem de fundo personalizada se existir em dados/midias/ping (prioriza fundo.jpg)
 */
async function loadBackgroundImage() {
  const bgFiles = ['fundo.jpg', 'fundo.jpeg', 'fundo.png', 'fundo.webp', 'bg.jpg', 'bg.png'];
  for (const file of bgFiles) {
    const bgPath = path.join(PING_MEDIA_DIR, file);
    if (fs.existsSync(bgPath)) {
      try {
        return await loadImage(bgPath);
      } catch (e) {
        console.error(`❌ Erro ao carregar imagem de fundo do ping (${file}):`, e.message);
      }
    }
  }
  return null;
}

/**
 * Pré-carrega na memória RAM todas as imagens de números, letras e fundo do ping
 */
export async function preloadPingCharacterImages() {
  if (isPreloading || characterImageCache.size > 0) return;
  isPreloading = true;

  const chars = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'm', 's'];
  for (const c of chars) {
    const filePath = path.join(PING_MEDIA_DIR, `${c}.png`);
    if (fs.existsSync(filePath)) {
      try {
        const img = await loadImage(filePath);
        characterImageCache.set(c, img);
      } catch (err) {
        console.error(`❌ Erro ao carregar imagem do ping (${c}.png):`, err.message);
      }
    }
  }

  backgroundImageCache = await loadBackgroundImage();
  isPreloading = false;
}

/**
 * Gera a imagem do ping aplicando o plano de fundo (fundo.jpg) e centralizando os dígitos
 * @param {string} pingText Ex: "42ms" ou "150ms"
 * @param {number} digitHeight Altura dos dígitos (padrão: 220px)
 * @param {number} spacing Espaçamento entre dígitos (padrão: 10px)
 * @returns {Promise<Buffer|null>} Buffer da imagem gerada
 */
export async function generatePingImageBuffer(pingText, digitHeight = 220, spacing = 10) {
  try {
    if (characterImageCache.size === 0) {
      await preloadPingCharacterImages();
    }

    if (!backgroundImageCache) {
      backgroundImageCache = await loadBackgroundImage();
    }

    const chars = String(pingText).toLowerCase().split('');
    const loaded = [];
    let digitsTotalWidth = 0;

    for (const c of chars) {
      let img = characterImageCache.get(c);
      if (!img) {
        const filePath = path.join(PING_MEDIA_DIR, `${c}.png`);
        if (fs.existsSync(filePath)) {
          try {
            img = await loadImage(filePath);
            characterImageCache.set(c, img);
          } catch (_) {}
        }
      }

      if (img) {
        const w = Math.round(img.width * (digitHeight / img.height));
        loaded.push({ img, width: w, height: digitHeight });
        digitsTotalWidth += w;
      }
    }

    if (loaded.length === 0) return null;

    digitsTotalWidth += spacing * (loaded.length - 1);

    // Define dimensões do cartão/banner
    const paddingX = 80;
    const paddingY = 60;
    const canvasWidth = Math.max(700, digitsTotalWidth + paddingX * 2);
    const canvasHeight = digitHeight + paddingY * 2;

    const canvas = createCanvas(canvasWidth, canvasHeight);
    const ctx = canvas.getContext('2d');

    // 1. Desenha o Fundo (prioridade: fundo.jpg)
    if (backgroundImageCache) {
      ctx.drawImage(backgroundImageCache, 0, 0, canvasWidth, canvasHeight);
    } else {
      // Fundo dark neon elegante de reserva
      const bgGradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      bgGradient.addColorStop(0, '#0d1117');
      bgGradient.addColorStop(0.5, '#161b22');
      bgGradient.addColorStop(1, '#090d16');

      const radius = 24;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(canvasWidth - radius, 0);
      ctx.quadraticCurveTo(canvasWidth, 0, canvasWidth, radius);
      ctx.lineTo(canvasWidth, canvasHeight - radius);
      ctx.quadraticCurveTo(canvasWidth, canvasHeight, canvasWidth - radius, canvasHeight);
      ctx.lineTo(radius, canvasHeight);
      ctx.quadraticCurveTo(0, canvasHeight, 0, canvasHeight - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();

      ctx.fillStyle = bgGradient;
      ctx.fill();

      const borderGradient = ctx.createLinearGradient(0, 0, canvasWidth, 0);
      borderGradient.addColorStop(0, '#00f2fe');
      borderGradient.addColorStop(0.5, '#4facfe');
      borderGradient.addColorStop(1, '#00c6ff');

      ctx.lineWidth = 4;
      ctx.strokeStyle = borderGradient;
      ctx.stroke();
    }

    // 2. Desenha os dígitos centralizados sobre fundo.jpg
    let startX = Math.round((canvasWidth - digitsTotalWidth) / 2);
    const startY = Math.round((canvasHeight - digitHeight) / 2);

    for (const item of loaded) {
      ctx.drawImage(item.img, startX, startY, item.width, item.height);
      startX += item.width + spacing;
    }

    return canvas.toBuffer('image/png');
  } catch (error) {
    console.error('❌ Erro ao gerar imagem do ping:', error.message);
    return null;
  }
}
