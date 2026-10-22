# Correções de captura Pokémon

- A criação do Pokémon capturado agora é protegida por `try/catch`: se os dados do Pokémon ou o SQLite falharem depois de vencer a disputa pelo spawn, o spawn original é restaurado e a Pokébola/Berry é devolvida.
- A mensagem de destino (time ou Box) usa o resultado real do `INSERT`. Antes, o novo Pokémon já podia ocupar o sexto slot mas a resposta dizia que ele havia ido para a Box.
- `createPokemon` já atualiza Pokédex e contadores de captura. A segunda atualização no fluxo de captura foi removida para parar a contagem duplicada de capturas, shinies e lendários.

Nenhuma chance de captura, recompensa, texto de sucesso normal ou regra de spawn foi alterada.
