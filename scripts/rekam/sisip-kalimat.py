"""Mengganti/menyisipkan kalimat di episode lama tanpa merekam semuanya lagi (dipakai A16, 29 Des 2026, alur kirim baru).

  python3 scripts/rekam/sisip-kalimat.py <berkas ganti.json>

ganti.json: {"id", "kode", "waktu": waktu-kata suara baru, "ganti": {"139": [kalimat baru, ...]}, "reel": folder reel lama, "reelBaru": folder potret pengganti,
"segmen": {"16": [[dari, sampai], ...]}}. Kalimat baru: {teks, sorot?, narasiDari, narasi, durasi, kata}. Yang diubah: naskah JSON (waktu semua kalimat sesudahnya
bergeser), <kode>-waktu-kata.json, <kode>-geser.json, dan nomor kalimat (k) di reel lama; butir reel [dari..sampai] diganti potret dari reelBaru.
Jalankan sekali saja, dari JSON versi git. k di reelBaru = nomor SESUDAH sisipan.
"""
import json, os, shutil, sys
C = json.load(open(sys.argv[1])); J = lambda f: json.load(open(f))
def tulis(f, d, **o): json.dump(d, open(f, 'w'), ensure_ascii=False, **o)
F = f"naskah/tutorial/{C['id']}.json"; WK = f"scripts/rekam/{C['kode']}-waktu-kata.json"; GS = f"scripts/rekam/{C['kode']}-geser.json"
d, wk, gs = J(F), J(WK), J(GS); gt = {int(k): v for k, v in C['ganti'].items()}
baru, peta, wkb, geser, lagi = [], {}, {}, 0.0, d['langkah']
mulai = {l['mulai']: l for l in lagi}
for i, k in enumerate(d['kalimat'], 1):
    asal = k['mulai']; akhir = k['selesai']; peta[i] = len(baru) + 1
    for l in lagi:
        if 'asal' not in l and l['mulai'] <= asal + .001: l['asal'] = l['mulai']; l['mulai'] = round(l['mulai'] + geser, 3)
    if i not in gt:
        baru.append({**k, 'mulai': round(asal + geser, 3), 'selesai': round(akhir + geser, 3)}); wkb[len(baru)] = wk[str(i)]; continue
    t = asal + geser
    for x in gt[i]:
        kata, lama = x.pop('kata'), x.pop('durasi'); baru.append({'mulai': round(t, 3), 'selesai': round(t + lama, 3), **x}); wkb[len(baru)] = kata; t += lama + .3
    geser = t - .3 - akhir
for l in lagi: l.pop('asal', None)
d['kalimat'] = baru
for s, isi in gs.items():
    for n, x in isi.items():
        for y in (x if n == 'tambah' else [x]):
            if 'k' in y: y['k'] = peta[y['k']]
for s in sorted(os.listdir(C['reel'])):
    f = f"{C['reel']}/{s}/reel.json"
    if not os.path.exists(f): continue
    r = J(f); B = r['butir']; ganti = C['segmen'].get(s)
    for b in B:
        if b.get('k'): b['k'] = peta[b['k']]
    if ganti:
        a, z = ganti; rb = J(f"{C['reelBaru']}/{s}/reel.json")['butir']; rb = rb if a == 1 else rb[1:]; hasil = []
        for b in rb:
            for q in ('gambar', 'bingkai'):
                if q in b:
                    nama = [b[q]] if q == 'gambar' else b[q]
                    for g in nama: shutil.copy(f"{C['reelBaru']}/{s}/{g}", f"{C['reel']}/{s}/g-{g}")
                    b[q] = f'g-{b[q]}' if q == 'gambar' else [f'g-{g}' for g in nama]
        B2 = [b for b in B if b['no'] < a] + rb + [b for b in B if b['no'] > z]; no = {}
        for i, b in enumerate(B2, 1): no[id(b)] = i
        lama = {b['no']: no[id(b)] for b in B if id(b) in no}
        if s in gs:
            g = {}
            for n, x in gs[s].items():
                if n == 'tambah': g[n] = [{**y, 'no': lama[int(y['no'])] + y['no'] % 1} for y in x if int(y['no']) in lama]
                elif int(n) in lama: g[str(lama[int(n)])] = x
            gs[s] = g
        for i, b in enumerate(B2, 1): b['no'] = i
        r['butir'] = B2
    tulis(f, r)
tulis(F, d, indent=2); tulis(WK, wkb, separators=(',', ':')); tulis(GS, gs, indent=1)
print(len(baru), 'kalimat, bergeser', round(geser, 2), 'dtk, selesai', baru[-1]['selesai'])
