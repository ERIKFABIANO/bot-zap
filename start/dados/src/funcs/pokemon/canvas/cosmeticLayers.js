import {loadImage} from 'canvas';
import {getEquippedCosmetics} from '../core/cosmetics.js';

// Mesma composição já utilizada pelo inventário, time e demais cards.
const cosmeticImgCache = new Map();
export async function getCosmeticCanvasImage(filePath) {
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
export async function drawTrainerBackground(ctx, width, height, trainerOrId) {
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
export async function drawTrainerBorder(ctx, width, height, trainerOrId) {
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

