"""Salin aset merek Kelolify dari checkout repo Kelolify ke repo video ini.

    python3 scripts/salin-brand.py /path/ke/kelolify

Butuh Pillow + numpy. Jalankan ulang hanya bila logo atau font di repo Kelolify
berganti. Hasilnya di-commit, jadi render tidak butuh repo Kelolify.

Sumber (repo Kelolify, hanya dibaca):
- public/platform-logo-src.png  -> logo asli pemilik (lambang K + wordmark)
- src/fonts/Archivo-latin-standard-variable.woff2 + OFL-Archivo.txt
Bidang lambang K diukur di scripts/gen-platform-og.mjs repo Kelolify
(x 388-918, y 198-783); wordmark ada di y 837-1078.
"""
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image

NAVY = (0x27, 0x22, 0x8F)
WHITE = (0xFF, 0xFF, 0xFF)

src = Path(sys.argv[1] if len(sys.argv) > 1 else "../kelolify")
out = Path(__file__).resolve().parent.parent / "public"
logo = src / "public" / "platform-logo-src.png"
if not logo.exists():
    sys.exit(f"Logo tidak ditemukan: {logo}")

(out / "brand").mkdir(parents=True, exist_ok=True)
(out / "font").mkdir(parents=True, exist_ok=True)
shutil.copy(logo, out / "brand" / "logo-kelolify.png")
for name in ("Archivo-latin-standard-variable.woff2", "OFL-Archivo.txt"):
    shutil.copy(src / "src" / "fonts" / name, out / "font" / name)

im = Image.open(logo).convert("RGB")
# Luminansi tinta logo (diukur dari piksel tergelap) supaya bidang penuh = alfa 255.
arr = np.asarray(im).astype(float)
ink = np.percentile(arr.mean(axis=2), 1)


def tinta(box, warna, nama):
    a = np.asarray(im.crop(box)).astype(float)
    lum = a.mean(axis=2)
    alpha = np.clip((255 - lum) / (255 - ink), 0, 1) * 255
    h, w = lum.shape
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = warna
    rgba[..., 3] = alpha.astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(out / "brand" / nama)


LAMBANG = (388, 198, 919, 784)
WORDMARK = (180, 830, 1080, 1090)
tinta(LAMBANG, NAVY, "lambang-k.png")
tinta(LAMBANG, WHITE, "lambang-k-putih.png")
tinta(WORDMARK, NAVY, "wordmark.png")
tinta(WORDMARK, WHITE, "wordmark-putih.png")
print(f"Aset merek disalin ke {out} (tinta logo lum {ink:.0f})")
