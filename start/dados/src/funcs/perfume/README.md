# Perfumes GameVerse

Comando roteado por `dados/src/domains/utility/perfumeHandler.js` (portado do bot oficial em 2026-11-08), com acesso pelos menus Downloads e Ferramentas.

No refactor, `data/catalog.json.gz` e `assets/gameverse.png` não ficam no Git: são restaurados do Cloudflare R2 (`legacy-data/` e `legacy-media/`, caminho `start/dados/src/funcs/perfume/...`). Se o boot ainda não os trouxe, `r2Asset.js` busca o arquivo sob demanda; sem o logo, o card usa o texto GAMEVERSE.

```text
!perfume Monarch Orientica
!perfume Sauvage Dior
!perfume Dior Sauvage Elixir
!perfume Bleu de Chanel
```

O bot envia um PNG de 1200 × 1120 com foto do frasco, logo GameVerse, cinco acordes principais e notas de saída, coração e fundo. Respeita o prefixo configurado no bot. Quando houver ambiguidade, mostra até oito opções com comandos `!perfume #ID` para selecionar a versão. A busca ignora maiúsculas, acentos e pontuação; aceita nome e marca em qualquer ordem.

## Instalação

Os arquivos já estão integrados neste projeto. Reinicie o processo do bot em execução para carregar o comando. Não é necessária nova dependência: usa `canvas` e `axios` já presentes no `package.json`. Não inicie outro processo do WhatsApp se o bot já estiver rodando.

Para instalar em outra cópia, copie a pasta `dados/src/funcs/perfume` inteira (inclusive `data/catalog.json.gz` e `assets/gameverse.png`). Aplique o case `perfume` do `dados/src/index.js` e as linhas dos dois menus. O ZIP em `output/perfume` preserva esses caminhos; seu `index.js` corresponde à versão deste workspace.

## Dados e imagens

- 24.063 registros do catálogo público [Fragrantica/Kaggle, cópia de Martín Carossino](https://github.com/MartinCarossino/analisis-perfumes-fragrantica/blob/main/fra_cleaned.csv), mais a entrada Monarch em `data/custom.json`. Fonte original [Kaggle: Fragrantica.com Fragrance Dataset](https://www.kaggle.com/datasets/olgagmiufana1/fragrantica-com-fragrance-dataset), sob CC BY-NC-SA 4.0; os direitos e os termos do dataset continuam com seus autores. A transformação compacta mantém fonte e ID de cada registro. Código do projeto e logo não alteram essa licença dos dados.
- O catálogo é um snapshot, não uma consulta em tempo real. Lançamentos posteriores precisam ser adicionados ou importados. Não há chave de API ou scraping ao usar o comando. A consulta direta à Fragrantica retornou HTTP 403 no teste de integração.
- [Monarch Orientica Premium](https://www.fragrantica.com/perfume/Orientica-Premium/Monarch-124215.html): dados consultados em 19/10/2026. Não inclui nota média ou duração porque esses valores mudam ou não estavam disponíveis com confiabilidade no catálogo.
- As barras representam **posição relativa dos acordes no catálogo**, não porcentagem, concentração ou força medida. O arquivo não contém os pesos originais da Fragrantica. O card informa esse significado.
- A foto é baixada de `https://fimgs.net/mdimg/perfume/375x500.ID.jpg`, com timeout de 12 segundos, limite de 5 MB e cache em memória de até 24 fotos por uma hora. Essa etapa exige acesso à internet. Se o host falhar, o card informa “Foto indisponível” e preserva os dados.
- Todos os acordes do catálogo possuem rótulos em português. Notas comuns são traduzidas; demais nomes permanecem como no catálogo.

Para incluir/atualizar perfumes, edite `data/custom.json` usando o formato da entrada Monarch. Entradas customizadas substituem registros com o mesmo ID. Mantenha `source` com o link original e use o ID real para a foto. Reinicie o bot após editar os dados.

Para reconstruir o catálogo a partir do CSV original:

```powershell
python dados/src/funcs/perfume/import-catalog.py caminho/fra_cleaned.csv
```

## Validação

```powershell
node --test test/perfume.test.mjs
node --check dados/src/index.js
```

As prévias em `output/perfume/monarch.png` e `sauvage.png` usam a mesma função Canvas do comando, com fotos reais. O envio real pelo WhatsApp deve ser conferido após reiniciar o bot; os testes não iniciam a sessão nem enviam mensagens.

## Logo

`assets/gameverse.png` foi preparado com a ferramenta integrada de geração de imagens, usando o logo anexado como referência. Prompt usado:

> Use case: background-extraction. Edit the attached GameVerse logo asset for a bot card. Remove ONLY the white/light-gray checkerboard background and make those areas actually transparent alpha, including holes around letters, robot and orbital ring. Preserve the entire robot, orbit, lightning and exact GAMEVERSE lettering, its existing magenta/cyan/blue neon colors, glossy textures and silhouette as faithfully as possible. No redesign, no added elements, no background glow rectangle. Output a clean transparent PNG logo.
