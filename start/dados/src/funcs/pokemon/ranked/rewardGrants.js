import {preparePokemonCreation,countBoxPokemon,BOX_LIMIT} from '../core/trainer.js';
import {rankedDB,rewards,claimReward,lockFor} from './store.js';
import {requireRank} from './rules.js';

/** Pré-carrega dados fora da transação; revalida o direito ao prêmio no commit. */
export async function claimGameReward(userId,groupId,rewardId,now=Date.now()){
 const item=rewards(userId).find(r=>r.id===rewardId);
 requireRank(item&&item.kind!=='cosmetic','Informe o ID de uma recompensa de Pokémon ou item.');
 requireRank(item.unlocked,'Conquista ainda bloqueada.');
 if(item.claimed)return {...item,alreadyClaimed:true};
 const db=rankedDB();
 requireRank(!db.prepare('SELECT 1 FROM rank_reward_holds WHERE user_id=?').get(userId),'Seu resgate está em revisão administrativa. O restante do modo continua disponível.');
 let insert=null;
 if(item.kind==='pokemon'){
  requireRank(!lockFor(userId),'Termine ou cancele seu convite/partida ranqueada antes de resgatar o Pokémon.');
  requireRank(countBoxPokemon(userId)<BOX_LIMIT,'Sua Box está cheia. Libere um espaço e resgate novamente; o prêmio continua disponível.');
  insert=await preparePokemonCreation(userId,groupId,item.speciesId,{level:item.level,isShiny:item.isShiny,isAlpha:false,forceBox:true,form:item.isMega?'mega':'default',caughtIn:'premierball'});
 }
 return claimReward(userId,item.id,()=>{
  if(item.kind==='pokemon'){
   requireRank(!lockFor(userId),'Termine ou cancele seu convite/partida ranqueada antes de resgatar o Pokémon.');
   requireRank(countBoxPokemon(userId)<BOX_LIMIT,'Sua Box está cheia. Libere um espaço e resgate novamente; o prêmio continua disponível.');
   const pokemon=insert();
   if(item.isMega)db.prepare('UPDATE pokemon SET is_mega=1 WHERE id=?').run(pokemon.id);
   return {success:true,pokemonId:pokemon.id,speciesId:item.speciesId,level:item.level,isShiny:item.isShiny,isMega:item.isMega};
  }
  // Usa os mesmos caminhos de inventário consumidos pela captura e abertura de lootbox.
  const trainer=db.prepare('SELECT settings FROM trainers WHERE id=?').get(userId);
  requireRank(trainer,'Treinador não cadastrado.');
  const settings=JSON.parse(trainer.settings||'{}');
  if(!settings[item.category]||typeof settings[item.category]!=='object'||Array.isArray(settings[item.category]))settings[item.category]={};
  const before=Number(settings[item.category][item.itemKey]||0);
  requireRank(Number.isSafeInteger(before)&&before>=0&&Number.isSafeInteger(before+item.quantity),'Quantidade de inventário inválida. Procure o dono do bot.');
  settings[item.category][item.itemKey]=before+item.quantity;
  db.prepare('UPDATE trainers SET settings=?,updated_at=? WHERE id=?').run(JSON.stringify(settings),now,userId);
  return {success:true,itemKey:item.itemKey,quantity:item.quantity};
 },now);
}
