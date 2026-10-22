# Arquitetura modular do Gameverse legado

## Objetivo

Separar o bot legado sem mudar textos, aliases, permissões, mídia ou regras
visíveis no WhatsApp. A refatoração é incremental: cada domínio é extraído,
comparado com a implementação atual e só então o próximo domínio é movido.

## Regra de compatibilidade

- O `index.js` continua sendo o orquestrador temporário e o `switch` legado
  continua como fonte de comportamento.
- Os módulos recebem os mesmos argumentos e preservam o retorno atual.
- Alterações de texto, menus, imagens, cooldowns ou aliases não fazem parte
  desta etapa.
- A sessão Baileys continua sendo única: não iniciar este bot e Pokeplex com a
  mesma sessão ao mesmo tempo.

## Estado da primeira extração

| Área | Caminho novo | Estado |
| --- | --- | --- |
| Roteamento Pokémon | `start/dados/src/domains/pokemon/router.js` | Em uso pelo `index.js`; 184 aliases conferidos contra o mapa legado. |
| Persistência JSON atômica | `start/dados/src/persistence/atomicJsonFile.js` | Em uso pelo `index.js`; mantém a mesma assinatura de escrita síncrona e assíncrona. |
| Pokémon (regras) | `start/dados/src/funcs/pokemon/` | Modular por camadas: `core/`, `battle/`, `economy/`, `social/`, `canvas/` e `commands/`. |
| Trocas Pokémon | `start/dados/src/funcs/pokemon/core/trade.js` | Sessões persistentes e confirmação transacional. |
| PokéPet | `start/dados/src/funcs/pokemon/core/pet.js` | Estado, alimentação e XP isolados do handler. |
| Síntese Pokémon | `start/dados/src/funcs/pokemon/core/synthesis.js` | Proteção de excedentes e consumo com compensação. |
| Aluguel | `start/dados/src/utils/aluguelManager.js` + `rentalExpirationManager.js` | Módulo canônico em uso por `connect.js`; a cópia compatível em `funcs/utils/` ainda será removida quando todos os imports forem migrados. |
| RPG/economia antiga | `start/dados/src/index.js` + `utils/database.js` | Próxima extração. |
| Mídia/downloads | `start/dados/src/funcs/downloads/` e `funcs/utils/` | Próxima extração. |
| Menus | `start/dados/src/menus/` | Já separado; será chamado por adaptadores de domínio. |
| Social/Tinder | `start/dados/src/domains/social/commandHandler.js` + `helpCommands.js` | Em uso; concentra os 7 comandos operacionais e 9 respostas históricas de ajuda, sem alterar texto ou permissão. |
| MLBB (encaminhamento e ajuda) | `start/dados/src/domains/mlbb/commandHandler.js` + `helpCommands.js` | Em uso; concentra 32 comandos/aliases MLBB/Draft e 11 respostas de ajuda, preservando assinatura e texto legados. |

## Entrada da aplicação

`start/dados/src/index.js` agora é somente a API pública de compatibilidade.
Ele reexporta o dispatcher para que `connect.js`, sub-bots e scripts existentes
não precisem mudar. O antigo conteúdo foi isolado em
`start/dados/src/legacyDispatcher.js`.

As primeiras fronteiras explícitas de domínio ficam em:

- `domains/pokemon/`
- `domains/mlbb/`
- `domains/quiz/`
- `domains/social/`
- `domains/ai/`
- `domains/media/`

O MMORPG não depende mais de blocos de regra dentro do dispatcher: o handler
atua como adaptador de comandos e os módulos de `funcs/pokemon/` concentram o
estado, banco, batalha, economia, imagens e novas trocas. Já os domínios fora
de Pokémon ainda têm trechos no `legacyDispatcher.js`; esse arquivo não deve
ser apagado até que cada bloco tenha sido extraído e comparado em produção de
teste.

Esses módulos agregam as implementações existentes; a próxima etapa é mover os
blocos correspondentes do dispatcher para handlers que recebam um contexto
explícito, um domínio de cada vez. Isso mantém a compatibilidade enquanto
elimina a dependência direta do arquivo público `index.js`.

### Lote 2026-10-22 — Social e MLBB

O dispatcher deixou de conhecer os textos de ajuda de Tinder/MLBB e as
assinaturas individuais de Social/Tinder e MLBB. Ele encaminha esses comandos para handlers de
domínio. Os aliases, chamadas e respostas foram preservados literalmente; não houve
alteração em Síntese Pokémon, sessão Baileys, banco, permissões ou mídia.

## Persistência e PostgreSQL

O legado usa duas formas de armazenamento:

1. JSON para configuração de grupos, economia antiga, limites e preferências.
2. SQLite (`better-sqlite3`) para o MMORPG Pokémon.

Não haverá migração direta para PostgreSQL enquanto essas responsabilidades
ainda estiverem espalhadas pelo dispatcher. Primeiro cada domínio passa por um
contrato de repositório; depois será criado um adaptador PostgreSQL que preserve
os nomes dos campos, transações e semântica existentes. Até essa fase, SQLite e
JSON seguem sendo a fonte de verdade para não arriscar dados nem resposta do
bot.

## Ordem segura das próximas etapas

1. Extrair adaptadores de contexto e persistência de grupo do `index.js`.
2. Extrair RPG/economia antiga por comandos, mantendo as funções atuais.
3. Extrair administração, moderação e configurações de grupo.
4. Extrair mídia, downloads e integrações externas.
5. Criar contratos de repositório por domínio e testes de paridade.
6. Migrar domínio por domínio para PostgreSQL com importador reversível e
   validação de contagens antes do corte.

## Verificações obrigatórias por lote

```powershell
cd C:\Users\erikt\Downloads\Gameverse_BOT_refactor
node --check start/dados/src/index.js
node --check <arquivo-extraido>.js
git diff --check
```

Antes de subir ao servidor, teste um comando de cada domínio alterado no grupo
de teste. Não inicie dois processos com a mesma sessão do WhatsApp.
