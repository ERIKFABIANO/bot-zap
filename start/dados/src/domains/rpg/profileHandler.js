import { getUserName } from '../../utils/helpers.js';
import { SKILL_LIST, ensureUserSkills, skillXpForNext, loadLevelingSafe } from '../../utils/database.js';

const RPG_PROFILE_COMMANDS = new Set([
  'perfilrpg', 'toprpg', 'habilidades',
  'ranklevel', 'ranklvl', 'rankinglevel', 'levels', 'toplevels',
  'materiais', 'precos', 'preços'
]);

/**
 * Handles the RPG read-only display sub-block: perfilrpg, toprpg (ranking
 * financeiro), habilidades, ranklevel/ranklvl/rankinglevel/levels/toplevels
 * (ranking de levels), materiais e precos. Extracted from the single giant
 * `case` block in legacyDispatcher.js that originally also covered dozens of
 * unrelated RPG commands (loja, trabalhar, pescar, crime, plantar, cozinhar,
 * etc. — those remain untouched in the legacy switch).
 *
 * All sub-commands here are read-only with respect to the player economy
 * (no wallet/bank/material writes) — chosen deliberately for maximum safety,
 * per explicit caution around RPG economy persistence. The only persistence
 * write that can happen is the shared `ensureEconomyDefaults` backfill +
 * `saveEconomy`, exactly as it already happened for every command entering
 * this case in the legacy dispatcher (preserved here, not duplicated).
 *
 * NOTE: `ranklevel`/`ranklvl`/`rankinglevel`/`levels`/`toplevels` were
 * special-cased in the legacy code BEFORE the economy preamble's `mentioned`
 * variable was computed, and read `loadLevelingSafe()` (a different, separate
 * persistence file from the economy JSON) — not `econ`/`me` at all. That
 * ordering and separate data source is preserved exactly here.
 */
export async function handleRpgProfileCommand(command, context) {
  if (!RPG_PROFILE_COMMANDS.has(command)) return false;

  const {
    isGroup, groupData, prefix, reply, sender, pushname, AllgroupMembers,
    loadEconomy, saveEconomy, getEcoUser, ensureEconomyDefaults, ensureUserChallenge,
    applyShopBonuses, fmt, relationshipManager
  } = context;

  if (!isGroup) return reply('⚔️ Os comandos RPG funcionam apenas em grupos.');
  if (!groupData.modorpg) return reply(`⚔️ *Modo RPG desativado!*\n\n🔒 Este recurso está disponível apenas quando o Modo RPG está ativado.\n🔐 *Administradores* podem ativar com: ${prefix}modorpg\n\n💡 Use ${prefix}menurpg para ver todos os comandos!`);
  const econ = loadEconomy();
  const changedEconomy = ensureEconomyDefaults(econ);
  const me = getEcoUser(econ, sender);
  ensureUserChallenge(me);
  applyShopBonuses(me, econ);
  if (changedEconomy) saveEconomy(econ);

  const sub = command;

  // Tratamento especial para ranklevel/ranklvl/levels etc.
  if (['ranklevel', 'ranklvl', 'rankinglevel', 'levels', 'toplevels'].includes(sub)) {
    // Se estiver em grupo, usamos o ranking do grupo (RPG)
    if (isGroup) {
      if (!groupData.modorpg) return reply(`⚔️ Modo RPG desativado! Use ${prefix}modorpg para ativar.`);
      const levelingData = loadLevelingSafe();
      const userEntries = Object.entries(levelingData.users || {});
      const groupUsers = userEntries.filter(([id]) => AllgroupMembers.includes(id));
      if (groupUsers.length === 0) return reply('📊 Nenhum usuário do grupo encontrado no sistema de levels.');

      const sortedUsers = groupUsers
        .map(([id, userData]) => ({ id, level: userData?.level || 1, xp: userData?.xp || 0, messages: userData?.messages || 0, commands: userData?.commands || 0, patent: userData?.patent || 'Iniciante' }))
        .sort((a, b) => (b.level !== a.level ? b.level - a.level : b.xp - a.xp))
        .slice(0, 15);

      let text = '🏆 *RANKING DE LEVELS DO GRUPO* 🏆\n\n';
      const mentions = [];
      sortedUsers.forEach((user, i) => {
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
        const userName = user.id.split('@')[0];
        const xpNeeded = (user.level * 100) - (user.level - 1) * 100;
        const progress = user.xp > 0 ? ` (${user.xp}/${xpNeeded} XP)` : '';
        text += `${medal} @${userName} — *Level ${user.level}*${progress}\n`;
        text += `   🏅 ${user.patent} | 💬 ${user.messages} msgs | ⚡ ${user.commands} cmds\n`;
        mentions.push(user.id);
      });
      text += '\n✨ Continue jogando e interagindo para subir no ranking!';
      return reply(text, { mentions });
    }

    // Se não for grupo, serve como ranking global
    const levelingDataRank = loadLevelingSafe();
    const sortedUsers = Object.entries(levelingDataRank.users || {}).sort((a, b) => (b[1]?.level || 1) - (a[1]?.level || 1) || (b[1]?.xp || 0) - (a[1]?.xp || 0)).slice(0, 15);
    let rankMessage = '🏆 *Ranking Global de Níveis*\n\n';
    const mentionsG = [];
    sortedUsers.forEach(([userId, data], index) => { rankMessage += `${index + 1}. @${getUserName(userId)} - Nível ${data?.level || 1} (XP: ${data?.xp || 0})\n`; mentionsG.push(userId); });
    return reply(rankMessage, { mentions: mentionsG });
  }

  if (sub === 'perfilrpg') {
    // Perfil completo do RPG
    const total = (me.wallet || 0) + (me.bank || 0);
    const level = me.level || 1;
    const exp = me.exp || 0;
    const nextLevelXp = 100 * Math.pow(1.5, level - 1);
    const expProgress = `${exp}/${Math.floor(nextLevelXp)}`;
    const expPercent = Math.min(100, Math.floor((exp / nextLevelXp) * 100));

    // Skills
    ensureUserSkills(me);
    const topSkills = SKILL_LIST.map(sk => ({ name: sk, level: me.skills[sk]?.level || 1 }))
      .sort((a, b) => b.level - a.level).slice(0, 3);

    // Estatísticas gerais
    const battlesWon = me.battlesWon || 0;
    const battlesLost = me.battlesLost || 0;
    const totalBattles = battlesWon + battlesLost;
    const winRate = totalBattles > 0 ? Math.floor((battlesWon / totalBattles) * 100) : 0;

    const achievements = Object.keys(me.achievements || {}).length;
    const pets = (me.pets || []).length;
    const premiumItems = Object.keys(me.premiumItems || {}).length;

    // Progresso de prestige
    const prestigeLevel = me.prestige?.level || 0;
    const prestigeMultiplier = me.prestige?.bonusMultiplier || 1;

    // Reputação
    const reputation = me.reputation?.points || 0;
    const karma = me.reputation?.karma || 0;

    // Streak diário
    const streak = me.streak?.count || 0;

    // Classe
    const classes = {
      'guerreiro': { emoji: '⚔️', name: 'Guerreiro' },
      'mago': { emoji: '🧙', name: 'Mago' },
      'arqueiro': { emoji: '🏹', name: 'Arqueiro' },
      'curandeiro': { emoji: '💚', name: 'Curandeiro' },
      'ladino': { emoji: '🗡️', name: 'Ladino' },
      'paladino': { emoji: '🛡️', name: 'Paladino' }
    };
    const classeInfo = me.classe ? `${classes[me.classe]?.emoji} ${classes[me.classe]?.name}` : 'Nenhuma';

    // Clã
    let clanInfo = 'Nenhum';
    if (me.clan && econ.clans[me.clan]) {
      const myClan = econ.clans[me.clan];
      clanInfo = myClan.name || 'Sem nome';
    }

    // Casa
    const casas = {
      'barraca': { emoji: '⛺', name: 'Barraca' },
      'cabana': { emoji: '🏚️', name: 'Cabana' },
      'casa': { emoji: '🏠', name: 'Casa' },
      'mansao': { emoji: '🏰', name: 'Mansão' },
      'castelo': { emoji: '🏯', name: 'Castelo' }
    };
    const houseInfo = me.house?.type ? `${casas[me.house.type]?.emoji || ''} ${casas[me.house.type]?.name || me.house.type}` : 'Nenhuma';

    // Família e Relacionamento
    if (!me.family) me.family = { spouse: null, children: [], parents: [], siblings: [] };
    const familyChildren = (me.family.children || []).length;

    // Buscar relacionamento ativo do sistema de relacionamentos
    let familySpouse = 'Solteiro(a)';
    let relationshipType = '';
    let relationshipEmoji = '';
    const mentions = [];

    const activePair = relationshipManager.getActivePairForUser(sender);
    if (activePair && activePair.partnerId) {
      familySpouse = `@${activePair.partnerId.split('@')[0]}`;
      mentions.push(activePair.partnerId);

      // Determinar tipo de relacionamento
      if (activePair.pair?.status === 'casamento') {
        relationshipType = 'Casado(a)';
        relationshipEmoji = '💍';
      } else if (activePair.pair?.status === 'namoro') {
        relationshipType = 'Namorando';
        relationshipEmoji = '💞';
      } else if (activePair.pair?.status === 'brincadeira') {
        relationshipType = 'Brincadeira';
        relationshipEmoji = '🎈';
      }
    }

    let text = `╭━━━⊱ ⚔️ *PERFIL RPG* ⚔️ ⊱━━━╮\n`;
    text += `│ ${pushname}\n`;
    text += `╰━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;

    text += `📊 *NÍVEL & EXPERIÊNCIA*\n`;
    text += `├ Level: ${level}\n`;
    text += `├ XP: ${expProgress} (${expPercent}%)\n`;
    text += `├ Prestige: ${prestigeLevel}x (${prestigeMultiplier.toFixed(2)}x)\n`;
    text += `└ Streak: ${streak} dia${streak !== 1 ? 's' : ''}\n\n`;

    text += `💰 *FINANÇAS*\n`;
    text += `├ Carteira: ${fmt(me.wallet)}\n`;
    text += `├ Banco: ${fmt(me.bank)}\n`;
    text += `├ Total: ${fmt(total)}\n`;
    text += `└ Emprego: ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}\n\n`;

    text += `🎭 *PERSONALIZAÇÃO*\n`;
    text += `├ Classe: ${classeInfo}\n`;
    text += `├ Clã: ${clanInfo}\n`;
    text += `└ Casa: ${houseInfo}\n\n`;

    text += `⚔️ *COMBATE*\n`;
    text += `├ Vitórias: ${battlesWon}\n`;
    text += `├ Derrotas: ${battlesLost}\n`;
    text += `├ Win Rate: ${winRate}%\n`;
    text += `└ Poder: ${me.power || 100}\n\n`;

    text += `🛠️ *HABILIDADES (TOP 3)*\n`;
    topSkills.forEach((sk, i) => {
      const prefixChar = i === topSkills.length - 1 ? '└' : '├';
      const skillName = sk.name.charAt(0).toUpperCase() + sk.name.slice(1);
      text += `${prefixChar} ${skillName}: Lv.${sk.level}\n`;
    });
    text += `\n`;

    text += `👨‍👩‍👧‍👦 *FAMÍLIA & RELACIONAMENTO*\n`;
    if (relationshipEmoji) {
      text += `├ ${relationshipEmoji} Status: ${relationshipType}\n`;
      text += `├ Parceiro(a): ${familySpouse}\n`;
    } else {
      text += `├ 💔 Status: Solteiro(a)\n`;
    }
    text += `└ Filhos: ${familyChildren}\n\n`;

    text += `🏆 *COLECIONÁVEIS*\n`;
    text += `├ Conquistas: ${achievements}\n`;
    text += `├ Pets: ${pets}\n`;
    text += `└ Itens Premium: ${premiumItems}\n\n`;

    text += `⭐ *REPUTAÇÃO*\n`;
    text += `├ Pontos: ${reputation}\n`;
    text += `└ Karma: ${karma}\n\n`;

    text += `💎 Use ${prefix}meustats para ver estatísticas detalhadas`;

    return reply(text, mentions.length > 0 ? { mentions } : undefined);
  }

  // Materiais e preços
  if (sub === 'materiais') {
    const mats = me.materials || {};
    const keys = Object.keys(mats).filter(k => mats[k] > 0);
    if (keys.length === 0) return reply('╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n│ 📭 Você não possui materiais\n│\n│ ⛏️ Mine para coletar!\n│ Use: ' + prefix + 'minerar\n│\n╰━━━━━━━━━━━━━━━━━━━━━━╯');
    let text = '╭━━━⊱ ⛏️ *MATERIAIS* ⛏️ ⊱━━━╮\n│\n';
    for (const k of keys) text += `│ 💎 ${k}: ${mats[k]}\n`;
    text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━╯';
    return reply(text);
  }
  if (sub === 'precos' || sub === 'preços') {
    const mp = econ.materialsPrices || {};
    let text = '╭━━━⊱ 💱 *PREÇOS* 💱 ⊱━━━╮\n│\n│ 💎 *MATERIAIS (unidade)*\n│\n';
    for (const [k, v] of Object.entries(mp)) text += `│ 🔸 ${k}: ${fmt(v)}\n`;
    // Receitas básicas
    const r = econ.recipes || {};
    if (Object.keys(r).length > 0) {
      text += '│\n│ 📜 *RECEITAS*\n│\n';
      for (const [key, rec] of Object.entries(r)) {
        const shopItem = econ.shop?.[key];
        const name = shopItem?.name || key;
        const req = Object.entries(rec.requires || {}).map(([mk, mq]) => `${mk} x${mq}`).join(', ');
        text += `│ 🔨 ${name}\n│    ${req} + ${fmt(rec.gold || 0)}\n`;
      }
    }
    text += '│\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯';
    return reply(text);
  }

  if (sub === 'habilidades') {
    ensureUserSkills(me);
    let text = '📚 Habilidades\n\n';
    for (const s of SKILL_LIST) {
      const sk = me.skills[s];
      text += `• ${s}: Nível ${sk.level} (${sk.xp}/${skillXpForNext(sk.level)})\n`;
    }
    return reply(text);
  }

  if (sub === 'toprpg') {
    const arr = Object.entries(econ.users).map(([id, u]) => [id, (u.wallet || 0) + (u.bank || 0)]).sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (arr.length === 0) return reply('Sem dados suficientes para ranking.');
    let text = '⚔️ 🏆 *RANKING RPG* 🏆 ⚔️\n\n';
    const mentions = [];
    arr.forEach(([id, total], i) => {
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
      text += `${medal} @${id.split('@')[0]} — 💰 ${fmt(total)}\n`;
      mentions.push(id);
    });
    text += `\n✨ Continue jogando para subir no rank!`;
    return reply(text, { mentions });
  }

  return false;
}

export { RPG_PROFILE_COMMANDS };
