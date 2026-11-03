// Recompensas permanentes: uma unidade do prêmio por conta, sem renovação por temporada.
export const RANK_GAME_REWARDS=Object.freeze([
 {id:'rank_lootbox_novato',name:'2 Lootboxes Lendárias',kind:'item',index:0,tier:'novato',category:'lootbox',itemKey:'lootbox_legendary',quantity:2},
 {id:'rank_lootbox_aprendiz',name:'3 Lootboxes Lendárias',kind:'item',index:1,tier:'aprendiz',category:'lootbox',itemKey:'lootbox_legendary',quantity:3},
 {id:'rank_lootbox_treinador',name:'5 Lootboxes Lendárias',kind:'item',index:2,tier:'treinador',category:'lootbox',itemKey:'lootbox_legendary',quantity:5},
 {id:'rank_masterball_lider',name:'1 Master Ball',kind:'item',index:6,tier:'lider-de-ginasio',category:'balls',itemKey:'masterball',quantity:1},
 {id:'rank_pokemon_charizard_shiny',name:'Charizard Shiny • Nv. 60',kind:'pokemon',index:7,tier:'elite-dos-quatro',speciesId:6,level:60,isShiny:true,isMega:false},
 {id:'rank_pokemon_mew_shiny',name:'Mew Shiny • Nv. 60',kind:'pokemon',index:8,tier:'campeao',speciesId:151,level:60,isShiny:true,isMega:false},
 {id:'rank_pokemon_mega_steelix',name:'Mega Steelix • Nv. 60',kind:'pokemon',index:9,tier:'mestre-pokemon',speciesId:10072,level:60,isShiny:false,isMega:true}
].map(Object.freeze));
