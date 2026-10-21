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
| Pokémon (regras) | `start/dados/src/funcs/pokemon/` | Já era modular; será reorganizado por camada, sem migrar regras ainda. |
| RPG/economia antiga | `start/dados/src/index.js` + `utils/database.js` | Próxima extração. |
| Mídia/downloads | `start/dados/src/funcs/downloads/` e `funcs/utils/` | Próxima extração. |
| Menus | `start/dados/src/menus/` | Já separado; será chamado por adaptadores de domínio. |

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
