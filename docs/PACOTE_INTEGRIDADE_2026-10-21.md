# Pacote de integridade — aluguel e Pokémon

## Escopo concluído

- O agendador de aluguel agora processa apenas grupos que tenham registro explícito em `alugueis.json`. Grupos onde o bot participa, mas que nunca foram cadastrados, continuam aparecendo nos relatórios e não entram em cobrança, tolerância ou saída automática.
- A saída automática recebeu o registro correto do aluguel. Antes, a notificação usava `groupInfo` fora do escopo e podia interromper a limpeza com erro.
- Preço de aluguel rejeita valores não finitos e a renovação rejeita dias zero, negativos, fracionados ou inválidos.
- A versão compatível em `src/funcs/utils/` recebeu as mesmas proteções para não voltar a divergir do módulo usado pelo bot.
- PokéPet protege a exclusão por dono, normaliza atributos corrompidos e atualiza comida + status do pet na mesma transação SQLite.
- Doações de PokéCoins passaram a debitar e creditar na mesma transação, incluindo verificação de saldo no próprio `UPDATE`.
- Síntese cria a recompensa antes de consumir os excedentes. Se o inventário mudar durante a operação, a recompensa e seus contadores são revertidos e nenhum Pokémon de entrada é perdido.

## Regras preservadas

- Não houve alteração nos textos públicos normais dos comandos.
- A regra atual de decadência/perma-death do PokéPet foi preservada. Alterá-la para pausar tempo quando o processo estiver desligado exige uma regra de produto explícita e dados de disponibilidade do servidor.
- Nenhum banco de produção foi aberto, migrado ou editado neste pacote.

## Verificação

Foram executados `node --check` nos módulos modificados e `git diff --check`.

## Próximos blocos

1. Troca direta entre jogadores: o menu existe, porém ainda encaminha para mercado/box; será substituído por uma sessão confirmada e transacional.
2. Captura: preservar o spawn e devolver item quando a criação do Pokémon falhar após vencer a disputa pelo spawn.
3. Separação progressiva: extrair fluxos ainda residentes no dispatcher legado para domínios, sem mudar respostas públicas.
