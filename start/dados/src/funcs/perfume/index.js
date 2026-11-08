import { searchPerfumes } from './catalog.js';
import { renderPerfumeCard } from './card.js';

const activeChats = new Set();

export async function handlePerfumeCommand({ nazu, from, info, q, prefix = '!', reply }) {
  const query = String(q || '').trim();
  if (!query) return reply(`🧴 *Perfumes GameVerse*\n\nUse: ${prefix}perfume <nome do perfume>\nExemplo: ${prefix}perfume Monarch Orientica\n\nInclua a marca ou a versão para refinar a busca.`);
  if (query.length > 120) return reply('Digite um nome de perfume com até 120 caracteres.');
  if (activeChats.has(from)) return reply('🧴 Já existe uma consulta em andamento neste chat. Aguarde terminar.');
  activeChats.add(from);
  try {
    const matches = await searchPerfumes(query);
    if (!matches.length) return await reply(`🧴 Não encontrei esse perfume no catálogo. Confira o nome e tente incluir a marca.\nExemplo: ${prefix}perfume Sauvage Dior`);
    if (matches.length > 1) {
      return await reply('🧴 *Encontrei estas opções:*\n\n' + matches.map(row =>
        `• *${row.name}* — ${row.brand}${row.year ? ` (${row.year})` : ''}\n${prefix}perfume #${row.id}`
      ).join('\n\n') + '\n\nEnvie um dos comandos acima para gerar o card.');
    }
    const perfume = matches[0];
    const image = await renderPerfumeCard(perfume);
    return await nazu.sendMessage(from, {
      image, mimetype: 'image/png',
      caption: `🧴 *${perfume.name} — ${perfume.brand}*\n🎮 GameVerse • Perfil olfativo\nBarras: ordem de predominância dos acordes.\n🔎 ${perfume.source}`
    }, { quoted: info });
  } catch (error) {
    console.error('[PERFUME] Falha ao gerar/enviar card:', error.message);
    return await reply('Não consegui gerar o card agora. Tente novamente em instantes.');
  } finally { activeChats.delete(from); }
}
