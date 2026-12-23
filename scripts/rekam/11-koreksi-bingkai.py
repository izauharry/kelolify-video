#!/usr/bin/env python3
"""Buang kedipan layar kosong (1-4 bingkai) saat halaman seller berganti di rekaman gabungan ep11.
Bingkai kosong diganti bingkai pertama halaman berikutnya (SOP 5j). Jalankan sesudah `--gabung`.
"""
import json, os, subprocess, sys
import numpy as np

K = 'public/rekaman/11-dropship-shopee-tiktok.mp4'
W, H, FPS = 1200, 1080, 30
kecil = subprocess.run(['ffmpeg', '-v', 'error', '-i', K, '-vf', 'scale=300:270,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
f = np.frombuffer(kecil, np.uint8).reshape(-1, 270, 300).astype(np.int16)
e = np.abs(np.diff(f, axis=2)).mean(axis=(1, 2))
rata = f.mean(axis=(1, 2))
n = len(f)
kosong = e < 0.3
gelap = np.zeros(n, bool)
# Halaman termuat sebagian (Produk Saya) dan lapisan gelap tanpa jendela (Tambah Alamat Baru).
for i in range(1, n - 2):
    if e[i] < 1 and e[i + 1] > e[i] * 1.8 and e[i - 1] > e[i] * 1.8: kosong[i] = True
    if rata[i] < 150 and e[i] < 0.5: kosong[i] = True; gelap[i] = True
sumber = np.arange(n)
i = 0
while i < n:
    if not kosong[i]: i += 1; continue
    j = i
    while j < n and kosong[j] and gelap[j] == gelap[i]: j += 1
    if j - i <= 6 and j < n:
        sumber[i:j] = j; print(f'ganti {i}-{j - 1} ({i / FPS:.2f} dtk) dengan {j}')
    else: print('LEWATI', i, j - 1)
    i = j
if '--cek' in sys.argv: sys.exit()
# Kotak dan titik menunggu halamannya berhenti bergeser (diukur dari rekaman).
D = K.replace('.mp4', '.json'); d = json.load(open(D))
SEJAK = {'Ubah': 85.04, 'SKU Induk': 92.47, 'Koper & Tas': 116.83, 'Download': 160.67}
for k in d['ketukan']:
    s = SEJAK.get(k['label'])
    if s and 0 < k['t'] - s < 1: k['tampilSejak'] = s
    if k['label'] == 'Produk di Draf': k['lama'] = min(k['lama'], 0.9)  # halaman mulai bergeser sesudahnya
json.dump(d, open(D, 'w'), ensure_ascii=False, indent=2)
ubah = np.where(sumber != np.arange(n))[0]
if not len(ubah): sys.exit('tidak ada kedipan')
baca = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', K, '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], stdout=subprocess.PIPE)
tmp = '/tmp/T11-koreksi.mp4'
tulis = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
B = W * H * 3 // 2
tahan = 0
for i in range(n):
    b = baca.stdout.read(B)
    if sumber[i] != i: tahan += 1; continue
    for _ in range(tahan + 1): tulis.stdin.write(b)
    tahan = 0
tulis.stdin.close(); assert tulis.wait() == 0 and baca.wait() == 0
subprocess.run(['cp', tmp, K], check=True); os.remove(tmp)
