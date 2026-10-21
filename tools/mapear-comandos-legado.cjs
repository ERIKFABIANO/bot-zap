/* Static documentation only: never imports or executes bot modules. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const acorn = require('../pokeplex/gateway-node/node_modules/acorn');
const root = path.resolve(__dirname, '..');
const base = path.join(root, 'start/dados/src');
const out = path.join(root, 'auditoria-comandos-legado');
const slash = s => s.replaceAll('\\', '/');
const rel = p => slash(path.relative(root, p));
const hash = s => crypto.createHash('sha256').update(s).digest('hex');
const fence = s => '````javascript\n' + s + '\n````\n';
const secretValues=new Set();
function scrub(s) {for(const v of secretValues)s=s.replaceAll(v,'[CREDENCIAL OMITIDA]');return s.replace(/\bsk[-_][A-Za-z0-9_-]{24,}/g,'[CREDENCIAL OMITIDA]');}
function write(name, text) { const p = path.join(out, name); fs.mkdirSync(path.dirname(p), {recursive:true}); fs.writeFileSync(p, scrub(text)); }
function walk(n, cb, parents=[]) {
  if (!n || typeof n !== 'object' || !n.type) return;
  if (cb(n, parents) === false) return;
  for (const [k,v] of Object.entries(n)) {
    if (k === 'loc') continue;
    if (Array.isArray(v)) for (const x of v) walk(x,cb,[n,...parents]);
    else if (v && typeof v === 'object') walk(v,cb,[n,...parents]);
  }
}
function files(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => e.isDirectory() ? files(path.join(dir,e.name)) : /\.(?:m?js|cjs)$/.test(e.name) ? [path.join(dir,e.name)] : []); }
const modules = new Map(), errors = [], defs = [], byName = new Map();
const inputFiles = [path.join(root,'index.js'), ...['funcs','utils','menus'].flatMap(d => files(path.join(base,d)))];
for (const p of inputFiles) {
  const src = fs.readFileSync(p,'utf8');
  try {
    const ast = acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true,allowReturnOutsideFunction:true});
    const m = {p,src,ast,imports:new Map(),defs:[],switches:[]}; modules.set(p,m);
    const text = n => src.slice(n.start,n.end);
    walk(ast,(n,ps) => {
      if(n.type==='VariableDeclarator'&&/(?:api.?key|secret|password|senha|token)/i.test(n.id.name||'')&&n.init?.type==='Literal'&&typeof n.init.value==='string'&&n.init.value.length>12)secretValues.add(n.init.value);
      if (n.type === 'ImportDeclaration' && n.source.value.startsWith('.')) {
        const target = path.resolve(p===path.join(root,'index.js') ? base : path.dirname(p),n.source.value);
        for (const s of n.specifiers) m.imports.set(s.local.name,{target,name:s.imported?.name || 'default'});
      }
      if(n.type==='VariableDeclarator'&&n.id.type==='ObjectPattern'&&n.init?.type==='AwaitExpression'&&n.init.argument.type==='ImportExpression'&&n.init.argument.source.value?.startsWith('.')) {
        const target=path.resolve(p===path.join(root,'index.js')?base:path.dirname(p),n.init.argument.source.value);
        for(const prop of n.id.properties)if(prop.value?.name)m.imports.set(prop.value.name,{target,name:prop.key.name||prop.key.value});
      }
      if (n.type === 'SwitchStatement') m.switches.push({n,parents:ps});
      if (!['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression'].includes(n.type)) return;
      const parent=ps[0];
      let name=n.id?.name || (parent?.type==='VariableDeclarator' ? parent.id.name : parent?.type==='Property' || parent?.type==='MethodDefinition' ? parent.key.name || parent.key.value : null);
      if (!name) return;
      const d={m,n,name,id:'F'+String(defs.length+1).padStart(5,'0'),parents:ps};
      defs.push(d);m.defs.push(d);if(!byName.has(name))byName.set(name,[]);byName.get(name).push(d);
    });
  } catch(e) { errors.push({file:rel(p),error:e.message}); }
}
const main=modules.get(path.join(root,'index.js'));
const pokemon=modules.get(path.join(base,'funcs/pokemon/commands/handler.js'));
const owner=modules.get(path.join(base,'funcs/pokemon/commands/pokedono.js'));
const text=(m,n)=>m.src.slice(n.start,n.end);
const sourceLink=(m,n)=>`[${rel(m.p)}:${n.loc.start.line}](<${slash(m.p)}:${n.loc.start.line}>)`;
// Recover the repository's explicit dynamic-import aggregation without evaluating it.
const aggregate=new Map(), importVars=new Map();
const exportsModule=modules.get(path.join(base,'funcs/exports.js'));
walk(exportsModule.ast,n=>{
  if(n.type==='VariableDeclarator'&&n.id.type==='ArrayPattern') {
    let init=n.init?.type==='AwaitExpression'?n.init.argument:n.init;
    if(init?.type==='CallExpression'&&init.arguments[0]?.type==='ArrayExpression') {
      const imports=init.arguments[0].elements;
      n.id.elements.forEach((id,i)=>{if(id?.name&&imports[i]?.type==='ImportExpression')importVars.set(id.name,path.resolve(path.dirname(exportsModule.p),imports[i].source.value));});
    }
  }
  if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&n.left.object.name==='modules') {
    const vars=[];walk(n.right,x=>{if(x.type==='Identifier'&&importVars.has(x.name))vars.push(x.name)});
    if(vars.length)aggregate.set(n.left.property.name,importVars.get(vars[0]));
  }
});
const menusModule=modules.get(path.join(base,'menus/index.js'));
walk(menusModule.ast,n=>{if(n.type==='VariableDeclarator'&&n.id.name==='menuModules')for(const p of n.init.properties)aggregate.set(p.key.name,path.resolve(path.dirname(menusModule.p),p.value.value));});
function exportedFunction(target,name,seen=new Set()) {
  if(!target)return [];
  const key=target.p+':'+name;if(seen.has(key))return [];seen.add(key);
  if(name!=='default') {
    const named=target.defs.filter(d=>d.name===name);
    if(named.length===1)return named;
  }
  const imp=target.imports.get(name);
  if(imp){const found=exportedFunction(modules.get(imp.target),imp.name,seen);if(found.length)return found;}
  for(const stmt of target.ast.body)if(stmt.type==='ExportNamedDeclaration')for(const spec of stmt.specifiers||[])if(spec.exported?.name===name){
    const from=stmt.source?modules.get(path.resolve(path.dirname(target.p),stmt.source.value)):target;
    const found=exportedFunction(from,spec.local.name,seen);if(found.length)return found;
  }
  const exp=target.ast.body.find(n=>n.type==='ExportDefaultDeclaration')?.declaration;
  if(name==='default') {
    if(exp?.type==='Identifier')return target.defs.filter(d=>d.name===exp.name);
    if(exp && /Function/.test(exp.type))return target.defs.filter(d=>d.n===exp);
  }
  if(exp?.type==='ObjectExpression') {
    const p=exp.properties.find(p=>(p.key?.name||p.key?.value)===name);
    if(p?.value?.type==='Identifier')return target.defs.filter(d=>d.name===p.value.name);
    if(p?.value)return target.defs.filter(d=>d.n===p.value);
  }
  return [];
}
function calls(m,node) {
  const result=[];
  walk(node,(n)=>{if(n.type==='CallExpression')result.push(n)});
  return result;
}
const transport=new Set(['reply','sendMessage','relayMessage','sendInteractiveMessage','sendInteractiveWithRetry','sendMenuWithMedia','sendSticker','sendImage','sendVideo','sendAudio','sendText','sendPoll']);
const calleeName=n => n.callee.type==='Identifier' ? n.callee.name : n.callee.property?.name || n.callee.property?.value;
function resolveCall(m,c) {
  const name=calleeName(c); if(!name || transport.has(name)) return [];
  if(c.callee.type==='Identifier') {
    const imp=m.imports.get(name);
    if(imp) {
      const target=modules.get(imp.target);
      if(target) {
        const exported=exportedFunction(target,imp.name);if(exported.length)return exported;
        const named=target.defs.filter(d=>d.name===imp.name);
        if(named.length)return named;
        const def=target.ast.body.find(n=>n.type==='ExportDefaultDeclaration')?.declaration;
        if(def?.type==='Identifier')return target.defs.filter(d=>d.name===def.name);
        if(def && /Function/.test(def.type))return target.defs.filter(d=>d.n===def);
      }
    }
    if(m===main&&aggregate.has(name)) {
      const target=modules.get(aggregate.get(name));
      const found=exportedFunction(target,'default');if(found.length)return found;
      const named=exportedFunction(target,name);if(named.length)return named;
    }
    const local=m.defs.filter(d=>d.name===name && d.n!==c && d.parents.some(p=>p.start<=c.start&&p.end>=c.end));
    if(local.length)return local.sort((a,b)=>a.parents[0].end-a.parents[0].start-(b.parents[0].end-b.parents[0].start)).slice(0,1);
    const same=m.defs.filter(d=>d.name===name);if(same.length===1)return same;
  }
  // Resolve a method only when both receiver and file identify the module.
  if(c.callee.type==='MemberExpression' && c.callee.object.type==='Identifier') {
    const obj=c.callee.object.name.toLowerCase();
    const targetPath=m.imports.get(c.callee.object.name)?.target || (m===main?aggregate.get(c.callee.object.name):null);
    const exported=exportedFunction(modules.get(targetPath),name);if(exported.length)return exported;
    const candidates=(byName.get(name)||[]).filter(d=>path.basename(d.m.p).replace(/\.(?:m?js|cjs)$/,'').toLowerCase()===obj);
    if(candidates.length===1)return candidates;
  }
  // Unique named functions are candidates, not proof of binding; retain this distinction.
  return [];
}
function responses(m,node) {
  const result=[];
  walk(node,n=>{
    if(n.type!=='CallExpression' || !transport.has(calleeName(n)))return;
    const name=calleeName(n);
    let payload=n.arguments;
    if(name==='reply')payload=[n.arguments[n.arguments.length>=3?2:0]].filter(Boolean);
    else if(['sendMessage','relayMessage'].includes(name))payload=[n.arguments[1]].filter(Boolean);
    result.push({line:n.loc.start.line,name,call:text(m,n),payload:payload.map(x=>text(m,x)),nodes:payload});
  });
  return result;
}
function bindings(m,node,rs) {
  const wanted=new Set();for(const r of rs)for(const n of r.nodes)walk(n,x=>{if(x.type==='Identifier')wanted.add(x.name)});
  const found=new Map();
  // Iterate so a response variable can lead to its constituent variables.
  for(let pass=0;pass<6;pass++)walk(node,n=>{
    let name,rhs;
    if(n.type==='VariableDeclarator'&&n.id.type==='Identifier'){name=n.id.name;rhs=n.init;}
    else if(n.type==='AssignmentExpression'&&n.left.type==='Identifier'){name=n.left.name;rhs=n.right;}
    if(name&&rhs&&wanted.has(name)&&!found.has(n.start)) {
      found.set(n.start,{line:n.loc.start.line,code:text(m,n)});
      walk(rhs,x=>{if(x.type==='Identifier')wanted.add(x.name)});
    }
  });
  return [...found.values()].sort((a,b)=>a.line-b.line);
}
function guardStatements(m,node) {
  const found=[];
  walk(node,(n,ps)=>{
    if(n.type==='IfStatement' && /\b(isOwner|isDono|isGroupAdmin|isAdmin|isBotAdmin|isPremium|isVIP|isVip|isGroup)\b/.test(text(m,n.test))) {
      const exits=[];walk(n.consequent,x=>{if(['ReturnStatement','BreakStatement','ThrowStatement'].includes(x.type))exits.push(x)});
      if(exits.length)found.push({line:n.loc.start.line,condition:text(m,n.test),code:text(m,n),nested:ps.some(p=>p.type==='IfStatement'||p.type==='SwitchCase')});
    }
  });
  return found;
}
function permission(m,node,inheritedOwner=false) {
  if(inheritedOwner)return {label:'Somente dono',evidence:'Barreira de entrada de handlePokedono: if (!isOwner), antes do switch.'};
  const gs=guardStatements(m,node);
  const ownerGuard=gs.find(g=>!g.nested && /^!is(?:Owner|Dono)$/.test(g.condition));
  const adminGuard=gs.find(g=>!g.nested && /^!is(?:GroupAdmin|Admin)(?:\s*&&\s*!isOwner)?$/.test(g.condition));
  if(ownerGuard)return{label:'Somente dono',evidence:ownerGuard.code};
  if(adminGuard)return{label:'Admin do grupo',evidence:adminGuard.code};
  if(gs.some(g=>/Owner|Dono|GroupAdmin|isAdmin/.test(g.condition)))return{label:'Condicional — Jogador / Admin do grupo / Somente dono',evidence:'Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.'};
  return{label:'Jogador (sem barreira de papel no bloco)',evidence:'Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.'};
}
function groups(m,sw,kind) {
  const result=[];let labels=[];
  for(const c of sw.cases) {
    if(c.test)labels.push({name:c.test.value??text(m,c.test),line:c.loc.start.line,node:c});
    else if(!labels.length)continue;
    if(c.consequent.length && labels.length) {
      const start=labels[0].node.start,end=c.end;
      const block={type:'BlockStatement',start,end,body:c.consequent,loc:{start:labels[0].node.loc.start,end:c.loc.end}};
      result.push({m,kind,labels,node:block,lastCase:c,sw});labels=[];
    }
  }
  if(labels.length)throw Error('Trailing labels not represented');
  return result;
}
const mainSwitch=main.switches.find(s=>s.n.discriminant.name==='command').n;
const pkSwitch=pokemon.switches.find(s=>s.n.discriminant.name==='cmd').n;
const ownerSwitch=owner.switches.find(s=>s.n.discriminant.name==='subCmd').n;
let records=[...groups(main,mainSwitch,'principal'),...groups(pokemon,pkSwitch,'pokemon'),...groups(owner,ownerSwitch,'pokedono')];
const aliasMap=new Map(),exclusive=new Set(),menus=new Set();
walk(main.ast,n=>{
  if(n.type!=='VariableDeclarator')return;
  if(n.id.name==='POKEMON_COMMAND_ALIASES')for(const e of n.init.arguments[0].elements)aliasMap.set(e.elements[0].value,e.elements[1].value);
  if(n.id.name==='POKEMON_EXCLUSIVE_COMMANDS')for(const e of n.init.arguments[0].elements)exclusive.add(e.value);
  if(n.id.name==='POKEMON_MENU_COMMANDS')for(const e of n.init.arguments[0].elements)menus.add(e.value);
});
function normalizedPk(s) {return s.startsWith('pk')&&!['pk','pokedex','pkinfo'].includes(s)?s.slice(2):s;}
function routePk(s) {if(menus.has(s))return null;if(s.startsWith('pk')||s.startsWith('poke')||exclusive.has(s)||aliasMap.has(s))return normalizedPk(aliasMap.get(s)||s);return null;}
const pkNames=[...new Set([...aliasMap.keys(),...exclusive,...pkSwitch.cases.filter(c=>c.test).flatMap(c=>[c.test.value,'pk'+c.test.value])])];
for(let i=0;i<records.length;i++) {
  const r=records[i];r.id='C'+String(i+1).padStart(4,'0');r.file='comandos/'+r.id+'.md';r.names=r.labels.map(x=>x.name);
  if(r.kind==='principal')r.commands=r.names.map(n=>'!'+n);
  else if(r.kind==='pokedono')r.commands=r.names.map(n=>'!pokedono '+n);
  else {
    r.commands=pkNames.filter(n=>r.names.includes(routePk(n))).map(n=>'!'+n);
    for(const n of [...new Set(r.names.flatMap(n=>[n,'pk'+n]))])if(r.names.includes(normalizedPk(n)))for(const p of ['!pk ','!pokemon '])r.commands.push(p+n);
    r.commands=[...new Set(r.commands)];
  }
}
const defInfo=new Map();
for(const d of defs)defInfo.set(d.id,{responses:responses(d.m,d.n),calls:calls(d.m,d.n).flatMap(c=>resolveCall(d.m,c)).filter(x=>x.id!==d.id)});
function dependencies(r) {
  const seen=new Map(),queue=calls(r.m,r.node).flatMap(c=>resolveCall(r.m,c));
  while(queue.length) {
    const d=queue.shift();if(seen.has(d.id))continue;seen.set(d.id,d);
    // Dispatchers get their own entries: following them here would mix every command.
    if(['handlePokemonCommand','handlePokedono'].includes(d.name))continue;
    for(const child of defInfo.get(d.id).calls)if(!seen.has(child.id))queue.push(child);
  }
  return [...seen.values()];
}
function responseSection(m,node) {
  const rs=responses(m,node),bs=bindings(m,node,rs);
  let s=rs.length?rs.map(r=>`Envio em ${rel(m.p)}:${r.line} — \`${r.name}\`:\n\n${fence(r.call)}`).join('\n'):'Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).\n';
  if(bs.length)s+='\nMontagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):\n\n'+bs.map(b=>`Linha ${b.line}:\n${fence(b.code)}`).join('\n');
  return s;
}
function returnSection(m,node) {
  const rs=[];
  walk(node,n=>{
    if(n.type!=='ReturnStatement'||!n.argument)return;
    const a=n.argument;
    if(a.type==='TemplateLiteral'||(a.type==='Literal'&&typeof a.value==='string')||a.type==='Identifier'||a.type==='ObjectExpression')rs.push({nodes:[a],line:n.loc.start.line,call:text(m,n)});
  });
  if(!rs.length)return '';
  const bs=bindings(m,node,rs);
  return '\nRetornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):\n\n'+rs.map(r=>`Linha ${r.line}:\n${fence(r.call)}`).join('\n')+(bs.length?'\nMontagem dos retornos:\n\n'+bs.map(b=>`Linha ${b.line}:\n${fence(b.code)}`).join('\n'):'');
}
function media(m,node) {
  const hits=new Map();
  walk(node,n=>{
    if(n.type==='Property') {
      const k=n.key.name||n.key.value;
      if(['image','video','audio','sticker','document','buttons','sections','nativeFlowMessage','interactiveMessage','ptt'].includes(k))hits.set(n.start,`${k}: ${text(m,n.value)} (linha ${n.loc.start.line})`);
    }
    if(n.type==='CallExpression'&&/sendSticker|sendInteractive|sendMenuWithMedia|prepareWAMessageMedia|generate.*(?:Card|Screen)|readFileSync|readFile$/.test(calleeName(n)||''))hits.set(n.start,text(m,n));
  });
  return hits.size?'Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):\n\n'+fence([...hits.values()].join('\n\n')):'Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.';
}
function rules(m,node) {
  const conditions=[],numbers=[];
  walk(node,n=>{
    if(n.type==='IfStatement')conditions.push(`${n.loc.start.line}: se (${text(m,n.test)})`);
    if(n.type==='CallExpression'&&['setTimeout','setInterval'].includes(calleeName(n)))numbers.push(`${n.loc.start.line}: ${calleeName(n)} — intervalo: ${n.arguments[1]?text(m,n.arguments[1]):'omitido'}`);
    if(n.type==='VariableDeclarator'&&n.id.name&&/cooldown|delay|cost|price|custo|preco|tax|limite|reward|recompensa|duration|timeout|chance/i.test(n.id.name)&&n.init)numbers.push(`${n.loc.start.line}: ${text(m,n)}`);
  });
  return (conditions.length?'Condições de execução (todos os if locais, inclusive erros):\n\n'+fence(conditions.join('\n')):'')+(numbers.length?'Valores/expressões de tempo, custo e recompensa:\n\n'+fence(numbers.join('\n')):'');
}
const coverage=[],unresolved=[],usedDefs=new Map();
for(const r of records) {
  const ds=dependencies(r);ds.forEach(d=>usedDefs.set(d.id,d));
  let p=permission(r.m,r.node,r.kind==='pokedono');
  if(calls(r.m,r.node).some(c=>calleeName(c)==='handlePokedono'))p={label:'Somente dono',evidence:'Delegado a handlePokedono, cuja primeira condição rejeita !isOwner.'};
  const gs=guardStatements(r.m,r.node);
  const nested=[];walk(r.node,n=>{if(n.type==='SwitchStatement')nested.push({expression:text(r.m,n.discriminant),line:n.loc.start.line,cases:n.cases.map(c=>c.test?text(r.m,c.test):'default')})});
  const directCalls=calls(r.m,r.node);
  const unresolvedCalls=[...new Set(directCalls.filter(c=>!transport.has(calleeName(c))&&!resolveCall(r.m,c).length).map(c=>text(r.m,c.callee)))];
  // Keep every unresolved call as evidence, including library methods: no false "fully resolved" claim.
  if(unresolvedCalls.length)unresolved.push({id:r.id,calls:unresolvedCalls});
  const intercepted=r.kind==='principal'?r.names.filter(n=>routePk(n)!==null):[];
  let doc=`# ${r.id} — ${r.commands[0] || r.names[0]}\n\n---\n**Comando(s):** ${r.commands.map(n=>'`'+n+'`').join(' / ')}\n\n**Permissão:** ${p.label}.\n\n${p.evidence.startsWith('if')?fence(p.evidence):p.evidence}\n\n**Resposta:**\n\n${responseSection(r.m,r.node)}\n\n`;
  const responseDeps=ds.filter(d=>defInfo.get(d.id).responses.length && !['handlePokemonCommand','handlePokedono'].includes(d.name));
  if(responseDeps.length)doc+='### Envios nas funções alcançadas estaticamente\n\nOs ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.\n\n'+responseDeps.map(d=>`#### ${d.name} — ${sourceLink(d.m,d.n)}\n\n${responseSection(d.m,d.n)}\n`).join('\n');
  const directDefs=[...new Map(calls(r.m,r.node).flatMap(c=>resolveCall(r.m,c)).map(d=>[d.id,d])).values()];
  for(const d of directDefs)if(!['handlePokemonCommand','handlePokedono'].includes(d.name))doc+=`\n### Retorno de ${d.name} — ${sourceLink(d.m,d.n)}\n${returnSection(d.m,d.n)}`;
  doc+=`\n**Mídia:**\n\n${media(r.m,r.node)}\n\n`;
  for(const d of responseDeps)doc+=`Função ${d.name}:\n\n${media(d.m,d.n)}\n\n`;
  doc+=`**Especial:**\n\nAs condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).\n\n`;
  doc+=rules(r.m,r.node);
  if(intercepted.length)doc+=`**Precedência Pokémon:** ${intercepted.map(x=>'`!'+x+'`').join(', ')} passam primeiro pelo roteador Pokémon; o significado pode depender de ModoPoke ou retornar ao switch. Ver [rotas](../ROTAS-POKEMON.md).\n\n`;
  if(gs.length)doc+='Barreiras locais de papel/contexto:\n\n'+gs.map(g=>`${rel(r.m.p)}:${g.line}\n${fence(g.code)}`).join('\n');
  if(nested.length)doc+='Seletores internos (não confundir um estado interno com um comando digitável):\n\n'+fence(JSON.stringify(nested,null,2));
  doc+=`\n**Local:** ${sourceLink(r.m,r.node)} até linha ${r.node.loc.end.line}.\n\n### Bloco integral — inclui mensagens, ramificações e regras\n\n${fence(text(r.m,r.node))}\n### Funções vinculadas\n\n`;
  doc+=ds.length?ds.map(d=>`- [${d.name} — ${rel(d.m.p)}:${d.n.loc.start.line}](../funcoes/${d.id}.md)`).join('\n'):'Nenhuma função local resolvida pelo analisador.';
  if(unresolvedCalls.length)doc+='\n\n### Chamadas não vinculadas automaticamente\n\nInclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.\n\n'+unresolvedCalls.map(x=>'`'+x+'`').join(', ');
  write(r.file,doc+'\n');
  coverage.push({id:r.id,kind:r.kind,commands:r.commands,labels:r.labels.map(({name,line})=>({name,line})),file:rel(r.m.p),line:r.node.loc.start.line,end:r.node.loc.end.line,permission:p.label,directSends:responses(r.m,r.node).length,dependencies:ds.map(d=>d.id),unresolvedCalls});
}
for(const d of usedDefs.values())write('funcoes/'+d.id+'.md',`# ${d.id} — ${d.name}\n\n**Local:** ${sourceLink(d.m,d.n)}\n\nCódigo integral da função, extraído sem execução. Seus ramos dependem dos argumentos do chamador; não presumir que todos são usados por cada comando.\n\n${fence(text(d.m,d.n))}\n## Dependências resolvidas\n\n${defInfo.get(d.id).calls.map(x=>usedDefs.has(x.id)?`- [${x.name}](${x.id}.md)`:`- ${sourceLink(x.m,x.n)}`).join('\n')}\n`);
const allSwitches=[];
for(const m of modules.values())for(const s of m.switches)allSwitches.push({file:rel(m.p),line:s.n.loc.start.line,selector:text(m,s.n.discriminant),cases:s.n.cases.map(c=>({value:c.test?text(m,c.test):'default',line:c.loc.start.line}))});
write('todos-os-switches.json',JSON.stringify(allSwitches,null,2));
write('inventario.json',JSON.stringify(coverage,null,2));
write('chamadas-nao-resolvidas.json',JSON.stringify(unresolved,null,2));
write('erros-de-parser.json',JSON.stringify(errors,null,2));
const mainCases=mainSwitch.cases.filter(c=>c.test);
const mapped=coverage.filter(x=>x.kind==='principal').flatMap(x=>x.labels);
if(mapped.length!==mainCases.length || mainCases.some(c=>!mapped.some(x=>x.line===c.loc.start.line&&x.name===c.test.value)))throw Error('Coverage mismatch');
const duplicateNames=[...new Set(mapped.map(x=>x.name))].filter(n=>mapped.filter(x=>x.name===n).length>1);
const manifest={generatedAt:new Date().toISOString(),rootIndexSha256:hash(main.src),backupIndexMatches:hash(fs.readFileSync(path.join(base,'index.js'),'utf8'))===hash(main.src),sourceLines:main.src.trimEnd().split('\n').length,mainCaseOccurrences:mainCases.length,mainUniqueNames:new Set(mapped.map(x=>x.name)).size,mainBlocks:records.filter(r=>r.kind==='principal').length,pokemonBlocks:records.filter(r=>r.kind==='pokemon').length,ownerBlocks:records.filter(r=>r.kind==='pokedono').length,documentedBlocks:records.length,linkedFunctions:usedDefs.size,parsedFiles:modules.size,parseErrors:errors,duplicateMainNames:duplicateNames,structuralCoverage:'100% dos case do switch(command), preservando ocorrências duplicadas',semanticCoverage:'Não certificada: ligações dinâmicas e condições compostas exigem revisão; consulte chamadas-nao-resolvidas.json.',files:inputFiles.map(p=>({file:rel(p),sha256:hash(fs.readFileSync(p))}))};
write('manifesto.json',JSON.stringify(manifest,null,2));
write('INDICE.md',`# Índice de comandos do legado\n\n${records.length} blocos. Use a busca do editor para um alias; cada linha leva ao bloco completo. Prefixo padrão: !; o grupo pode substituir esse prefixo.\n\n| ID | Camada | Comandos/aliases | Permissão do bloco | Local |\n|---|---|---|---|---|\n`+coverage.map(c=>`| [${c.id}](comandos/${c.id}.md) | ${c.kind} | ${c.commands.map(x=>'`'+x.replaceAll('|','\\|')+'`').join(' / ')} | ${c.permission} | ${c.file}:${c.line} |`).join('\n')+'\n');
write('ROTAS-POKEMON.md',`# Roteamento Pokémon antes do switch principal\n\nFonte literal da resolução; aliases genéricos podem mudar de significado conforme ModoPoke. O handler ainda remove pk e aceita argumentos em !pk / !pokemon. Portanto não são todos aliases incondicionais.\n\n${fence(main.src.slice(main.src.indexOf('const POKEMON_COMMAND_ALIASES'), main.src.indexOf('function ensurePokemonAutoSpawn')))}\n${fence(pokemon.src.split('\n').slice(121,142).join('\n'))}\n## Caminhos documentados\n\n`+coverage.filter(c=>c.kind==='pokemon').map(c=>`- [${c.commands.join(' / ')}](comandos/${c.id}.md)`).join('\n'));
write('REGRAS-GLOBAIS.md',`# Pré-processamento e filtros globais\n\nEste documento é parte de todos os blocos. Permissões podem ser mais restritas conforme configuração do grupo, VIP, bloqueios, limites e disponibilidade. Os números/defaults não provam os valores atuais do servidor.\n\n## Parsing, aliases e contexto\n\n${fence(main.src.split('\n').slice(2198,2231).join('\n'))}\n## Processamento anterior ao dispatcher\n\nFonte literal completa do trecho que precede switch(command), incluindo filtros de permissão, cooldowns, comandos customizados, mensagens de erro e interceptação Pokémon. Contém também eventos não comandados; estes não são aliases.\n\n${fence(main.src.split('\n').slice(2231,5711).join('\n'))}\n## Pokémon\n\n${fence(pokemon.src.split('\n').slice(107,142).join('\n'))}\n## Dono Pokémon\n\n${fence(owner.src.split('\n').slice(173,182).join('\n'))}`);
// Local configurable commands: read only the three explicit command stores; no sessions or accounts.
const dynamic=[];
for(const [file,key,kind] of [['commandAliases.json','aliases','alias'],['noPrefixCommands.json','commands','sem-prefixo'],['dono/customCommands.json','commands','personalizado']]) {
  const p=path.join(root,'start/dados/database',file);
  if(!fs.existsSync(p)){dynamic.push({file,missing:true});continue;}
  const data=JSON.parse(fs.readFileSync(p,'utf8'));
  for(const c of data[key]||[]) {
    const response=c.response;
    const safe=typeof response==='string'?response:response?Object.fromEntries(Object.entries(response).filter(([k])=>k!=='buffer')):null;
    dynamic.push({kind,file,trigger:c.trigger||c.alias,target:c.command,fixedParams:c.fixedParams,settings:c.settings,response:safe,mediaBytes:response?.buffer?JSON.stringify(response.buffer).length:0});
  }
}
write('configuraveis.json',JSON.stringify(dynamic,null,2));
write('CONFIGURAVEIS.md','# Comandos configuráveis do snapshot local\n\nNão representa uma consulta ao servidor atual. Buffer de mídia e identificadores de criadores não foram copiados. Triggers com ! armazenado são registrados literalmente; a normalização de findCustomCommand determina sua acessibilidade. Aliases e comandos sem prefixo estão vazios neste snapshot.\n\n'+dynamic.map(c=>`---\n**Comando(s):** \`${c.kind==='sem-prefixo'?'':c.trigger?.startsWith('!')?'':'!'}${c.trigger}\` (trigger armazenado: \`${c.trigger}\`).\n\n**Permissão:** ${c.settings?.ownerOnly?'Somente dono':c.settings?.adminOnly?'Admin do grupo':'Jogador'}.\n\n**Resposta:**\n\n${fence(typeof c.response==='string'?JSON.stringify(c.response):JSON.stringify(c.response,null,2))}\n**Mídia:** ${c.mediaBytes?'buffer fixo no JSON local; '+c.mediaBytes+' caracteres na representação JSON, não exportado':'sem buffer de mídia armazenado'}.\n\n**Especial:**\n\n${fence(JSON.stringify(c.settings||{target:c.target,fixedParams:c.fixedParams},null,2))}\n**Local:** start/dados/database/${c.file}\n`).join('\n'));
// Phrase pools are bot assets, not user/account databases.
const pools=[];for(const e of fs.readdirSync(path.join(base,'funcs/json')))if(e.endsWith('.json')){const src=fs.readFileSync(path.join(base,'funcs/json',e),'utf8');write('frases/'+e,src);pools.push(e);}
write('FRASES.md','# Bancos literais de frases e minijogos\n\nPreservados integralmente; variáveis aleatórias dos templates são preenchidas destes arquivos quando usados por toolsJson/vabJson e módulos de jogos. Não são comandos novos.\n\n'+pools.map(p=>`- [${p}](frases/${p})`).join('\n'));
// Preserve otherwise unlabelled defaults, shared declarations and complete source links.
write('DEFAULTS.md','# Respostas e rotas default\n\nNão são aliases. São os caminhos usados quando nenhum case corresponde.\n\n'+[[main,mainSwitch],[pokemon,pkSwitch],[owner,ownerSwitch]].map(([m,s])=>{const d=s.cases.find(c=>!c.test);return d?`## ${rel(m.p)}\n\n${sourceLink(m,d)}\n\n${fence(text(m,d))}`:'';}).join('\n'));
write('FONTES.md','# Fontes e declarações compartilhadas\n\nAs declarações de módulo abaixo guardam tabelas de custo, cooldown, textos e objetos usados pelas funções. Nenhum arquivo de credenciais/configuração ou sessão foi copiado. Expressões são código original, sem avaliação.\n\n'+[...modules.values()].filter(m=>m!==main).map(m=>{
  const declarations=m.ast.body.flatMap(n=>n.type==='ExportNamedDeclaration'&&n.declaration?[n.declaration]:[n]).filter(n=>n.type==='VariableDeclaration'&&!n.declarations.every(d=>d.init&&/Function/.test(d.init.type)));
  return `## ${rel(m.p)}\n\n${sourceLink(m,m.ast)}\n\n`+declarations.map(n=>fence(text(m,n))).join('\n');
}).join('\n'));
write('REVISAO.md',`# Achados e limites da auditoria\n\n- O código antigo foi analisado como fonte de referência. O código do novo bot não foi alterado nem declarado equivalente ao antigo.\n- ${mainCases.length} case no switch principal; ${duplicateNames.length} nomes aparecem em mais de um bloco. A segunda ocorrência de um nome não substitui a primeira: JavaScript entra na primeira correspondência e segue o fluxo. O código integral mostra break/return e eventual fall-through.\n- Repetidos: ${duplicateNames.map(x=>'`'+x+'`').join(', ')}.\n- Comandos genéricos podem ser interceptados pelo Pokémon conforme ModoPoke. Isso afeta, por exemplo, pet, daily, shop e clan; consultar ROTAS-POKEMON.md.\n- isGroupAdmin também aceita o dono e moderadores quando a ação está permitida. O rótulo Admin do grupo não exclui essas exceções do código.\n- Não basta um comando aparecer no menu para ele estar reconhecido. Aqui a cobertura foi aferida no dispatcher.\n- Os cinco registros customizados foram preservados separadamente. Triggers armazenados com ! (como !zipbot, !anime1 e !menu) não equivalem automaticamente a comandos acessíveis: o parsing remove o prefixo e normalizeCommand pode retirar outro antes da busca exata. Os registros anime1 e audio não têm esse problema de prefixo. Nenhum deles foi executado.\n- Não houve teste de integração com WhatsApp, APIs pagas, moderação, pagamentos ou banco de produção.\n- A contagem garante presença dos blocos. Ainda é necessária revisão semântica de chamadas dinâmicas e permissões condicionais para afirmar a conclusão integral dos seis campos em todos os comandos. Isso está sinalizado, sem preencher lacunas com suposições.\n\n## Evidência de papel administrativo\n\n${fence(main.src.split('\n').slice(2429,2439).join('\n'))}\n\n## Evidência de busca de comando customizado\n\n${fence(modules.get(path.join(base,'utils/database.js')).src.split('\n').slice(2376,2387).join('\n'))}\n`);
write('README.md',`# Auditoria dos comandos do bot antigo\n\n## Abrir primeiro\n\n- [Índice de todos os blocos](INDICE.md)\n- [Comandos configuráveis do snapshot local](CONFIGURAVEIS.md)\n- [Roteamento Pokémon e aliases](ROTAS-POKEMON.md)\n- [Regras globais e respostas antes do dispatcher](REGRAS-GLOBAIS.md)\n- [Bancos completos de frases](FRASES.md)\n- [Manifesto verificável](manifesto.json)\n\n## Resultado e escopo\n\nForam extraídas **${manifest.mainCaseOccurrences} ocorrências de case**, **${manifest.mainUniqueNames} nomes distintos**, agrupadas em **${manifest.mainBlocks} blocos** no switch principal. Além disso: **${manifest.pokemonBlocks} blocos Pokémon** e **${manifest.ownerBlocks} blocos de subcomandos do dono**. Total: **${records.length} documentos de comandos**, com **${usedDefs.size} funções vinculadas**. ${dynamic.length} registros configuráveis locais estão em documento separado.\n\nO index.js da raiz e o backup start/dados/src/index.js têm SHA-256 idêntico: \`${manifest.rootIndexSha256}\`. Foram analisados ${modules.size} arquivos JavaScript; falhas de parser: ${errors.length}. Nenhum módulo do bot foi executado. Não foi iniciado Docker, WhatsApp ou acesso a banco de pets, nem houve alteração de servidor, push ou deploy.\n\n## Como ler as respostas\n\nCada bloco tem os seis campos pedidos. Chamadas reply/sendMessage e helpers de envio são copiadas literalmente, preservando \`\\n\`, interpolação \`\${variavel}\`, condições e concatenações. A montagem das variáveis também aparece. Leia os blocos como **templates de código**, não como uma resposta única: incluem sucesso, erro e alternativas. Código integral preserva custos, tempos e condições sem arredondar ou inventar regras. O corpo de funções vinculadas está em funcoes/.\n\n**Cobertura estrutural não é certificação semântica completa.** A conferência garante que nenhum case do dispatcher principal ficou fora. Ligações dinâmicas, métodos agregados por exports.js, permissões condicionais e respostas externas não podem ser declarados totalmente resolvidos só por esse analisador. As chamadas não vinculadas estão explicitamente listadas em cada bloco e em [chamadas-nao-resolvidas.json](chamadas-nao-resolvidas.json). APIs/IA/conteúdo do usuário são variáveis em tempo de execução; não existe uma lista finita de todas as respostas possíveis.\n\nAs permissões são classificadas pelas barreiras locais verificáveis. "Jogador (sem barreira de papel no bloco)" **não** certifica a permissão final de funções delegadas. Todos os filtros globais continuam aplicáveis. Subcomandos internos permanecem no bloco e no [inventário de switches](todos-os-switches.json); estados/reasons não são apresentados como comandos digitáveis. Ocorrências duplicadas são mantidas, não apagadas. Prefixo padrão !; / só se configurado no grupo.\n\n## Histórico consultado\n\nO checklist pokeplex/docs/ROADMAP_GERAL.md descreve migração do novo bot. Esta auditoria usa o código legado, não assume paridade só porque um item foi marcado concluído. A contagem histórica de 1.811 case não bate com o dispatcher deste snapshot; por isso as contagens acima foram refeitas por AST. A exclusão local já existente de pokeplex/comandos.html foi preservada.\n\n## Reproduzir\n\nExecute Node em tools/mapear-comandos-legado.cjs. Ele apenas lê fontes e grava esta pasta. Usa Acorn já instalado no gateway; não importa código do bot. Hashes de cada arquivo constam no manifesto.\n`);
const parts=[];
for(let start=0;start<records.length;start+=50) {
  const batch=records.slice(start,start+50),name=`partes/parte-${String(parts.length+1).padStart(2,'0')}.md`;
  write(name,`# Catálogo — ${batch[0].id} a ${batch.at(-1).id}\n\nParte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.\n\n`+batch.map(r=>fs.readFileSync(path.join(out,r.file),'utf8')).join('\n\n'));
  parts.push({file:name,first:batch[0].id,last:batch.at(-1).id,count:batch.length});
}
write('PARTES.md','# Catálogo dividido em partes\n\nCada parte reúne até 50 blocos completos no formato solicitado. Para procurar aliases use [INDICE.md](INDICE.md).\n\n'+parts.map((p,i)=>`- [Parte ${i+1} — ${p.first} a ${p.last}, ${p.count} blocos](${p.file})`).join('\n'));
const verification={fieldsPresent:true,sourceBlocksPresent:true,allListedFunctionsExist:true,allMainLabelsAccounted:true,sourceHashesUnchanged:true,credentialPatternsAbsent:true};
for(const r of records) {
  const doc=fs.readFileSync(path.join(out,r.file),'utf8');
  for(const field of ['Comando(s)','Permissão','Resposta','Mídia','Especial','Local'])if(!doc.includes('**'+field+':**'))verification.fieldsPresent=false;
  if(!doc.includes(scrub(text(r.m,r.node))))verification.sourceBlocksPresent=false;
}
for(const c of coverage)for(const id of c.dependencies)if(!fs.existsSync(path.join(out,'funcoes',id+'.md')))verification.allListedFunctionsExist=false;
for(const f of manifest.files)if(hash(fs.readFileSync(path.join(root,f.file)))!==f.sha256)verification.sourceHashesUnchanged=false;
for(const p of ['FONTES.md',...records.map(r=>r.file),...usedDefs.values()].map(p=>typeof p==='string'?p:'funcoes/'+p.id+'.md')) {
  const content=fs.readFileSync(path.join(out,p),'utf8');
  if(/\bsk[-_][A-Za-z0-9_-]{24,}/.test(content)||[...secretValues].some(v=>content.includes(v)))verification.credentialPatternsAbsent=false;
}
write('verificacao.json',JSON.stringify(verification,null,2));
if(Object.values(verification).some(v=>v!==true))throw Error('Artifact verification failed: '+JSON.stringify(verification));
write('README.md',fs.readFileSync(path.join(out,'README.md'),'utf8')+`\n## Leitura por partes e revisão\n\n- [15 partes com até 50 blocos cada](PARTES.md)\n- [Achados, duplicidades e limitações](REVISAO.md)\n- [Declarações compartilhadas de custos, tabelas e textos](FONTES.md)\n- [Respostas default](DEFAULTS.md)\n- [Conferência dos artefatos](verificacao.json)\n\nValores de credenciais reconhecidos foram substituídos por [CREDENCIAL OMITIDA] nas cópias de documentação. As mensagens e regras são preservadas, com essa exceção explícita; os arquivos originais não foram alterados.\n`);
console.log(JSON.stringify({...manifest,files:undefined,verification},null,2));
