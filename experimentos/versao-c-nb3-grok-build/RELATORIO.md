# Relatório — Versão C (Nano Banana 3 + Grok Build)

Experimento isolado. A página publicada e a branch `main` não foram alteradas. O workflow de GitHub Pages deste repositório só dispara em push na `main` (e por disparo manual). Este trabalho ficou na branch `teste/versao-c-nb3-grok-build`, só dentro de `experimentos/versao-c-nb3-grok-build/`. Nenhuma imagem nova foi gerada nesta sessão.

## Tempo e rodadas

- Início: 2026-12-09 23:02 UTC.
- Lighthouse final concluído: 2026-12-09 23:14 UTC.
- Fim: 2026-12-09 23:15 UTC.
- Modelo de código: Grok 4.7, no Grok Build.
- Imagens: arquivos já fornecidos em `uploads/nb3-imagens.zip`, gerados no app Gemini gratuito, modelo exibido "Nano Banana 3", em 09/12/2026, com os prompts da versão B. Não usei gerador de imagem nesta sessão.

Rodadas, no limite de três depois da primeira versão completa:

1. Primeira versão completa: página, quatro WebP de uso e os originais em `img/testes/`.
2. Ajuste 1, depois de ver a página no Chrome: o cabeçalho ficava por baixo do hero quando o menu abria (o `z-index` tinha caído para 1); a balança cobria o parágrafo final da segurança no celular e o cartão da direita no desktop; os cartões da segurança passaram a fundo sólido `#0E3330`, e a balança foi para um vão ao lado (desktop) ou abaixo do texto (celular).
3. Ajuste 2, depois do primeiro Lighthouse: o título "Demonstrativo de repasse" era um `h3` logo depois do `h1`, e a auditoria `heading-order` reprovava. Virou um parágrafo com o mesmo texto e o mesmo visual. Não houve mudança de imagem.
4. Não houve terceira rodada. A medição final ficou em desempenho 100 e acessibilidade 100.

O primeiro Lighthouse, ainda com o `h3`, deu desempenho 100, acessibilidade 98, LCP 1,4 s (valor numérico 1.428 ms), FCP 0,9 s (903 ms), Speed Index 0,9 s, TBT 0 ms, CLS 0. O elemento de LCP já era `img.depth-luz`. A única auditoria de acessibilidade abaixo de 1 era `heading-order`.

## Custo

Nenhum. Não houve cadastro, serviço pago, publicação externa nem geração de imagem nesta sessão. O Lighthouse rodou na máquina local (`npx lighthouse` 13.8.0). O Pillow 13.0.0, já instalado nesta máquina para a conversão, é código aberto.

## Imagens

Os originais do zip estão em `img/testes/`, sem regravar. A página usa só os WebP de `img/`. Conversão local com Pillow: redimensionar (Lanczos) e gravar WebP (`method=6`). Geometria e balança ganharam alfa aqui; não veio no JPEG de origem.

| Arquivo | O que é | Formato | Modo | Pixels | Bytes | KB (bytes/1024) |
|---|---|---|---|---|---|---|
| `img/testes/teste-transparencia.png` | teste de alfa | PNG | RGBA | 1024×1024 | 1.695.144 | 1655,4 |
| `img/testes/teste-camadas-1.jpeg` | teste de camadas | JPEG | RGB | 1344×756 | 783.242 | 764,9 |
| `img/testes/teste-camadas-2.png` | teste de camadas | PNG | RGBA | 1344×756 | 1.446.113 | 1412,2 |
| `img/testes/teste-camadas-3.png` | teste de camadas | PNG | RGBA | 1344×756 | 1.522.407 | 1486,7 |
| `img/testes/papel.jpeg` | original do papel | JPEG | RGB | 1344×756 | 948.072 | 925,9 |
| `img/testes/luz.jpeg` | original da luz | JPEG | RGB | 1344×756 | 383.390 | 374,4 |
| `img/testes/geometria.jpeg` | original da geometria | JPEG | RGB | 1344×756 | 373.198 | 364,5 |
| `img/testes/balanca.jpeg` | original da balança | JPEG | RGB | 1024×1024 | 417.579 | 407,8 |
| `img/papel.webp` | camada da página | WebP | RGB | 960×540 | 52.382 | 51,2 |
| `img/luz.webp` | camada da página | WebP | RGB | 800×450 | 2.854 | 2,8 |
| `img/geometria.webp` | camada da página | WebP | RGBA | 1100×619 | 19.988 | 19,5 |
| `img/balanca.webp` | camada da página | WebP | RGBA | 800×800 | 51.744 | 50,5 |

Os quatro WebP da página somam 124,0 KB (126.968 bytes). Papel e luz não têm canal alfa. Geometria e balança têm, criado no Pillow (ver abaixo). EXIF vazio nos oito originais.

## Camadas e transparência — o que foi observado

Inspeção com Pillow. "Alfa mínimo/máximo" é o extremo do canal `A`. Contagens são de pixels.

### `teste-transparencia.png`

Pedido de PNG com fundo transparente e canal alfa, aspecto 1:1. O arquivo entregue:

- PNG, modo `RGBA`, bandas `('R', 'G', 'B', 'A')`, 1024×1024;
- alfa mínimo 0, alfa máximo 255;
- 902.284 pixels com alfa 0, 27.031 com alfa entre 1 e 254, 119.261 com alfa 255;
- os quatro cantos estão com alfa 0;
- não há pixel com alfa maior que 8 fora da caixa (101, 102, 924, 942), com margem de 8 px.

Conteúdo: uma balança de latão, centralizada e inteira, sobre transparência de verdade. Não há xadrez pintado, texto, número, pessoa ou logotipo. Os pixels semitransparentes estão na borda do objeto (antialias), não num fundo opaco.

### As três imagens de `teste-camadas`

O pedido de camadas devolveu três arquivos, não um.

1. `teste-camadas-1.jpeg` — JPEG, modo `RGB`, bandas `('R', 'G', 'B')`, 1344×756, sem canal alfa. É uma textura de papel artesanal marfim ocupando o quadro inteiro. Não há objeto, texto ou número. A média RGB da amostra foi cerca de 242, 225, 193.
2. `teste-camadas-2.png` — PNG, modo `RGBA`, 1344×756. Alfa mínimo 0, máximo 255. 954.458 pixels com alfa 0, 5.515 parciais, 56.091 opacos. O que é opaco (alfa > 8) cabe na caixa (789, 478, 1238, 713), no canto inferior direito, e não há opaco fora dela (margem de 8 px). Conteúdo: um bloco de madeira com pesos de latão de calibração e uma pinça de latão ao lado. Não é uma balança. O resto é transparente.
3. `teste-camadas-3.png` — PNG, modo `RGBA`, 1344×756. Alfa mínimo 0, máximo 255. 916.293 pixels com alfa 0, 23.389 parciais, 76.382 opacos. Caixa do opaco (alfa > 8): (340, 38, 1004, 718), sem opaco fora dela. Conteúdo: uma balança de latão, centralizada, sobre transparência. Sem texto.

Conclusão factual: neste lote, o Nano Banana 3 entregou (a) fundo transparente de verdade no teste de alfa e (b) três arquivos separados para o teste de camadas, dois deles com alfa real. O arquivo de "objeto" não é a balança pedida: é o conjunto de pesos com a pinça. A balança veio no terceiro arquivo. O papel do teste não tem alfa, porque preenche o quadro. Não há camada de texto. Essas três imagens não entram na página; ficam em `img/testes/`.

### Como as quatro camadas da página foram feitas

Papel, luz, geometria e balança de uso chegaram em JPEG, modo `RGB`, sem canal `A`.

1. Papel e luz continuam opacos. Papel: 960×540, WebP qualidade 48. Luz: 800×450, WebP qualidade 48. Entram como `<img>` com `alt=""` dentro de um contêiner `aria-hidden="true"`. O papel é fixo, por trás da página, opacidade 0,48 e `mix-blend-mode: multiply`. A luz fica só no hero, opacidade 0,62 e `mix-blend-mode: screen`.
2. Geometria: o Pillow apagou o fundo `#F6F9F8` por distância euclidiana de cor. Alfa 0 se a distância é até 14, alfa 255 se é pelo menos 42, e rampa linear no meio. Numa amostra de 1 em cada 2 pixels, 96,7% estavam a distância menor que 5 desse fundo. O WebP é RGBA 1100×619, qualidade 72, alfa mínimo 0 e máximo 255, com 659.189 pixels de alfa 0 e 17.803 parciais. Redimensionado com alfa pré-multiplicado.
3. Balança: o mesmo critério de distância até `#F6F9F8`, com alfa 0 até distância 16 e alfa 255 a partir de 46. Na amostra, 82,5% dos pixels estavam a distância menor que 5 e 89,3% a menos de 15. Um flood fill a partir da borda deixaria brancos os vãos entre as correntes, porque as correntes fecham o caminho; por isso o limiar vale para a imagem inteira. O WebP é RGBA 800×800, qualidade 74, alfa mínimo 0 e máximo 255, com 561.582 pixels de alfa 0 e 22.820 parciais.

O alfa desses dois WebP foi produzido aqui. Não veio do gerador.

Na página, a ordem de profundidade é: papel (mais longe, no máximo 36 px), luz no hero (no máximo 32 px), geometria na seção "Como o Split resolve" (`loading="lazy"`, no máximo 40 px), balança na seção de segurança (`loading="lazy"`, no máximo 44 px). Os cartões cobrem a geometria; as linhas aparecem no vão entre eles. A balança não fica por baixo do texto: no desktop ocupa a coluna direita, no celular fica abaixo do parágrafo, com 21 px de folga medidos no viewport de 390 px.

## Teste de reduced-motion

Chrome headless, Puppeteer 26.1.0, `page.emulateMediaFeatures` com `prefers-reduced-motion: reduce`, viewport 390×844, página `http://127.0.0.1:8765/index.html`. Depois do carregamento, rolagem instantânea até 700 px.

Com a mídia emulada:

- `matchMedia('(prefers-reduced-motion: reduce)').matches` era `true`;
- a classe do `<html>` ficou vazia (não entrou `js`);
- os quatro `transform` inline ficaram vazios e o `transform` computado dos quatro foi `none`;
- um `.reveal` estava com opacidade 1 e `transform: none`;
- `scroll-behavior` computado foi `auto`.

Sem a mídia, na mesma rolagem de 700 px, a classe `js` entrou e os inline foram: papel `translate3d(0px, -28px, 0px)`, luz `translate3d(0px, 32px, 0px)`, geometria `translate3d(0px, 24.5px, 0px)`, balança `translate3d(0px, -31.5px, 0px)`.

## Lighthouse mobile

Ferramenta: Lighthouse 13.8.0, `formFactor` mobile, throttling `simulate`, emulação de tela mobile (412×823, deviceScaleFactor 1,75), página servida em `http://127.0.0.1:8765/index.html`. Números da medição final, depois do ajuste do título do demonstrativo.

| Métrica | Resultado |
|---|---|
| Desempenho | 100 |
| Acessibilidade | 100 |
| LCP | 1,1 s (valor numérico 1051,6 ms) |
| FCP | 0,9 s (valor numérico 901,6 ms) |
| Speed Index | 0,9 s (valor numérico 901,6 ms) |
| TBT | 20 ms (valor numérico 21 ms) |
| CLS | 0 |

O elemento de LCP foi `img.depth-luz` (a luz do hero, 2,8 KB), não o título. Nenhuma auditoria de acessibilidade ficou abaixo de 1. As imagens decorativas usam `alt=""` e o contêiner tem `aria-hidden="true"`.

## O que a página reaproveita

Texto, seções, cores e fontes do `index.html` e do `styles.css` da raiz. Não há afirmação, número ou recurso novo. Os valores de preço e o exemplo fictício continuam texto HTML, não imagem. Não há pessoas, rostos, logotipos de terceiros nem texto dentro das imagens.

Diferenças só de montagem, para a camada e para a nota de acessibilidade: cabeçalho opaco; tiques do preço em verde-claro sobre o cartão escuro; cartões da segurança com fundo sólido; o rótulo "Demonstrativo de repasse" como parágrafo; `meta robots` `noindex`, porque esta página é o experimento e não o site publicado.
