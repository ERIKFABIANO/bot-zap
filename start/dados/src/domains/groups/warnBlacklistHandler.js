import fs from 'fs';
import { isValidJid, isValidLid, buildUserId, getLidFromJidCached, getUserName } from '../../utils/helpers.js';

const WARN_BLACKLIST_COMMANDS = new Set([
  'addblacklist', 'blacklist', 'delblacklist', 'unblacklist', 'listblacklist',
  'adv', 'advertir', 'warning', 'removeradv', 'rmadv', 'unwarning', 'listadv', 'warninglist'
]);

async function resolveTargetUser({ menc_os2, q, groupMetadata, nazu, config }) {
  let targetUser = menc_os2 || null;
  if (!targetUser && q && q.trim()) {
    const firstArg = q.trim().split(/\s+/)[0];
    if ((isValidJid(firstArg) || isValidLid(firstArg)) && firstArg.includes('@')) {
      targetUser = firstArg;
    } else {
      const cleanNumber = firstArg.replace(/\D/g, '');
      if (cleanNumber.length >= 10) {
        const candidateJid = buildUserId(cleanNumber, config);
        if (groupMetadata?.participants) {
          const participant = groupMetadata.participants.find(p => p.id === candidateJid || p.lid === candidateJid || (p.lid && p.lid.includes(cleanNumber)));
          if (participant?.lid) targetUser = participant.lid;
          else if (participant?.id) targetUser = participant.id;
        }
        if (!targetUser) {
          try {
            const lid = await getLidFromJidCached(nazu, candidateJid);
            targetUser = lid && lid.includes('@lid') ? lid : candidateJid;
          } catch (err) {
            targetUser = candidateJid;
          }
        }
      }
    }
  }
  return targetUser;
}

export async function handleWarnBlacklistCommand(command, context) {
  if (!WARN_BLACKLIST_COMMANDS.has(command)) return false;
  const {
    isGroup, isGroupAdmin, from, reply, buildGroupFilePath,
    menc_os2, q, args, groupMetadata, nazu, config, prefix,
    botNumber, sender
  } = context;

  if (command === 'addblacklist' || command === 'blacklist') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      let targetUser = await resolveTargetUser({ menc_os2, q, groupMetadata, nazu, config });
      if (!targetUser) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}addblacklist 5511999998888 motivo).`);
      const reason = args.length > 1 ? args.slice(1).join(' ') : "Motivo não informado";
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        blacklist: {}
      };

      groupData.blacklist = groupData.blacklist || {};
      if (groupData.blacklist[targetUser]) return reply("❌ Este usuário já está na blacklist.");

      groupData.blacklist[targetUser] = {
        reason,
        timestamp: Date.now()
      };
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
      reply(`✅ @${getUserName(targetUser)} foi adicionado à blacklist.\nMotivo: ${reason}`, {
        mentions: [targetUser]
      });
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'delblacklist' || command === 'unblacklist') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      let targetUser = await resolveTargetUser({ menc_os2, q, groupMetadata, nazu, config });
      if (!targetUser) return reply(`Marque o usuário ou forneça o número (ex: ${prefix}delblacklist 5511999998888).`);
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        blacklist: {}
      };

      groupData.blacklist = groupData.blacklist || {};
      if (!groupData.blacklist[targetUser]) return reply("❌ Este usuário não está na blacklist.");
      delete groupData.blacklist[targetUser];
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
      reply(`✅ @${getUserName(targetUser)} foi removido da blacklist.`, {
        mentions: [targetUser]
      });
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'listblacklist') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        blacklist: {}
      };

      groupData.blacklist = groupData.blacklist || {};
      if (Object.keys(groupData.blacklist).length === 0) return reply("📋 A blacklist está vazia.");
      let text = "📋 *Lista de Usuários na Blacklist*\n\n";
      for (const [user, data] of Object.entries(groupData.blacklist)) {
        text += `👤 @${getUserName(user)}\n📝 Motivo: ${data.reason}\n🕒 Adicionado em: ${new Date(data.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n\n`;
      }
      reply(text, {
        mentions: Object.keys(groupData.blacklist)
      });
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'adv' || command === 'advertir' || command === 'warning') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      if (!menc_os2) return reply("Marque um usuário 🙄");
      if (menc_os2 === botNumber) return reply("❌ Não posso advertir a mim mesma!");
      const reason = q.includes(' ') ? q.split(' ').slice(1).join(' ') : "Motivo não informado";
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        warnings: {}
      };

      groupData.warnings = groupData.warnings || {};

      groupData.warnings[menc_os2] = groupData.warnings[menc_os2] || [];
      groupData.warnings[menc_os2].push({
        reason,
        timestamp: Date.now(),
        issuer: sender
      });
      const warningCount = groupData.warnings[menc_os2].length;
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
      if (warningCount >= 3) {
        await nazu.groupParticipantsUpdate(from, [menc_os2], 'remove');
        delete groupData.warnings[menc_os2];
        fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
        reply(`🚫 @${getUserName(menc_os2)} recebeu 3 advertências e foi banido!\nÚltima advertência: ${reason}`, {
          mentions: [menc_os2]
        });
      } else {
        reply(`⚠️ @${getUserName(menc_os2)} recebeu uma advertência (${warningCount}/3).\nMotivo: ${reason}`, {
          mentions: [menc_os2]
        });
      }
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'removeradv' || command === 'rmadv' || command === 'unwarning') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      if (!menc_os2) return reply("Marque um usuário 🙄");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        warnings: {}
      };

      groupData.warnings = groupData.warnings || {};
      if (!groupData.warnings[menc_os2] || groupData.warnings[menc_os2].length === 0) return reply("❌ Este usuário não tem advertências.");
      groupData.warnings[menc_os2].pop();
      if (groupData.warnings[menc_os2].length === 0) delete groupData.warnings[menc_os2];
      fs.writeFileSync(groupFilePath, JSON.stringify(groupData, null, 2));
      reply(`✅ Uma advertência foi removida de @${getUserName(menc_os2)}. Advertências restantes: ${groupData.warnings[menc_os2]?.length || 0}/3`, {
        mentions: [menc_os2]
      });
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  if (command === 'listadv' || command === 'warninglist') {
    try {
      if (!isGroup) return reply("Isso só pode ser usado em grupo 💔");
      if (!isGroupAdmin) return reply("Você precisa ser administrador 💔");
      const groupFilePath = buildGroupFilePath(from);
      let groupData = fs.existsSync(groupFilePath) ? JSON.parse(fs.readFileSync(groupFilePath)) : {
        warnings: {}
      };

      groupData.warnings = groupData.warnings || {};
      if (Object.keys(groupData.warnings).length === 0) return reply("📋 Não há advertências ativas no grupo.");
      let text = "📋 *Lista de Advertências*\n\n";
      for (const [user, warnings] of Object.entries(groupData.warnings)) {
        try {
          if (Array.isArray(warnings)) {
            text += `👤 @${getUserName(user)} (${warnings.length}/3)\n`;
            warnings.forEach((warn, index) => {
              text += `  ${index + 1}. Motivo: ${warn.reason}\n`;
              text += `     Por: @${getUserName(warn.issuer)}\n`;
              text += `     Em: ${new Date(warn.timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}\n`;
            });
            text += "\n";
          }
        } catch (e) {}
      }
      reply(text, {
        mentions: [...Object.keys(groupData.warnings), ...Object.values(groupData.warnings).flatMap(w => Array.isArray(w) ? w.map(warn => warn.issuer) : [])]
      });
    } catch (e) {
      console.error(e);
      reply("Ocorreu um erro 💔");
    }
    return true;
  }

  return false;
}

export { WARN_BLACKLIST_COMMANDS };
