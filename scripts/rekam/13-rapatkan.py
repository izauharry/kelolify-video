#!/usr/bin/env python3
"""Rapatkan ep13 tanpa rekam ulang (SOP 5aa, 5ab): hening mp3 dibuang, klik jatuh di dalam nama tombolnya, kotak menunggu layarnya.

  python3 scripts/rekam/13-rapatkan.py <folder dasar> [--tanpa-video]

Folder dasar (salinan di folder project .../13-satu-belanja-empat-alamat/dasar/): <id>.{mp4,json} hasil --gabung, naskah.json, asli/NN.mp3.
Waktu lama -> baru dihitung dari suaranya sendiri; layar di sela kalimat ikut dipercepat halus, tidak dipotong. `tampilSejak`
tiap kotak diukur dari gambar: saat paling awal isi kotak sudah sama dengan isinya ketika ditunjuk.
"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1]; N = '13-satu-belanja-empat-alamat'; FPS = 30; SR = 44100
SELA, SELA_LANGKAH, HENING, AWAL_KLIK = 0.35, 0.5, 0.3, 0.3
r = json.load(open(f'{A}/{N}.json')); e = json.load(open(f'{A}/naskah.json')); K = json.load(open('scripts/rekam/13-waktu-kata.json'))
S0 = [t['t'] for t in r['tanda']]; L0 = [t['lama'] for t in r['tanda']]; kt = r['ketukan']; n0 = int(round(r['durasi'] * FPS))
langkah0 = {round(l['mulai'], 2) for l in r['langkah']}
r3 = lambda v: round(float(v), 3)

def olah(i):
    """Buang hening; kembalikan lama baru dan daftar (dari, sampai, ke) di dalam berkas."""
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{A}/asli/{i:02d}.mp3', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-']), np.float32)
    h = SR // 100; m = len(x) // h
    db = 20 * np.log10(np.sqrt((x[:m * h].reshape(m, h) ** 2).mean(1)) + 1e-9)
    ada = np.where(db > -42)[0]; a, b = max(0, ada[0] - 2), min(m, ada[-1] + 6)
    simpan = []; p = q = a
    while q < b:
        if db[q] > -42: q += 1; continue
        s = q
        while q < b and db[q] <= -42: q += 1
        if (q - s) / 100 > HENING and q < b: simpan.append((p, s + int(HENING * 50))); p = q - int(HENING * 50)
    simpan.append((p, b))
    f = int(.008 * SR); y = []; peta = []; o = 0
    for s, t in simpan:
        c = x[s * h:t * h].copy(); g = np.linspace(0, 1, f); c[:f] *= g; c[-f:] *= g[::-1]
        y.append(c); peta.append((s / 100, t / 100, o)); o += (t - s) / 100
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', f'public/suara/tutorial/{N}/{i:02d}.mp3'], input=np.concatenate(y).tobytes(), check=True)
    return o, peta
S, L, P = [], [], []; t = 0.7
for i in range(1, len(S0) + 1):
    lama, p = olah(i)
    if i > 1: t += SELA_LANGKAH if round(S0[i - 1], 2) in langkah0 else SELA
    S.append(t); L.append(lama); P.append(p); t += lama
akhir = [a + b for a, b in zip(S, L)]
dasar = [(0, 0)]
for i, p in enumerate(P):
    for s, u, o in p: dasar += [(S0[i] + s, S[i] + o), (S0[i] + min(u, L0[i] + .2), S[i] + o + min(u, L0[i] + .2) - s)]
dasar.append((r['durasi'], akhir[-1] + .9))
rapi = []
for a, b in dasar: # hening di dalam kalimat: satu jangkar di tengahnya, bukan loncatan
    if rapi and b - rapi[-1][1] < .02: rapi[-1] = ((rapi[-1][0] + a) / 2, rapi[-1][1])
    else: rapi.append((a, b))
dasar = rapi
interp = lambda J: (lambda t: float(np.interp(t, *zip(*J))))
M = interp(dasar)

# Klik maju 0,3 dtk supaya jatuh di dalam nama tombolnya, kecuali sesudah klik lain yang rapat.
# Dua klik pertama kalimatnya: jangan mendahului narasi (nilai menutup majunya AWAL_KLIK).
LAMBAT = {'Nama kurir': .6, 'Pilih foto bukti transfer': .45}
klik = {}; seb = -9
for i, k in enumerate(kt):
    if k.get('sorot'): continue
    tn = M(k['t']) + LAMBAT.get(k['label'], 0); klik[i] = max(min(tn, tn - min(AWAL_KLIK, max(0, tn - seb - 1.25))), seb + .3); seb = klik[i]
jangkar = [j for j in dasar if not any(-.75 < j[0] - kt[i]['t'] < .6 for i in klik)]
for i, tn in klik.items(): jangkar += [(kt[i]['t'] - .1, tn - .1), (kt[i]['t'] + .13, tn + .13)]
# Tahan layar tunik army selama disebut (semula hanya 0,4 dtk lalu bergulir balik).
def di(i, x): # detik di berkas suara kalimat i -> detik baru
    return next((S[i - 1] + o + max(0, x - s) for s, u, o in P[i - 1] if x <= u), akhir[i - 1])
p59 = S0[58]
TAHAN = [[(14.92, 13.05), (15.75, 13.65), (16.1, 14.85), (16.9, 15.4)],
         # Kalimat 59: layar sudah berpindah sebelum nama paket berikutnya disebut.
         [(p59 + 2.7, di(59, 2.0)), (p59 + 3.2, di(59, 2.42)), (p59 + 3.85, di(59, 3.1)), (p59 + 4.4, di(59, 3.5))]]
for h in TAHAN: jangkar = [j for j in jangkar if not h[0][0] - .5 < j[0] < h[-1][0] + .3] + h
RAPAT = {'Kredit DP': (414.5, 15.5), 'Total tiga tagihan': (413, 28.5), 'Kode unik': (456.5, 14.5)}
PAKET = {'Paket Rima': (1.3, 2.0), 'Paket Bu Sinta': (2.45, 3.1), 'Paket Bu Wati': (3.52, 4.2), 'Paket Mbak Dewi': (4.49, 5.0)}
jangkar.sort()
for a, b in zip(jangkar, jangkar[1:]):
    if b[1] <= a[1] or b[0] <= a[0]: sys.exit(f'jangkar mundur {a} {b}')
peta = interp(jangkar); balik = interp([(b, a) for a, b in jangkar])
DUR = akhir[-1] + .9; n = int(DUR * FPS)
sumber = np.maximum.accumulate(np.clip(np.round([balik(j / FPS) * FPS for j in range(n)]), 0, n0 - 1).astype(int))

# Kedipan layar memuat (SOP 5y): (bingkai baru pertama, banyaknya) -> pakai bingkai sesudahnya. Diukur dengan pindai semua bingkai.
for f, m in [(2186, 3), (3585, 3), (4683, 2), (5300, 4), (5358, 2)]: sumber[f:f + m] = sumber[f + m]

# Sorot tambahan untuk layar yang diam saat narasi menunjuk sesuatu: (kalimat, kata awal, kata akhir, kotak, label)
def kata(i, pola, ujung=1):
    if pola is None: return (S if ujung == 1 else akhir)[i - 1] + (.05 if ujung == 1 else .1)
    w = next(w for w in K[i - 1] if re.match(pola, w[0], re.I)); x = w[ujung]
    for s, u, o in P[i - 1]:
        if x <= u: return S[i - 1] + o + max(0, x - s)
    return akhir[i - 1]
def salin(label): return {q: next(k for k in kt if k['label'] == label)[q] for q in 'xywh'}
TAMBAH = [(9, 'scarf', None, salin('Legging PO'), 'Scarf dan legging ikut paket rumah'), (22, None, 'jadi', dict(x=34, y=142, w=322, h=112), 'Tagihan rumah jadi'),
          (43, None, None, salin('Tagihan tas'), 'Tagihan tas tanpa pengiriman'), (44, 'tasnya', 'sekalian', dict(x=22, y=639.5, w=262, h=15.5), 'Tas Mbak Dewi'),
          (49, None, None, salin('Kiriman tas tersimpan'), 'Atur sebelum dibayar'), (51, 'setelah', None, dict(x=22, y=290, w=98, h=26), 'Siap dibayar'),
          (61, 'kabari', None, salin('Paket Mbak Dewi'), 'Cek alamat')]
baru = []
for i, k in enumerate(kt):
    k = dict(k)
    if k['label'] in RAPAT: k['y'], k['h'] = RAPAT[k['label']] # garis kotak tidak memotong baris sebelahnya (SOP 5j)
    if k['label'] == 'Tiga tagihan lunas': k.update(x=8, w=374, y=221, h=377) # baris DP di bawahnya tertutup subtitle
    if k['label'] == 'Tunik army': k['lama'] = 16.08 - k['t']
    if i in klik: k['t'] = r3(klik[i])
    else: a = peta(k['t']); k.update(t=r3(a), lama=r3(max(.35, peta(k['t'] + k['lama']) - a)))
    if k['label'] in PAKET: x, y = (di(59, v) for v in PAKET[k['label']]); k.update(t=r3(x + .2), lama=r3(y - x - .2), mulaiKotak=x)
    baru.append(k)
for i, a, b, kotak, label in TAMBAH:
    x, y = kata(i, a), kata(i, b, 2); baru.append({**kotak, 't': r3(x + .35), 'sorot': True, 'lama': r3(max(.6, y - x - .35)), 'label': label})
baru.sort(key=lambda k: k['t'])

# tampilSejak dari gambar.
W, H = 195, 422
G = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{A}/{N}.mp4', '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], bufsize=10**8), np.uint8).reshape(-1, H, W)
for i, k in enumerate(baru):
    b = [int(max(0, v / 2)) for v in (k['x'], k['y'])] + [int((k['x'] + k['w']) / 2), int((k['y'] + k['h']) / 2)]
    isi = lambda j: G[sumber[min(n - 1, max(0, j))]][b[1]:b[3], b[0]:b[2]].astype(np.int16)
    j = f1 = int(round((k['t'] + (.15 if k.get('sorot') else -.12)) * FPS)); acu = isi(f1)
    mundur = int((1.4 if k.get('sorot') else 1.0) * FPS)
    while j > f1 - mundur and np.abs(isi(j - 1) - acu).mean() < 2: j -= 1
    siap = j / FPS + .03; seb = baru[i - 1] if i else None
    if seb and not seb.get('sorot'): siap = max(siap, seb['t'] + (.47 if k.get('sorot') else .13))
    elif seb and k.get('sorot'): siap = max(siap, min(seb['t'] + seb['lama'], k['t'] - .15)) # kotak sebelumnya selesai dulu
    if 'mulaiKotak' in k: k['tampilSejak'] = r3(k.pop('mulaiKotak')); continue
    if k.get('sorot'):
        lambat = siap + .2 - k['t']
        if lambat > 0: k['t'] = r3(k['t'] + lambat); k['lama'] = r3(max(.35, k['lama'] - lambat))
    else: k['dahulu'] = .9
    if siap > k['t'] - (1 if k.get('sorot') else k['dahulu']): k['tampilSejak'] = r3(siap)

if '--tanpa-video' not in sys.argv:
    w, h = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f'{A}/{N}.mp4']).decode().strip().split(',')[:2])
    masuk = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f'{A}/{N}.mp4', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], stdout=subprocess.PIPE)
    keluar = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{w}x{h}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-bsf:v', 'h264_metadata=matrix_coefficients=5:video_full_range_flag=0', f'public/rekaman/{N}.mp4'], stdin=subprocess.PIPE)
    j = -1
    for s in sumber:
        while j < s: b = masuk.stdout.read(w * h * 3 // 2); j += 1
        keluar.stdin.write(b)
    keluar.stdin.close(); keluar.wait(); masuk.kill()
for i, k in enumerate(e['kalimat']):
    k['mulai'] = r3(S[i]); k['selesai'] = r3(min(akhir[i] + .3, S[i + 1] if i + 1 < len(S) else 1e9))
    k['narasiDari'] = k['narasiDari'].replace('P,O', 'p.o.')
for l in e['langkah']: l['mulai'] = r3(S[min(range(len(S0)), key=lambda i: abs(S0[i] - l['mulai']))])
e['potong'] = {'mulai': 0, 'selesai': r3(n / FPS)}
json.dump(e, open(f'naskah/tutorial/{N}.json', 'w'), ensure_ascii=False, indent=2); open(f'naskah/tutorial/{N}.json', 'a').write('\n')
r.update(ketukan=baru, durasi=r3(n / FPS), langkah=[dict(nomor=l['nomor'], judul=l['judul'], mulai=l['mulai']) for l in e['langkah']], sambungan=[r3(n / FPS)],
         tanda=[{'t': r3(S[i]), 'i': i + 1, 'teks': k['teks'], 'lama': r3(L[i])} for i, k in enumerate(e['kalimat'])])
json.dump(r, open(f'public/rekaman/{N}.json', 'w'), ensure_ascii=False, indent=2)
laju = [(round(a[1], 1), round((b[0] - a[0]) / (b[1] - a[1]), 2)) for a, b in zip(jangkar, jangkar[1:]) if b[1] - a[1] > .3]
print(f"{r['durasi']} dtk (semula {n0 / FPS:.1f}); laju tak wajar:", [x for x in laju if not .6 < x[1] < 1.9])
for k in baru: print(k['t'], 'S' if k.get('sorot') else 'K', k['label'], k.get('tampilSejak', ''), k.get('lama', ''))
