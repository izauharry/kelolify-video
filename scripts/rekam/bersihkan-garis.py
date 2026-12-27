"""Langkah terakhir sesudah rapikan-kotak.py dan panjangkan-sorot.py: garis kuning kotak sorot digambar TEPAT DI LUAR kotaknya
(±4,6 px rekaman beserta bayangannya), jadi di baris yang rapat ia menimpa tulisan sebelah walau tepinya sendiri bersih (A03).
Diukur di ukuran asli rekaman; tepi yang garisnya menyentuh atau menempel ke tulisan (sela < 1,5 px) digeser paling jauh 4 px ke
tempat terdekat yang selanya 2 px, kalau tidak ada 1,2 px, kalau tidak ada asal tidak menimpa.
Pakai: python3 scripts/rekam/bersihkan-garis.py <id-episode>. Hanya mengubah public/rekaman/<id>.json. Aman diulang.
Yang tercetak SISA tidak punya tempat bersih: pilih elemen yang lebih besar (kartunya, bukan satu katanya)."""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np

F = f'public/rekaman/{sys.argv[1]}'
GARIS, JAUH, KOTOR, BERSIH = 4.6, 4, 3, 2
DALAM = .6   # sela ke tulisan milik kotaknya sendiri
d = json.load(open(F + '.json')); L, T = d['lebar'], d['tinggi']
W, H = (int(n) for n in subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', F + '.mp4'], capture_output=True, text=True, check=True).stdout.strip().split(',')[:2])
s = W / L

def bingkai(k):
    t = max(0, k['t'] + (.15 if k.get('sorot') else -.12))
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', F + '.mp4', '-frames:v', '1', '-vf', 'format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.uint8).reshape(H, W).astype(int)

def tulisan(g, k, sisi, ke_dalam, sela):
    """Berapa kali terang-gelap berganti di sepanjang garis `sisi` (beserta sela di luarnya) kalau tepinya digeser `ke_dalam` px."""
    luar, dalam = GARIS + sela, DALAM if sela else 0
    px = lambda v, m: int(max(0, min(m, round(v * s))))
    x0, x1, y0, y1 = k['x'], k['x'] + k['w'], k['y'], k['y'] + k['h']
    if sisi == 'atas': p = g[px(y0 + ke_dalam - luar, H):px(y0 + ke_dalam + dalam, H), px(x0, W):px(x1, W)]
    elif sisi == 'bawah': p = g[px(y1 - ke_dalam - dalam, H):px(y1 - ke_dalam + luar, H), px(x0, W):px(x1, W)]
    elif sisi == 'kiri': p = g[px(y0, H):px(y1, H), px(x0 + ke_dalam - luar, W):px(x0 + ke_dalam + dalam, W)].T
    else: p = g[px(y0, H):px(y1, H), px(x1 - ke_dalam - dalam, W):px(x1 - ke_dalam + luar, W)].T
    return int((np.abs(np.diff(p, axis=1)) > 35).sum(axis=1).max()) if p.size else 0

with ThreadPoolExecutor(4) as p: gambar = list(p.map(bingkai, d['ketukan']))
geseran = sorted((o / 2 for o in range(-JAUH * 2, JAUH * 2 + 1)), key=lambda o: (abs(o), -o))
for k, g in zip(d['ketukan'], gambar):
    for sisi in ('atas', 'bawah', 'kiri', 'kanan'):
        if k.get('rapat') and sisi in ('kiri', 'kanan'): continue
        if sisi == 'kiri' and k['x'] <= 1 or sisi == 'kanan' and k['x'] + k['w'] >= L - 1: continue
        n = tulisan(g, k, sisi, 0, 1.5)
        if n < KOTOR: continue
        o = next((o for sela in (2, 1.2, 0) for o in geseran if tulisan(g, k, sisi, o, sela) <= BERSIH), None)
        if o is None: print('SISA', k['t'], k['label'], sisi, n); continue
        if o == 0: continue
        print(k['t'], k['label'], sisi, n, 'ke dalam' if o > 0 else 'ke luar', abs(o))
        if sisi in ('atas', 'kiri'): k['y' if sisi == 'atas' else 'x'] = round(k['y' if sisi == 'atas' else 'x'] + o, 2)
        k['h' if sisi in ('atas', 'bawah') else 'w'] = round(k['h' if sisi in ('atas', 'bawah') else 'w'] - o, 2)
json.dump(d, open(F + '.json', 'w'), indent=1, ensure_ascii=False)
