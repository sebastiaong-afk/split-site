Nota: as mesmas descrições abaixo foram enviadas ao Gemini (Nano Banana 3), com o prefixo "Generate an image (aspect ratio X): ". O Gemini devolveu PNG com alfa real no teste de transparência e 3 imagens no teste de camadas.

O texto a partir daqui é a cópia integral de `experimentos/versao-b-grok-build/PROMPTS.md` da branch `teste/versao-b-grok-build`.

# Prompts exatos — Versão B

Estes são os textos enviados, sem paráfrase, à geração de imagem desta sessão (ferramenta GenerateImage do Grok Build). O parâmetro `aspect_ratio` ia junto. O nome pedido terminava em `.png`; o arquivo gravado pelo gerador foi JPEG, com o mesmo nome-base.

O que cada arquivo continha (alfa, camadas, tamanhos) está em `RELATORIO.md`.

## 1. Teste de fundo transparente

- Arquivo pedido: `teste-transparencia.png`
- Aspecto: `1:1`
- Prompt:

```
A single antique brass balance scale of justice, centered and fully visible, isolated object only, PNG with a real transparent background and alpha channel, no backdrop, no checkerboard pattern, no drop shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos, sober even studio light
```

## 2. Teste de separação em camadas

- Arquivo pedido: `teste-camadas.png`
- Aspecto: `16:9`
- Prompt:

```
Split the picture into separate layers for a depth effect and output each layer as its own PNG file with a real alpha channel: a paper texture background layer, a brass balance scale object layer on transparency, and no text layer. No text, no numbers, no letters, no people, no faces, no logos.
```

## 3. Textura de papel (camada distante)

- Arquivo pedido: `papel.png`
- Aspecto: `16:9`
- Prompt:

```
Abstract close-up of handmade cotton paper fibers filling the frame, ivory and pale sage green, soft even light, fine tactile texture, no objects, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 4. Geometria (camada intermediária)

- Arquivo pedido: `geometria.png`
- Aspecto: `16:9`
- Prompt:

```
Minimal abstract geometry with a few thin antique-gold lines and empty rectangular outlines like blank document edges, lots of negative space, on a perfectly flat uniform background hex #F6F9F8, no gradient, no vignette, no shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 5. Luz (camada distante do hero)

- Arquivo pedido: `luz.png`
- Aspecto: `16:9`
- Prompt:

```
Soft abstract wash of blurred light, deep forest green fading into a warm gold glow along one edge, smooth gradients only, no hard shapes, no objects, no text, no numbers, no letters, no watermark, no people, no faces, no logos
```

## 6. Balança (camada próxima)

- Arquivo pedido: `balanca.png`
- Aspecto: `1:1`
- Prompt:

```
A single simple brass balance scale of justice, centered, fully visible, on a perfectly flat uniform background hex #F6F9F8, no gradient, no vignette, no floor shadow, no text, no numbers, no letters, no watermark, no people, no faces, no logos, sober studio light
```
