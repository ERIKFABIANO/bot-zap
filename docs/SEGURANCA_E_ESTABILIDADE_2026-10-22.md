# Segurança e estabilidade — pendências de produção

## Corrigido nesta revisão

- A fila de mensagens passa a drenar comandos já recebidos antes do restart,
  com limite de tempo explícito.
- O SQLite consolida o WAL depois que a fila é drenada.
- O boot não bloqueia a conexão WhatsApp esperando toda a restauração de mídia
  do R2.
- Backups novos excluem `dados/database/qr-code/`, que contém a sessão Baileys.
- Chaves com formato de Google API presentes em documentação histórica e no
  cliente Emoji Kitchen foram removidas do conteúdo rastreado. Esse cliente
  agora recebe `TENOR_API_KEY` exclusivamente pelo ambiente do servidor.

## Ação externa obrigatória

1. Revogar e substituir as chaves Google/Tenor que já foram registradas no
   histórico do repositório. Defina a nova chave do Emoji Kitchen em
   `TENOR_API_KEY`; remover do arquivo atual não apaga commits antigos.
2. Depois de criar um backup novo sem `qr-code/`, apagar do R2 os backups
   antigos que possam conter essa pasta e rotacionar as credenciais R2 se o
   bucket tiver sido acessível a terceiros.
3. Confirmar que o bucket R2 continua privado, sem ACL pública nem domínio CDN
   público para os prefixos `backups/` e `legacy-data/`.

## Pendências técnicas priorizadas

| Prioridade | Entrega | Risco que reduz |
| --- | --- | --- |
| P0 | Teste automático de boot, desligamento e restauração do banco | perda de comando/dado em atualização |
| P0 | Testes de regressão para aluguel, PokéPet, troca, captura e economia | regressão silenciosa em produção |
| P1 | Extrair administração/moderação, RPG/economia e downloads do dispatcher legado | alteração difícil de revisar em 34 mil linhas |
| P1 | Unificar duplicatas de aluguel, helpers e banco | comportamento diferente conforme a rota |
| P1 | Substituir URLs externas de mídia por R2 ou provedor com contrato | mídia indisponível/terceiro alterando conteúdo |
| P2 | Contratos de repositório e migração gradual SQLite/JSON para PostgreSQL | manutenção e escala do estado do bot |
| P2 | Logs estruturados e alertas de WhatsApp, R2, backup e falha de comando | detectar indisponibilidade antes dos jogadores |

## Regra de deploy

Uma mesma sessão Baileys não suporta duas instâncias ativas do bot. Por isso,
o deploy seguro é: validar o release, drenar a instância atual, consolidar o
banco, iniciar a nova versão e verificar a conexão. O objetivo é indisponibilidade
curta e dados íntegros — não executar dois bots com o mesmo número.
