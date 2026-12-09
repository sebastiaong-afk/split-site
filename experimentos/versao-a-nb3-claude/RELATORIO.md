# Relatório — Versão A (Nano Banana 3 + Claude)

Experimento isolado. A página publicada e a branch `main` não foram alteradas. O workflow de GitHub Pages deste repositório só dispara em push na `main` (e por disparo manual). Este trabalho ficou na branch `teste/versao-a-nb3-claude`, só dentro de `experimentos/versao-a-nb3-claude/`.

O código e as imagens são do Claude. O Grok Build só fez o commit, a cópia de `PROMPTS.md` e as medições abaixo. Nenhum arquivo de código ou imagem foi editado.

## Tempo e rodadas

- Código: Claude, no app claude.ai, plano Pro, modelo exibido "Opus 5.5 Médio". `NOTAS-CLAUDE.md` identifica o modelo como Claude Opus 5.5 (`claude-opus-5-5`).
- Imagens: Nano Banana 3, no app Gemini gratuito. Nenhuma imagem nova foi gerada nesta sessão do Grok Build.
- `NOTAS-CLAUDE.md`: pedido recebido às 23:03 UTC de 09/12/2026; pasta pronta por volta das 23:10 UTC. O enunciado desta medição situa a conversa das 20:03 às 20:08 BRT (UTC−3), intervalo que corresponde a 23:03–23:08 UTC. Os carimbos das entradas do zip, listados por `unzip -l`, vão de 23:03 a 23:08 de 09/12/2026. O formato do zip não traz fuso.
- Commit dos arquivos do Claude, sem edição: 2026-12-09 23:11:10 UTC (`2e300cf`).
- `PROMPTS.md`: 2026-12-09 23:12:30 UTC (`5a0af18`). O texto é a cópia de `experimentos/versao-b-grok-build/PROMPTS.md` da branch `teste/versao-b-grok-build`, com a nota do Gemini no topo.
- Lighthouse: uma rodada. Comando iniciado às 23:13:18 UTC; o JSON foi gravado às 23:13:25 UTC; `fetchTime` 2026-12-09T23:13:21.395Z.
- Teste de `prefers-reduced-motion`: resultado gravado às 23:14:08 UTC.
- Não houve segunda rodada de Lighthouse nem rodada de código nesta sessão.

Rodadas de código, as três registradas pelo Claude em `NOTAS-CLAUDE.md` (feitas dentro da sessão dele, antes deste commit):

1. Recorte da balança: troca do flood fill por uma rampa global, por causa dos vãos entre as correntes.
2. Parallax: troca de um fator proporcional por um progresso limitado (±40 px na geometria, ±70 px na balança).
3. Geometria em faixa no mobile. Balança menor no desktop (420 → 300 px), fora da área dos cards.

## Custo

Nenhum custo adicional. O código saiu da assinatura Pro do Claude, que já existia. As imagens saíram do app Gemini gratuito. Nesta sessão não houve geração de imagem, cadastro, serviço pago nem publicação. O Lighthouse rodou na máquina local (`npx lighthouse` 13.8.0).

## Imagens geradas

Medidas nesta sessão com Pillow 13.0.0. O modo, as bandas e os pixels vêm de `Image.open`. Os bytes são o tamanho do arquivo no disco. Nada foi recomprimido.

Os oito originais estão em `img/testes/`. A página usa só os WebP de `img/`.

| Arquivo | O que é | Formato | Modo | Pixels | Bytes | KB (bytes/1024) |
|---|---|---|---|---|---|---|
| `img/testes/teste-transparencia.png` | teste de alfa | PNG | RGBA | 1024×1024 | 1.695.144 | 1.655,4 |
| `img/testes/teste-camadas-1.jpeg` | teste de camadas | JPEG | RGB | 1344×756 | 783.242 | 764,9 |
| `img/testes/teste-camadas-2.png` | teste de camadas | PNG | RGBA | 1344×756 | 1.446.113 | 1.412,2 |
| `img/testes/teste-camadas-3.png` | teste de camadas | PNG | RGBA | 1344×756 | 1.522.407 | 1.486,7 |
| `img/testes/papel.jpeg` | original do papel | JPEG | RGB | 1344×756 | 948.072 | 925,9 |
| `img/testes/luz.jpeg` | original da luz | JPEG | RGB | 1344×756 | 383.390 | 374,4 |
| `img/testes/geometria.jpeg` | original da geometria | JPEG | RGB | 1344×756 | 373.198 | 364,5 |
| `img/testes/balanca.jpeg` | original da balança | JPEG | RGB | 1024×1024 | 417.579 | 407,8 |
| `img/papel-768.webp` | camada da página | WebP | RGB | 768×432 | 36.008 | 35,2 |
| `img/papel-1344.webp` | camada da página | WebP | RGB | 1344×756 | 93.492 | 91,3 |
| `img/luz-640.webp` | camada da página | WebP | RGB | 640×360 | 2.266 | 2,2 |
| `img/geometria-768.webp` | camada da página | WebP | RGBA | 768×432 | 12.232 | 11,9 |
| `img/geometria-1344.webp` | camada da página | WebP | RGBA | 1344×756 | 9.524 | 9,3 |
| `img/balanca-360.webp` | camada da página | WebP | RGBA | 360×356 | 29.162 | 28,5 |
| `img/balanca-720.webp` | camada da página | WebP | RGBA | 720×711 | 69.122 | 67,5 |

Os sete WebP da página somam 251.806 bytes (245,9 KB). Papel e luz não têm canal alfa. Geometria e balança têm.

Os cinco JPEG trazem JFIF 1.01 e 300 dpi. O EXIF dos quinze arquivos está vazio. Os PNG e os WebP não trazem dpi em `Image.info`.

## Camadas e transparência — o que foi observado

O pedido de fundo transparente está em `PROMPTS.md` (aspecto 1:1, arquivo pedido `teste-transparencia.png`). O arquivo presente é `img/testes/teste-transparencia.png`. Inspeção com Pillow:

- formato PNG, modo `RGBA`, bandas `('R', 'G', 'B', 'A')`;
- alfa mínimo 0, alfa máximo 255;
- 902.284 pixels com alfa 0, 119.261 com alfa 255, 27.031 com alfa parcial;
- os quatro cantos estão em alfa 0;
- o RGB dos pixels com alfa 0 tem média (154,6, 149,7, 141,1) e desvio-padrão perto de 9–10 em cada canal. O histograma de luminância desses pixels tem um único bloco em torno de 140–160, não dois picos de xadrez. O máximo desse RGB chega a (245, 250, 241): há pixels claros por baixo do alfa, no halo;
- a caixa dos pixels com alfa > 8, cantos inclusivos, é (101, 102)–(923, 941).

`NOTAS-CLAUDE.md` registra as mesmas três contagens (119.261 opacos, 902.284 transparentes, 27.031 parciais) e a caixa (101, 102)–(924, 942). O canto máximo da nota fica um pixel adiante do canto inclusivo medido aqui. A nota descreve o RGB sob o alfa como fundo cinza texturizado, recortado depois, e não como transparência já gerada. A média medida fica nessa faixa; o intervalo inteiro é mais largo por causa do halo.

Na visualização do PNG, o que aparece é uma balança de latão centrada. A área em alfa 0 some num visualizador que respeita o alfa (o composto fica vazio, em geral preto). O Pillow, lendo o RGB por baixo, encontra o cinza acima, não preto e não um xadrez pintado.

O pedido de camadas está em `PROMPTS.md` (aspecto 16:9, um PNG por camada). O que está na pasta são três arquivos, não um único JPEG achatado:

1. `teste-camadas-1.jpeg`: JPEG, modo `RGB`, 1344×756, sem canal alfa. A imagem é uma textura de papel creme ocupando o quadro. Cantos entre (220, 186, 138) e (233, 209, 163).
2. `teste-camadas-2.png`: PNG, modo `RGBA`, alfa mínimo 0 e máximo 255. 954.458 pixels com alfa 0, 56.091 com alfa 255, 5.515 parciais. Cantos em alfa 0. Caixa com alfa > 8: (789, 478)–(1237, 712). A imagem mostra um estojo de madeira com pesos de latão de vários tamanhos e uma pinça de latão, no canto inferior direito. `NOTAS-CLAUDE.md` conta 11 pesos; esta inspeção não recontou as peças. A nota registra a caixa (789, 478)–(1238, 713), de novo um pixel adiante no máximo, e as mesmas contagens.
3. `teste-camadas-3.png`: PNG, modo `RGBA`, alfa mínimo 0 e máximo 255. 916.293 pixels com alfa 0, 76.382 com alfa 255, 23.389 parciais. Cantos em alfa 0. Caixa com alfa > 8: (340, 38)–(1003, 717). A imagem mostra uma balança de dois pratos, ornamentada, com pés na base, centralizada no quadro. A nota registra a caixa (340, 38)–(1004, 718) e as mesmas contagens.

Nos três PNG, o RGB dos pixels com alfa 0 é cinza (médias de canal entre cerca de 140 e 155), com desvio-padrão perto de 8–10. Não é xadrez.

Os quatro arquivos de camada do brief (`papel.jpeg`, `luz.jpeg`, `geometria.jpeg`, `balanca.jpeg`) são JPEG, modo `RGB`, sem canal alfa. Os cantos da balança estão em torno de (243, 247, 246), perto do fundo quase branco citado na nota (~243, 247, 247). Os cantos da geometria estão entre (243, 247, 246) e (250, 252, 251).

Não vi texto, número, pessoa ou logotipo nessas oito imagens.

Conclusão desta inspeção: no teste de transparência o arquivo é PNG com alfa real (mínimo 0, máximo 255, cantos transparentes). No teste de camadas vieram três imagens separadas: um JPEG opaco de papel e dois PNG com alfa real. Os quatro arquivos de uso (papel, luz, geometria, balança) chegaram em JPEG, sem alfa.

### Como as quatro camadas da página foram feitas

O tratamento está em `NOTAS-CLAUDE.md` e em `gerar_webp.py`, escritos pelo Claude. Esta sessão não rodou o script de novo e não alterou os WebP. O que a nota descreve, em resumo:

- Papel e luz continuam opacos, só reduzidos ou recomprimidos.
- A geometria ganhou alfa a partir do canal azul, e a cor foi trocada por um dourado único (`#C8A24A`).
- A balança ganhou alfa por uma rampa de distância de cor até o fundo, na imagem inteira, depois de um flood fill ter deixado vãos brancos entre as correntes. O WebP foi cortado na caixa do objeto.

O `index.html` referencia só estes WebP: `luz-640.webp` (preload e `<img>`), `papel-768.webp` e `papel-1344.webp` (fundo de `.papel` depois da classe `img-on`), `geometria-768.webp` e `geometria-1344.webp`, `balanca-360.webp` e `balanca-720.webp`. Nenhum arquivo de `img/testes/` aparece no HTML.

Medição dos WebP, Pillow:

- `luz-640.webp` e os dois `papel-*.webp`: modo `RGB`, sem alfa.
- `geometria-1344.webp`: alfa mínimo 0 e máximo 255, com 1 pixel em 255, 13.466 parciais e 1.002.597 em alfa 0. Os cantos estão em alfa 0 e o RGB desses cantos é (200, 161–162, 74–76), a cor `#C8A24A` citada na nota.
- `geometria-768.webp`: alfa mínimo 0 e máximo 227. Nenhum pixel chega a 255. Há 11.362 parciais e 320.414 em alfa 0. O arquivo de 768 px (12.232 bytes) é maior que o de 1344 px (9.524 bytes). A nota atribui isso aos pixels de alfa parcial criados na redução.
- `balanca-360.webp`: alfa 0–255; 96.537 transparentes, 19.195 opacos, 12.428 parciais. Cantos (0, 0, 0, 0).
- `balanca-720.webp`: alfa 0–255; 399.500 transparentes, 84.908 opacos, 27.512 parciais. Cantos (0, 0, 0, 0).

## Lighthouse mobile

Ferramenta: Lighthouse 13.8.0, a versão que o `npx lighthouse` resolveu nesta máquina. Uma rodada. `formFactor` mobile, throttling `simulate`. A emulação de tela gravada no JSON é mobile, 412×823, `deviceScaleFactor` 1,75. Chrome em headless (`--headless=new --no-sandbox --disable-dev-shm-usage`).

A página foi servida da raiz do repositório, para o `../../favicon.svg` do experimento resolver no `favicon.svg` da raiz:

`http://127.0.0.1:8765/experimentos/versao-a-nb3-claude/index.html`

| Métrica | Resultado |
|---|---|
| Desempenho | 100 |
| Acessibilidade | 98 |
| LCP | 0,9 s (valor numérico 901,0899 ms; exibição do Lighthouse: 0,9 s) |
| FCP | 0,8 s (valor numérico 826,54495 ms) |
| Speed Index | 0,8 s (valor numérico 826,54495 ms) |
| TBT | 30 ms na exibição (valor numérico 26 ms) |
| CLS | 0 |

A pontuação de desempenho no JSON é 1. A de acessibilidade é 0,98. A única auditoria de acessibilidade com pontuação abaixo de 1 foi `heading-order` (pontuação 0, peso 3): o `h3` com o texto "DEMONSTRATIVO DE REPASSE" (`section.hero > div.wrap > div.stmt > h3`) ficou fora de ordem em relação ao `h1#titulo-hero` ("Do alvará ao repasse ao cliente, sem planilha."). O Lighthouse marcou "Heading order invalid".

O elemento de LCP, no insight `lcp-breakdown-insight` do mesmo JSON, foi o `img` da luz:

`main#conteudo > section.hero > div.layer > img`

```html
<img src="img/luz-640.webp" alt="" width="640" height="360" fetchpriority="high" decoding="async">
```

Esse arquivo tem 2.266 bytes (2,2 KB). A auditoria `largest-contentful-paint-element`, nesta versão do Lighthouse, veio sem `details`; o nó acima é o que o breakdown do LCP registrou.

## prefers-reduced-motion

Chrome 157.0.8103.50, headless, com a mídia emulada pelo Playwright (`page.emulateMedia({ reducedMotion: 'reduce' })`, e o mesmo valor no contexto). `window.matchMedia('(prefers-reduced-motion: reduce)').matches` ficou `true`. Dois viewports: 412×823 e 1280×800.

Em cada viewport, com a mídia reduzida, o `transform` calculado das quatro `.layer` (papel, luz, geometria, balança) foi `none` em todas as posições medidas: topo, camada da luz na vista, geometria na vista, balança na vista, rolagem de 700 px e fim da página. A variável inline `--ty` ficou vazia, `will-change` ficou `auto`, e nenhum elemento do documento tinha `transform` calculado diferente de `none`.

O `<html>` tinha a classe `js img-on` também com a mídia reduzida. A classe `js` vem do script inline `document.documentElement.className+=" js"`. A classe `img-on` é acrescentada pelo `main.js` no `load`. Com a mídia reduzida, isso não deixou `transform` nas camadas nem nos `.reveal`.

Controle, no mesmo Chrome, viewport 412×823, `reducedMotion: 'no-preference'` (`matchMedia` falso). Aí o parallax aparece. Exemplos do `--ty` e do `translateY` calculado:

- rolagem 700 px: papel −5,2 px, luz 175 px, geometria −40 px;
- fim da página (rolagem 13.309 px): papel −98,8 px, luz 294,5 px, geometria 39,7 px, balança 70 px.

Nesse controle, os `.reveal` ainda fora da vista tinham `translateY(14px)`.

## Console

No mesmo Chrome, nas três aberturas (mídia reduzida em 412×823, sem preferência em 412×823, mídia reduzida em 1280×800):

- nenhuma mensagem de console;
- nenhum erro de página;
- nenhuma requisição falha;
- `http://127.0.0.1:8765/favicon.svg` respondeu 200 (`../../favicon.svg` a partir da página);
- `http://127.0.0.1:8765/experimentos/versao-a-nb3-claude/main.js` respondeu 200.

O favicon e o `main.js` carregaram sem erro no console.

## O que a página reaproveita

Segundo `NOTAS-CLAUDE.md`: o texto, as seções, as cores, as fontes e o CSS do `index.html` e do `styles.css` da raiz, colocados inline; sem afirmação, número ou recurso novo. O `main.js` da raiz não foi o arquivo anexado ao Claude; o `main.js` desta pasta é o que ele escreveu. Esta medição não reabriu o `index.html` da raiz para conferir o texto.

O que está no arquivo desta pasta: título começando com "[Experimento A]", `<meta name="robots" content="noindex">`, CSS num `<style>` (não há `styles.css` no zip), favicon em `../../favicon.svg`, e as quatro camadas decorativas com `alt=""` e `aria-hidden="true"`.
