import { POKEBALL_STICKER_COUNT, preparePokeballSticker, sendPokeballStickerReactions } from '../core/transmissionStickers.js';
import {handleRankAdmin} from '../ranked/ui.js';
import {updateOfficialLink} from '../ranked/identity.js';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { downloadContentFromMessage } from 'whaileys';
import { getDB, getSystemSetting, setSystemSetting, resetPokemonDatabase, getGroupChampionshipSettings, updateGroupChampionshipSettings } from '../core/database.js';
import { getOrCreateTrainer, createPokemon, addCoins, addTrainerExp, adminAdjustPokemon } from '../core/trainer.js';
import { addLog, LOG_TYPES } from '../core/logger.js';
import { getPokemon, formatPokemonName } from '../core/pokeapi.js';
import { spawnPokemon, activateSafariBiome, getCurrentBiomeByTime } from '../core/spawn.js';
import { announceMegaRaid, cancelRaids, createRaid } from '../battle/raid.js';
import { resetPokemonLeague, findTrainersForAdmin, resetPlayerGymProgress } from '../battle/gym.js';
import { sendSpawnMessageWithButtons, sendInteractiveMessage, startAutoSpawn } from './handler.js';
import { SHOP_ITEMS } from '../economy/shop.js';
import { POKEBALLS, BERRIES } from '../core/capture.js';
import { giveCosmetic, getCosmetic, getCosmeticRegistry, getCosmeticsDir } from '../core/cosmetics.js';

async function downloadMediaFromMsg(msg) {
  let imageMsg = msg.message?.imageMessage;
  let mediaType = 'image';

  if (!imageMsg) {
    const contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                        msg.message?.imageMessage?.contextInfo;
    const quoted = contextInfo?.quotedMessage;
    if (quoted) {
      if (quoted.imageMessage) {
        imageMsg = quoted.imageMessage;
      } else if (quoted.viewOnceMessageV2?.message?.imageMessage) {
        imageMsg = quoted.viewOnceMessageV2.message.imageMessage;
      } else if (quoted.viewOnceMessage?.message?.imageMessage) {
        imageMsg = quoted.viewOnceMessage.message.imageMessage;
      } else if (quoted.documentMessage && quoted.documentMessage.mimetype?.startsWith('image/')) {
        imageMsg = quoted.documentMessage;
        mediaType = 'document';
      } else if (quoted.stickerMessage) {
        imageMsg = quoted.stickerMessage;
        mediaType = 'sticker';
      }
    }
  }

  if (!imageMsg) return null;

  try {
    const stream = await downloadContentFromMessage(imageMsg, mediaType);
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }
    return buffer;
  } catch (err) {
    console.error('[Pokémon MMORPG] Erro ao baixar imagem para cosmético:', err);
    return null;
  }
}

async function cmdAddCosmetic(sock, msg, type, cosmeticName, prefix = '!') {
  if (!cosmeticName) {
    const exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo fundotigrinho` : `${prefix}adicionarborda bordadourada2`;
    return await reply(sock, msg, `❌ Por favor informe o nome do ${type}!\n\n💡 *Como usar:*\n1. Responda (marque) uma imagem no chat enviando:\n   *${exampleCmd}*\n2. Ou envie uma nova foto com a legenda:\n   *${exampleCmd}*`);
  }

  const imageBuffer = await downloadMediaFromMsg(msg);
  if (!imageBuffer || imageBuffer.length === 0) {
    const exampleCmd = type === 'fundo' ? `${prefix}adicionarfundo ${cosmeticName}` : `${prefix}adicionarborda ${cosmeticName}`;
    return await reply(sock, msg, `❌ Nenhuma imagem foi encontrada na sua mensagem!\n\n💡 *Como usar:*\n• Responda (marque) uma imagem no chat enviando:\n  *${exampleCmd}*\n• Ou envie uma foto diretamente com a legenda:\n  *${exampleCmd}*`);
  }

  let cleanName = cosmeticName.toLowerCase().trim().replace(/[^a-z0-9_]/g, '');
  if (!cleanName) {
    return await reply(sock, msg, '❌ O nome fornecido é inválido. Use apenas letras e números.');
  }

  if (type === 'borda' && !cleanName.includes('borda')) {
    cleanName = `borda_${cleanName}`;
  } else if (type === 'fundo' && !cleanName.includes('fundo') && cleanName.includes('borda')) {
    cleanName = `fundo_${cleanName}`;
  }

  const cosmeticsDir = getCosmeticsDir();
  if (!existsSync(cosmeticsDir)) {
    mkdirSync(cosmeticsDir, { recursive: true });
  }

  const filePath = join(cosmeticsDir, `${cleanName}.png`);
  try {
    writeFileSync(filePath, imageBuffer);
  } catch (err) {
    return await reply(sock, msg, `❌ Erro ao salvar o arquivo do cosmético: ${err.message}`);
  }

  const cosmetic = getCosmetic(cleanName);
  const displayName = cosmetic ? cosmetic.name : cleanName;

  const text = `🎨 *NOVO ${type.toUpperCase()} ADICIONADO COM SUCESSO!* 🎨\n\n` +
    `• 🏷️ *ID:* \`${cleanName}\`\n` +
    `• 📌 *Nome:* *${displayName}*\n` +
    `• 📁 *Tipo:* *${type.toUpperCase()}*\n` +
    `• 📂 *Salvo em:* \`${filePath}\`\n\n` +
    `💡 *Como doar este item para treinadores:*\n` +
    `• *${prefix}pokedono doar @usuario ${cleanName}*`;

  return await reply(sock, msg, text);
}

function parseDurationMs(str) {
  if (!str) return 30 * 60 * 1000;
  const match = String(str).toLowerCase().trim().match(/^(\d+)([mhd]?)$/);
  if (!match) return 30 * 60 * 1000;
  const num = parseInt(match[1], 10);
  const unit = match[2];
  if (unit === 'h') return num * 60 * 60 * 1000;
  if (unit === 'd') return num * 24 * 60 * 60 * 1000;
  return num * 60 * 1000;
}

async function reply(sock, msg, text) {
  try {
    await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg });
  } catch (e) {}
}

/**
 * Auxiliar para extrair ID do usuário de destino e os argumentos restantes.
 * Suporta:
 * 1. Marcar o usuário (@usuario)
 * 2. Número de telefone (ex: +5516993563248, 5516993563248 ou 5516993563248@s.whatsapp.net)
 * 3. Responder (marcar) a mensagem de um usuário no WhatsApp
 */
function parseTargetUserAndArgs(msg, args, fallbackUserId = null) {
  const contextInfo = msg.message?.extendedTextMessage?.contextInfo ||
                      msg.message?.imageMessage?.contextInfo ||
                      msg.message?.buttonsResponseMessage?.contextInfo ||
                      msg.message?.interactiveResponseMessage?.contextInfo;

  // 1. Marcar o usuário (@usuario)
  const mentioned = contextInfo?.mentionedJid?.[0];
  if (mentioned) {
    const firstArg = args[1] || '';
    if (firstArg.includes('@') || firstArg.replace(/\D/g, '') === mentioned.split('@')[0]) {
      return { targetId: mentioned, remainingArgs: args.slice(2) };
    }
    return { targetId: mentioned, remainingArgs: args.slice(1) };
  }

  // 2. Número de telefone passado no argumento 1 (ex: +5516993563248 ou 5516993563248)
  const firstArg = args[1]?.trim() || '';
  if (firstArg) {
    if (firstArg.includes('@s.whatsapp.net')) {
      return { targetId: firstArg, remainingArgs: args.slice(2) };
    }
    const digits = firstArg.replace(/\D/g, '');
    if (digits.length >= 8) {
      return { targetId: `${digits}@s.whatsapp.net`, remainingArgs: args.slice(2) };
    }
  }

  // 3. Responder a uma mensagem da pessoa no chat
  const participant = contextInfo?.participant;
  if (participant) {
    return { targetId: participant, remainingArgs: args.slice(1) };
  }

  // 4. Se não marcou ninguém, não usou número e não respondeu mensagem, mas informou os itens (ex: !enviaritem masterball 5),
  // o destinatário assume o próprio remetente (fallbackUserId/dono)!
  if (fallbackUserId && args.length > 1) {
    return { targetId: fallbackUserId, remainingArgs: args.slice(1) };
  }

  return { targetId: null, remainingArgs: args.slice(1) };
}

/**
 * Handler principal do painel Pokedono
 */
async function handlePokedono(sock, msg, args, userId, isOwner, prefix = '!') {
  if (!isOwner) {
    return await reply(sock, msg, '❌ Apenas o dono do bot pode usar este comando!');
  }

  const subCmd = (args[0] || 'help').toLowerCase();
  const db = getDB();

  switch (subCmd) {
    case 'testemsg': {
      try {
        const text = args.slice(1).join(' ').trim() || 'teste';
        const stickerMessage = await preparePokeballSticker(sock);
        const chatId = msg.key.remoteJid;
        const sentMessage = await sock.sendMessage(chatId, { text });
        const result = await sendPokeballStickerReactions(sock, chatId, sentMessage?.key, stickerMessage);
        return await reply(sock, msg, `✅ *Teste concluído!*\n\n🎨 Figurinhas enviadas: *${result.sent}*\n❌ Falhas: *${result.failed}*`);
      } catch (err) {
        console.error('[Testemsg] Erro no teste das figurinhas:', err.message);
        return await reply(sock, msg, '❌ Não foi possível concluir o teste das figurinhas da Pokébola. Confira o arquivo da figurinha e a conexão do bot.');
      }
    }


    case 'rank':
    case 'ranqueada':
      return await handleRankAdmin(sock,msg,args.slice(1),userId,isOwner,prefix);
    case 'menucampeonato':
    case 'campeonato': {
      const remoteJid = msg.key.remoteJid;
      const isGroup = remoteJid.endsWith('@g.us');

      if (!isGroup) {
        return await reply(sock, msg, '❌ O comando *!menucampeonato* deve ser utilizado dentro de um grupo!');
      }

      const action = (args[1] || '').toLowerCase();
      const val = parseInt(args[2]);

      const current = getGroupChampionshipSettings(remoteJid);

      if (action === 'ativar' || action === 'on' || action === '1') {
        updateGroupChampionshipSettings(remoteJid, { championship_mode: 1 });
        const text = `🏆 *MODO CAMPEONATO ATIVADO NESTE GRUPO!* 🏆\n\n` +
          `A partir de agora, todas as batalhas neste grupo seguirão as regras de campeonato:\n` +
          `• ⏱️ Tempo por turno: *${current.championship_turn_time}s*\n` +
          `• 🔄 Limite de trocas: *${current.championship_max_switches} por jogador*\n` +
          `• 🏃 Fugir da batalha = *Derrota Imediata*\n` +
          `• 🚫 Sem recompensas de XP, PokéCoins ou ELO (Apenas a mensagem especial de campeão!).`;
        return await reply(sock, msg, text);
      }

      if (action === 'desativar' || action === 'off' || action === '0') {
        updateGroupChampionshipSettings(remoteJid, { championship_mode: 0 });
        return await reply(sock, msg, '✅ *Modo Campeonato DESATIVADO neste grupo.* As batalhas retornaram ao modo convencional.');
      }

      if (action === 'tempo' || action === 'tempoturno') {
        if (isNaN(val) || val < 5 || val > 300) {
          return await reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato tempo [5-300]* (segundos por turno)`);
        }
        updateGroupChampionshipSettings(remoteJid, { championship_turn_time: val });
        return await reply(sock, msg, `⏱️ *Tempo por turno atualizado para ${val} segundos* neste grupo!`);
      }

      if (action === 'trocas' || action === 'limitetrocas') {
        if (isNaN(val) || val < 0 || val > 10) {
          return await reply(sock, msg, `❌ *Formato inválido!* Use: *${prefix}menucampeonato trocas [0-10]* (limite de trocas por jogador)`);
        }
        updateGroupChampionshipSettings(remoteJid, { championship_max_switches: val });
        return await reply(sock, msg, `🔄 *Limite de trocas por jogador atualizado para ${val}* neste grupo! (Ultrapassar este limite resultará em desqualificação)`);
      }

      // Painel principal do Campeonato
      const statusStr = current.championship_mode === 1 ? '🟢 ATIVADO' : '🔴 DESATIVADO';
      const helpText = `🏆 *PAINEL ADMINISTRATIVO DO MODO CAMPEONATO* 🏆\n\n` +
        `• Status no Grupo: *${statusStr}*\n` +
        `• ⏱️ Tempo por Turno: *${current.championship_turn_time} segundos*\n` +
        `• 🔄 Limite de Trocas: *${current.championship_max_switches} por partida*\n\n` +
        `💡 *Comandos de Configuração (Exclusivos para o Dono):*\n` +
        `👉 *${prefix}menucampeonato ativar* - Ativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato desativar* - Desativa o modo campeonato neste grupo\n` +
        `👉 *${prefix}menucampeonato tempo [segundos]* - Define tempo limite por turno\n` +
        `👉 *${prefix}menucampeonato trocas [quantidade]* - Define limite de trocas por jogador`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: current.championship_mode === 1 ? '🔴 DESATIVAR CAMPEONATO' : '🟢 ATIVAR CAMPEONATO', id: `${prefix}menucampeonato ${current.championship_mode === 1 ? 'desativar' : 'ativar'}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ TEMPO 30S', id: `${prefix}menucampeonato tempo 30` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔄 MAX 2 TROCAS', id: `${prefix}menucampeonato trocas 2` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, helpText, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'setgrupoficial':
    case 'setgrupo':
    case 'linkgrupo':
    case 'grupoficial': {
      const newUrl = args[1];
      if (!newUrl || !newUrl.startsWith('http')) {
        const currentUrl = getSystemSetting('pokemon_group_url', 'Não configurado');
        const text = `💬 *_\`CONFIGURAR LINK DO GRUPO OFICIAL\`_* 💬\n\n` +
          `• Link Atual: *${currentUrl}*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setgrupoficial https://chat.whatsapp.com/Exemplo*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      try { await updateOfficialLink(sock,userId,newUrl); }
      catch (error) { return await reply(sock,msg,'❌ '+error.message); }

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🎮 VER MENU POKÉMON', id: `${prefix}menupoke` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *Link do Grupo Oficial Pokémon atualizado com sucesso!*\n\nNovo Link:\n${newUrl}`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'stats':
    case 'estatisticas': {
      const totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c;
      const totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c;
      const totalShiny = db.prepare('SELECT COUNT(*) as c FROM pokemon WHERE is_shiny = 1').get().c;
      const totalLegendary = db.prepare("SELECT COUNT(*) as c FROM pokemon WHERE rarity IN ('lendario','mitico')").get().c;
      const totalGroups = db.prepare('SELECT COUNT(*) as c FROM group_settings').get().c;

      let text = `📊 *_\`ESTATÍSTICAS GLOBAIS DO SISTEMA\`_* 📊\n\n`;
      text += `👥 Treinadores Cadastrados: *${totalTrainers}*\n`;
      text += `🎮 Pokémon Capturados: *${totalPokemon}*\n`;
      text += `✨ Pokémon Shinies: *${totalShiny}*\n`;
      text += `⭐ Pokémon Lendários: *${totalLegendary}*\n`;
      text += `🏠 Grupos Ativos: *${totalGroups}*\n`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 TOP GLOBAL', id: `${prefix}pokedono topglobal` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'darcoins':
    case 'enviarcoins':
    case 'doarcoins': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const amount = parseInt(remainingArgs[0]) || 0;

      if (!targetId || !amount) {
        const text = `💰 *_\`ENVIAR POKÉCOINS PARA UM TREINADOR\`_* 💰\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarcoins @usuario 10000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins +5516993563248 50000*\n` +
          `• Por número: *${prefix}pokedono enviarcoins 5516993563248 50000*\n` +
          `• Respondendo: *${prefix}pokedono enviarcoins 10000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      db.prepare('UPDATE trainers SET pokecoins = pokecoins + ?, updated_at = ? WHERE id = ?')
        .run(amount, Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} PokéCoins* foram adicionados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'ajustarpoke':
    case 'ajustarpokemon': {
      // !pokedono ajustarpoke <id> [nivel N] [iv_hp N] [iv_atk N] [iv_def N] [iv_spa N] [iv_spd N] [iv_spe N]
      const pokemonId = Number.parseInt(args[1], 10);
      const changes = { ivs: {} };
      for (let i = 2; i < args.length - 1; i += 2) {
        const key = String(args[i]).toLowerCase(), value = Number.parseInt(args[i + 1], 10);
        if (!Number.isInteger(value)) continue;
        if (key === 'nivel' || key === 'level') changes.level = value;
        else if (/^iv_(hp|atk|def|spa|spd|spe)$/.test(key)) changes.ivs[key.slice(3)] = value;
      }
      if (!Number.isInteger(pokemonId) || (!Number.isInteger(changes.level) && !Object.keys(changes.ivs).length)) {
        return await reply(sock, msg, `🛠️ *AJUSTAR POKÉMON (dono)*\n\nUse: *${prefix}pokedono ajustarpoke <id> nivel 100 iv_atk 31 iv_hp 28*\nAtributos de IV: iv_hp, iv_atk, iv_def, iv_spa, iv_spd, iv_spe (0–31).\nO ajuste fica registrado no log de administração.`);
      }
      let result;
      try { result = await adminAdjustPokemon(pokemonId, changes); }
      catch (err) { return await reply(sock, msg, `❌ Não foi possível ajustar: ${err.message}`); }
      if (!result) return await reply(sock, msg, '❌ Pokémon não encontrado.');
      const { pokemon, before, after } = result;
      addLog(LOG_TYPES.ADMIN, { action: 'adjust_pokemon', pokemonId, ownerId: pokemon.owner_id, species: pokemon.species_name, before, after }, msg.key.remoteJid, userId);
      console.log(`[POKEDONO] ${userId} ajustou o Pokémon #${pokemonId} (${pokemon.species_name}) de ${pokemon.owner_id}: ${JSON.stringify(before)} -> ${JSON.stringify(after)}`);
      const sum = values => values.reduce((a, b) => a + (Number(b) || 0), 0);
      return await reply(sock, msg, `✅ *${formatPokemonName(pokemon.species_name)}* #${pokemonId} ajustado!\n\n📈 Nível: ${before.level} → *${after.level}*\n🧬 IVs (HP/Atk/Def/SpA/SpD/Spe): ${before.ivs.join('/')} → *${after.ivs.join('/')}*\n🧬 Soma dos IVs: ${sum(before.ivs)} → *${sum(after.ivs)}*\n📊 Atributos: ${before.stats.join('/')} → *${after.stats.join('/')}*\n\n📝 Registrado no log de administração.`);
    }

    case 'darxp':
    case 'enviarxp':
    case 'doarxp': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const amount = parseInt(remainingArgs[0]) || 0;

      if (!targetId || !amount) {
        const text = `⭐ *_\`ENVIAR XP DE TREINADOR\`_* ⭐\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarxp @usuario 5000*\n` +
          `• Por número: *${prefix}pokedono enviarxp +5516993563248 10000*\n` +
          `• Por número: *${prefix}pokedono enviarxp 5516993563248 10000*\n` +
          `• Respondendo: *${prefix}pokedono enviarxp 5000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      const trainer = getOrCreateTrainer(targetId, msg.key.remoteJid);
      const newExp = (trainer.exp || 0) + amount;
      const newLevel = Math.min(1000, Math.floor(1 + Math.sqrt(newExp / 50)));

      db.prepare('UPDATE trainers SET exp = ?, level = ?, updated_at = ? WHERE id = ?')
        .run(newExp, newLevel, Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${amount.toLocaleString()} XP* adicionados para @${targetId.split('@')[0]}! (Novo Nível: *${newLevel}*)`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'daritem':
    case 'enviaritem':
    case 'doaritem':
    case 'darball':
    case 'enviarball': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const itemKey = remainingArgs[0]?.toLowerCase();
      const qty = parseInt(remainingArgs[1]) || 1;

      if (!targetId || !itemKey) {
        const text = `🎒 *_\`ENVIAR ITEM PARA UM TREINADOR\`_* 🎒\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviaritem @usuario masterball 5*\n` +
          `• Por número: *${prefix}pokedono enviaritem +5516993563248 ultraball 10*\n` +
          `• Por número: *${prefix}pokedono enviaritem 5516993563248 rare_candy 3*\n` +
          `• Respondendo: *${prefix}pokedono enviaritem masterball 5*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      const item = SHOP_ITEMS[itemKey] || POKEBALLS[itemKey] || BERRIES[itemKey] || { name: itemKey, category: 'items', emoji: '📦' };
      const cat = item.category || (POKEBALLS[itemKey] ? 'balls' : BERRIES[itemKey] ? 'berries' : 'items');

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      const settings = JSON.parse(db.prepare('SELECT settings FROM trainers WHERE id = ?').get(targetId)?.settings || '{}');
      if (!settings[cat]) settings[cat] = {};
      settings[cat][itemKey] = (settings[cat][itemKey] || 0) + qty;

      db.prepare('UPDATE trainers SET settings = ?, updated_at = ? WHERE id = ?')
        .run(JSON.stringify(settings), Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ *${qty}x ${item.emoji || '📦'} ${item.name || itemKey}* enviados com sucesso para @${targetId.split('@')[0]}!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'darpokemon':
    case 'enviarpokemon':
    case 'doarpokemon':
    case 'givepokemon':
    case 'sendpokemon': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const pokeSearch = remainingArgs[0];

      if (!targetId || !pokeSearch) {
        const text = `🎁 *_\`ENVIAR POKÉMON PARA UM TREINADOR\`_* 🎁\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono enviarpokemon @usuario mewtwo*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon +5516993563248 charizard shiny*\n` +
          `• Por número: *${prefix}pokedono enviarpokemon 5516993563248 rayquaza 100 shiny*\n` +
          `• Respondendo: *${prefix}pokedono enviarpokemon mewtwo shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin', buttons, msg);
      }

      let level = 50;
      let isShiny = false;

      for (let i = 1; i < remainingArgs.length; i++) {
        const val = remainingArgs[i].toLowerCase();
        if (val === 'shiny' || val === 'true') {
          isShiny = true;
        } else if (!isNaN(parseInt(val))) {
          const parsedLvl = parseInt(val);
          if (parsedLvl > 0 && parsedLvl <= 1000) level = parsedLvl;
        }
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      try {
        getOrCreateTrainer(targetId, msg.key.remoteJid);
        const created = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        });
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `✅ *${formatPokemonName(pokeData.name)}* Nv.${level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado com sucesso para @${targetId.split('@')[0]}! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        );
      } catch (e) {
        return await reply(sock, msg, `❌ Erro ao entregar Pokémon: ${e.message}`);
      }
    }

    case 'darcosmetico':
    case 'doarcosmetico':
    case 'darfundo':
    case 'doarfundo':
    case 'darborda':
    case 'doarborda':
    case 'doar': {
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args, userId);
      const itemSearch = remainingArgs[0]?.toLowerCase();
      const quantity = parseInt(remainingArgs[1]) || 1;

      const registry = getCosmeticRegistry();

      if (!targetId || !itemSearch) {
        let text = `🎁 *_\`DOAR COSMÉTICO (FUNDO OU BORDA)\`_* 🎁\n\n`;
        text += `💡 *Como usar:*\n`;
        text += `• Marcando: *${prefix}pokedono doar @usuario bordadourada*\n`;
        text += `• Por número: *${prefix}pokedono doar 5516993563248 fundosafaridourado*\n`;
        text += `• Respondendo: *${prefix}pokedono doar bordadourada*\n\n`;
        text += `📜 *Cosméticos Disponíveis:*\n`;
        for (const cos of registry) {
          text += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`) - Tipo: ${cos.type.toUpperCase()}\n`;
        }

        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      const cosmetic = getCosmetic(itemSearch);
      if (!cosmetic) {
        let errText = `❌ Cosmético "${itemSearch}" não foi encontrado!\n\n📜 *Cosméticos Cadastrados:*\n`;
        for (const cos of registry) {
          errText += `• ${cos.emoji} *${cos.name}* (\`${cos.id}\`)\n`;
        }
        return await reply(sock, msg, errText);
      }

      getOrCreateTrainer(targetId, msg.key.remoteJid);
      const res = giveCosmetic(targetId, cosmetic.id, quantity);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(
        sock, msg.key.remoteJid,
        null,
        `✅ *${quantity}x ${cosmetic.emoji} ${cosmetic.name}* (${cosmetic.type.toUpperCase()}) doado(s) com sucesso para *@${targetId.split('@')[0]}*!`,
        'Painel Admin Pokedono',
        buttons, msg
      );
    }

    case 'adicionarfundo':
    case 'addfundo':
    case 'adicionafundo': {
      const cosmeticName = args.slice(1).join('_').trim();
      return await cmdAddCosmetic(sock, msg, 'fundo', cosmeticName, prefix);
    }

    case 'adicionarborda':
    case 'addborda':
    case 'adicionaborda': {
      const cosmeticName = args.slice(1).join('_').trim();
      return await cmdAddCosmetic(sock, msg, 'borda', cosmeticName, prefix);
    }

    case 'tempospawn':
    case 'settempospawn':
    case 'spawntempo':
    case 'setspawntempo': {
      if (!isOwner) {
        return await reply(sock, msg, '❌ Apenas o dono do bot pode alterar o tempo de spawn dos grupos!');
      }

      const minutesInput = parseInt(args[1]);
      let targetGroup = args[2] ? args[2].trim() : msg.key.remoteJid;

      if (isNaN(minutesInput) || minutesInput < 1) {
        const text = `⏳ *_\`DEFINIR TEMPO DE SPAWN DE GRUPO\`_* ⏳\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}tempospawn 10* ➔ Define o tempo de spawn do grupo atual para 10 minutos.\n` +
          `• *${prefix}tempospawn 15 1203630123456789@g.us* ➔ Define o tempo para um grupo específico pelo ID.\n\n` +
          `📌 *Tempo Mínimo:* 1 minuto. (O padrão é 15 minutos)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 10 MINUTOS', id: `${prefix}tempospawn 10` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 15 MINUTOS', id: `${prefix}tempospawn 15` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⏱️ 20 MINUTOS', id: `${prefix}tempospawn 20` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando de Administrador', buttons, msg);
      }

      if (!targetGroup.includes('@g.us')) {
        targetGroup = `${targetGroup}@g.us`;
      }

      const db = getDB();
      let settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup);
      if (!settings) {
        db.prepare('INSERT OR IGNORE INTO group_settings (group_id, pokemon_enabled, spawn_timer_minutes) VALUES (?, 1, ?)').run(targetGroup, minutesInput);
      } else {
        db.prepare('UPDATE group_settings SET spawn_timer_minutes = ? WHERE group_id = ?').run(minutesInput, targetGroup);
      }

      settings = db.prepare('SELECT * FROM group_settings WHERE group_id = ?').get(targetGroup);
      if (settings && settings.pokemon_enabled) {
        startAutoSpawn(sock, targetGroup, minutesInput);
      }

      const isCurrentGroup = targetGroup === msg.key.remoteJid;
      const targetDisplay = isCurrentGroup ? 'neste grupo' : `no grupo \`${targetGroup}\``;

      const text = `✅ *TEMPO DE SPAWN ATUALIZADO COM SUCESSO!* ✅\n\n` +
        `⏱️ *Novo Intervalo:* ~*${minutesInput} minutos*\n` +
        `📍 *Grupo:* ${targetDisplay}\n` +
        `⚡ *Status do AutoSpawn:* ${settings?.pokemon_enabled ? '🟢 Ativado (Timer reiniciado com o novo tempo)' : '🔴 Desativado (O tempo de ' + minutesInput + ' min será usado quando ativar o ModoPoke)'}`;

      return await reply(sock, msg, text);
    }

    case 'pegarpokemon':
    case 'pegar':
    case 'getpokemon': {
      const pokeSearch = args[1];
      const isShiny = args[2] === 'shiny' || args[2] === 'true' || args[3] === 'shiny' || args[3] === 'true';
      const levelInput = parseInt(args[2]);
      const level = !isNaN(levelInput) && levelInput > 0 ? levelInput : 100;

      if (!pokeSearch) {
        const text = `👑 *_\`PEGAR POKÉMON DE GRAÇA (DONO)\`_* 👑\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono pegarpokemon mewtwo*\n` +
          `• *${prefix}pokedono pegarpokemon rayquaza shiny*\n` +
          `• *${prefix}pokedono pegarpokemon charizard 100 shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '👑 PEGAR MEWTWO', id: `${prefix}pokedono pegarpokemon mewtwo` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ PEGAR RAYQUAZA SHINY', id: `${prefix}pokedono pegarpokemon rayquaza shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Exclusivo do Dono', buttons, msg);
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      try {
        await getOrCreateTrainer(userId, msg.pushName || 'Pokedono');
        const created = await createPokemon(userId, msg.key.remoteJid, pokeData.id, {
          level,
          isShiny,
          caughtIn: 'masterball'
        });
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📦 VER BOX', id: `${prefix}pk box` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(
          sock, msg.key.remoteJid,
          null,
          `🎉 *${formatPokemonName(pokeData.name)}* Nv.${created.level} ${isShiny ? '✨ (Shiny)' : ''} foi adicionado à sua conta! (ID: #${created.id})`,
          'Painel Admin Pokedono', buttons, msg
        );
      } catch (e) {
        return await reply(sock, msg, `❌ Erro ao adicionar Pokémon: ${e.message}`);
      }
    }

    case 'resetranked':
      return await handleRankAdmin(sock,msg,['temporada','encerrar',...(args[1]==='confirmar'?['confirmar']:[])],userId,isOwner,prefix);

    case 'bantrainer':
    case 'banir': {
      const { targetId } = parseTargetUserAndArgs(msg, args);
      if (!targetId) return await reply(sock, msg, `❌ Uso: *${prefix}pokedono banir @usuario* ou *${prefix}pokedono banir +5516993563248*`);

      db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 1), updated_at = ? WHERE id = ?")
        .run(Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🔓 DESBANIR', id: `${prefix}pokedono desbanir ${targetId}` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `⛔ Treinador @${targetId.split('@')[0]} foi banido do sistema Pokémon!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'unbantrainer':
    case 'desbanir': {
      const { targetId } = parseTargetUserAndArgs(msg, args);
      if (!targetId) return await reply(sock, msg, `❌ Uso: *${prefix}pokedono desbanir @usuario* ou *${prefix}pokedono desbanir +5516993563248*`);

      db.prepare("UPDATE trainers SET settings = json_set(COALESCE(settings,'{}'), '$.banned', 0), updated_at = ? WHERE id = ?")
        .run(Date.now(), targetId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Treinador @${targetId.split('@')[0]} foi desbanido com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'megaraid':
    case 'spawnmegaraid':
    case 'megaraidspawn':
    case 'criarmegaraid': {
      const gId = msg.key.remoteJid;
      const requestedLevel = Number.parseInt(args[1], 10);
      const result = await createRaid(gId, userId, null, true, Number.isFinite(requestedLevel) ? requestedLevel : null);
      if (!result.success) {
        return await reply(sock, msg, result.message || '❌ Erro ao criar Mega Raid.');
      }

      if (await announceMegaRaid(sock, gId, result)) return;
      return await reply(sock, msg, result.message);
    }

    case 'spawnforcar': {
      const groupId = args[1] || msg.key.remoteJid;
      return await reply(sock, msg, `✅ Spawn forçado para o grupo ${groupId}!`);
    }

    case 'setbioma': {
      let groupId = args[1];
      let biome = args[2];

      const validBiomes = ['floresta', 'montanha', 'oceano', 'caverna', 'cidade', 'vulcao', 'tundra', 'safari'];

      if (validBiomes.includes(groupId)) {
        biome = groupId;
        groupId = msg.key.remoteJid;
      }

      if (!groupId || !biome || !validBiomes.includes(biome)) {
        const text = `🌲 *_\`DEFINIR BIOMA DO GRUPO\`_* 🌲\n\n` +
          `Biomas válidos:\n` +
          `• 🌲 *floresta* | ⛰️ *montanha* | 🌊 *oceano* | 🕳️ *caverna*\n` +
          `• 🏙️ *cidade* | 🌋 *vulcao* | ❄️ *tundra* | 🦁 *safari*\n\n` +
          `💡 Exemplo: *${prefix}pokedono setbioma floresta*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌲 FLORESTA', id: `${prefix}pokedono setbioma floresta` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⛰️ MONTANHA', id: `${prefix}pokedono setbioma montanha` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🌊 OCEANO', id: `${prefix}pokedono setbioma oceano` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      db.prepare('INSERT OR IGNORE INTO group_settings (group_id) VALUES (?)').run(groupId);
      db.prepare('UPDATE group_settings SET biome = ? WHERE group_id = ?').run(biome, groupId);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Bioma do grupo alterado com sucesso para: *${biome.toUpperCase()}*!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'spawnpoke':
    case 'spawnpokegp':
    case 'spawngp':
    case 'spawnpokegroup':
    case 'spawngrupo': {
      const currentJid = msg.key.remoteJid;
      const isGroupMsg = currentJid.endsWith('@g.us');

      // Copia argumentos sem o subcomando
      const remainingArgs = [...args.slice(1)];

      if (remainingArgs.length === 0) {
        const text = `🐣 *_\`SPAWNAR POKÉMON (DONO)\`_* 🐣\n\n` +
          `💡 *Como usar:*\n` +
          `• Por ID do grupo + Nível: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50*\n` +
          `• Por ID numérico + Shiny: *${prefix}pokedono spawnpoke 1203630485938495 charizard 100 shiny*\n` +
          `• No grupo atual (gp): *${prefix}pokedono spawnpoke gp Rayquaza 80*\n` +
          `• No grupo atual: *${prefix}pokedono spawnpokegp pikachu 50 shiny*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐣 MEWTWO NV.50 AQUI', id: `${prefix}pokedono spawnpoke gp mewtwo 50` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '✨ CHARIZARD SHINY NV.100', id: `${prefix}pokedono spawnpoke gp charizard 100 shiny` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg);
      }

      let gId = null;
      let pokeSearch = null;
      let isShiny = false;
      let forcedLevel = null;

      // Verificar se o primeiro argumento indica o grupo atual ou um ID de grupo
      const firstArg = remainingArgs[0].toLowerCase();

      if (['gp', 'here', 'atual', 'este'].includes(firstArg)) {
        if (!isGroupMsg) return await reply(sock, msg, '❌ O atalho "gp" só pode ser usado dentro de um grupo!');
        gId = currentJid;
        remainingArgs.shift();
      } else if (firstArg.endsWith('@g.us')) {
        gId = firstArg;
        remainingArgs.shift();
      } else if (/^\d{10,25}(-\d+)?$/.test(firstArg)) {
        gId = `${firstArg}@g.us`;
        remainingArgs.shift();
      } else if (subCmd === 'spawnpokegp' && isGroupMsg) {
        gId = currentJid;
      }

      // Se gId ainda não foi definido:
      // Se tiver 2 ou mais args e o primeiro for numérico longo, assume que é ID de grupo
      if (!gId && remainingArgs.length >= 2 && /^\d{10,25}/.test(remainingArgs[0])) {
        gId = remainingArgs[0].endsWith('@g.us') ? remainingArgs[0] : `${remainingArgs[0]}@g.us`;
        remainingArgs.shift();
      } else if (!gId && isGroupMsg) {
        // Fallback: se estiver em um grupo, assume que o grupo destino é o atual
        gId = currentJid;
      }

      if (!gId) {
        return await reply(sock, msg, `❌ Por favor, informe o ID do grupo ou use "gp" no grupo!\n💡 Exemplo: *${prefix}pokedono spawnpoke 1203630485938495@g.us mewtwo 50* ou *${prefix}pokedono spawnpoke gp pikachu 100*`);
      }

      // Processar Pokémon, opção de Shiny e Nível dos argumentos restantes
      for (const arg of remainingArgs) {
        const val = arg.toLowerCase();
        if (val === 'shiny' || val === 'true') {
          isShiny = true;
        } else if (/^(lvl|level|nv|nivel)?(\d{1,3})$/i.test(val)) {
          const match = val.match(/\d{1,3}/);
          if (match) {
            const num = parseInt(match[0]);
            if (num >= 1 && num <= 100) {
              forcedLevel = num;
            }
          }
        } else if (!pokeSearch) {
          pokeSearch = arg;
        }
      }

      if (!pokeSearch) {
        return await reply(sock, msg, `❌ Informe o nome ou ID do Pokémon!\n💡 Exemplo: *${prefix}pokedono spawnpoke ${gId} mewtwo 50*`);
      }

      const pokeData = await getPokemon(pokeSearch);
      if (!pokeData) return await reply(sock, msg, '❌ Pokémon não encontrado!');

      // Garante que a tabela de configurações do grupo exista e o ModoPoke esteja ATIVO (1)
      const groupSettings = db.prepare('SELECT pokemon_enabled FROM group_settings WHERE group_id = ?').get(gId);
      if (!groupSettings) {
        db.prepare(`
          INSERT INTO group_settings (group_id, pokemon_enabled, spawn_rate, spawn_interval, biome, weather)
          VALUES (?, 1, 0.15, 180000, ?, 'limpo')
        `).run(gId, getCurrentBiomeByTime());
      } else if (!groupSettings.pokemon_enabled) {
        db.prepare('UPDATE group_settings SET pokemon_enabled = 1 WHERE group_id = ?').run(gId);
      }

      const spawn = await spawnPokemon(gId, pokeData.id, isShiny, forcedLevel);
      if (!spawn) return await reply(sock, msg, '❌ Não foi possível realizar o spawn no grupo informado.');

      const sentSuccess = await sendSpawnMessageWithButtons(sock, gId, spawn, prefix, msg);

      if (gId !== currentJid) {
        if (!sentSuccess) {
          return await reply(sock, msg, `⚠️ O Pokémon foi registrado no banco de dados, mas *falhou ao enviar a mensagem no grupo ${gId}*.\n\n💡 Verifique se o bot está presente nesse grupo e se tem permissão para enviar mensagens.`);
        }
        return await reply(sock, msg, `✅ Pokémon *${formatPokemonName(pokeData.name)}* ${isShiny ? '✨ (Shiny)' : ''} *(Nv. ${spawn.level})* spawnado com sucesso no grupo *${gId}*!`);
      }
      return;
    }

    case 'grupos':
    case 'gruposon':
    case 'listagrupos':
    case 'pkgrupos': {
      const activeGroups = db.prepare('SELECT group_id, biome, weather, last_spawn FROM group_settings WHERE pokemon_enabled = 1').all();

      if (!activeGroups || activeGroups.length === 0) {
        return await reply(sock, msg, '❌ Nenhum grupo está com o ModoPoke ativado no momento.');
      }

      let text = `📋 *GRUPOS ATIVOS COM MODOPOKE* (${activeGroups.length})\n\n`;

      for (let i = 0; i < activeGroups.length; i++) {
        const g = activeGroups[i];
        let name = 'Grupo desconhecido ou sem acesso';
        let memberCount = 0;

        try {
          if (sock.groupMetadata) {
            const meta = await sock.groupMetadata(g.group_id);
            if (meta?.subject) name = meta.subject;
            if (meta?.participants) memberCount = meta.participants.length;
          }
        } catch (e) {}

        text += `*${i + 1}. ${name}*\n`;
        text += `   🆔 ID: \`${g.group_id}\`\n`;
        text += `   👥 Membros: ${memberCount > 0 ? memberCount : 'N/A'}\n`;
        text += `   🌿 Bioma: *${(g.biome || 'floresta').toUpperCase()}*\n\n`;
      }

      text += `💡 *Dica:* Copie o ID do grupo desejado para dar spawn manual:\n`;
      text += `*${prefix}pokedono spawnpoke [ID_GRUPO] [pokemon] [nivel?] [shiny?]*`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📢 TRANSMISSÃO POKÉMON', id: `${prefix}pokedono transmissao ` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'transmissao':
    case 'broadcast':
    case 'avisopoke':
    case 'bcpoke': {
      const bcText = args.slice(1).join(' ').trim();
      if (!bcText) {
        return await reply(sock, msg, `❌ Digite o texto da transmissão!\n\n💡 Exemplo: *${prefix}pokedono transmissao Evento de Spawn Lendário ativado em todos os grupos!*`);
      }

      const activeGroups = db.prepare('SELECT group_id FROM group_settings WHERE pokemon_enabled = 1').all();
      if (!activeGroups || activeGroups.length === 0) {
        return await reply(sock, msg, '❌ Nenhum grupo ativo com ModoPoke encontrado para transmitir.');
      }

      let stickerMessage;
      try {
        stickerMessage = await preparePokeballSticker(sock);
      } catch (errSticker) {
        console.error('[Transmissão Poke] Erro ao preparar Pokébola:', errSticker.message);
        return await reply(sock, msg, '❌ Não foi possível preparar a figurinha da Pokébola. Verifique o arquivo assets/pokebola-transmissao.webp e tente novamente.');
      }

      await reply(sock, msg, `🚀 *INICIANDO TRANSMISSÃO POKÉMON*\n\nEnviando para *${activeGroups.length} grupos* ativados com marcação de todos os membros e ${POKEBALL_STICKER_COUNT} figurinhas de Pokébola em cada aviso...`);

      let successCount = 0;
      let failCount = 0;
      let stickerSuccessCount = 0;
      let stickerFailCount = 0;

      for (const g of activeGroups) {
        try {
          const groupId = g.group_id;
          let mentions = [];

          try {
            if (sock.groupMetadata) {
              const meta = await sock.groupMetadata(groupId);
              if (meta?.participants) {
                mentions = meta.participants.map(p => p.id);
              }
            }
          } catch (errMeta) {
            console.warn(`[Transmissão Poke] Erro ao carregar membros do grupo ${groupId}:`, errMeta.message);
          }

          const messageText = `📢 *TRANSMISSÃO POKÉMON* 📢\n\n${bcText}\n\n👑 *Aviso Oficial do Dono*`;
          const payload = { text: messageText };
          if (mentions.length > 0) {
            payload.mentions = mentions;
          }

          const sentMessage = await sock.sendMessage(groupId, payload);
          successCount++;

          // A associação aponta para o aviso enviado pelo bot neste grupo.
          try {
            const result = await sendPokeballStickerReactions(sock, groupId, sentMessage?.key, stickerMessage);
            stickerSuccessCount += result.sent;
            stickerFailCount += result.failed;
          } catch (errSticker) {
            stickerFailCount += POKEBALL_STICKER_COUNT;
            console.error(`[Transmissão Poke] Erro nas figurinhas para ${groupId}:`, errSticker.message);
          }

          await new Promise(r => setTimeout(r, 1200));
        } catch (errSend) {
          console.error(`[Transmissão Poke] Erro ao enviar para ${g.group_id}:`, errSend.message);
          failCount++;
        }
      }

      return await reply(sock, msg, `✅ *TRANSMISSÃO POKÉMON CONCLUÍDA!*\n\n🟢 Grupos alcançados com sucesso: *${successCount}*\n🔴 Falhas no aviso: *${failCount}*\n\n🎨 Figurinhas enviadas: *${stickerSuccessCount}*\n❌ Falhas nas figurinhas: *${stickerFailCount}*`);
    }

    case 'resetall':
    case 'resetartudo':
    case 'resetarsistema': {
      const step = args[1]?.toLowerCase();

      if (step === 'confirm1') {
        const text = `🚨 *_\`CONFIRMAÇÃO FINAL (2/2)\`_* 🚨\n\n` +
          `⚠️ Esta ação apagará *TODOS* os treinadores, Pokémon capturados, inventários, clans, batalhas, pokédex e progresso do bot!\n\n` +
          `🔥 *TODOS OS DADOS SERÃO PERDIDOS PERMANENTEMENTE E NÃO HÁ COMO RECUPERAR!*\n\n` +
          `Tem certeza absoluta de que deseja executar o RESET COMPLETO do sistema Pokémon?`;

        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '💣 EXECUTAR RESET GERAL (2/2)', id: `${prefix}pokedono resetall confirm2` }) },
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR E MANTER DADOS', id: `${prefix}pokedono` }) }
        ];

        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Aviso Crítico de Reset', buttons, msg);
      }

      if (step === 'confirm2') {
        try {
          resetPokemonDatabase();

          const text = `✅ *SISTEMA POKÉMON RESETADO COM SUCESSO!* 🎉\n\n` +
            `• Todos os Pokémon foram apagados.\n` +
            `• Todos os Treinadores e contas foram resetadas.\n` +
            `• Inventários, Pokédex e Rankings foram limpos.\n\n` +
            `✨ O sistema está 100% limpo e pronto para um novo começo!`;

          const buttons = [
            { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
          ];

          return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Sistema Pokémon MMORPG', buttons, msg);
        } catch (e) {
          return await reply(sock, msg, `❌ Erro ao resetar banco de dados: ${e.message}`);
        }
      }

      // Passo 1: Primeira Confirmação (1/2)
      const text = `⚠️ *_\`RESET DO SISTEMA POKÉMON (1/2)\`_* ⚠️\n\n` +
        `Você solicitou o **RESET COMPLETO** de todo o banco de dados do Pokémon MMORPG.\n\n` +
        `O que será DELETADO permanentemente:\n` +
        `• 🎮 Todos os Pokémon capturados por todos os jogadores\n` +
        `• 👥 Todos os perfis de Treinadores e PokéCoins acumulados\n` +
        `• 🎒 Todos os inventários de itens, Pokébolas e Berries\n` +
        `• 📖 Registros da Pokédex, Clãs, Batalhas e Raids\n\n` +
        `Clique no botão abaixo para ir para a confirmação final ou cancele.`;

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚠️ CONFIRMAR RESET (1/2)', id: `${prefix}pokedono resetall confirm1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '❌ CANCELAR', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Confirmação 1 de 2', buttons, msg);
    }

    case 'topglobal': {
      const top = db.prepare('SELECT * FROM trainers ORDER BY total_catches DESC LIMIT 15').all();
      let text = `🌍 *_\`TOP 15 GLOBAL (CAPTURAS)\`_* 🌍\n\n`;
      top.forEach((t, i) => {
        text += `${i + 1}. *${t.name || t.id.split('@')[0]}* - ${t.total_catches || 0} capturas (Nv.${t.level || 1})\n`;
      });

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'setpetxp':
    case 'petxp': {
      const amount = parseInt(args[1]);
      if (isNaN(amount) || amount < 0) {
        const current = getSystemSetting('pet_xp_rate', '5000');
        const text = `⭐ *_\`CONFIGURAR XP PASSIVO DO POKÉPET\`_* ⭐\n\n` +
          `• Taxa Atual: *${parseInt(current).toLocaleString()} XP/hora*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetxp 5000*\n` +
          `• *${prefix}pokedono setpetxp 10000*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pet_xp_rate', amount);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de XP passivo do PokéPet alterada para *+${amount.toLocaleString()} XP/hora* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'setpetdecay':
    case 'petdecay': {
      const amount = parseInt(args[1]);
      if (isNaN(amount) || amount < 0 || amount > 100) {
        const current = getSystemSetting('pet_decay_rate', '20');
        const text = `📉 *_\`CONFIGURAR DECAIMENTO DO POKÉPET\`_* 📉\n\n` +
          `• Perda Atual: *-${current}% nos status a cada 30 minutos*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setpetdecay 15* (Mais lento)\n` +
          `• *${prefix}pokedono setpetdecay 20* (Padrão)\n` +
          `• *${prefix}pokedono setpetdecay 30* (Mais rápido)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pet_decay_rate', amount);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🐾 VER POKÉPET', id: `${prefix}pkpet` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Taxa de decaimento do PokéPet alterada para *-${amount}% nos status a cada 30 minutos*!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'cancelraid':
    case 'cancelarraid':
    case 'desfazerraid':
    case 'fimraid': {
      const raidId = Number.parseInt(args[1], 10);
      const closed = cancelRaids(msg.key.remoteJid, Number.isFinite(raidId) ? raidId : null);
      return await reply(sock, msg, closed ? `✅ ${closed} raid(s) encerrada(s) neste grupo, sem recompensa.` : '⚠️ Não há raid aberta neste grupo' + (Number.isFinite(raidId) ? ` com o ID ${raidId}.` : '.'));
    }

    case 'resetliga':
    case 'resetarliga':
    case 'liberarliga': {
      const confirmed = String(args[1] || '').toLowerCase() === 'confirmar';
      const summary = resetPokemonLeague({ apply: confirmed });
      if (!confirmed) {
        return await reply(sock, msg, `🏆 *RESETAR A LIGA POKÉMON*

• Campeões que perdem o título: *${summary.champions}*
• Jogadores com cooldown de 15 dias liberado: *${summary.cooldowns}*

Insígnias e o progresso de quem ainda não venceu a Liga não mudam.

Para aplicar, envie: *${prefix}pokedono resetliga confirmar*`);
      }
      return await reply(sock, msg, `✅ *LIGA RESETADA!*

• Campeões resetados: *${summary.champions}*
• Cooldowns removidos: *${summary.cooldowns}*

Todos já podem desafiar a Elite Four.`);
    }

    case 'resetginasio':
    case 'resetarginasio':
    case 'resetgym': {
      // !pokedono resetginasio <nome | número | ID | @jogador> [confirmar]
      const confirmed = String(args[args.length - 1] || '').toLowerCase() === 'confirmar';
      const queryArgs = args.slice(1, confirmed ? -1 : undefined);
      const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
      const matches = findTrainersForAdmin(mentioned || queryArgs.join(' '));
      const describe = t => `• *${t.name || 'Sem nome'}*\n  🆔 ${t.id}\n  🏅 ${t.badges.length}/8 insígnias | Elite: ${t.elite_progress || 0}/4${t.is_champion ? ' | 👑 Campeão' : ''}`;
      if (!queryArgs.length && !mentioned) {
        return await reply(sock, msg, `🏟️ *RESETAR GINÁSIO DE UM JOGADOR (dono)*\n\nFunciona de qualquer grupo; o jogador não precisa estar nele.\n\n• Pelo nome: *${prefix}pokedono resetginasio YANG777*\n• Pelo ID: *${prefix}pokedono resetginasio <id>*\n\nZera insígnias, Elite Four, título de campeão e cooldowns. Pokémon, moedas e itens não mudam.`);
      }
      if (!matches.length) return await reply(sock, msg, '❌ Nenhum jogador encontrado com esse nome ou ID.');
      if (matches.length > 1) {
        return await reply(sock, msg, `🔎 *${matches.length} jogadores encontrados:*\n\n${matches.map(describe).join('\n\n')}\n\nUse o ID: *${prefix}pokedono resetginasio <id>*`);
      }
      const target = matches[0];
      if (!confirmed) {
        return await reply(sock, msg, `🏟️ *RESETAR GINÁSIO*\n\n${describe(target)}\n\nVai zerar: insígnias, Elite Four, título de campeão e cooldowns de derrota.\nPokémon, moedas e itens não mudam.\n\nPara aplicar: *${prefix}pokedono resetginasio ${target.id} confirmar*`);
      }
      const before = resetPlayerGymProgress(target.id);
      if (!before) return await reply(sock, msg, '❌ Jogador não encontrado.');
      addLog(LOG_TYPES.ADMIN, { action: 'reset_player_gym', trainerId: target.id, name: target.name, before }, msg.key.remoteJid, userId);
      console.log(`[POKEDONO] ${userId} resetou o ginásio de ${target.id} (${target.name}): ${JSON.stringify(before)}`);
      return await reply(sock, msg, `✅ *Ginásio resetado!*\n\n👤 *${target.name || target.id}*\n🏅 Insígnias: ${target.badges.length}/8 → *0/8*\n🏆 Elite Four e título de campeão zerados.\n\nEle já pode desafiar os ginásios do começo.\n📝 Registrado no log de administração.`);
    }

    case 'setraidcooldown':
    case 'raidcooldown':
    case 'cooldownraid':
    case 'setraidcootdown':
    case 'setraidcd':
    case 'raidcd': {
      const hours = parseFloat(args[1]);
      if (isNaN(hours) || hours < 0) {
        const current = getSystemSetting('raid_cooldown_hours', '6');
        const text = `⏳ *_\`CONFIGURAR COOLDOWN DA RAID\`_* ⏳\n\n` +
          `• Cooldown Atual: *${current} hora(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setraidcooldown 2* (2 horas)\n` +
          `• *${prefix}pokedono setraidcooldown 0.5* (30 minutos)\n` +
          `• *${prefix}pokedono setraidcooldown 6* (Padrão 6h)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('raid_cooldown_hours', hours);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🚨 VER RAIDS', id: `${prefix}pk raid` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de cooldown para criar/entrar em Raids alterado para *${hours} hora(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'setcurajoy':
    case 'curajoy':
    case 'tempojoy':
    case 'joycooldown':
    case 'curacd':
    case 'setcuracd':
    case 'sethealcooldown':
    case 'healcooldown':
    case 'curacooldown':
    case 'setcuracooldown':
    case 'setjoycooldown': {
      const minutes = parseInt(args[1]);
      if (isNaN(minutes) || minutes < 0) {
        const current = getSystemSetting('pokemon_joy_cooldown_min', '60');
        const text = `🏥 *_\`CONFIGURAR RECARGA DA ENFERMEIRA JOY\`_* 🏥\n\n` +
          `• Cooldown Atual: *${current} minuto(s)*\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono curajoy 30* (30 minutos)\n` +
          `• *${prefix}pokedono curajoy 15* (15 minutos)\n` +
          `• *${prefix}pokedono curajoy 0* (Sem recarga / Cura instantânea)\n` +
          `• *${prefix}pokedono curajoy 60* (Padrão 1 hora)`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting('pokemon_joy_cooldown_min', minutes);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 TESTAR CURA', id: `${prefix}pk curar` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, `✅ Tempo de recarga para curar Pokémon na Enfermeira Joy alterado para *${minutes} minuto(s)* com sucesso!`, 'Painel Admin Pokedono', buttons, msg);
    }

    case 'pkvencedor1':
    case 'vencedor1':
    case 'pkvencedor2':
    case 'vencedor2':
    case 'pkvencedor3':
    case 'vencedor3': {
      const place = subCmd.includes('1') ? 1 : subCmd.includes('2') ? 2 : 3;
      const { targetId, remainingArgs } = parseTargetUserAndArgs(msg, args);

      const defaults = {
        1: { coins: 100000, xp: 50000, pokemon: 'mewtwo', level: 100, isShiny: true, title: '🥇 1º LUGAR (CAMPEÃO)' },
        2: { coins: 50000, xp: 25000, pokemon: 'rayquaza', level: 80, isShiny: false, title: '🥈 2º LUGAR (VICE-CAMPEÃO)' },
        3: { coins: 25000, xp: 10000, pokemon: 'dragonite', level: 70, isShiny: false, title: '🥉 3º LUGAR (TERCEIRO COLOCADO)' }
      };

      const def = defaults[place];
      const coins = parseInt(getSystemSetting(`pkvencedor${place}_coins`, def.coins)) || def.coins;
      const xp = parseInt(getSystemSetting(`pkvencedor${place}_xp`, def.xp)) || def.xp;
      const configuredPoke = getSystemSetting(`pkvencedor${place}_pokemon`, def.pokemon);
      const configuredLevel = parseInt(getSystemSetting(`pkvencedor${place}_level`, def.level)) || def.level;

      // Parsing flexível de Pokémon e Nível nos argumentos
      let pokeSearch = configuredPoke;
      let pokeLevel = configuredLevel;

      const arg0 = remainingArgs[0]?.trim();
      const arg1 = remainingArgs[1]?.trim();

      if (arg0) {
        if (!isNaN(parseInt(arg0))) {
          pokeLevel = Math.max(1, Math.min(100, parseInt(arg0)));
        } else {
          pokeSearch = arg0;
          if (arg1 && !isNaN(parseInt(arg1))) {
            pokeLevel = Math.max(1, Math.min(100, parseInt(arg1)));
          }
        }
      }

      if (!targetId) {
        const text = `🏆 *_\`PREMIAÇÃO DE VENCEDOR (${def.title})\`_* 🏆\n\n` +
          `• PokéCoins Configurados: *+${coins.toLocaleString()} 🪙*\n` +
          `• XP de Treinador Configurado: *+${xp.toLocaleString()} XP*\n` +
          `• Pokémon Configurado: *${formatPokemonName(configuredPoke)} Nv.${configuredLevel}*\n\n` +
          `💡 *Como usar (marcando, por número ou respondendo):*\n` +
          `• Marcando: *${prefix}pokedono pkvencedor${place} @usuario*\n` +
          `• Por número: *${prefix}pokedono pkvencedor${place} +5516993563248*\n` +
          `• Respondendo: *${prefix}pokedono pkvencedor${place}*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Comando Admin Pokedono', buttons, msg);
      }

      // Conceder PokéCoins e XP ao Treinador Vencedor
      const targetTrainer = getOrCreateTrainer(targetId, msg.key.remoteJid);
      addCoins(targetId, msg.key.remoteJid, coins);
      addTrainerExp(targetId, msg.key.remoteJid, xp);

      // Entregar o Pokémon de Prêmio
      let createdPokemon = null;
      let pokeData = null;
      if (pokeSearch) {
        pokeData = await getPokemon(pokeSearch).catch(() => null);
        if (pokeData) {
          try {
            createdPokemon = await createPokemon(targetId, msg.key.remoteJid, pokeData.id, {
              level: pokeLevel,
              isShiny: def.isShiny,
              caughtIn: 'masterball'
            });
          } catch (e) {
            console.error('[Pokedono] Erro ao criar Pokémon prêmio:', e);
          }
        }
      }

      const pokeName = pokeData ? formatPokemonName(pokeData.name) : formatPokemonName(configuredPoke);

      let text = `🎉 *PARABÉNS AO VENCEDOR! ${def.title}* 🎉\n\n` +
        `O treinador *@${targetId.split('@')[0]}* recebeu a premiação oficial do Pokedono por seu grande desempenho!\n\n` +
        `🎁 *RECOMPENSAS ENTREGUES:*\n` +
        `💰 *+${coins.toLocaleString()} PokéCoins*\n` +
        `⭐ *+${xp.toLocaleString()} XP de Treinador*\n`;

      if (createdPokemon) {
        text += `🐉 *1x ${pokeName} Nv.${pokeLevel} ${def.isShiny ? '✨ (Shiny)' : ''}* (#${createdPokemon.id})`;
      }

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ VER TIME', id: `${prefix}pk time` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 VER RANKING', id: `${prefix}pktopglobal` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];

      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        text,
        'Campeonato Pokémon - Pokedono',
        buttons,
        msg
      );
    }

    case 'setvencedor':
    case 'setvencedores': {
      const place = parseInt(args[1]);
      const coins = parseInt(args[2]);
      const xp = parseInt(args[3]);
      const poke = args[4]?.toLowerCase();
      const level = parseInt(args[5]) || (place === 1 ? 100 : place === 2 ? 80 : 70);

      if (![1, 2, 3].includes(place) || isNaN(coins) || isNaN(xp) || !poke) {
        const text = `⚙️ *_\`RECOMPENSAS DOS VENCEDORES\`_* ⚙️\n\n` +
          `💡 *Como usar:*\n` +
          `• *${prefix}pokedono setvencedor [lugar 1-3] [coins] [xp] [pokemon] [nivel]*\n\n` +
          `📌 *Exemplo:*\n` +
          `• *${prefix}pokedono setvencedor 1 150000 60000 mewtwo 100*\n` +
          `• *${prefix}pokedono setvencedor 2 75000 30000 rayquaza 80*\n` +
          `• *${prefix}pokedono setvencedor 3 30000 15000 dragonite 70*`;
        const buttons = [
          { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
        ];
        return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel Admin Pokedono', buttons, msg);
      }

      setSystemSetting(`pkvencedor${place}_coins`, coins);
      setSystemSetting(`pkvencedor${place}_xp`, xp);
      setSystemSetting(`pkvencedor${place}_pokemon`, poke);
      setSystemSetting(`pkvencedor${place}_level`, level);

      const buttons = [
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚙️ PAINEL ADMIN', id: `${prefix}pokedono` }) }
      ];
      return await sendInteractiveMessage(
        sock,
        msg.key.remoteJid,
        null,
        `✅ *Premiação pré-definida do ${place}º Lugar atualizada com sucesso!*\n\n` +
        `💰 PokéCoins: *+${coins.toLocaleString()} 🪙*\n` +
        `⭐ XP: *+${xp.toLocaleString()} XP*\n` +
        `🎁 Pokémon: *${formatPokemonName(poke)} Nv.${level}*`,
        'Painel Admin Pokedono',
        buttons,
        msg
      );
    }

    case 'safari':
    case 'setsafari':
    case 'biomasafari': {
      const durationStr = args[1] || '30m';
      const durationMs = parseDurationMs(durationStr);
      const groupId = msg.key.remoteJid;
      const until = await activateSafariBiome(groupId, durationMs, sock);
      const mins = Math.round(durationMs / 60000);
      const text = `🦁 *BIOMA SAFARI ATIVADO PELO DONO!*\n\n` +
        `📍 Grupo: *${groupId}*\n` +
        `⏱️ Tempo Ativo: *${mins >= 60 ? `${(mins / 60).toFixed(1)} hora(s)` : `${mins} minutos`}*\n\n` +
        `✨ Durante este período, o bioma Safari estará ativo com taxa elevada de Pokémon raros e lendários!`;
      return await reply(sock, msg, text);
    }

    case 'help':
    default: {
      const totalTrainers = db.prepare('SELECT COUNT(*) as c FROM trainers').get().c;
      const totalPokemon = db.prepare('SELECT COUNT(*) as c FROM pokemon').get().c;

      const currentPetXp = getSystemSetting('pet_xp_rate', '5000');
      const currentPetDecay = getSystemSetting('pet_decay_rate', '20');
      const currentRaidCd = getSystemSetting('raid_cooldown_hours', '6');
      const currentJoyCd = getSystemSetting('pokemon_joy_cooldown_min', '60');

      let text = `👑 *_\`PAINEL ADMINISTRATIVO POKEDONO\`_* 👑\n\n`;
      text += `📊 Sistema: *${totalTrainers} Treinadores* | *${totalPokemon} Pokémon Capturados*\n`;
      text += `🐾 XP Pet: *+${parseInt(currentPetXp).toLocaleString()} XP/h* | Decay: *-${currentPetDecay}%/30m*\n`;
      text += `🚨 Cooldown Raid: *${currentRaidCd}h* | 🏥 Cooldown Joy: *${currentJoyCd} min*\n\n`;
      text += `Selecione no menu de ações abaixo para gerenciar estatísticas, biomas, spawns e configurações:`;

      const currentGroupId = msg.key.remoteJid;

      const adminRows = [
        { header: '🏆 Campeonato', title: '🏆 Gerenciar Modo Campeonato', description: 'Ativar/Desativar e definir regras do Modo Campeonato no grupo', id: `${prefix}menucampeonato` },
        { header: '🏥 Centro Pokémon', title: '🏥 Alterar Cooldown da Enfermeira Joy', description: 'Definir tempo de recarga (minutos) para cura no Centro Pokémon', id: `${prefix}pokedono curajoy` },
        { header: '⏱️ AutoSpawn', title: '⏱️ Alterar Tempo de Spawn', description: 'Definir tempo de spawn (minutos) de Pokémons para o grupo', id: `${prefix}tempospawn 10` },
        { header: '📋 Grupos', title: '📋 Ver Grupos Ativos ModoPoke', description: 'Listar todos os grupos com ModoPoke ativado e seus IDs', id: `${prefix}pokedono grupos` },
        { header: '📢 Comunicação', title: '📢 Transmissão Pokémon', description: 'Enviar mensagem marcando todos os membros nos grupos ativados', id: `${prefix}pokedono transmissao` },
        { header: '🏆 Vencedores', title: '🥇 Premiar 1º Lugar (pkvencedor1)', description: 'Doar recompensa pré-definida ao 1º colocado', id: `${prefix}pokedono pkvencedor1` },
        { header: '🏆 Vencedores', title: '🥈 Premiar 2º Lugar (pkvencedor2)', description: 'Doar recompensa pré-definida ao 2º colocado', id: `${prefix}pokedono pkvencedor2` },
        { header: '🏆 Vencedores', title: '🥉 Premiar 3º Lugar (pkvencedor3)', description: 'Doar recompensa pré-definida ao 3º colocado', id: `${prefix}pokedono pkvencedor3` },
        { header: '⚙️ Vencedores', title: '⚙️ Configurar Premiações (setvencedor)', description: 'Configurar valores de PokéCoins, XP e Pokémon', id: `${prefix}pokedono setvencedor` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (30 min)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 30m` },
        { header: '🦁 Safari', title: '🦁 Ativar Evento Safari (1 hora)', description: 'Ativar evento Safari com tempo determinado', id: `${prefix}pokedono safari 1h` },
        { header: '🐾 PokéPet', title: '⭐ Alterar Taxa de XP do Pet', description: 'Definir XP passivo por hora gerado pelo pet', id: `${prefix}pokedono setpetxp` },
        { header: '📉 PokéPet', title: '📉 Alterar Decaimento (Dynamic Decay)', description: 'Definir porcentagem de perda de status a cada 30 min', id: `${prefix}pokedono setpetdecay` },
        { header: '⏳ Raid', title: '⏳ Alterar Cooldown da Raid', description: 'Definir tempo de espera (horas) entre Raids', id: `${prefix}pokedono setraidcooldown` },
        { header: '💬 Grupo', title: '💬 Alterar Link do Grupo Oficial', description: 'Definir URL do grupo oficial de WhatsApp no menu', id: `${prefix}pokedono setgrupoficial` },
        { header: '📊 Global', title: '📊 Estatísticas Globais', description: 'Ver total de treinadores, Pokémon, Shinies e grupos', id: `${prefix}pokedono stats` },
        { header: '🏆 Global', title: '🏆 Top 15 Global', description: 'Ranking dos melhores treinadores de todo o bot', id: `${prefix}pokedono topglobal` },
        { header: '🐣 Spawn', title: '🐣 Spawn Mewtwo neste Grupo', description: 'Spawnar um Mewtwo Lendário no grupo atual', id: `${prefix}pokedono spawnpokegp mewtwo` },
        { header: '✨ Spawn', title: '✨ Spawn Charizard Shiny neste Grupo', description: 'Spawnar Charizard Shiny no grupo atual', id: `${prefix}pokedono spawnpokegp charizard shiny` },
        { header: '🚨 Raid', title: '🚨 Iniciar Raid Boss', description: 'Criar uma nova batalha de Raid no grupo', id: `${prefix}pk raid criar` },
        { header: '🌲 Bioma', title: '🌲 Definir Bioma Floresta', description: 'Mudar bioma do grupo atual para Floresta', id: `${prefix}pokedono setbioma ${currentGroupId} floresta` },
        { header: '⛰️ Bioma', title: '⛰️ Definir Bioma Montanha', description: 'Mudar bioma do grupo atual para Montanha', id: `${prefix}pokedono setbioma ${currentGroupId} montanha` },
        { header: '🌊 Bioma', title: '🌊 Definir Bioma Oceano', description: 'Mudar bioma do grupo atual para Oceano', id: `${prefix}pokedono setbioma ${currentGroupId} oceano` },
        { header: '🌋 Bioma', title: '🌋 Definir Bioma Vulcão', description: 'Mudar bioma do grupo atual para Vulcão', id: `${prefix}pokedono setbioma ${currentGroupId} vulcao` },
        { header: '❄️ Bioma', title: '❄️ Definir Bioma Tundra', description: 'Mudar bioma do grupo atual para Tundra', id: `${prefix}pokedono setbioma ${currentGroupId} tundra` },
        { header: '🏙️ Bioma', title: '🏙️ Definir Bioma Cidade', description: 'Mudar bioma do grupo atual para Cidade', id: `${prefix}pokedono setbioma ${currentGroupId} cidade` },
        { header: '🕳️ Bioma', title: '🕳️ Definir Bioma Caverna', description: 'Mudar bioma do grupo atual para Caverna', id: `${prefix}pokedono setbioma ${currentGroupId} caverna` },
        { header: '💰 Economia', title: '💰 Instrução Dar PokéCoins', description: 'Ver como enviar PokéCoins para treinadores', id: `${prefix}pokedono darcoins` },
        { header: '⭐ Nível', title: '⭐ Instrução Dar XP', description: 'Ver como enviar XP para treinadores', id: `${prefix}pokedono darxp` },
        { header: '🎁 Presente', title: '🎁 Instrução Dar Pokémon', description: 'Ver como enviar Pokémon diretamente a um jogador', id: `${prefix}pokedono darpokemon` },
        { header: '👑 Dono', title: '👑 Pegar Pokémon para Você', description: 'Instrução para pegar qualquer Pokémon diretamente', id: `${prefix}pokedono pegarpokemon` },
        { header: '🏆 Ranqueada', title: '🏆 Administrar Ranqueada Pokémon', description: 'Grupo, agenda, temporada, regras e auditoria', id: `${prefix}pokedono rank` },
        { header: '🔥 RESET', title: '🔥 Resetar Todo o Sistema Pokémon', description: 'Deletar todos os treinadores, pokémon e dados (requer 2 confirmações)', id: `${prefix}pokedono resetall` }
      ];

      const buttons = [
        {
          name: 'single_select',
          buttonParamsJson: JSON.stringify({
            title: '⚙️ PAINEL DE CONTROLE POKEDONO',
            sections: [{ title: 'Comandos de Administrador', rows: adminRows }]
          })
        },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 CAMPEONATO', id: `${prefix}menucampeonato` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏥 COOLDOWN JOY', id: `${prefix}pokedono curajoy` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '🏆 PRÊMIO 1º LUGAR', id: `${prefix}pokedono pkvencedor1` }) },
        { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '📊 ESTATÍSTICAS', id: `${prefix}pokedono stats` }) }
      ];

      return await sendInteractiveMessage(sock, msg.key.remoteJid, null, text, 'Painel de Administração do Bot', buttons, msg);
    }
  }
}

export { handlePokedono };

