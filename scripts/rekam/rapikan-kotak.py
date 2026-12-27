"""Sesudah --gabung: geser garis atas/bawah kotak sorot ke celah kosong terdekat supaya tidak memotong tulisan sebelahnya
(cek-sop 5j(b)), lalu jalankan tampil-sampai.py. Hanya mengubah public/rekaman/<id>.json, bukan videonya. Aman diulang.
Pakai: python3 scripts/rekam/rapikan-kotak.py <id-episode>   (versi umum dari A01-rapikan-kotak.py)"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
F = f'public/rekaman/{sys.argv[1]}'
d = json.load(open(F + '.json')); L, T = d['lebar'], d['tinggi']

def bingkai(k):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(max(0, round(k['t'] + (.15 if k.get('sorot') else -.1), 3))), '-i', F + '.mp4', '-frames:v', '1', '-vf', f'scale={L}:{T},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout, np.uint8).reshape(T, L).astype(int)

with ThreadPoolExecutor(4) as p: gambar = list(p.map(bingkai, d['ketukan']))
for k, g in zip(d['ketukan'], gambar):
    x0, x1 = max(0, round(k['x'])), min(L, round(k['x'] + k['w']))
    ganti = lambda a, b: max([int((np.abs(np.diff(g[y, x0:x1])) > 25).sum()) for y in range(max(0, round(a)), min(T, round(b)))] or [0])
    atas, bawah = k['y'], k['y'] + k['h']
    def cari(tepi, dari, sampai):
        if ganti(tepi + dari, tepi + sampai) < 8: return tepi
        for o in sorted(range(-9, 10), key=lambda o: (abs(o), o)):
            if ganti(tepi + o + dari - .5, tepi + o + sampai + .5) < 8: return tepi + o
        for o in sorted(range(-9, 10), key=lambda o: (abs(o), o)):
            if ganti(tepi + o + dari, tepi + o + sampai) < 8: return tepi + o
        print('  TIDAK KETEMU', k['label'], k['t']); return tepi
    a, b = cari(atas, -3.5, -.5), cari(bawah, .5, 3.5)
    if (a, b) != (atas, bawah): print(k['t'], k['label'], 'atas', round(a - atas), 'bawah', round(b - bawah)); k['y'], k['h'] = a, b - a
# Tepi kiri/kanan sorot pendek di tengah tulisan (potongan nomor, mis. "0001" di INV2612270001): geser ke sela huruf terdekat, dengan ukuran cek-sop yang sama.
def skor(g, x, y, h):
    ys = np.clip(np.floor(np.linspace(y, y + h, max(2, round(h))) + .5).astype(int), 0, T - 1)
    def n(q):
        c = int((np.abs(np.diff(g[ys, min(L - 1, max(0, int(q + .5)))].astype(int))) > 40).sum())
        return 0 if len(ys) < 40 and c < 2 else c / len(ys)
    return min(n(x - 3), n(x), n(x + 3)), n(x)
for k, g in zip(d['ketukan'], gambar):
    if not k.get('sorot') or k.get('rapat'): continue
    for sisi in ('kiri', 'kanan'):
        x = k['x'] + (k['w'] if sisi == 'kanan' else 0)
        if x <= 1 or x >= L - 1 or skor(g, x, k['y'], k['h'])[0] <= .02: continue
        baik = [o / 2 for o in range(-10, 11) if skor(g, x + o / 2, k['y'], k['h'])[1] <= .02]
        if not baik: print('  TIDAK KETEMU', sisi, k['label'], k['t']); continue
        o = min(baik, key=abs); print(k['t'], k['label'], sisi, o)
        if sisi == 'kiri': k['x'] += o; k['w'] -= o
        else: k['w'] += o
json.dump(d, open(F + '.json', 'w'), indent=1, ensure_ascii=False)
subprocess.run(['python3', 'scripts/rekam/tampil-sampai.py', sys.argv[1]], check=True)
