#!/usr/bin/env python3
"""Adegan kamera Scan Packing A32: foto barang (aset/A21/dus.jpg, dibuat ElevenLabs) + label asli buatan aplikasi (label-<warna>.png dari `siapLabel`)."""
import os
from PIL import Image, ImageFilter, ImageChops
H = os.path.dirname(os.path.abspath(__file__)); A = f'{H}/aset/A32'; D = Image.open(f'{H}/aset/A21/dus.jpg').convert('RGB')
def potong(cx): return D.crop((cx - 270, 460, cx + 270, 1180)).resize((1080, 1440), Image.LANCZOS)
def navy(im):
    """Hitam jadi navy: kainnya diberi warna biru, kilau plastiknya tetap."""
    s = im.convert('HSV').split()[1].filter(ImageFilter.GaussianBlur(3)); m = s.point(lambda v: 255 if v < 45 else max(0, 255 - (v - 45) * 12)); gelap = im.convert('L').filter(ImageFilter.GaussianBlur(25)).point(lambda v: 255 if v < 120 else max(0, 255 - (v - 120) * 6))
    r, g, b = im.split(); biru = Image.merge('RGB', (r.point(lambda v: min(255, int(v * 1.0 + 10))), g.point(lambda v: min(255, int(v * 1.08 + 20))), b.point(lambda v: min(255, int(v * 1.2 + 62))))); return Image.composite(biru, im, ImageChops.multiply(m, gelap))
def simpan(n, im, label=None):
    if label and os.path.exists(f := f'{A}/label-{label}.png'):
        l = Image.open(f).convert('RGB'); l = l.resize((500, round(l.height * 500 / l.width)), Image.LANCZOS); t = Image.new('RGB', (l.width + 28, l.height + 28), 'white'); t.paste(l, (14, 14))
        b = Image.new('L', im.size, 0); x, y = (1080 - t.width) // 2, (1440 - t.height) // 2; b.paste(110, (x + 6, y + 12, x + t.width + 6, y + t.height + 12)); b = b.filter(ImageFilter.GaussianBlur(14))
        im = Image.composite(Image.new('RGB', im.size, 'black'), im, b); im.paste(t, (x, y))
    im.save(f'{A}/kam-{n}.jpg', quality=90)
def mocca(im):
    """Dusty jadi cokelat susu."""
    r, g, b = im.split(); return Image.merge('RGB', (r.point(lambda v: int(v * .86)), g.point(lambda v: int(v * .84)), b.point(lambda v: int(v * .70))))
simpan('meja', D.crop((0, 300, 225, 600)).resize((1080, 1440), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)))
simpan('black', potong(1715), 'black'); simpan('black2', potong(1715).transpose(Image.FLIP_LEFT_RIGHT), 'black'); simpan('mocca', mocca(potong(1300)), 'mocca'); simpan('navy', navy(potong(1715)), 'navy')
