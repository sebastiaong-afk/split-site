# Notas do Claude: versão A (imagens Nano Banana 3, código Claude)

- Modelo que escreveu o código: Claude Opus 5.5 (`claude-opus-5-5`), no app Claude.
- Pedido recebido às 23:03 UTC de 09/12/2026; pasta pronta por volta de 23:10 UTC (horário da sessão). Foi uma versão completa, com ajustes visuais feitos dentro da própria sessão (ver "Ajustes" abaixo).
- Não medi o Lighthouse e não escrevi o RELATORIO.md, como pedido.
- **PROMPTS.md não está incluído**: não tive acesso ao PROMPTS.md da versão B. Ele precisa ser copiado da branch `teste/versao-b-grok-build` (pasta `experimentos/versao-b-grok-build/`), com o prefixo "Generate an image (aspect ratio X): ".
- Nenhuma imagem nova foi gerada. Todas as camadas vêm das 8 imagens fornecidas.

## Arquivos

```
experimentos/versao-a-nb3-claude/
  index.html        texto e seções da página atual + CSS inline (original + bloco de camadas)
  main.js           menu, revelar ao rolar, simulador de preço, parallax
  gerar_webp.py     script Pillow/numpy que gera os WebP a partir de img/testes/
  NOTAS-CLAUDE.md
  img/              WebP usados pela página
  img/testes/       os 8 originais, com os nomes do brief
```

O favicon aponta para `../../favicon.svg` (o da raiz do repositório). A página leva `noindex` e o título começa com "[Experimento A]".

## Originais (inspecionados com Pillow, como recebidos aqui)

| Arquivo | Formato | Modo / bandas | Pixels | Bytes | Alfa |
|---|---|---|---|---|---|
| balanca.jpeg | JPEG | RGB | 1024×1024 | 417.579 | não tem; fundo quase branco (~243,247,247) |
| geometria.jpeg | JPEG | RGB | 1344×756 | 373.198 | não tem; fundo quase branco |
| luz.jpeg | JPEG | RGB | 1344×756 | 383.390 | não tem (não precisa) |
| papel.jpeg | JPEG | RGB | 1344×756 | 948.072 | não tem (não precisa) |
| teste-camadas-1.jpeg | JPEG | RGB | 1344×756 | 783.242 | não tem |
| teste-camadas-2.png | PNG | RGBA | 1344×756 | 1.446.113 | **real**: mín. 0 / máx. 255; 56.091 px opacos, 954.458 transparentes, 5.515 parciais |
| teste-camadas-3.png | PNG | RGBA | 1344×756 | 1.522.407 | **real**: mín. 0 / máx. 255; 76.382 opacos, 916.293 transparentes, 23.389 parciais |
| teste-transparencia.png | PNG | RGBA | 1024×1024 | 1.695.144 | **real**: mín. 0 / máx. 255; 119.261 opacos, 902.284 transparentes, 27.031 parciais |

Os JPEG trazem JFIF com 300 dpi.

### Achados sobre transparência

- **Os 3 PNG têm alfa real**, com cantos em alfa 0 e borda suavizada (milhares de pixels com alfa parcial). Não é xadrez desenhado na imagem.
- **Por baixo do alfa existe um fundo.** Nos pixels transparentes, o RGB não é branco nem preto: é um fundo cinza texturizado (~135–155 em cada canal) com um halo claro em volta do objeto. Isso indica que a imagem foi gerada com fundo e que esse fundo foi recortado depois, pelo app ou por um passo de remoção de fundo, e não gerada já transparente. Na prática, isso não aparece na página, mas um visualizador que ignore o alfa mostra o cinza.
- Caixa opaca (alfa > 8): teste-transparencia (101,102)–(924,942); teste-camadas-2 (789,478)–(1238,713); teste-camadas-3 (340,38)–(1004,718).
- **Os 4 arquivos de camada pedidos (papel, luz, geometria, balança) vieram todos em JPEG, sem alfa.** Para a geometria e a balança, que precisam de fundo transparente, recortei o fundo localmente (ver abaixo).

### Conteúdo das 3 imagens de "teste-camadas"

O pedido de camadas devolveu três imagens separadas, que são três camadas de profundidade de uma mesma cena:

1. **teste-camadas-1.jpeg (fundo)**: textura de papel envelhecido, liso, cor creme/pergaminho, com bordas um pouco mais escuras e amareladas. É opaca e ocupa o quadro inteiro, ou seja, é a camada de trás.
2. **teste-camadas-2.png (objeto secundário)**: estojo de madeira com 11 pesos de latão de aferição, de tamanhos variados, e uma pinça de latão ao lado, no canto inferior direito do quadro. O resto é transparente.
3. **teste-camadas-3.png (objeto principal)**: balança de dois pratos em latão, ornamentada (braço com arabescos, coluna torneada, base com pezinhos), centralizada no quadro 16:9. O resto é transparente.

Juntas, formam uma cena montável (papel ao fundo, pesos à frente, balança no meio), o que mostra que o modelo entendeu "camadas" como arquivos separados, e não como um arquivo com várias camadas. Nenhuma tem texto, número, pessoa ou logotipo. **Não usei as imagens de teste na página.** As 4 camadas do brief usam papel, luz, geometria e balança.

## O que fiz nas imagens (`gerar_webp.py`)

| WebP | Origem | Tratamento | Pixels | Bytes |
|---|---|---|---|---|
| luz-640.webp | luz.jpeg | reduzida (é só desfoque; o CSS amplia), q60 | 640×360 | 2.266 |
| papel-768.webp | papel.jpeg | reduzida, q50 (mobile) | 768×432 | 36.008 |
| papel-1344.webp | papel.jpeg | só recompressão, q50 (≥900 px) | 1344×756 | 93.492 |
| geometria-768.webp | geometria.jpeg | alfa derivado + reduzida, q80 | 768×432 | 12.232 |
| geometria-1344.webp | geometria.jpeg | alfa derivado, q80 | 1344×756 | 9.524 |
| balanca-360.webp | balanca.jpeg | fundo recortado + cortada na caixa do objeto + reduzida, q78 | 360×356 | 29.162 |
| balanca-720.webp | idem | idem | 720×711 | 69.122 |

- **Geometria**: o alfa vem do canal azul. O fundo fica perto de 247 e o dourado entre ~60 e 90, então `alfa = (232 − B) / (232 − 80)`, limitado a 0–1, e valores abaixo de 0,06 viram 0 para eliminar o ruído do JPEG. A cor passa a ser um dourado único (`#C8A24A`, o `--gold` do site), o que elimina a franja clara. A versão de 768 px ficou maior que a de 1344 px porque a redução cria muitos pixels de alfa parcial.
- **Balança**: alfa em rampa pela distância de cor até o fundo (máximo por canal, com o fundo estimado pela mediana das bordas). Até 10 o pixel é transparente, a partir de 34 é opaco. A cor da borda é "descontaminada" (`(C − (1−a)·fundo) / a`), para não deixar halo branco sobre o verde escuro.
  - Primeira tentativa: flood fill a partir das bordas. Ela deixou brancos os "triângulos" de fundo entre as correntes e a coluna, porque essas áreas não se ligam à borda. Troquei por uma rampa aplicada à imagem toda. Funciona porque o latão nunca chega perto do branco (o canal azul do latão é bem mais baixo).
  - Conferi o resultado compondo o WebP sobre `#0B3D37`: sem halo e com correntes íntegras.
- Papel e luz não precisam de alfa: o papel é fundo de tela inteira e a luz é o fundo do hero.

## Como as 4 camadas foram montadas

Da mais distante para a mais próxima. Quanto mais próxima a camada, maior o deslocamento no parallax.

1. **Papel**: `div.papel` com `position:fixed`, 112vh de altura, `z-index:-1` e opacidade 0,2 sobre `--bg`. Aparece nas seções que não têm fundo próprio (A dor, Como se usa, Piloto, Preço). A imagem só entra depois do evento `load` (classe `img-on`), para não disputar banda com o hero. Mobile usa papel-768 e telas ≥900 px usam papel-1344. Parallax: sobe até 12% da altura da tela ao longo da página inteira (o deslocamento mais lento).
2. **Luz**: `<img>` de 2 KB no hero, com `fetchpriority="high"` e preload, opacidade 0,42, mais um gradiente escuro à esquerda (`.hero::after`) para manter o contraste do texto branco. Parallax: 0,25 × rolagem enquanto o hero está na tela.
3. **Geometria**: `<img loading="lazy">` com `srcset` em "Como o Split resolve" (fundo branco), opacidade ~0,5. No mobile é uma faixa no topo da seção, em escala quase natural. Com `object-fit:cover` numa seção alta, a imagem era ampliada ~6× e as linhas viravam faixas borradas. No desktop cobre a seção, e as linhas aparecem nos vãos entre os cards. Parallax: até ±40 px conforme a seção atravessa a tela.
4. **Balança**: `<img loading="lazy">` recortada, na seção de segurança (fundo verde escuro), opacidade 0,14–0,18, no canto direito (desktop) ou embaixo à direita (mobile). Parallax: até ±70 px.

Todas as camadas são `aria-hidden="true"` com `alt=""` e `pointer-events:none`. Preços, a tabela e o exemplo fictício continuam em HTML. O movimento usa só `transform` (via a variável `--ty`), então não muda o layout. As seções com camada usam `overflow:hidden` e `isolation:isolate`. Não há rolagem horizontal: em 360 px de largura, `scrollWidth` = 360.

## prefers-reduced-motion

- **CSS**: em `@media (prefers-reduced-motion: reduce)`, `.layer{transform:none!important}`, `.reveal` aparece sem transição, `scroll-behavior:auto` e os botões perdem o `translateY` do hover.
- **JS**: `matchMedia('(prefers-reduced-motion: reduce)')`. Com reduce ativo, os listeners de scroll e resize nem são registrados. Se a preferência mudar com a página aberta, o listener `change` liga ou desliga o parallax e limpa as variáveis `--ty`.
- **Teste**: Chromium headless (Playwright) com `reduced_motion='reduce'`, rolando até "Segurança" e "Como resolve":
  - `transform` calculado das 4 camadas = `none` nas duas posições;
  - com `no-preference`, as transformações aparecem (ex.: papel `-69.5px`, balança `-28.1px`, geometria `-22.7px`);
  - nenhum erro de console nos dois casos.
  - **Isso não é o teste no Chrome com mídia emulada pedido no brief**, que fica para a medição externa.

## O que foi reaproveitado e o que mudou

- Reaproveitado: todo o texto, as seções, as cores, as fontes e o CSS do `index.html`/`styles.css` da raiz, inline. Não há afirmação, número ou recurso novo.
- O `main.js` original não veio anexado, então escrevi um novo: menu mobile, revelar ao rolar e simulador de preço com a mesma tabela da página (1–20 usuários: R$ 1.800; 21–60: 1.800 + 60 por usuário acima de 20; acima de 60: sob consulta). O texto de saída do simulador é meu.
- `.reveal` só esconde o conteúdo quando há JS (classe `js` no `<html>`). Sem JS, nada fica invisível.
- O `<head>` original foi mantido (inclusive Open Graph/Twitter). Acrescentei só `noindex`, o preload da luz e o CSS inline.

## Ajustes dentro da sessão

1. Recorte da balança: troca do flood fill pela rampa global (os triângulos entre as correntes).
2. Parallax: troca de um fator proporcional pelo progresso limitado (±40/±70 px). Em seções altas no mobile, o fator gerava deslocamentos de ~200 px.
3. Geometria em faixa no mobile, para não ampliar 6×. Balança menor no desktop (420 → 300 px), fora da área dos cards.
