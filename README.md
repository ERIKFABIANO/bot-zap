# Gameverse Bot

O bot novo está em [pokeplex](pokeplex/README.md): gateway WhatsApp Node/whaileys, agentes Python, PostgreSQL e Redis.

- [Guia de comandos e melhorias](pokeplex/comandos.html)
- [Checklist de paridade](pokeplex/checklist.html)
- [Próximo pacote proposto](pokeplex/docs/PACOTE_PROGRESSAO_INVENTARIO.md)

Comandos de jogador/grupo usam `!pk <ação>`; comandos de dono mantêm a sintaxe anterior. Os documentos distinguem código implementado, testes locais e validação WhatsApp.

Este repositório publica o Pokeplex, não os dados de produção. `.env`, chaves/sessões WhatsApp, bancos, uploads, caches e dependências instaladas não são versionados. A pasta legada `start/` permanece apenas local; contém dados operacionais e serve de referência de paridade. O inventário legado já está embutido no guia HTML; para regenerá-lo integralmente é necessário ter as fontes legadas no diretório irmão `start/`.

Publicação de código não implica deploy nem reinício do bot ativo.
