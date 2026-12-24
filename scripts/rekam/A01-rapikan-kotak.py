"""Sesudah --gabung: geser garis atas/bawah kotak sorot ke celah kosong terdekat supaya tidak memotong tulisan sebelahnya
(cek-sop 5j(b)), lalu jalankan tampil-sampai.py. Hanya mengubah public/rekaman/A01-….json, bukan videonya. Aman diulang."""
import json, subprocess
import numpy as np
F = 'public/rekaman/A01-kenalan-halaman-admin'
d = json.load(open(F + '.json')); L, T = d['lebar'], d['tinggi']
tombol = next(k for k in d['ketukan'] if k['label'] == 'Buat Produk Cepat')
for k in d['ketukan']:
    if k['label'] == 'PO harga menyusul': k.update({c: tombol[c] for c in 'xywh'})  # tulisannya mepet: sorot seluruh tombol
    g = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(round(k['t'] - .1, 3)), '-i', F + '.mp4', '-frames:v', '1', '-vf', f'scale={L}:{T},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout, np.uint8).reshape(T, L).astype(int)
    x0, x1 = max(0, round(k['x'])), min(L, round(k['x'] + k['w']))
    ganti = lambda a, b: max([int((np.abs(np.diff(g[y, x0:x1])) > 25).sum()) for y in range(max(0, round(a)), min(T, round(b)))] or [0])
    atas, bawah = k['y'], k['y'] + k['h']
    def cari(tepi, dari, sampai):
        if ganti(tepi + dari, tepi + sampai) < 8: return tepi
        for o in sorted(range(-9, 10), key=lambda o: (abs(o), o)):
            if ganti(tepi + o + min(dari, 0) - .5, tepi + o + max(sampai, 0) + .5) < 8: return tepi + o
        print('  TIDAK KETEMU', k['label'], k['t'], [ganti(tepi + o - .5, tepi + o + .5) for o in range(-9, 10)]); return tepi
    a, b = cari(atas, -3.5, -.5), cari(bawah, .5, 3.5)
    if (a, b) != (atas, bawah): print(k['t'], k['label'], 'atas', a - atas, 'bawah', b - bawah); k['y'], k['h'] = a, b - a
    if k['label'] == 'Omset' and 90 < k['t'] < 100: k['tampilSejak'] = k['t'] - .7  # disusul cepat oleh Uang Masuk: kotak tampil lebih awal
json.dump(d, open(F + '.json', 'w'), indent=1, ensure_ascii=False)
subprocess.run(['python3', 'scripts/rekam/tampil-sampai.py', F.split('/')[-1]], check=True)
d = json.load(open(F + '.json'))
for k in d['ketukan']:
    if k['label'] == 'Omset' and 90 < k['t'] < 100: k['tampilSampai'] = round(k['t'] + .1, 3)
json.dump(d, open(F + '.json', 'w'), indent=1, ensure_ascii=False)
