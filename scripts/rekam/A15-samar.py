#!/usr/bin/env python3
"""Tambahan untuk A15 sesudah samarkan-data.py (SOP 5ah): tulisan yang luput atau bertumpuk karena tidak bergerak seperti isi halaman.

  python3 scripts/rekam/A15-samar.py <reel asli> <reel baru> <folder tsv OCR reel asli>

1. Email di kepala jendela Perizinan Admin (langkah 5-10): kepalanya melekat, jadi pelacak gulir melewatkannya. Ditutup di tempat tetap.
2. Nomor WhatsApp yang sedang diketik (langkah 4): empat angka awal, sisanya titik per huruf.
3. Email di Edit Akun waktu halaman digulir (langkah 12): dicari per bingkai, supaya titiknya satu baris.
"""
import glob, importlib, os, sys
from concurrent.futures import ProcessPoolExecutor
import cv2, numpy as np
from PIL import Image

ASLI, BARU, OCR = sys.argv[1:4]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.argv = ['x', '--dari', ASLI, '--ke', BARU, '--ocr', OCR]
T = importlib.import_module('samarkan-data')
buka = lambda f: np.array(Image.open(f).convert('RGB'))
simpan = lambda g, f: Image.fromarray(g).save(f'{BARU}/{f}', compress_level=1)


def tinta(g, x0, y0, x1, y1):
    p = g[y0:y1, x0:x1].reshape(-1, 3).astype(int); s = np.abs(p - T.latar(g, x0, y0, x1, y1)).max(1); return p[s >= .8 * s.max()].mean(0)


def kepala(f):
    R = (193, 107, 747, 139); c = buka(f'{ASLI}/05/003.png'); a = buka(f'{ASLI}/{f}')
    if np.abs(a[100:146, 185:755].astype(int) - c[100:146, 185:755]).mean() > 4: return 0
    b = buka(f'{BARU}/{f}'); b[96:150, 185:760] = a[96:150, 185:760]; T.titik(b, T.huruf(c, *R)[1][0] - 2, 102, 750, 144, tinta(a, *R)); simpan(b, f); return 1


def ketik(f):
    a = buka(f'{ASLI}/{f}'); k = T.huruf(a, 124, 735, 900, 777)
    if len(k) < 5: return 0
    b = buka(f'{BARU}/{f}'); b[730:782, 120:900] = a[730:782, 120:900]; T.titik(b, k[4][0] - 2, 735, k[-1][1] + 3, 777, tinta(a, k[0][0], 740, k[-1][1], 772)); simpan(b, f); return 1


def email_edit():
    a = buka(f'{ASLI}/12/004.png'); e = next(l.rstrip('\n').split('\t') for l in open(f'{OCR}/12_004.tsv') if '@tokocontoh' in l)
    x0, y0, w, h = map(int, e[6:10]); x1, y1 = x0 + w, y0 + h; X0 = T.huruf(a, x0, y0, x1, y1)[1][0]; warna = tinta(a, x0, y0, x1, y1); n = 0
    pot = cv2.cvtColor(a[y0 - 14:y1 + 26, x0 - 20:x1 + 20], cv2.COLOR_RGB2GRAY)
    for p in sorted(glob.glob(f'{ASLI}/12/*.png')):
        g = buka(p); abu = cv2.cvtColor(g, cv2.COLOR_RGB2GRAY)[:, x0 - 20:x1 + 20]
        for c0 in (0, 14 + h // 2):  # utuh, lalu separuh bawah (terpotong kepala halaman)
            m = cv2.matchTemplate(abu, pot[c0:], cv2.TM_CCOEFF_NORMED)
            if m.max() > .93: break
        else: continue
        y = int(m[:, 0].argmax()) - c0 + 14; beda = [np.abs(g[r, 60:400].astype(int) - a[r, 60:400]).mean() > 1.5 for r in range(200, 330)]; batas = 200 + beda.index(True) if any(beda) else 291
        f = '12/' + os.path.basename(p); b = buka(f'{BARU}/{f}'); ya, yb = max(y - 6, batas), y + h + 6; b[ya:yb, x0 - 6:x1 + 8] = g[ya:yb, x0 - 6:x1 + 8]
        T.titik(b, X0 - 2, y - 5, x1 + 3, y + h + 5, warna, set(range(ya, yb))); simpan(b, f); n += 1
    return n


if __name__ == '__main__':
    F = [f'{d}/{os.path.basename(p)}' for d in ('05', '06', '07', '08', '09', '10') for p in sorted(glob.glob(f'{ASLI}/{d}/*.png'))]
    with ProcessPoolExecutor(4) as P: print(sum(P.map(kepala, F, chunksize=16)), 'kepala jendela')
    print(sum(ketik(f'04/{os.path.basename(p)}') for p in sorted(glob.glob(f'{ASLI}/04/006-*.png'))), 'bingkai mengetik'); print(email_edit(), 'bingkai Edit Akun')
