# Auditoria dos comandos do bot antigo

## Abrir primeiro

- [Índice de todos os blocos](INDICE.md)
- [Comandos configuráveis do snapshot local](CONFIGURAVEIS.md)
- [Roteamento Pokémon e aliases](ROTAS-POKEMON.md)
- [Regras globais e respostas antes do dispatcher](REGRAS-GLOBAIS.md)
- [Bancos completos de frases](FRASES.md)
- [Manifesto verificável](manifesto.json)

## Resultado e escopo

Foram extraídas **1801 ocorrências de case**, **1790 nomes distintos**, agrupadas em **617 blocos** no switch principal. Além disso: **68 blocos Pokémon** e **31 blocos de subcomandos do dono**. Total: **716 documentos de comandos**, com **906 funções vinculadas**. 5 registros configuráveis locais estão em documento separado.

O index.js da raiz e o backup start/dados/src/index.js têm SHA-256 idêntico: `1ce82e54da322b8298e610be079feacf5e83f6db25a929f8f8e51f5954e73171`. Foram analisados 147 arquivos JavaScript; falhas de parser: 0. Nenhum módulo do bot foi executado. Não foi iniciado Docker, WhatsApp ou acesso a banco de pets, nem houve alteração de servidor, push ou deploy.

## Como ler as respostas

Cada bloco tem os seis campos pedidos. Chamadas reply/sendMessage e helpers de envio são copiadas literalmente, preservando `\n`, interpolação `${variavel}`, condições e concatenações. A montagem das variáveis também aparece. Leia os blocos como **templates de código**, não como uma resposta única: incluem sucesso, erro e alternativas. Código integral preserva custos, tempos e condições sem arredondar ou inventar regras. O corpo de funções vinculadas está em funcoes/.

**Cobertura estrutural não é certificação semântica completa.** A conferência garante que nenhum case do dispatcher principal ficou fora. Ligações dinâmicas, métodos agregados por exports.js, permissões condicionais e respostas externas não podem ser declarados totalmente resolvidos só por esse analisador. As chamadas não vinculadas estão explicitamente listadas em cada bloco e em [chamadas-nao-resolvidas.json](chamadas-nao-resolvidas.json). APIs/IA/conteúdo do usuário são variáveis em tempo de execução; não existe uma lista finita de todas as respostas possíveis.

As permissões são classificadas pelas barreiras locais verificáveis. "Jogador (sem barreira de papel no bloco)" **não** certifica a permissão final de funções delegadas. Todos os filtros globais continuam aplicáveis. Subcomandos internos permanecem no bloco e no [inventário de switches](todos-os-switches.json); estados/reasons não são apresentados como comandos digitáveis. Ocorrências duplicadas são mantidas, não apagadas. Prefixo padrão !; / só se configurado no grupo.

## Histórico consultado

O checklist pokeplex/docs/ROADMAP_GERAL.md descreve migração do novo bot. Esta auditoria usa o código legado, não assume paridade só porque um item foi marcado concluído. A contagem histórica de 1.811 case não bate com o dispatcher deste snapshot; por isso as contagens acima foram refeitas por AST. A exclusão local já existente de pokeplex/comandos.html foi preservada.

## Reproduzir

Execute Node em tools/mapear-comandos-legado.cjs. Ele apenas lê fontes e grava esta pasta. Usa Acorn já instalado no gateway; não importa código do bot. Hashes de cada arquivo constam no manifesto.

## Leitura por partes e revisão

- [15 partes com até 50 blocos cada](PARTES.md)
- [Achados, duplicidades e limitações](REVISAO.md)
- [Declarações compartilhadas de custos, tabelas e textos](FONTES.md)
- [Respostas default](DEFAULTS.md)
- [Conferência dos artefatos](verificacao.json)

Valores de credenciais reconhecidos foram substituídos por [CREDENCIAL OMITIDA] nas cópias de documentação. As mensagens e regras são preservadas, com essa exceção explícita; os arquivos originais não foram alterados.
