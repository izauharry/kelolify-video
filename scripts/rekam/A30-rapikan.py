#!/usr/bin/env python3
"""Pembetulan kotak sorot A30 yang tidak bisa dirapikan otomatis (baris label dan kartu terlalu rapat).
Jalankan sesudah bersihkan-garis.py, sebelum kamera-kosong.mjs. Aman diulang."""
import json
F = 'public/rekaman/A30-urus-supplier.json'; d = json.load(open(F))
def atas(k, y): k['h'] = round(k['y'] + k['h'] - y, 2); k['y'] = y
for k in d['ketukan']:
    if not k.get('sorot'): continue
    if k['label'] == 'nama pelanggan dan admin': k.update(x=12, y=133.1, w=108, h=23)   # stiker admin mepet ke baris merek
    if k['label'] == 'nama admin': k.update(y=260.2, h=23, x=56, w=59.5)                  # label kedua (Sari, Dewi): selanya cukup untuk garis
    if k['w'] == 36.73: k['w'] = 39.2                                                      # huruf terakhir Sari jangan tersentuh garis
    if k['label'] in ('Ready 6/10 pcs', 'cocokkan jumlah barang'): k['h'] = min(k['h'], 19.6)              # jangan kena garis kemajuan
    if k['x'] == 132: k['x'] = 134; k['w'] = round(k['w'] - 2, 2)                                          # jangan kena ikon di kiri tulisan
    if k['label'].startswith('tanggal submit') or k['label'] == 'sudah dipesan': atas(k, {454: 456.4, 606: 608.7}.get(int(k['y']), k['y']))
K = d['ketukan']; cari = lambda label, lewat=0: next(k for k in K if k.get('sorot') and k['label'].startswith(label) and k['t'] >= lewat)
def kotak(k, y, h, x=None, w=None): k.update(y=y, h=h); x is None or k.update(x=x, w=w)
# Kartu setinggi layar: cukup baris yang sedang dibicarakan.
kotak(cari('Total Produksi'), 333.5, 33.5, 27, 334)
kotak(cari('kartu Sisa PO'), 220.67, 191)
# Lembar label di puncak layar: kamera berpusat di tepi atasnya supaya baris pertama tidak tertutup judul langkah.
for k in K:
    if k.get('sorot') and k['y'] == 69 and k['x'] == 13: k['fokusY'] = 146
# Kotak "Produksi & Stok" menunggu halaman selesai bergulir.
k = cari('Produksi & Stok'); n = K[K.index(k) + 1]
if 'tampilSampai' in k or k['lama'] > 1.2: k.pop('tampilSampai', 0); k['t'] = round(k['t'] + .28, 3); k['tampilSejak'] = round(k['t'] - .02, 3); k['lama'] = round(n['t'] - .1 - k['t'], 3)
# "Tanggal, nominal, dan sumber dana" diucapkan cepat: satu kotak untuk satu baris pembayaran.
i = next((i for i, k in enumerate(K) if k.get('sorot') and k['label'] == 'tanggal'), None)
if i is not None:
    a, z = K[i], K[i + 2]; a.update(x=41, y=364, w=307, h=50, label='tanggal, nominal, sumber dana', lama=round(z['t'] + z['lama'] - a['t'], 3))
    if 'tampilSampai' in z: a['tampilSampai'] = z['tampilSampai']
    else: a.pop('tampilSampai', 0)
    del K[i + 1:i + 3]
# Menu periode menutup dulu, baru bulan dan tahun ditunjuk; sesudahnya kotak klik jangan terlalu dini.
k = cari('bulan dan tahun'); k.update(t=274.45, tampilSejak=274.4, lama=.75); k.pop('tampilSampai', 0); K[K.index(k) + 1]['dahulu'] = .5
cari('Belanja Supplier', 398)['tampilSampai'] = 401.95
cari('PO Lewat Estimasi Ready', 760)['tampilSejak'] = 763.9; cari('PO Lewat Estimasi Ready', 760)['t'] = 764; cari('Ready Sebagian', 760)['tampilSejak'] = 765.05
json.dump(d, open(F, 'w'), indent=1, ensure_ascii=False)
