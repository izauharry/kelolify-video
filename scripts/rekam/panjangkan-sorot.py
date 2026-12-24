"""Sorot yang tampil terlalu singkat (< 0,8 dtk) dimulai lebih awal, selama isinya sudah diam di tempat itu (sesudah rapikan-kotak.py).
Pakai: python3 scripts/rekam/panjangkan-sorot.py <id-episode>. Hanya mengubah public/rekaman/<id>.json. Aman diulang.
Yang masih singkat dicetak SISA: rekam ulang babnya atau gabungkan dua kotaknya."""
import json, subprocess, sys
import numpy as np
FPS, L, T, CUKUP = 20, 195, 422, 0.8
f = f'public/rekaman/{sys.argv[1]}'
d = json.load(open(f + '.json')); kt = d['ketukan']; 
if d.get('bingkai') == 'laptop': L, T = 560, 320  # A06: layar mendatar
s = L / d['lebar']
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f + '.mp4', '-vf', f'fps={FPS},scale={L}:{T},format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout, np.uint8).reshape(-1, T, L)
def mulai(i):
    k, p = kt[i], kt[i - 1] if i else None
    return max(k.get('tampilSejak', -1), p['t'] + .47 if p and not p.get('sorot') else -1, k['t'] - 1)
def habis(i):
    k = kt[i]; h = min(k.get('tampilSampai', 9e9), k['t'] + k.get('lama', 2) + .4)
    return min(h, mulai(i + 1)) if i + 1 < len(kt) and kt[i + 1].get('sorot') else h
for putaran in range(3):
    for i, k in enumerate(kt):
        if not k.get('sorot') or habis(i) - mulai(i) >= CUKUP: continue
        x, y, w, h = (max(0, int(k[c] * s)) for c in 'xywh')
        isi = lambda t: v[min(len(v) - 1, round(t * FPS)), y:y + h, x:x + w].astype(int)
        tj = habis(i) - CUKUP; acuan = isi(min(k['t'], habis(i) - .1)); a = min(k['t'], habis(i) - .1)
        batas = max(tj, (mulai(i - 1) + CUKUP if kt[i - 1].get('sorot') else kt[i - 1]['t'] + .47) if i else 0)
        while a - .05 >= batas and np.abs(isi(a - .05) - acuan).mean() <= 4: a -= .05
        if a < mulai(i) - .01:
            if a + .3 < k['t']: k['t'] = round(a + .3, 3)
            k['tampilSejak'] = round(a, 3)
for i, k in enumerate(kt):
    if k.get('sorot') and habis(i) - mulai(i) < CUKUP - .06: print('SISA', k['label'], 't', k['t'], 'tampil', round(habis(i) - mulai(i), 2), 'dari', round(mulai(i), 2))
json.dump(d, open(f + '.json', 'w'), ensure_ascii=False, indent=2)
