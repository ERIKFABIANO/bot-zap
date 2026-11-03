import {readFileSync} from 'node:fs';
import {DEFAULT_RULES,DEFAULT_WINDOWS,matchTerms,TIME_ZONE} from './rules.js';
import {progressiveRules,usesProgression,PROGRESSION} from './progression.js';
import {RANK_GAME_REWARDS} from './rewardCatalog.js';

export const TUTORIAL_FILENAME='Gameverse-Tutorial-Ranqueada.html';
export const TUTORIAL_INSTRUCTION='Abra em seu navegador para ver o tutorial.';
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const artCache=new Map();
function art(name){
 if(artCache.has(name))return artCache.get(name);
 let result='';try{result='data:image/png;base64,'+readFileSync(new URL('./assets/'+name,import.meta.url)).toString('base64');}catch{}
 artCache.set(name,result);return result;
}
const integer=value=>Number(value).toLocaleString('pt-BR');

/** Documento do jogador: somente dados públicos, sem consultas ou escritas no banco. */
export function buildRankTutorial({rules=progressiveRules(DEFAULT_RULES),windows=DEFAULT_WINDOWS,prefix='!',now=Date.now()}={}){
 const template=readFileSync(new URL('./assets/tutorial-ranqueada.html',import.meta.url),'utf8');
 const modern=usesProgression(rules),logo=art('tutorial-gameverse-logo.png')||art('gameverse-logo.png');
 const rows=rules.ranks.map(rank=>{
  const image=/^[a-z0-9-]+$/.test(rank.id)?art('elo-'+rank.id+'.png'):'';
  const points=matchTerms(rank.minRP,rank.minRP,rules),extras=RANK_GAME_REWARDS.filter(r=>r.index===rank.index);
  const prizes=['Borda '+rank.name,...(rank.index===9?['Fundo Gameverse']:[]),...extras.map(r=>r.name)];
  return '<tr><th scope="row"><div class="rank-name">'+(image?'<img src="'+image+'" width="52" height="52" alt="" loading="lazy">':'<span class="rank-number">'+(rank.index+1)+'</span>')+'<span>'+escape(rank.name)+'</span></div></th><td>'+integer(rank.minRP)+' RP</td><td>Até nv. '+rank.maxLevel+'</td><td><span class="gain">+'+points.authorWin+'</span> <span class="loss">/ −'+rank.basePoints+'</span></td><td><ul class="prize-list">'+prizes.map(p=>'<li>'+escape(p)+'</li>').join('')+'</ul></td></tr>';
 }).join('');
 const rewards=RANK_GAME_REWARDS.map(reward=>{
  const rank=rules.ranks[reward.index],icon=reward.kind==='pokemon'?'✦':reward.category==='balls'?'◉':'▣';
  return '<article class="reward '+(reward.kind==='pokemon'?'pokemon-reward':'')+'"><span class="reward-symbol" aria-hidden="true">'+icon+'</span><p class="eyebrow">'+escape(rank.name)+'</p><h3>'+escape(reward.name)+'</h3><p>'+escape(reward.kind==='pokemon'?'Entregue na sua Box.':reward.category==='balls'?'Disponível no inventário para usar na captura.':'Receba as caixas no inventário e abra quando quiser.')+'</p><code>'+escape(prefix)+'pkrank resgatar '+escape(reward.id)+'</code></article>';
 }).join('');
 const matchRules=modern?'<p>O aceite é manual e <strong>todos os elos podem se enfrentar</strong>. O menor teto de nível dos dois participantes vale para ambos. Você e o autor precisam ter um time competitivo salvo nesse teto; os níveis reais dos Pokémon não são reduzidos.</p><p>Vencer alguém de elo inferior rende menos RP. Uma vitória contra elo superior recebe bônus de 15% por elo de diferença, limitado a 45%. O próprio elo define a perda-base. A pontuação também depende da repetição da dupla e das proteções.</p>':'<p>O autor pode receber o aceite de alguém do mesmo elo ou exatamente um elo acima. O menor teto vale para os dois. Quem está no elo superior ganha metade da base do autor ao vencer e perde sua própria base ao perder.</p>';
 const repetition=modern?'<div class="pair-grid"><article><b>1ª → 3ª</b><strong>100% dos pontos</strong><p>Ganho e perda integrais.</p></article><article><b>4ª → 6ª</b><strong>50% dos pontos</strong><p>Ganho e perda pela metade, arredondados para baixo em magnitude.</p></article><article><b>7ª em diante</b><strong>Partida amistosa</strong><p>O combate continua, sem RP, estatísticas ranqueadas, conquistas ou progresso de proteção.</p></article></div><p class="muted">A contagem é por dupla e por dia de Brasília, somando todos os grupos. Trocar quem abre o convite ou mudar de temporada no mesmo dia não a reinicia. A faixa é definida no aceite, mesmo se o combate terminar no dia seguinte. Empates e abandonos ocupam a faixa; anulações liberam.</p>':'<p>As regras desta temporada não usam redução diária por dupla.</p>';
 const shields=modern?'<ul class="check-list"><li>Você pode guardar até <strong>'+PROGRESSION.maxShields+' proteções</strong>. Uma é usada automaticamente quando você perderia RP e tem saldo positivo.</li><li>Nos três primeiros elos, a <strong>terceira derrota seguida por combate</strong> é protegida, no máximo uma vez por dia.</li><li>A partir de Especialista, cada <strong>dez partidas válidas de combate</strong> concede uma proteção.</li><li>A primeira promoção a cada novo elo na temporada também concede uma proteção. Cair e subir novamente não repete esse prêmio.</li><li>Vitória ou empate encerra a sequência de derrotas. Abandono e ausência não avançam a proteção gratuita; empate, abandono, ausência e amistoso não avançam o contador de dez nem concedem proteção por promoção.</li><li>Proteção excedente ao limite não fica guardada para depois. Uma derrota protegida continua contando como derrota; em zero RP, um escudo guardado não é gasto.</li></ul>':'<p>Estas regras não incluem escudos ou proteção por sequência de derrotas. O piso de zero RP continua valendo.</p>';
 const values={LOGO:logo?'<img src="'+logo+'" width="320" height="320" alt="Mascote e logo oficial Gameverse">':'<span class="logo-fallback">GAMEVERSE</span>',PREFIX:escape(prefix),FIRST_CAP:rules.ranks[0].maxLevel,SEASON_DAYS:rules.seasonDays,TURN_SECONDS:rules.turnMs/1000,GRACE_SECONDS:rules.reconnectMs/1000,CHALLENGE_MINUTES:rules.challengeMs/60000,WINDOWS:windows.map(escape).join(' · '),GENERATED:escape(new Intl.DateTimeFormat('pt-BR',{timeZone:TIME_ZONE,dateStyle:'short',timeStyle:'short'}).format(new Date(now))),RANK_ROWS:rows,REWARD_CARDS:rewards,MATCH_RULES:matchRules,REPETITION:repetition,SHIELDS:shields,TEAM_ITEMS:rules.allowHeldItems?'Confira em REGRAS quais itens equipados são permitidos.':'Retire os itens equipados dos três Pokémon.',BANNED_FORMS:rules.bannedForms?.length?'Mega, Gigantamax e Tera não são permitidos nas regras atuais.':'Confira em REGRAS as formas permitidas na temporada.'};
 return Buffer.from(template.replace(/__([A-Z_]+)__/g,(_,key)=>{if(!(key in values))throw Error('Campo de tutorial desconhecido: '+key);return values[key];}),'utf8');
}

export async function sendRankTutorial(sock,msg,options){
 const jid=msg.key.remoteJid,document=buildRankTutorial(options),quoted={quoted:msg};
 await sock.sendMessage(jid,{document,mimetype:'text/html',fileName:TUTORIAL_FILENAME,caption:'📖 Tutorial da Ranqueada • Gameverse'},quoted);
 return sock.sendMessage(jid,{text:TUTORIAL_INSTRUCTION+'\n\nBaixe o arquivo HTML acima e abra com o navegador do celular ou computador. O tutorial funciona offline.'},quoted);
}
