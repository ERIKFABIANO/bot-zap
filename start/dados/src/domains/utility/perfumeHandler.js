/**
 * !perfume — card de perfil olfativo. Portado do case `perfume` do index.js
 * do bot oficial; a lógica vive em funcs/perfume (importada sob demanda, como
 * no oficial, para não carregar o catálogo de 24 mil perfumes no boot).
 */
export async function handlePerfumeDomainCommand(command, { nazu, from, info, q, prefix, reply }, deps = {}) {
  if (String(command || '').toLowerCase() !== 'perfume') return false;
  const handle = deps.handlePerfumeCommand || (await import('../../funcs/perfume/index.js')).handlePerfumeCommand;
  await handle({ nazu, from, info, q, prefix, reply });
  return true;
}
