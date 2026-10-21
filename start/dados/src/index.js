/**
 * Entrada pública estável do Gameverse.
 *
 * O dispatcher legado foi isolado em `legacyDispatcher.js`. Conexão, sub-bots
 * e integrações que ainda importam `index.js` continuam funcionando sem mudar
 * uma única resposta enviada pelo bot.
 */
export { default } from './legacyDispatcher.js';
