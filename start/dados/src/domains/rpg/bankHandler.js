const RPG_BANK_COMMANDS = new Set([
  'carteira', 'banco', 'depositar', 'dep', 'sacar', 'saque', 'transferir'
]);

/**
 * Handles the RPG wallet/bank sub-block: carteira (saldo), banco, depositar,
 * sacar and transferir. Extracted from the single giant `case` block in
 * legacyDispatcher.js that originally also covered dozens of unrelated RPG
 * commands (loja, trabalhar, pescar, crime, plantar, cozinhar, etc. — those
 * remain untouched in the legacy switch).
 *
 * NOTE (pre-existing behavior, preserved): 'pix' is NOT included here. The
 * legacy switch has an EARLIER, unrelated `case 'pix':` (Mercado Pago payment
 * system) in the same switch statement, so the RPG block's `sub === 'pix'`
 * alias for "transferir" was already unreachable dead code before this
 * extraction (JS switch resolves to the first matching case label). That
 * dead alias is left exactly as-is in the legacy dispatcher.
 */
export async function handleRpgBankCommand(command, context) {
  if (!RPG_BANK_COMMANDS.has(command)) return false;

  const {
    isGroup, groupData, prefix, reply, sender, q, menc_jid2,
    loadEconomy, saveEconomy, getEcoUser, ensureEconomyDefaults, ensureUserChallenge,
    applyShopBonuses, fmt, parseAmount, getUserName
  } = context;

  if (!isGroup) return reply('⚔️ Os comandos RPG funcionam apenas em grupos.');
  if (!groupData.modorpg) return reply(`⚔️ *Modo RPG desativado!*\n\n🔒 Este recurso está disponível apenas quando o Modo RPG está ativado.\n🔐 *Administradores* podem ativar com: ${prefix}modorpg\n\n💡 Use ${prefix}menurpg para ver todos os comandos!`);
  const econ = loadEconomy();
  const changedEconomy = ensureEconomyDefaults(econ);
  const me = getEcoUser(econ, sender);
  ensureUserChallenge(me);
  const { bankCapacity } = applyShopBonuses(me, econ);
  if (changedEconomy) saveEconomy(econ);

  const sub = command;
  const args = q ? q.trim().toLowerCase().split(/\s+/) : [];
  const mentioned = (menc_jid2 && menc_jid2[0]) || (q.includes('@') ? q.split(' ')[0].replace('@', '') : null);

  if (sub === 'carteira') {
    const total = (me.wallet || 0) + (me.bank || 0);
    return reply(`╭━━━⊱ 👤 *PERFIL FINANCEIRO* 👤 ⊱━━━╮
│
│ � *Carteira:* ${fmt(me.wallet)}
│ 🏦 *Banco:* ${fmt(me.bank)}
│ � *Total:* ${fmt(total)}
│
│ 💼 *Emprego:* ${me.job ? econ.jobCatalog[me.job]?.name || me.job : 'Desempregado(a)'}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯`);
  }
  if (sub === 'banco') {
    const cap = isFinite(bankCapacity) ? bankCapacity : '∞';
    return reply(`╭━━━⊱ 🏦 *BANCO* 🏦 ⊱━━━╮
│
│ 💰 *Saldo:* ${fmt(me.bank)}
│ 📦 *Capacidade:* ${cap === '∞' ? 'Ilimitada' : fmt(cap)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
  }

  if (sub === 'depositar' || sub === 'dep') {
    const amount = parseAmount(q.split(' ')[0], me.wallet);
    if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido (ou "all").');
    if (amount > me.wallet) return reply('❌ Você não tem tudo isso na carteira.');
    const cap = isFinite(bankCapacity) ? bankCapacity : Infinity;
    const space = cap - me.bank;
    if (space <= 0) return reply('⚠️ Seu banco está cheio. Compre um Cofre na loja para aumentar a capacidade.');
    const toDep = Math.min(amount, space);
    me.wallet -= toDep; me.bank += toDep;
    saveEconomy(econ);
    return reply(`╭━━━⊱ 💰 *DEPÓSITO* 💰 ⊱━━━╮
│
│ ✅ Depositado: ${fmt(toDep)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
  }
  if (sub === 'sacar' || sub === 'saque') {
    const amount = parseAmount(q.split(' ')[0], me.bank);
    if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido (ou "all").');
    if (amount > me.bank) return reply('❌ Saldo insuficiente no banco.');
    // TAXA DE SAQUE: 5%
    const taxa = Math.floor(amount * 0.05);
    const received = amount - taxa;
    me.bank -= amount;
    me.wallet += received;
    saveEconomy(econ);
    return reply(`╭━━━⊱ 💳 *SAQUE* 💳 ⊱━━━╮
│
│ 💰 Valor sacado: ${fmt(amount)}
│ 💸 Taxa (5%): ${fmt(taxa)}
│ ✅ Recebido: ${fmt(received)}
│
│ 🏦 Banco: ${fmt(me.bank)}
│ 💼 Carteira: ${fmt(me.wallet)}
│
╰━━━━━━━━━━━━━━━━━━━━━╯`);
  }

  if (sub === 'transferir' || sub === 'pix') {
    if (!mentioned) return reply(`╭━━━⊱ 💸 *TRANSFERÊNCIA* 💸 ⊱━━━╮
│
│ 👥 Marque um usuário e informe
│    o valor a transferir
│
│ ⚠️ *Taxa de transferência: 15%*
│
│ 📝 *Exemplo:*
│ ${prefix}${sub} @user 100
│
╰━━━━━━━━━━━━━━━━━━━━━━━╯`);
    const amount = parseAmount(args.slice(-1)[0], me.wallet);
    if (!isFinite(amount) || amount <= 0) return reply('❌ Informe um valor válido.');
    // TAXA DE TRANSFERÊNCIA: 15%
    const taxa = Math.floor(amount * 0.15);
    const totalNeeded = amount + taxa;
    if (totalNeeded > me.wallet) return reply(`❌ Você não tem saldo suficiente.\n💰 Valor: ${fmt(amount)}\n💸 Taxa (15%): ${fmt(taxa)}\n📊 Total necessário: ${fmt(totalNeeded)}\n💼 Seu saldo: ${fmt(me.wallet)}`);
    const other = getEcoUser(econ, mentioned);
    if (mentioned === sender) return reply('❌ Você não pode transferir para si mesmo.');
    me.wallet -= totalNeeded; // Desconta valor + taxa
    other.wallet += amount; // Destinatário recebe valor sem taxa
    saveEconomy(econ);
    return reply(`╭━━━⊱ ✅ *TRANSFERÊNCIA* ✅ ⊱━━━╮
│
│ 💸 Transferido: ${fmt(amount)}
│ 💰 Taxa (15%): ${fmt(taxa)}
│ 📊 Total debitado: ${fmt(totalNeeded)}
│ 👤 Para: @${getUserName(mentioned)}
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯`, { mentions: [mentioned] });
  }

  return false;
}

export { RPG_BANK_COMMANDS };
