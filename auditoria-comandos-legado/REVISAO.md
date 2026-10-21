# Achados e limites da auditoria

- O código antigo foi analisado como fonte de referência. O código do novo bot não foi alterado nem declarado equivalente ao antigo.
- 1801 case no switch principal; 11 nomes aparecem em mais de um bloco. A segunda ocorrência de um nome não substitui a primeira: JavaScript entra na primeira correspondência e segue o fluxo. O código integral mostra break/return e eventual fall-through.
- Repetidos: `pix`, `quiz`, `inventario`, `slots`, `vender`, `equip`, `moeda`, `tutorial`, `topindicacao`, `rankindicacao`, `rankindicacoes`.
- Comandos genéricos podem ser interceptados pelo Pokémon conforme ModoPoke. Isso afeta, por exemplo, pet, daily, shop e clan; consultar ROTAS-POKEMON.md.
- isGroupAdmin também aceita o dono e moderadores quando a ação está permitida. O rótulo Admin do grupo não exclui essas exceções do código.
- Não basta um comando aparecer no menu para ele estar reconhecido. Aqui a cobertura foi aferida no dispatcher.
- Os cinco registros customizados foram preservados separadamente. Triggers armazenados com ! (como !zipbot, !anime1 e !menu) não equivalem automaticamente a comandos acessíveis: o parsing remove o prefixo e normalizeCommand pode retirar outro antes da busca exata. Os registros anime1 e audio não têm esse problema de prefixo. Nenhum deles foi executado.
- Não houve teste de integração com WhatsApp, APIs pagas, moderação, pagamentos ou banco de produção.
- A contagem garante presença dos blocos. Ainda é necessária revisão semântica de chamadas dinâmicas e permissões condicionais para afirmar a conclusão integral dos seis campos em todos os comandos. Isso está sinalizado, sem preencher lacunas com suposições.

## Evidência de papel administrativo

````javascript
    
    let isGroupAdmin = false;
    if (isGroup) {
      const isModeratorActionAllowed = groupData.moderators?.includes(sender) && groupData.allowedModCommands?.includes(command);
      
      // Usa a função idsMatch para comparação robusta
      const isAdminMatch = idInArray(sender, groupAdmins);
      
      isGroupAdmin = isAdminMatch || isOwner || isModeratorActionAllowed;
      
````


## Evidência de busca de comando customizado

````javascript
const findCustomCommand = (trigger) => {
  try {
    const normalized = normalizar(trigger || '').replace(/\s+/g, '');
    if (!normalized) return null;
    const commands = loadCustomCommands();
    return commands.find(cmd => cmd.trigger === normalized) || null;
  } catch (error) {
    console.error('❌ Erro ao buscar comando personalizado:', error);
    return null;
  }
};
````

