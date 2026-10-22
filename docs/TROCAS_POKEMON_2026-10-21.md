# Troca direta de Pokémon

## Comandos

- Propor: `!pk trocar @usuário ID_DO_SEU_POKEMON ID_DO_POKEMON_DELE`
- Aceitar: `!pk trocar aceitar NUMERO_DA_PROPOSTA`
- Cancelar: `!pk trocar cancelar NUMERO_DA_PROPOSTA`

Uma proposta expira em dez minutos. Só a pessoa marcada pode aceitá-la e qualquer participante pode cancelá-la.

## Proteções

- A proposta verifica dono, favoritos, anúncio ativo no mercado e PokéPet equipado.
- A confirmação revalida tudo dentro de uma transação SQLite.
- Ao concluir, os dois Pokémon vão para a Box; assim nenhum time fica com slots duplicados ou quebrados.
- Propostas sobrevivem a reinício do processo porque ficam em `trade_sessions`.

## Compatibilidade

O comando antigo sem IDs agora mostra a orientação do fluxo real. `switch` e `pkswitch` continuam sendo comandos de troca de Pokémon durante batalha e não entram no fluxo de comércio.
