"""Kotak sorot hilang sebelum isinya berganti atau halamannya bergeser (SOP 5ac, ep13).

Pakai: python3 scripts/rekam/tampil-sampai.py <id-episode>
Mengukur piksel rekaman lalu mengisi `tampilSampai` pada sorot di public/rekaman/<id>.json. Aman dijalankan berulang.
"""
import json, subprocess, sys
import numpy as np

FPS, L, T = 20, 195, 422
TRANSISI = 0.4  # PRESET_GERAK.transisi
f = f'public/rekaman/{sys.argv[1]}'
d = json.load(open(f + '.json')); kt = d['ketukan']
if d.get('bingkai') == 'laptop': L, T = 560, 320  # A06
s = L / d['lebar']
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f + '.mp4', '-vf', f'fps={FPS},scale={L}:{T},format=gray', '-f', 'rawvideo', '-'],
                                 capture_output=True, check=True).stdout, np.uint8).reshape(-1, T, L)
for i, k in enumerate(kt):
    k.pop('tampilSampai', None)
    if not k.get('sorot'): continue
    x, y, w, h = (max(0, int(k[c] * s)) for c in 'xywh'); n = kt[i + 1] if i + 1 < len(kt) else None
    isi = lambda t: v[min(len(v) - 1, round(t * FPS)), y:y + h, x:x + w].astype(int)
    acuan, t, akhir = isi(k['t'] + .05), k['t'] + .1, k['t'] + k.get('lama', 2) + TRANSISI
    while t < akhir and np.abs(isi(t) - acuan).mean() <= 4: t += 1 / FPS
    batas = t - .05 if t < akhir else None
    # Dua sorot berdekatan dan berjauhan letaknya: kamera berangkat 0,75 dtk sebelum sorot berikutnya, kotak lama jangan terseret ke bawah subtitle.
    if n and n['t'] - k['t'] < 1.2 and abs(n['y'] - k['y']) > 200: batas = min(batas or 9e9, n['t'] - .65)
    if batas: k['tampilSampai'] = round(batas, 3); print(k['t'], k['label'], k['tampilSampai'])
json.dump(d, open(f + '.json', 'w'), ensure_ascii=False, indent=2)
