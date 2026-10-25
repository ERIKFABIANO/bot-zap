# Plano da grande atualização Pokémon

Este documento reúne melhorias **exclusivamente do jogo Pokémon**. Ele separa o pacote que está em revisão interna das ideias para ciclos seguintes. Itens propostos não são recursos lançados nem compromissos de prazo.

## Pacote em revisão: Ginásio e Liga 2.0

- Batalhas por turnos com golpes, PP, tipo, STAB, precisão, crítico e efeitos de status.
- Equipes do jogador limitadas por etapa: três Pokémon nos ginásios 1–3, quatro nos ginásios 4–8 e até seis na Elite Four/Campeão.
- Requisitos por ginásio: o Pokémon líder do jogador precisa alcançar o nível do Pokémon líder NPC; o treinador também tem nível mínimo. O dono mantém bypass administrativo.
- Giovanni: equipe nível 90 e HP NPC aumentado em 50%.
- Elite Four: Lorelei nível 70, Bruno 73, Agatha 76 e Lance 80; HP NPC aumentado em 50%.
- Elite Four: treinador nível 11 e Pokémon líder nível 70 para membros comuns; Pokémon acima do nível 90 lutam no nível 90, sem mudar nível, XP ou atributos permanentes do Pokémon.
- Recompensas e estado de batalha idempotentes, com recuperação de vitórias pendentes e bloqueio de mudanças no time durante a luta.
- Derrotas em ginásio preservam insígnias e progresso anterior.

**Status:** código local revisado por testes automatizados; ainda requer revisão técnica final e teste manual no WhatsApp de teste antes de anunciar como lançado.

## Próximas frentes sugeridas

### 1. PvP ranqueado por temporada

- Fila própria, separada de amistosas e do progresso PvE.
- Rating e ligas com partidas de colocação, temporadas e recompensas de cosméticos/moedas.
- Pareamento por habilidade, regras públicas para equipe e nível, limite contra repetição de partidas recompensadas e tratamento de desconexão.
- Registro idempotente de resultado para impedir duplicação de rating ou recompensa.

### 2. Regiões, história e missões

- Cadeias de missões que conduzam o jogador por captura, exploração, ginásios e Elite Four.
- Metas diárias e semanais com objetivos Pokémon variados, sem exigir grind de nível como único caminho.
- Novas áreas e encontros desbloqueados por insígnias, progresso da Pokédex e eventos.

### 3. Raids e eventos cooperativos

- Chefes de grupo com escala de dificuldade previsível e contribuição visível.
- Recompensas por participação, limite contra abuso e proteção contra pagamento duplicado após reconexão.
- Eventos temporários com calendário, regras e recompensas divulgados antes do início.

### 4. Treinamento e personalização de Pokémon

- Tutor de golpes para reaprender movimentos e ensinar golpes compatíveis com a espécie.
- Treinamento controlado de atributos, com limites e custos claros para evitar uma corrida de poder.
- Itens e métodos de evolução apresentados junto dos requisitos antes da confirmação.

### 5. Pokédex e organização da coleção

- Filtros da Box por tipo, nível, raridade, shiny, IV e estado de favorito.
- Progresso de capturas por espécie e região, com recompensas cosméticas e objetivos de exploração.
- Ferramentas de comparação de Pokémon e avisos claros antes de vender, doar, trocar ou usar em síntese.

### 6. Economia e segurança de trocas

- Histórico consultável de compras, vendas e trocas.
- Confirmação reforçada para Pokémon favoritos, raros e negociações de alto valor.
- Limites e telemetria para reduzir exploração de mercado, duplicação e transferência acidental.

## Ordem sugerida

1. Fechar testes de Ginásio 2.0 e validar o fluxo de reinício no ambiente de teste.
2. Publicar Ginásio/Elite com limites, requisitos e balanceamento observáveis.
3. Lançar PvP ranqueado em temporada piloto, primeiro com regras simples e recompensas modestas.
4. Expandir missões, regiões e raids após medir participação e economia.
5. Fazer treinamento e ferramentas de coleção com limites claros e histórico auditável.

## Critérios para entrar no anúncio

- Marcar cada item como disponível, em testes ou proposto; não misturar esses estados.
- Fazer teste manual de batalha, desistência, derrota, recompensa, recuperação após reinício e botões antigos.
- Confirmar que níveis e HP ajustados para combate não alteram permanentemente os Pokémon dos jogadores.
- Conferir as regras e recompensas no texto de publicação antes de divulgar a atualização.
