#!/usr/bin/env python3
"""Memotong kata yang melanggar SOP dari suara A33 yang sudah jadi (sekali jalan): "levelnya Reseller", "Reseller", "ternyata".
Suara dipotong di sela kata, lalu waktu kalimat dan kata sesudahnya dimajukan. Aslinya di <folder suara>/lama-*.mp3."""
import json, subprocess, os
I = 'A33-produk-cepat-harga-menyusul'; F = f'naskah/tutorial/{I}.json'; W = 'scripts/rekam/A33-waktu-kata.json'
n = json.load(open(F)); w = json.load(open(W))
POTONG = {29: (1.27, 2.70, 2, 4, 'levelnya Reseller, '), 31: (2.67, 3.13, 6, 7, 'ternyata '), 60: (0.45, 0.85, 1, 2, 'Reseller ')}
for no, (a, b, i, j, buang) in POTONG.items():
    k = n['kalimat'][no - 1]; assert buang in k['teks'], 'sudah dipotong'
    p = 'public/' + k['narasi']; d, f = os.path.split(p); lama = f'{d}/lama-{f}'
    if not os.path.exists(lama): os.rename(p, lama)
    s = f"[0]atrim=0:{a},afade=t=out:st={a-0.02:.3f}:d=0.02[x];[0]atrim=start={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02[y];[x][y]concat=n=2:v=0:a=1"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lama, '-filter_complex', s, '-b:a', '192k', p], check=True)
    s = round(b - a, 3); awal = k['mulai']
    k['teks'] = k['teks'].replace(buang, ''); k['narasiDari'] = k['narasiDari'].replace(buang, '')
    k['selesai'] = round(k['selesai'] - s, 3)
    for x in n['kalimat'][no:]: x['mulai'] = round(x['mulai'] - s, 3); x['selesai'] = round(x['selesai'] - s, 3)
    for l in n['langkah']:
        if l['mulai'] > awal + .01: l['mulai'] = round(l['mulai'] - s, 3)
    n['potong']['selesai'] = round(n['potong']['selesai'] - s, 3)
    w[str(no)] = w[str(no)][:i] + [[t, round(x - s, 2), round(y - s, 2)] for t, x, y in w[str(no)][j:]]
json.dump(n, open(F, 'w'), indent=2, ensure_ascii=False); open(F, 'a').write('\n')
json.dump(w, open(W, 'w'), ensure_ascii=False)
