import { giveMaterial } from '../../utils/database.js';

const RPG_MARKET_PROPERTY_COMMANDS = new Set([
  'mercado', 'listar', 'comprarmercado', 'cmerc', 'meusanuncios', 'meusan', 'cancelar',
  'propriedades', 'comprarpropriedade', 'cprop', 'coletarpropriedades', 'cprops'
]);

/**
 * Handles the RPG market ("mercado") and properties ("propriedades") sub-blocks.
 * Extracted from the single giant `case` block in legacyDispatcher.js that
 * originally also covered dozens of unrelated RPG commands (loja, minerar,
 * trabalhar, crime, plantar, cozinhar, etc. — those remain untouched in the
 * legacy switch).
 *
 * These sub-blocks were chosen (per the Sessão 7 risk table in
 * docs/REFATORACAO_LEGACY_LOCAL.md) as the first mutation-heavy RPG sub-blocks
 * to migrate because they are self-contained: they use their own state
 * (`econ.market`/`econ.marketCounter`, `econ.propertiesCatalog`/`me.properties`)
 * and do not share cooldowns or tool state (pickaxe/etc.) with any
 * not-yet-migrated sub-block.
 *
 * NOTE (pre-existing behavior, preserved): `cancelar` here is the RPG market
 * cancel ("cancelar <id>"). There is ALSO a second, unrelated `sub === 'cancelar'`
 * further down in the same giant legacy case block (around the forge/minigame
 * area) — both are literal string comparisons against `command` inside
 * independent `if` blocks (not a switch), so whichever `if` appears first in
 * source order wins when both would match; this market `cancelar` block was
 * physically located BEFORE the other one in the original source, so it keeps
 * winning exactly as before (first literal `if (sub === 'cancelar')` in
 * execution order). Not modified — just documented for visibility.
 */
export async function handleRpgMarketPropertyCommand(command, context) {
  if (!RPG_MARKET_PROPERTY_COMMANDS.has(command)) return false;

  const {
    isGroup, groupData, prefix, reply, sender, q,
    loadEconomy, saveEconomy, getEcoUser, ensureEconomyDefaults, ensureUserChallenge,
    applyShopBonuses, fmt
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
  const args = q ? q.trim().toLowerCase().split(/\s+/) : [];

  if (sub === 'mercado') {
    const items = econ.market || [];
    if (items.length===0) return reply('🛒 O mercado está vazio. Use listar para anunciar algo.');
    let text = '🛒 Mercado (ofertas abertas)\n\n';
    for (const ofr of items) {
      text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)} | Vendedor: @${ofr.seller.split('@')[0]}\n`;
    }
    return reply(text, { mentions: (items.map(i=>i.seller)) });
  }
  if (sub === 'listar') {
    // listar item <key> <qtd> <preco> | listar mat <material> <qtd> <preco>
    const kind = (args[0]||'').toLowerCase();
    if (!['item','mat','material'].includes(kind)) return reply(`Use: ${prefix}listar item <key> <qtd> <preco> | ${prefix}listar mat <material> <qtd> <preco>`);
    const qty = parseInt(args[2]); const price = parseInt(args[3]);
    if (!isFinite(qty)||qty<=0||!isFinite(price)||price<=0) return reply('Quantidade e preço inválidos.');
    if (kind==='item') {
      const key = (args[1]||'').toLowerCase();
      if ((me.inventory?.[key]||0) < qty) return reply('Você não possui itens suficientes.');
      me.inventory[key] -= qty;
      const id = econ.marketCounter++;
      econ.market.push({ id, type:'item', key, qty, price, seller: sender });
      saveEconomy(econ);
      return reply(`📢 Anúncio #${id} criado: ${key} x${qty} por ${fmt(price)}.`);
    } else {
      const mat = (args[1]||'').toLowerCase();
      if ((me.materials?.[mat]||0) < qty) return reply('Você não possui materiais suficientes.');
      me.materials[mat] -= qty;
      const id = econ.marketCounter++;
      econ.market.push({ id, type:'mat', mat, qty, price, seller: sender });
      saveEconomy(econ);
      return reply(`📢 Anúncio #${id} criado: ${mat} x${qty} por ${fmt(price)}.`);
    }
  }
  if (sub === 'meusanuncios' || sub === 'meusan') {
    const mine = (econ.market||[]).filter(o=>o.seller===sender);
    if (mine.length===0) return reply('Você não tem anúncios.');
    let text='📋 Seus anúncios\n\n';
    for (const ofr of mine) text += `#${ofr.id} • ${ofr.type==='item'?`${ofr.key} x${ofr.qty}`:`${ofr.mat} x${ofr.qty}`} — ${fmt(ofr.price)}\n`;
    return reply(text);
  }
  if (sub === 'cancelar') {
    const id = parseInt(args[0]); if (!isFinite(id)) return reply('Informe o ID do anúncio.');
    const idx = (econ.market||[]).findIndex(o=>o.id===id);
    if (idx<0) return reply('Anúncio não encontrado.');
    const ofr = econ.market[idx];
    if (ofr.seller!==sender) return reply('Apenas o vendedor pode cancelar.');
    // devolve ao vendedor
    if (ofr.type==='item') me.inventory[ofr.key] = (me.inventory[ofr.key]||0) + ofr.qty; else me.materials[ofr.mat]=(me.materials[ofr.mat]||0)+ofr.qty;
    econ.market.splice(idx,1); saveEconomy(econ);
    return reply(`❌ Anúncio #${id} cancelado e itens devolvidos.`);
  }
  if (sub === 'comprarmercado' || sub === 'cmerc') {
    const id = parseInt(args[0]); if (!isFinite(id)) return reply('Informe o ID do anúncio.');
    const ofr = (econ.market||[]).find(o=>o.id===id);
    if (!ofr) return reply('Anúncio não encontrado.');
    if (ofr.seller===sender) return reply('Você não pode comprar seu próprio anúncio.');
    const tax = Math.floor(ofr.price * 0.05);
    if (me.wallet < ofr.price) return reply('Saldo insuficiente.');
    const seller = getEcoUser(econ, ofr.seller);
    me.wallet -= ofr.price;
    seller.wallet += (ofr.price - tax); // taxa de 5%
    if (ofr.type==='item') me.inventory[ofr.key] = (me.inventory[ofr.key]||0) + ofr.qty; else me.materials[ofr.mat]=(me.materials[ofr.mat]||0)+ofr.qty;
    econ.market = (econ.market||[]).filter(o=>o.id!==id);
    saveEconomy(econ);
    return reply(`🛒 Compra realizada! Taxa de ${fmt(tax)} aplicada. Vendedor recebeu ${fmt(ofr.price - tax)}.`);
  }

  // ===== Propriedades =====
  if (sub === 'propriedades') {
    const keys = Object.keys(econ.propertiesCatalog||{});
    let text = '🏠 Propriedades disponíveis\n\n';
    for (const k of keys) {
      const p = econ.propertiesCatalog[k];
      const upkeep = p.upkeepPerDay || 0; const incGold = p.incomeGoldPerDay||0; const incMat = p.incomeMaterialsPerDay||{};
      const mats = Object.entries(incMat).map(([mk,mq])=>`${mk} x${mq}/dia`).join(', ');
      text += `• ${k} — ${p.name} — Preço: ${fmt(p.price)} — Manutenção: ${fmt(upkeep)}/dia — Renda: ${incGold>0?`${fmt(incGold)} gold/dia`:''}${mats?`${incGold>0?' e ':''}${mats}`:''}\n`;
    }
    // minhas propriedades
    const mine = me.properties||{}; const owned = Object.keys(mine).filter(k=>mine[k]?.owned);
    if (owned.length>0){
      text += '\n📦 Suas propriedades:\n';
      for (const k of owned) {
        const o = mine[k];
        const last = o.lastCollect ? new Date(o.lastCollect).toLocaleDateString('pt-BR') : '—';
        text += `• ${econ.propertiesCatalog[k]?.name||k} — desde ${last}\n`;
      }
    }
    return reply(text);
  }
  if (sub === 'comprarpropriedade' || sub === 'cprop') {
    const key = (args[0]||'').toLowerCase(); if (!key) return reply(`Use: ${prefix}comprarpropriedade <tipo>`);
    const prop = (econ.propertiesCatalog||{})[key]; if (!prop) return reply('Propriedade inexistente.');
    if (me.properties?.[key]?.owned) return reply('Você já possui essa propriedade.');
    if (me.wallet < prop.price) return reply('Saldo insuficiente.');
    me.wallet -= prop.price;
    me.properties[key] = { owned: true, lastCollect: Date.now() };
    saveEconomy(econ);
    return reply(`🏠 Você comprou ${prop.name}!`);
  }
  if (sub === 'coletarpropriedades' || sub === 'cprops') {
    const props = me.properties || {}; const keys = Object.keys(props).filter(k=>props[k].owned);
    if (keys.length===0) return reply('Você não possui propriedades.');
    let totalGold = 0; const matsGain = {};
    for (const k of keys) {
      const meta = (econ.propertiesCatalog||{})[k]; if (!meta) continue;
      const days = Math.max(1, Math.ceil((Date.now() - (props[k].lastCollect||Date.now())) / (24*60*60*1000)));
      const upkeep = (meta.upkeepPerDay||0) * days; if (me.wallet < upkeep) return reply(`Saldo insuficiente para pagar manutenção de ${meta.name} (${fmt(upkeep)}).`);
      me.wallet -= upkeep;
      if (meta.incomeGoldPerDay) totalGold += meta.incomeGoldPerDay * days;
      if (meta.incomeMaterialsPerDay){
        for (const [mk,mq] of Object.entries(meta.incomeMaterialsPerDay)) matsGain[mk]=(matsGain[mk]||0)+(mq*days);
      }
      props[k].lastCollect = Date.now();
    }
    me.wallet += totalGold;
    for (const [mk,mq] of Object.entries(matsGain)) giveMaterial(me, mk, mq);
    saveEconomy(econ);
    let msg = `🏡 Coleta concluída! +${fmt(totalGold)} gold`;
    if (Object.keys(matsGain).length>0) msg += ` | Materiais: `+Object.entries(matsGain).map(([k,q])=>`${k} x${q}`).join(', ');
    return reply(msg);
  }

  return false;
}

export { RPG_MARKET_PROPERTY_COMMANDS };
