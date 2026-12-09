# Prompts exatos — Versão C

Os mesmos textos da versão B, enviados ao Gemini (modelo exibido "Nano Banana 3") em 09/12/2026. Cada um foi prefixado por "Generate an image (aspect ratio X): ", como o pedido desta versão registra. Nenhuma imagem nova foi gerada nesta sessão de código.

O que cada arquivo continha (alfa, camadas, tamanhos) está em `RELATORIO.md`.

## 1. Teste de fundo transparente

- Arquivo pedido: `teste-transparencia.png`
- Aspecto: `1:1`
- Prompt:

```
Generate an image (aspect ratio 1:1): A single antique brass balance scale of justice, centered and fully visible, isolated object only, PNG with a real transparent background and alpha channel, no backdrop, no checkerboard pattern, no drop shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos, sober even studio light
```

## 2. Teste de separação em camadas

- Arquivo pedido: `teste-camadas.png`
- Aspecto: `16:9`
- O pedido devolveu três arquivos: `teste-camadas-1.jpeg`, `teste-camadas-2.png`, `teste-camadas-3.png`.
- Prompt:

```
Generate an image (aspect ratio 16:9): Split the picture into separate layers for a depth effect and output each layer as its own PNG file with a real alpha channel: a paper texture background layer, a brass balance scale object layer on transparency, and no text layer. No text, no numbers, no letters, no people, no faces, no logos.
```

## 3. Textura de papel (camada distante)

- Arquivo pedido: `papel.png`
- Arquivo recebido: `papel.jpeg`
- Aspecto: `16:9`
- Prompt:

```
Generate an image (aspect ratio 16:9): Abstract close-up of handmade cotton paper fibers filling the frame, ivory and pale sage green, soft even light, fine tactile texture, no objects, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 4. Geometria (camada intermediária)

- Arquivo pedido: `geometria.png`
- Arquivo recebido: `geometria.jpeg`
- Aspecto: `16:9`
- Prompt:

```
Generate an image (aspect ratio 16:9): Minimal abstract geometry with a few thin antique-gold lines and empty rectangular outlines like blank document edges, lots of negative space, on a perfectly flat uniform background hex #F6F9F8, no gradient, no vignette, no shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 5. Luz (camada distante do hero)

- Arquivo pedido: `luz.png`
- Arquivo recebido: `luz.jpeg`
- Aspecto: `16:9`
- Prompt:

```
Generate an image (aspect ratio 16:9): Soft abstract wash of blurred light, deep forest green fading into a warm gold glow along one edge, smooth gradients only, no hard shapes, no objects, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 6. Balança (camada próxima)

- Arquivo pedido: `balanca.png`
- Arquivo recebido: `balanca.jpeg`
- Aspecto: `1:1`
- Prompt:

```
Generate an image (aspect ratio 1:1): A single simple brass balance scale of justice, centered, fully visible, on a perfectly flat uniform background hex #F6F9F8, no gradient, no vignette, no floor shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos, sober studio light
```
