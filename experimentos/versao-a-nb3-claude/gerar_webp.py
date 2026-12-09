"""Gera os WebP da versão A a partir dos originais em img/testes/.

Uso (na pasta experimentos/versao-a-nb3-claude/):
    python3 gerar_webp.py
Requer Pillow (com suporte a WebP) e numpy. Não gera imagem nova:
só redimensiona, recorta fundo (alfa) e comprime os arquivos fornecidos.
"""
from pathlib import Path

import numpy as np
from PIL import Image

BASE = Path(__file__).resolve().parent
ORIG = BASE / "img" / "testes"
OUT = BASE / "img"


def salvar(im, nome, q):
    caminho = OUT / nome
    im.save(caminho, "WEBP", quality=q, method=6)
    print(f"{nome:26s} {im.mode:5s} {im.size[0]}x{im.size[1]:<5d} {caminho.stat().st_size:>7d} bytes")


def redim(im, largura):
    if im.width <= largura:
        return im.copy()
    altura = round(im.height * largura / im.width)
    return im.resize((largura, altura), Image.LANCZOS)


# 1) LUZ (hero): desfoque puro; pode ser bem pequeno, o CSS amplia.
luz = Image.open(ORIG / "luz.jpeg").convert("RGB")
salvar(redim(luz, 640), "luz-640.webp", 60)

# 2) PAPEL (camada mais distante): textura, duas larguras.
papel = Image.open(ORIG / "papel.jpeg").convert("RGB")
salvar(redim(papel, 768), "papel-768.webp", 50)
salvar(redim(papel, 1344), "papel-1344.webp", 50)

# 3) GEOMETRIA: linhas douradas sobre fundo quase branco (JPEG, sem alfa).
#    O alfa é derivado do canal azul (fundo ~247, dourado ~60-90) e a cor
#    vira um dourado único, para não sobrar franja clara.
geo = np.asarray(Image.open(ORIG / "geometria.jpeg").convert("RGB")).astype(np.float32)
azul = geo[..., 2]
alfa = np.clip((232.0 - azul) / (232.0 - 80.0), 0, 1)
alfa[alfa < 0.06] = 0  # ruído do JPEG no fundo
rgba = np.zeros(geo.shape[:2] + (4,), np.uint8)
rgba[..., 0], rgba[..., 1], rgba[..., 2] = 200, 162, 74  # --gold do site (#C8A24A)
rgba[..., 3] = (alfa * 255).round().astype(np.uint8)
geo_im = Image.fromarray(rgba, "RGBA")
salvar(redim(geo_im, 768), "geometria-768.webp", 80)
salvar(geo_im, "geometria-1344.webp", 80)

# 4) BALANÇA: balanca.jpeg veio sem alfa (fundo quase branco ~243,248,245).
#    Recorte: alfa em rampa pela distância de cor até o fundo (máx. por canal):
#    até 10 = transparente, a partir de 34 = opaco. Vale para a imagem toda,
#    inclusive os "triângulos" de fundo fechados entre as correntes (um flood
#    fill a partir das bordas não os alcança). O latão nunca chega perto do
#    branco do fundo (canal azul bem mais baixo), então não perde opacidade.
#    A cor da borda é "descontaminada" do branco, para não fazer halo no verde.
bal = Image.open(ORIG / "balanca.jpeg").convert("RGB")
arr = np.asarray(bal).astype(np.float32)
fundo = np.median(np.concatenate([arr[:8].reshape(-1, 3), arr[-8:].reshape(-1, 3),
                                  arr[:, :8].reshape(-1, 3), arr[:, -8:].reshape(-1, 3)]), axis=0)
dist = np.abs(arr - fundo).max(axis=2)
a = np.clip((dist - 10.0) / (34.0 - 10.0), 0, 1)
a_seg = np.maximum(a, 1e-3)[..., None]
cor = np.clip((arr - (1 - a[..., None]) * fundo) / a_seg, 0, 255)
rgba = np.dstack([cor, a * 255]).round().astype(np.uint8)
bal_im = Image.fromarray(rgba, "RGBA")
caixa = bal_im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
m = 12
caixa = (max(caixa[0] - m, 0), max(caixa[1] - m, 0),
         min(caixa[2] + m, bal.width), min(caixa[3] + m, bal.height))
bal_im = bal_im.crop(caixa)
salvar(redim(bal_im, 360), "balanca-360.webp", 78)
salvar(redim(bal_im, 720), "balanca-720.webp", 78)
