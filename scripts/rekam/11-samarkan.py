#!/usr/bin/env python3
"""Menyamarkan nomor HP dan alamat contoh di bagian lama ep11 (SOP 5ah). Rekaman itu video utuh, jadi tiap bingkai dicocokkan dengan tulisan acuan lalu ditimpa.
  python3 scripts/rekam/11-samarkan.py <masuk.mp4> <keluar.mp4>"""
import subprocess, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1200, 1080, 30; MASUK, KELUAR = sys.argv[1:3]
HP = '0899•••••••'
# (detik acuan, dari, sampai, kotak acuan, tulisan pengganti)
D = [(32.5, 31.9, 34.8, (350, 163, 556, 194), HP), (191, 187.7, 209.4, (627, 525, 826, 557), HP), (191, 187.7, 209.4, (627, 577, 1022, 609), 'Jl. ••••••••'), (191, 187.7, 209.4, (627, 613, 936, 647), 'Kota Bandung'),
     (191, 187.7, 209.4, (627, 650, 862, 681), 'Jawa Barat'), (208, 204.9, 209.4, (633, 244, 830, 276), HP), (208, 204.9, 209.4, (163, 389, 704, 421), 'Jawa Barat, Kota Bandung'), (208, 204.9, 209.4, (163, 531, 398, 562), 'Jl. ••••••••'),
     (216, 211.8, 218.1, (183, 555, 427, 587), 'Jl. ••••••••'), (216, 211.8, 218.1, (183, 590, 650, 622), 'Kota Bandung, Jawa Barat'), (216, 211.8, 218.1, (183, 623, 594, 654), '(+62)899••••••• Toko Contoh')]


def baca(t):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', MASUK, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.uint8).reshape(H, W, 3)


def siapkan(t, a, b, k, teks):
    x0, y0, x1, y1 = k; g = baca(t)[y0:y1, x0:x1].astype(int); latar = np.median(g[:3], axis=0) if t < 40 else np.broadcast_to(np.median(g.reshape(-1, 3), axis=0), (x1 - x0, 3))
    beda = abs(g - latar[None]).sum(2); tinta = g[beda > beda.max() * .85].mean(0); baris = np.where((beda > beda.max() * .5).any(1))[0]
    dasar = baris[0]; f = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Regular.otf', 27 if t > 40 else 25)
    topeng = Image.new('L', (x1 - x0, y1 - y0)); ImageDraw.Draw(topeng).text((np.where((beda > beda.max() * .5).any(0))[0][0], dasar), teks, 255, font=f, anchor='lt' if teks[0] != '(' else 'lt')
    m = np.asarray(topeng)[..., None] / 255.; jadi = (latar[None] * (1 - m) + tinta * m).round().astype(np.uint8)
    abu = cv2.cvtColor(g.astype(np.uint8), cv2.COLOR_RGB2GRAY); petak = []
    for x in range(0, x1 - x0 - 50, 60):
        p = abu[:, x:x + 64]
        if p.std() > 12: petak.append((x, p))
    return dict(a=a, b=b, k=k, jadi=jadi, petak=petak)


def timpa(im, s, lalu):
    """Cari letak tulisan (boleh terpotong tepi), lalu timpa. Kembali: geseran atau None."""
    x0, y0, x1, y1 = s['k']; abu = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY); ada = None
    for x, p in s['petak']:
        X, Y = x0 + x, y0
        if lalu is not None: X += lalu[0]; Y += lalu[1]
        if 0 <= X <= W - p.shape[1] and 0 <= Y <= H - p.shape[0] and cv2.matchTemplate(abu[Y:Y + p.shape[0], X:X + p.shape[1]], p, cv2.TM_CCOEFF_NORMED)[0, 0] > .9: ada = lalu or (0, 0); break
    if ada is None:
        for x, p in s['petak'][:6]:
            r = cv2.matchTemplate(abu, p, cv2.TM_CCOEFF_NORMED); _, v, _, (X, Y) = cv2.minMaxLoc(r)
            if v > .86: ada = (X - x0 - x, Y - y0); break
    if ada is None: return None
    X, Y = x0 + ada[0], y0 + ada[1]; a, b, c, d = max(0, X), max(0, Y), min(W, X + x1 - x0), min(H, Y + y1 - y0)
    if a < c and b < d: im[b:d, a:c] = s['jadi'][b - Y:d - Y, a - X:c - X]
    return ada


S = [siapkan(*x) for x in D]; lalu = [None] * len(S); hitung = [[] for _ in S]
m = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', MASUK, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-g', '15', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', KELUAR], stdin=subprocess.PIPE)
n = 0
while len(b := m.stdout.read(W * H * 3)) == W * H * 3:
    t = n / FPS
    if any(s['a'] <= t <= s['b'] for s in S):
        im = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
        for i, s in enumerate(S):
            if s['a'] <= t <= s['b']:
                lalu[i] = timpa(im, s, lalu[i])
                if lalu[i]: hitung[i].append(t)
        b = im.tobytes()
    e.stdin.write(b); n += 1
e.stdin.close(); e.wait(); print(n, 'bingkai')
for s, h in zip(D, hitung): print(s[4], f'{len(h)} bingkai', f'{h[0]:.2f}-{h[-1]:.2f}' if h else 'TIDAK KETEMU')
