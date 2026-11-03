import {RANKS} from '../ranked/rules.js';
/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        POKÉMON MMORPG - MÓDULO DE COSMÉTICOS (FUNDOS & BORDAS)   ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import { existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getDB } from './database.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Obtém dinamicamente a pasta de cosméticos (fundoebordaspokemon / fundoebordas)
 */
export function getCosmeticsDir() {
  if (process.env.POKEMON_COSMETICS_DIR) return process.env.POKEMON_COSMETICS_DIR;

  const rootDir = process.cwd();

  // 1. Caminho oficial: dados/midias/pokemon/fundoebordas
  const dirMidias = join(rootDir, 'dados', 'midias', 'pokemon', 'fundoebordas');
  if (existsSync(dirMidias)) return dirMidias;

  // 2. Fallbacks de segurança
  const dirMidiasAlt = join(rootDir, 'dados', 'midias', 'pokemon', 'fundoebordaspokemon');
  if (existsSync(dirMidiasAlt)) return dirMidiasAlt;

  const dirPokemon = join(rootDir, 'fundoebordaspokemon');
  if (existsSync(dirPokemon)) return dirPokemon;

  const dirFallback = join(rootDir, 'fundoebordas');
  if (existsSync(dirFallback)) return dirFallback;

  return dirMidias;
}

// Nomes personalizados para exibição amigável
const COSMETIC_NAMES = {
  bordadourada: 'Borda Dourada',
  fundosafaribronze: 'Fundo Safari Bronze',
  fundosafaridourado: 'Fundo Safari Dourado',
  fundosafariprata: 'Fundo Safari Prata'
};

/**
 * Mapeia dinamicamente todos os cosméticos disponíveis na pasta de cosméticos
 */
export function getCosmeticRegistry() {
  const registry = new Map();
  const cosmeticsDir = getCosmeticsDir();

  if (existsSync(cosmeticsDir)) {
    const files = readdirSync(cosmeticsDir);
    for (const file of files) {
      if (!file.endsWith('.png') && !file.endsWith('.jpg') && !file.endsWith('.jpeg')) continue;

      const fileKey = file.substring(0, file.lastIndexOf('.')).toLowerCase();
      const isBorda = fileKey.includes('borda');
      const isFundo = fileKey.includes('fundo') || !isBorda;
      const type = isBorda ? 'borda' : 'fundo';

      let name = COSMETIC_NAMES[fileKey];
      if (!name) {
        // Formatar nome automaticamente caso novos arquivos sejam adicionados
        name = fileKey
          .replace(/_/g, ' ')
          .replace(/([a-z])([A-Z])/g, '$1 $2')
          .replace(/\b\w/g, l => l.toUpperCase());
      }

      registry.set(fileKey, {
        id: fileKey,
        name: name,
        type: type,
        emoji: type === 'borda' ? '🔲' : '🖼️',
        filename: file,
        filePath: join(cosmeticsDir, file)
      });
    }
  }

  // Recursos de execução da ranqueada pertencem ao mesmo catálogo de cosméticos.
  const rankedDir=join(__dirname,'../ranked/assets');
  for (const rank of RANKS) {
    const id='rank_borda_'+rank.id.replaceAll('-','_'),filename='borda-'+rank.id+'.png',filePath=join(rankedDir,filename);
    if(existsSync(filePath))registry.set(id,{id,name:'Borda '+rank.name,type:'borda',emoji:'🔲',filename,filePath});
  }
  const rankedBackground=join(rankedDir,'fundogameverse.png');
  if(existsSync(rankedBackground))registry.set('rank_fundogameverse',{id:'rank_fundogameverse',name:'Fundo Gameverse',type:'fundo',emoji:'🖼️',filename:'fundogameverse.png',filePath:rankedBackground});
  return registry;
}

/**
 * Busca informações de um cosmético específico por ID
 */
export function getCosmetic(itemId) {
  if (!itemId) return null;
  const registry = getCosmeticRegistry();
  const cleanId = String(itemId).toLowerCase().trim();
  return registry.get(cleanId) || null;
}

/**
 * Obtém os cosméticos salvos (equipados e inventário) de um treinador
 */
export function getTrainerCosmetics(userId) {
  const db = getDB();
  const row = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(row?.settings || '{}');
  
  if (!settings.cosmetics) {
    settings.cosmetics = {
      equipped_fundo: null,
      equipped_borda: null,
      inventory: {}
    };
  }

  if (!settings.cosmetics.inventory) {
    settings.cosmetics.inventory = {};
  }

  return settings.cosmetics;
}

/**
 * Salva a estrutura de cosméticos de um treinador no banco de dados
 */
function saveTrainerCosmetics(userId, cosmeticsData) {
  const db = getDB();
  const row = db.prepare('SELECT settings FROM trainers WHERE id = ?').get(userId);
  const settings = JSON.parse(row?.settings || '{}');
  
  settings.cosmetics = cosmeticsData;

  db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
    .run(JSON.stringify(settings), Date.now(), userId);
}

/**
 * Doa/Adiciona um cosmético ao inventário do treinador
 */
export function giveCosmetic(userId, itemId, quantity = 1) {
  const cosmetic = getCosmetic(itemId);
  if (!cosmetic) {
    return { success: false, message: `❌ Cosmético com ID "${itemId}" não foi encontrado!` };
  }

  const cosmetics = getTrainerCosmetics(userId);
  const currentQty = cosmetics.inventory[cosmetic.id] || 0;
  cosmetics.inventory[cosmetic.id] = currentQty + quantity;

  saveTrainerCosmetics(userId, cosmetics);

  return {
    success: true,
    cosmetic,
    message: `✅ Entregue: *${quantity}x ${cosmetic.emoji} ${cosmetic.name}*!`
  };
}

/**
 * Equipa um fundo ou borda possuído pelo treinador
 */
export function equipCosmetic(userId, itemId) {
  const cosmetic = getCosmetic(itemId);
  if (!cosmetic) {
    return { success: false, message: `❌ Cosmético "${itemId}" não existe!` };
  }

  const cosmetics = getTrainerCosmetics(userId);
  const ownedQty = cosmetics.inventory[cosmetic.id] || 0;

  if (ownedQty <= 0) {
    return { success: false, message: `❌ Você não possui o cosmético *${cosmetic.emoji} ${cosmetic.name}* no seu inventário!` };
  }

  if (cosmetic.type === 'fundo') {
    cosmetics.equipped_fundo = cosmetic.id;
  } else if (cosmetic.type === 'borda') {
    cosmetics.equipped_borda = cosmetic.id;
  }

  saveTrainerCosmetics(userId, cosmetics);

  return {
    success: true,
    cosmetic,
    message: `🎨 *${cosmetic.emoji} ${cosmetic.name}* foi equipado com sucesso como seu ${cosmetic.type}!`
  };
}

/**
 * Desequipa fundo ou borda ativo do treinador
 */
export function unequipCosmetic(userId, type) {
  const cleanType = String(type).toLowerCase().trim();
  const cosmetics = getTrainerCosmetics(userId);

  if (cleanType === 'fundo') {
    if (!cosmetics.equipped_fundo) {
      return { success: false, message: '❌ Você não tem nenhum fundo equipado no momento!' };
    }
    const oldId = cosmetics.equipped_fundo;
    const oldCosmetic = getCosmetic(oldId);
    cosmetics.equipped_fundo = null;
    saveTrainerCosmetics(userId, cosmetics);
    return {
      success: true,
      message: `✅ Fundo *${oldCosmetic?.name || oldId}* desequipado com sucesso!`
    };
  }

  if (cleanType === 'borda') {
    if (!cosmetics.equipped_borda) {
      return { success: false, message: '❌ Você não tem nenhuma borda equipada no momento!' };
    }
    const oldId = cosmetics.equipped_borda;
    const oldCosmetic = getCosmetic(oldId);
    cosmetics.equipped_borda = null;
    saveTrainerCosmetics(userId, cosmetics);
    return {
      success: true,
      message: `✅ Borda *${oldCosmetic?.name || oldId}* desequipada com sucesso!`
    };
  }

  return { success: false, message: '❌ Informe se deseja desequipar "fundo" ou "borda".' };
}

/**
 * Retorna os caminhos dos arquivos de fundo e borda atualmente equipados para renderização no canvas
 */
export function getEquippedCosmetics(userId) {
  if (!userId) return { fundoPath: null, bordaPath: null };
  const cosmetics = getTrainerCosmetics(userId);

  let fundoPath = null;
  let bordaPath = null;

  if (cosmetics.equipped_fundo) {
    const fCosmetic = getCosmetic(cosmetics.equipped_fundo);
    if (fCosmetic && existsSync(fCosmetic.filePath)) {
      fundoPath = fCosmetic.filePath;
    }
  }

  if (cosmetics.equipped_borda) {
    const bCosmetic = getCosmetic(cosmetics.equipped_borda);
    if (bCosmetic && existsSync(bCosmetic.filePath)) {
      bordaPath = bCosmetic.filePath;
    }
  }

  return {
    fundoId: cosmetics.equipped_fundo,
    bordaId: cosmetics.equipped_borda,
    fundoPath,
    bordaPath
  };
}
