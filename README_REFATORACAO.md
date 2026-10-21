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

## Separacao futura

A proxima etapa sera dividir `start/dados/src/index.js` em modulos, mantendo
esta copia como base e sem alterar o bot legado original.
