# Relatório — Versão B (Grok Build)

Experimento isolado. A página publicada e a branch `main` não foram alteradas. O workflow de GitHub Pages deste repositório só dispara em push na `main` (e por disparo manual). Este trabalho ficou na branch `teste/versao-b-grok-build`, só dentro de `experimentos/versao-b-grok-build/`.

## Tempo e rodadas

- Início: 2026-12-09 21:16 UTC.
- Lighthouse concluído: 2026-12-09 21:43 UTC.
- Tempo até esta medição: cerca de 30 minutos.
- Modelo de texto e de código: Grok 4.7, no Grok Build.
- Imagens: ferramenta `GenerateImage` desta sessão do Grok Build (o recurso de geração de imagem disponível aqui). A resposta da ferramenta e o EXIF dos JPEG não trouxeram nome de modelo de imagem. Não inventei um.

Rodadas, no limite de três depois da primeira versão completa:

1. Primeira versão completa: página, quatro imagens de uso e os dois testes.
2. Ajuste 1, depois de ver a página no navegador: cabeçalho opaco (o texto rolava por baixo do menu), botão principal branco sobre o hero e o contato, geometria deslocada para não cortar o título, balança fora do parágrafo final, tiques do preço em verde-claro e e-mail do contato em tom claro.
3. Ajuste 2: só medição no Lighthouse mobile. Desempenho 100, acessibilidade 100, LCP 1,2 s. Não houve mudança de código.
4. Não houve terceira rodada.

## Custo

Nenhum. Não houve cadastro, serviço pago, publicação externa nem uso do recurso de publicar apps. O Lighthouse rodou na máquina local (`npx lighthouse` 13.7.0).

## Imagens geradas

O nome pedido terminava em `.png`. O gerador gravou JPEG, modo RGB, sem canal alfa. Os originais estão em `img/testes/`. A página usa só os WebP de `img/`.

| Arquivo | O que é | Formato | Modo | Pixels | Bytes | KB (bytes/1024) |
|---|---|---|---|---|---|---|
| `img/testes/teste-transparencia.jpg` | teste de alfa | JPEG | RGB | 1024×1024 | 432.964 | 422,8 |
| `img/testes/teste-camadas.jpg` | teste de camadas | JPEG | RGB | 1280×720 | 280.778 | 274,2 |
| `img/testes/papel.jpg` | original do papel | JPEG | RGB | 1280×720 | 426.131 | 416,1 |
| `img/testes/luz.jpg` | original da luz | JPEG | RGB | 1280×720 | 99.557 | 97,2 |
| `img/testes/geometria.jpg` | original da geometria | JPEG | RGB | 1280×720 | 82.198 | 80,3 |
| `img/testes/balanca.jpg` | original da balança | JPEG | RGB | 1024×1024 | 148.931 | 145,4 |
| `img/papel.webp` | camada da página | WebP | RGB | 960×540 | 41.626 | 40,7 |
| `img/luz.webp` | camada da página | WebP | RGB | 960×540 | 3.018 | 2,9 |
| `img/geometria.webp` | camada da página | WebP | RGBA | 1100×619 | 7.580 | 7,4 |
| `img/balanca.webp` | camada da página | WebP | RGBA | 800×800 | 27.732 | 27,1 |

Os quatro WebP da página somam 80.0 KB (81.956 bytes). Papel e luz não têm canal alfa. Geometria e balança têm, criado depois, no Pillow (ver abaixo).

## Camadas e transparência — o que foi observado

Pedido explícito de um PNG com fundo transparente e canal alfa (`teste-transparencia`, aspecto 1:1). Inspeção com Pillow:

- formato JPEG, modo `RGB`, bandas `('R', 'G', 'B')`;
- não existe canal `A`;
- portanto não há pixel com alfa &lt; 255;
- EXIF vazio;
- 85,6% dos pixels são quase cinza. Os dois picos de luminância do fundo são 252 (391.328 pixels) e 212 (244.830 pixels): é um xadrez claro/escuro pintado no RGB, não transparência.

Pedido explícito para separar a cena em arquivos PNG distintos, cada um com alfa (`teste-camadas`, aspecto 16:9). O que voltou:

- um único arquivo, `teste-camadas.jpg`;
- JPEG, modo `RGB`, 1280×720, sem canal alfa;
- a imagem é um mockup achatado: faixa de papel, faixa com xadrez pintado e uma balança, faixa escura embaixo. Não são camadas separadas.

Conclusão factual: nesta sessão, o gerador não entregou (a) imagem com fundo transparente de verdade nem (b) separação em camadas (fundo, objeto, texto).

### Como as quatro camadas da página foram feitas

Não usei o JPEG do teste de transparência na página, porque o xadrez está queimado na imagem.

1. Gerei quatro cenas separadas, cada uma um JPEG opaco: papel, luz, geometria sobre fundo quase plano `#F6F9F8`, balança sobre o mesmo tipo de fundo.
2. Papel e luz continuam opacos. Entram como `<img>` com opacidade, `mix-blend-mode` (`multiply` no papel, `screen` na luz) e máscara CSS para a borda sumir.
3. Geometria: o Pillow (código aberto, já nesta máquina) apagou o fundo com um limiar global de distância de cor até a mediana dos cantos. Retângulos fechados impediam um flood fill a partir da borda, então o limiar vale para a imagem inteira. O WebP resultante é RGBA, alfa mínimo 0 e alfa máximo 255, com 671.663 pixels de alfa &lt; 255.
4. Balança: o Pillow tornou transparentes os pixels claros e pouco saturados (o fundo e o vão entre as correntes). Um flood fill a partir da borda deixava esses vãos brancos, porque as correntes fechavam o caminho. O WebP é RGBA, alfa mínimo 0, com 581.129 pixels de alfa &lt; 255. Uma máscara CSS radial esmaece a borda.

O alfa desses dois WebP foi produzido aqui. Não veio do gerador.

Na página, a ordem de profundidade é: papel (mais longe, deriva no máximo 48 px), luz no hero, geometria na seção “Como o Split resolve” (`loading="lazy"`), balança na seção de segurança (`loading="lazy"`). Com `prefers-reduced-motion: reduce`, o CSS força `transform: none` e o script não aplica parallax. Teste no Chrome, com a mídia emulada: os quatro `transform` inline ficaram vazios, a classe `js` não entrou no `<html>` e a opacidade de `.reveal` foi 1. Sem a mídia reduzida, depois de 700 px de rolagem a luz foi de cerca de −4 px para +38 px e o papel foi para cerca de −32 px.

## Lighthouse mobile

Ferramenta: Lighthouse 13.7.0, `formFactor` mobile, throttling `simulate`, página servida em `http://127.0.0.1:8765/index.html`.

| Métrica | Resultado |
|---|---|
| Desempenho | 100 |
| Acessibilidade | 100 |
| LCP | 1,2 s (1.201 ms) |
| FCP | 0,9 s |
| Speed Index | 0,9 s |
| TBT | 0 ms |
| CLS | 0 |

O elemento de LCP foi `img.depth-papel` (a textura de papel, 40,7 KB), não o título. O tempo ficou abaixo de 2,5 s e a nota de desempenho foi 100, então não houve outra rodada para trocar a prioridade de carregamento. Nenhuma auditoria de acessibilidade ficou abaixo de 1. As imagens decorativas usam `alt=""` e o contêiner do papel tem `aria-hidden="true"`, para o leitor de tela não anunciá-las.

## O que a página reaproveita

Texto, seções, cores e fontes do `index.html` e do `styles.css` da raiz. Não há afirmação, número ou recurso novo. Os valores de preço e o exemplo fictício continuam texto HTML, não imagem. Não há pessoas, rostos, logotipos de terceiros nem texto dentro das imagens.
