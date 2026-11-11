// Motor puro de PvP: não acessa banco, rede ou sessão WhatsApp.
import {formatPokemonName, TYPE_EMOJI} from '../core/pokeapi.js';
const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

// ═══════════════════════════════════════════════════
// CONDIÇÕES DE STATUS
// ═══════════════════════════════════════════════════
const STATUS_CONDITIONS = {
  none: { name: 'Nenhum', emoji: '' },
  burn: { name: 'Queimadura', emoji: '🔥', damagePercent: 0.0625 },
  poison: { name: 'Envenenamento', emoji: '☠️', damagePercent: 0.125 },
  bad_poison: { name: 'Envenenamento Grave', emoji: '💜', damagePercent: 0.0625, stacks: true },
  freeze: { name: 'Congelamento', emoji: '❄️', skipTurn: 0.5 },
  sleep: { name: 'Sono', emoji: '💤', skipTurn: 1.0, turns: [1, 3] },
  paralysis: { name: 'Paralisia', emoji: '⚡', skipTurn: 0.25, speedReduction: 0.5 },
  confusion: { name: 'Confusão', emoji: '😵', selfDamage: 0.25 }
};

/**
 * Calcula a eficácia de um tipo de ataque contra tipos defensores
 */
function getTypeEffectiveness(attackType, defenderTypes) {
  let multiplier = 1.0;
  for (const defType of defenderTypes) {
    const chart = TYPE_CHART[attackType] || {};
    multiplier *= (chart[defType] !== undefined ? chart[defType] : 1.0);
  }
  return multiplier;
}

/**
 * Calcula o dano de um ataque
 */
function calculateDamage(attacker, defender, move, options = {}) {
  const { weather = 'none', isCrit = false, isSTAB = false } = options;

  if (!move || typeof move !== 'object') {
    move = { power: 50, damage_class: { name: 'physical' }, type: { name: 'normal' } };
  }

  // Categoria do move (suporta objeto ou string)
  let damageClassName = '';
  if (typeof move.damage_class === 'string') {
    damageClassName = move.damage_class;
  } else if (move.damage_class?.name) {
    damageClassName = move.damage_class.name;
  } else {
    damageClassName = 'physical';
  }

  if (damageClassName === 'status' || move.power === 0) {
    return { damage: 0, typeMod: 1.0, isCrit: false, stabMod: 1.0 };
  }

  const isPhysical = damageClassName === 'physical';
  const isSpecial = damageClassName === 'special';

  // Stats do atacante e defensor
  const atkStat = Math.max(1, (isPhysical ? attacker.stat_atk : attacker.stat_spa) || 10);
  const defStat = Math.max(1, (isPhysical ? defender.stat_def : defender.stat_spd) || 10);
  const level = Math.max(1, attacker.level || 1);

  // Poder base do golpe (padrão 50 apenas quando o dado não informa poder)
  const power = (move.power && move.power > 0) ? move.power : 50;

  // Fórmula oficial, com truncamento a cada etapa: floor(floor(floor(2L/5)+2) * P * A/D / 50) + 2
  let damage = Math.floor(Math.floor(Math.floor(2 * level / 5) + 2) * power * atkStat / defStat / 50) + 2;

  // Modificadores
  const stabMod = isSTAB ? 1.5 : 1.0;

  // Eficácia de tipo
  const defenderTypes = options.defenderTypes || ['normal'];
  const moveType = (typeof move.type === 'string' ? move.type : move.type?.name) || 'normal';
  const typeMod = getTypeEffectiveness(moveType, defenderTypes);

  // Crítico: 1.5x
  const critMod = isCrit ? 1.5 : 1.0;

  // Queimadura reduz pela metade o dano de golpes físicos
  const burnMod = (isPhysical && attacker.status_condition === 'burn') ? 0.5 : 1.0;

  // Variação aleatória (85-100%)
  const randomMod = (Math.floor((options.random || Math.random)() * 16) + 85) / 100;

  // Clima
  let weatherMod = 1.0;
  if (weather === 'chuva') {
    if (moveType === 'water') weatherMod = 1.5;
    if (moveType === 'fire') weatherMod = 0.5;
  } else if (weather === 'sol') {
    if (moveType === 'fire') weatherMod = 1.5;
    if (moveType === 'water') weatherMod = 0.5;
  }

  // Fator de balanceamento autêntico (ajustado para batalhas durarem 30% a mais)
  const BATTLE_DAMAGE_MODIFIER = 0.65;

  let finalDamage = Math.floor(damage * stabMod * typeMod * critMod * burnMod * randomMod * weatherMod * BATTLE_DAMAGE_MODIFIER);

  if (typeMod === 0) {
    finalDamage = 0;
  } else {
    // Para ataques que não são imunes, o dano respeita estritamente o tipo (counters)
    finalDamage = Math.max(1, finalDamage);
  }

  if (isNaN(finalDamage) || !isFinite(finalDamage)) {
    finalDamage = 1;
  }

  return { damage: finalDamage, typeMod, isCrit, stabMod };
}

/**
 * Verifica se o ataque acerta (precisão)
 */
function checkAccuracy(move, attacker, defender, random = Math.random) {
  const accuracy = move.accuracy ?? 100;
  // Modificadores de evasão/precisão (simplificado)
  return random() * 100 < accuracy;
}

/**
 * Verifica se é um crítico
 */
function checkCrit(move, random = Math.random) {
  const critRatio = move.meta?.crit_rate || 0;
  const critChances = [0.0417, 0.125, 0.5, 1.0];
  return random() < (critChances[Math.min(critRatio, 3)] || 0.0417);
}


export const STRUGGLE = Object.freeze({name:'struggle',pp:1,maxPp:1,power:50,accuracy:100,type:'normal',damageClass:'physical',changes:[],ailmentChance:0});
const nameOf=value=>typeof value==='string'?value:value?.name;
export function normalizeCombatMove(entry, data=entry){
  const damageClass=nameOf(data.damage_class)||data.damageClass||'physical';
  return {...entry,power:data.power??0,accuracy:data.accuracy??100,type:nameOf(data.type)||'normal',damageClass,
    maxPp:entry.maxPp??data.pp??1,pp:Math.max(0,Math.min(entry.pp??data.pp??0,entry.maxPp??data.pp??1)),
    ailment:data.ailment??data.meta?.ailment?.name??null,
    ailmentChance:data.ailmentChance??(data.meta?.ailment_chance||(damageClass==='status'?100:0)),
    critRate:data.critRate??data.meta?.crit_rate??0,healing:data.healing??data.meta?.healing??0,
    changes:data.changes??data.stat_changes??[],changeChance:data.changeChance??(data.meta?.stat_chance||100),
    target:nameOf(data.target)||'selected-pokemon'};
}
export function selectCombatMove(mon,value){
  const moves=mon.moves||[];
  if(!moves.some(m=>m.pp>0))return STRUGGLE;
  if(/^\d+$/.test(String(value)))return moves[Number(value)-1]||null;
  const clean=v=>String(v).toLowerCase().replace(/[^a-z0-9]/g,'');
  return moves.find(m=>clean(m.name)===clean(value)||clean(formatPokemonName(m.name))===clean(value))||null;
}
export function combatStatusTick(mon,random=Math.random){
  const status=mon.status_condition, poke=formatPokemonName(mon.species_name), messages=[];
  let skip=false;
  if(status==='burn'||status==='poison'){
    const amount=Math.max(1,Math.floor(mon.stat_hp*(status==='burn'?.0625:.125)));
    mon.current_hp=Math.max(0,mon.current_hp-amount);
    messages.push(`${status==='burn'?'🔥 *QUEIMADURA*':'☠️ *VENENO*'} • *${poke}* sofreu *${amount} HP* de dano!`);
  }else if(status==='freeze'){
    skip=random()<.5;
    if(skip)messages.push(`❄️ *CONGELADO* • *${poke}* está preso no gelo!`);
    else{mon.status_condition='none';messages.push(`❄️ *DESCONGELOU* • *${poke}* se libertou do gelo!`);}
  }else if(status==='sleep'){
    skip=random()>=.33;
    if(skip)messages.push(`💤 *DORMINDO* • *${poke}* está em sono profundo...`);
    else{mon.status_condition='none';mon.sleep_turns=0;messages.push(`💤 *ACORDOU!* • *${poke}* abriu os olhos!`);}
  }else if(status==='paralysis'&&random()<.25){skip=true;messages.push(`⚡ *PARALISIA* • *${poke}* não consegue se mover!`);}
  return {messages,skip};
}
function staged(mon){
  const out={...mon};
  for(const key of ['stat_atk','stat_def','stat_spa','stat_spd','stat_spe']){
    const n=Math.max(-6,Math.min(6,Number(mon.stat_stages?.[key])||0));
    out[key]=Math.max(1,Math.floor(mon[key]*(n>=0?(2+n)/2:2/(2-n))));
  }
  return out;
}
export function resolveCombatMove(attacker,defender,input,{random=Math.random,weather='none'}={}){
  const tick=combatStatusTick(attacker,random), messages=[...tick.messages];
  if(attacker.current_hp<=0||tick.skip)return {messages,skipped:true};
  const move=normalizeCombatMove(input), a=formatPokemonName(attacker.species_name),d=formatPokemonName(defender.species_name),m=formatPokemonName(move.name);
  if(input!==STRUGGLE)input.pp=Math.max(0,input.pp-1);
  const engine={...move,damage_class:move.damageClass,meta:{crit_rate:move.critRate}};
  if(!checkAccuracy(engine,attacker,defender,random)){
    messages.push(`💨 *ERROU!* • *${a}* usou *${m}* mas o ataque falhou!`);
    return {messages,missed:true};
  }
  const critical=checkCrit(engine,random), damageResult=calculateDamage(staged(attacker),staged(defender),engine,{weather,random,isCrit:critical,isSTAB:(attacker.types||[]).includes(move.type),defenderTypes:defender.types||['normal']});
  defender.current_hp=Math.max(0,defender.current_hp-damageResult.damage);
  let text=`${TYPE_EMOJI[move.type]||'⚔️'} *${a}* usou *${m}* (${move.type.toUpperCase()})\n`;
  if(critical&&damageResult.damage>0)text+='💥 *GOLPE CRÍTICO!*\n';
  const type=damageResult.typeMod;
  if(type>=2)text+=`🔥 *SUPER EFICAZ! (${type}x)*\n`;
  else if(type>0&&type<1)text+=`🛡️ *Pouco eficaz... (${type}x)*\n`;
  else if(type===0)text+='🚫 *Sem efeito! (0x)*\n';
  if(move.damageClass!=='status')text+=`💢 Dano: *${damageResult.damage} HP*\n`;
  text+=defender.current_hp<=0?`☠️ *${d}* desmaiou! (0/${defender.stat_hp} HP)`:`❤️ *${d}:* ${defender.current_hp}/${defender.stat_hp} HP`;
  messages.push(text);
  if(move.healing>0){const before=attacker.current_hp;attacker.current_hp=Math.min(attacker.stat_hp,before+Math.floor(attacker.stat_hp*move.healing/100));messages.push(`💚 *${a}* recuperou *${attacker.current_hp-before} HP*!`);}
  if(type!==0&&defender.current_hp>0&&(!defender.status_condition||defender.status_condition==='none')&&['burn','poison','paralysis','sleep','freeze'].includes(move.ailment)&&random()*100<move.ailmentChance){
    defender.status_condition=move.ailment;
    messages.push(`${STATUS_CONDITIONS[move.ailment].emoji} *STATUS* • *${d}* foi afetado por *${STATUS_CONDITIONS[move.ailment].name}*!`);
  }
  if(move.changes.length&&random()*100<move.changeChance){
    const target=move.target==='user'?attacker:defender;
    if(target===attacker||target.current_hp>0){
      const map={attack:'stat_atk',defense:'stat_def','special-attack':'stat_spa','special-defense':'stat_spd',speed:'stat_spe'};
      target.stat_stages??={};
      for(const change of move.changes){const key=map[nameOf(change.stat)];if(key){const before=target.stat_stages[key]||0;target.stat_stages[key]=Math.max(-6,Math.min(6,before+change.change));if(target.stat_stages[key]!==before)messages.push(`✨ *${formatPokemonName(target.species_name)}*: ${nameOf(change.stat)} ${change.change>0?'aumentou':'diminuiu'}!`);}}
    }
  }
  return {messages,damageResult};
}
export function resolveCombatTurn(own,enemy,ownIndex,enemyIndex,move,options={}){
  const out=resolveCombatMove(own[ownIndex],enemy[enemyIndex],move,options);
  const alive=team=>team.findIndex(p=>p.current_hp>0);
  out.nextActor=own[ownIndex].current_hp<=0?'own':'enemy';
  out.winner=alive(own)<0?'enemy':alive(enemy)<0?'own':null;
  out.ownIndex=ownIndex;out.enemyIndex=enemyIndex;
  // autoSwitch=false (ranqueada, como na Liga): com 2+ reservas vivas o dono do
  // Pokémon desmaiado escolhe o substituto; com só 1 reserva a troca é automática.
  const autoSwitch=options.autoSwitch!==false;
  if(!out.winner)for(const [team,key,index] of [[own,'ownIndex',ownIndex],[enemy,'enemyIndex',enemyIndex]]){
    if(team[index].current_hp>0)continue;
    team[index].stat_stages={};
    const reserves=team.filter((p,i)=>i!==index&&p.current_hp>0).length;
    if(!autoSwitch&&reserves>1){out.messages.push(`💀 *${formatPokemonName(team[index].species_name)}* desmaiou! Escolha o próximo Pokémon em 🔄 TROCAR.`);continue;}
    out[key]=alive(team);out.messages.push(`🔄 *TROCA AUTOMÁTICA!* *${formatPokemonName(team[out[key]].species_name)}* entrou no campo!`);
  }
  return out;
}
export function resolveCombatSwitch(team,activeIndex,targetIndex){
  if(!team[targetIndex]||team[targetIndex].current_hp<=0||activeIndex===targetIndex)return null;
  const forced=team[activeIndex].current_hp<=0;
  team[activeIndex].stat_stages={};
  return {index:targetIndex,nextActor:forced?'own':'enemy',message:`🔄 *TROCA!* *${formatPokemonName(team[targetIndex].species_name)}* entrou no campo!`};
}
export {TYPE_CHART,STATUS_CONDITIONS,getTypeEffectiveness,calculateDamage,checkAccuracy,checkCrit};

export function formatCombatResult({winnerName,loserName,turn,reason='victory',modeLabel='',details=[]}){
  const clean=v=>String(v||'Treinador').replace(/[*_~`\r\n]/g,'').slice(0,90);
  const why={victory:'Todos os Pokémon do adversário desmaiaram.',surrender:'Desistência.',timeout:'Prazo de ação encerrado.',draw:'Empate.',annulled:'Partida anulada.'};
  return ['🏆 *BATALHA ENCERRADA*',modeLabel,winnerName?'👑 *Vencedor:* '+clean(winnerName):'Resultado: '+(why[reason]||'Empate.'),loserName?'💀 *Derrotado:* '+clean(loserName):'',turn?'🔢 *Turnos:* '+turn:'','📌 '+(why[reason]||'Partida encerrada.'),...details].filter(Boolean).join('\n\n');
}
