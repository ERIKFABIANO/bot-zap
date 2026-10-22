# Gameverse legado — copia para refatoracao

Esta pasta e uma copia isolada do bot legado, criada em 2026-10-21 para a
refatoracao por modulos.

## Estado inicial

- O codigo, configuracoes nao sensiveis e as midias do legado foram copiados.
- `node_modules` nao foi copiado; execute `npm install` dentro de `start` antes
  do primeiro uso.
- O banco com jogadores, economia, grupos e historico nao foi copiado.
- `start/dados/database` comeca vazio, exceto por `qr-code`, que guarda somente
  a identidade/sessao Baileys reutilizada para a conexao do WhatsApp.
- As variaveis de infraestrutura do Pokeplex foram copiadas localmente para
  `start/.env`. O arquivo e secreto e esta ignorado pelo Git.
- O script `npm start` carrega `start/.env` pelo suporte nativo do Node 20+.
- Midias, GIFs, audios, videos, imagens e a base estatica `pokeapi.db` ficam no
  Cloudflare R2. O bootstrap restaura automaticamente os arquivos ausentes.

## Regra critica da conexao

Nunca inicie este bot e o gateway do Pokeplex ao mesmo tempo usando essa
sessao. Apenas um processo pode ser o dono da conexao. Rodar os dois pode
invalidar sender keys e causar mensagens presas em "Aguardando mensagem".

## Primeiro uso (somente quando o Pokeplex estiver desligado)

```powershell
cd C:\Users\erikt\Downloads\Gameverse_BOT_refactor\start
npm install
npm start
```

O primeiro inicio criara os arquivos vazios de banco exigidos pelo legado.
Nao execute esses comandos enquanto o Pokeplex estiver conectado.

## Refatoracao modular em andamento

A separacao foi iniciada sem alterar as respostas do bot. `index.js` agora e
somente uma fachada de compatibilidade; o dispatcher legado foi isolado em
`start/dados/src/legacyDispatcher.js`. O roteamento de comandos Pokemon foi extraido para
`start/dados/src/domains/pokemon/router.js` e as escritas JSON do indice usam
`start/dados/src/persistence/atomicJsonFile.js`.

O primeiro lote fora de Pokémon também já está separado: as respostas de ajuda
do Social/Tinder estão em `domains/social/helpCommands.js` e os sete comandos
Social/Tinder em `domains/social/commandHandler.js`; os 32 comandos e
aliases MLBB/Draft (mais 11 respostas de ajuda) passam por
`domains/mlbb/commandHandler.js` e `domains/mlbb/helpCommands.js`. O dispatcher
legado segue apenas como adaptador; as mensagens e a lógica dos módulos
históricos não foram alteradas.

O plano, os limites de compatibilidade e a ordem segura de migracao estao em
[`docs/ARQUITETURA_MODULAR.md`](docs/ARQUITETURA_MODULAR.md). PostgreSQL sera
introduzido somente depois que os dominios forem desacoplados do dispatcher e
dos arquivos JSON/SQLite atuais.
