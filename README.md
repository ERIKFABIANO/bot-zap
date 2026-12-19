# bot-zap

Bot de automação e interações para WhatsApp, mantido como um projeto JavaScript em refatoração modular.

> Projeto independente e sem afiliação com WhatsApp, Meta ou marcas de terceiros mencionadas pelos módulos históricos.

## Visão geral

O `bot-zap` reúne comandos sociais, utilitários e fluxos de interação para WhatsApp. A base está sendo separada gradualmente para módulos menores, sem alterar o comportamento esperado dos comandos legados.

## Estado do projeto

- Refatoração modular em andamento.
- Camada de compatibilidade em `index.js`.
- Roteadores de domínio em `start/dados/src/domains/`.
- Persistência local sendo migrada de forma incremental.
- O banco de jogadores, economia, grupos e histórico não acompanha o repositório.

## Requisitos

- Node.js 20 ou superior
- npm
- Uma conta e sessão do WhatsApp configuradas localmente

## Instalação local

```powershell
git clone https://github.com/ERIKFABIANO/bot-zap.git
cd bot-zap/start
npm install
npm start
```

Configure as variáveis de ambiente localmente antes de iniciar. Nunca envie arquivos `.env`, sessões do WhatsApp, bancos de dados ou chaves para o Git.

## Atenção à sessão do WhatsApp

A mesma sessão não pode ser usada por dois processos ao mesmo tempo. Inicie apenas uma instância por vez para evitar falhas de sincronização e mensagens presas.

## Estrutura

```text
index.js                              fachada de compatibilidade
start/dados/src/legacyDispatcher.js   adaptador do legado
start/dados/src/domains/              módulos de comandos por domínio
start/dados/src/persistence/          persistência local
```

Veja [README_REFATORACAO.md](README_REFATORACAO.md) para o histórico e o plano de migração.

## Contribuição

Abra uma issue para relatar problemas e envie pull requests pequenos, com descrição clara do impacto. Não inclua dados de usuários, credenciais ou arquivos de sessão.

## Licença

Este repositório ainda não possui um arquivo de licença. Antes de reutilizar ou redistribuir o código, entre em contato com o mantenedor.
