#!/usr/bin/env python3
"""Rapatkan ep12 tanpa rekam ulang (revisi pemilik 23 Des 2026: "masih ada jeda atau animasi terlambat").

  python3 scripts/rekam/12-rapatkan.py <folder dasar>

Folder dasar: 12-kenalan-halaman-toko.{mp4,json} (hasil --gabung + 12-koreksi-bingkai.sh), naskah.json (waktu dari
--gabung), dan asli/NN.mp3 (suara mentah). Salinannya di folder project video/tutorial/12-kenalan-halaman-toko/dasar/.
1. Hening di ujung mp3 dibuang, hening di dalam kalimat paling lama 0,3 dtk, sela antar kalimat 0,35 dtk.
2. Klik jatuh saat nama tombolnya disebut, kotak klik tampil 0,9 dtk sebelumnya.
3. Kotak sorot tampil saat katanya disebut dan tidak pernah sebelum layar atau label yang disorot tampil (`tampilSejak`).
Waktu kata: 12-waktu-kata.json (dari ElevenLabs).
"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1]; N = '12-kenalan-halaman-toko'; FPS = 30; SR = 44100
SELA, SELA_LANGKAH, HENING = 0.35, 0.5, 0.3
r = json.load(open(f'{A}/{N}.json')); e = json.load(open(f'{A}/naskah.json')); K = json.load(open('scripts/rekam/12-waktu-kata.json'))
S0 = [k['mulai'] for k in e['kalimat']]; kt = r['ketukan']
langkah0 = {round(l['mulai'], 3) for l in e['langkah']}

# --- 1. suara
def olah(i):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{A}/asli/{i:02d}.mp3', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-']), np.float32)
    h = SR // 100; m = len(x) // h
    db = 20 * np.log10(np.sqrt((x[:m * h].reshape(m, h) ** 2).mean(1)) + 1e-9)
    ada = np.where(db > -42)[0]; a, b = max(0, ada[0] - 2), min(m, ada[-1] + 6)
    simpan = []; p = a; q = a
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
    out = f'public/suara/tutorial/{N}/{i:02d}.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', out], input=np.concatenate(y).tobytes(), check=True)
    def ke(t):
        for s, u, o in peta:
            if t < s: return o
            if t <= u: return o + t - s
        return peta[-1][2] + peta[-1][1] - peta[-1][0]
    return o, ke
S = []; L = []; KE = []; t = 0.7
for i in range(1, len(S0) + 1):
    lama, ke = olah(i)
    if i > 1: t += SELA_LANGKAH if round(S0[i - 1], 3) in langkah0 else SELA
    S.append(t); L.append(lama); KE.append(ke); t += lama
akhir = [a + b for a, b in zip(S, L)]
def kata(i, pola, ke=0):
    c = [w for w in K[str(i)]['baru'] if re.match(pola, w[0], re.I)]
    return S[i - 1] + KE[i - 1](c[ke][1])

# --- 2. klik: nomor ketukan -> detik baru
KLIK = {2: kata(5, 'redi') + .45, 4: kata(7, 'jelajah') + .45, 5: S[7] + .35, 6: kata(9, 'tas') + .3, 9: kata(12, 'kip') + .15,
        10: kata(13, 'belum') + .45, 23: kata(25, 'sudah', -1) + .45, 31: kata(33, 'yang') + .25, 35: kata(36, 'tagihan', -1) + .3,
        37: kata(38, 'semua,') + .3, 42: kata(42, 'sudah') + .45, 43: kata(43, 'kip') + .15, 44: kata(43, 'pengiriman') + .35,
        47: kata(45, 'dikirim') + .3, 50: S[47] + .55, 51: kata(48, 'lonceng') + .3, 53: kata(50, 'akun') + .4}
# --- 3. sorot: nomor -> (kalimat, tampil, selesai)
def ss(i, a=None, b=None): return (i, S[i - 1] if a is None else a, akhir[i - 1] + .1 if b is None else b)
SOROT = {0: ss(3, kata(3, 'beranda') - .3, kata(3, 'kamu')), 1: ss(4), 3: ss(6, kata(6, 'menu') - .1), 7: ss(10, kata(10, 'barang') - .1),
         8: ss(11, kata(11, 'klik') - .2), 11: ss(14), 12: ss(15), 13: ss(16), 14: ss(17), 15: ss(18, kata(18, 'persiapan') - .1, kata(18, 'sedang') - .2),
         16: ss(18, kata(18, 'sedang') - .1), 17: ss(19), 18: ss(20), 19: ss(21, kata(21, 'lihat') - .1), 20: ss(22), 21: ss(23), 22: ss(24, kata(24, 'jadi')),
         24: ss(26), 25: ss(27), 26: ss(28), 27: ss(29), 28: ss(30, kata(30, 'batas') - .2), 29: ss(31), 30: ss(32, kata(32, 'tulisan') - .1),
         32: ss(34, None, kata(34, 'termasuk')), 33: ss(34, kata(34, 'sisa') - .2), 34: ss(35, kata(35, 'lewat') - .1), 36: ss(37, kata(37, 'ada') - .1),
         38: ss(39), 39: ss(40), 40: ss(41, None, kata(41, 'kadang')), 41: ss(41, kata(41, 'digabung') - .2), 45: ss(44, None, kata(44, 'paketmu') - .1),
         46: ss(44, kata(44, 'paketmu')), 48: ss(46), 49: ss(47, kata(47, 'klik') - .2), 52: ss(49), 54: ss(51, S[50] - .25, kata(51, 'saldo') - .66),
         55: ss(51, kata(51, 'saldo') + .12, kata(51, 'riwayat') - .2), 56: ss(51, kata(51, 'riwayat') - .1), 57: ss(52, kata(52, 'klik') - .2)}
# Label berganti / halaman bergulir di rekaman lama: nomor sorot -> (mulai, selesai) lama; selesainya tepat sebelum kotak tampil.
GANTI = {13: 59.87, 14: 64.67, 15: 70.1, 16: 71.97, 17: 73.87, 21: 91.53, 22: 99.07, 26: 112.87, 27: 117.97}
GULIR = {28: (121.8, 122.27), 30: (131.1, 131.57), 55: (205.0, 205.67), 57: (209.0, 209.5)}

jangkar = [(0, 0)]
for n, t in KLIK.items(): jangkar += [(kt[n]['t'] - .1, t - .1), (kt[n]['t'] + .15, t + .15)]
for n, a in GANTI.items(): jangkar += [(a - .04, SOROT[n][1] - .08), (a + .04, SOROT[n][1])]
for n, (a, b) in GULIR.items(): jangkar += [(a, SOROT[n][1] - .04 - (b - a)), (b + .03, SOROT[n][1] - .01)]
DUR = akhir[-1] + .9
jangkar.sort(); jangkar.append((r['durasi'], max(DUR, jangkar[-1][1] + r['durasi'] - jangkar[-1][0])))
X, Y = zip(*jangkar)
for a, b in zip(jangkar, jangkar[1:]):
    if b[1] <= a[1]: sys.exit(f'jangkar mundur {a} {b}')
peta = lambda t: float(np.interp(t, X, Y))
r3 = lambda v: round(float(v), 3)

baru = []
for i, k in enumerate(kt):
    k = dict(k)
    if i in KLIK: k.update(t=r3(KLIK[i]), dahulu=.9)
    else:
        _, a, b = SOROT[i]; k.update(t=r3(a + .35), tampilSejak=r3(a), lama=r3(max(.35, b - a - .35)))
    baru.append(k)
# Isi layar yang tadinya diam: menu bawah saat "halaman-halamannya", ikon tas saat "Keranjang".
def tambah(i, contoh, a, b, **o): baru.append({**{q: v for q, v in kt[contoh].items() if q != 't'}, 't': r3(a + .35), 'tampilSejak': r3(a), 'sorot': True, 'lama': r3(b - a - .35), **o})
tambah(2, 3, kata(2, 'halaman') - .2, akhir[1] + .1, x=1, w=388, label='Menu halaman')
tambah(8, 6, kata(8, 'keranjang') - .3, akhir[7] + .05, label='Letak Keranjang')
baru.sort(key=lambda k: k['t'])

n = int(DUR * FPS); lama = int(round(r['durasi'] * FPS))
sumber = np.clip(np.round(np.interp(np.arange(n) / FPS, Y, X) * FPS), 0, lama - 1).astype(int)
sumber = np.maximum.accumulate(sumber)
W, H = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f'{A}/{N}.mp4']).decode().strip().split(',')[:2])
O = f'public/rekaman/{N}.mp4'
masuk = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f'{A}/{N}.mp4', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], stdout=subprocess.PIPE)
keluar = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p',
                           '-bsf:v', 'h264_metadata=matrix_coefficients=5:video_full_range_flag=0', O], stdin=subprocess.PIPE)
j = -1; b = None
for s in sumber:
    while j < s: b = masuk.stdout.read(W * H * 3 // 2); j += 1
    keluar.stdin.write(b)
keluar.stdin.close(); keluar.wait(); masuk.kill()

for i, k in enumerate(e['kalimat']):
    k['mulai'] = r3(S[i]); k['selesai'] = r3(min(akhir[i] + .3, S[i + 1] if i + 1 < len(S) else 1e9))
    k['narasiDari'] = re.sub(r'^.*?(?= \{)', lambda _: K[str(i + 1)]['ucapan'], k['narasiDari'])
for l in e['langkah']: l['mulai'] = r3(S[min(range(len(S0)), key=lambda i: abs(S0[i] - l['mulai']))])
e['potong'] = {'mulai': 0, 'selesai': r3(n / FPS)}
json.dump(e, open(f'naskah/tutorial/{N}.json', 'w'), ensure_ascii=False, indent=2); open(f'naskah/tutorial/{N}.json', 'a').write('\n')
r.update(ketukan=baru, durasi=r3(n / FPS), langkah=[dict(nomor=l['nomor'], judul=l['judul'], mulai=l['mulai']) for l in e['langkah']], sambungan=[r3(n / FPS)],
         tanda=[{'t': r3(S[i]), 'i': i + 1, 'teks': k['teks'], 'lama': r3(L[i])} for i, k in enumerate(e['kalimat'])])
r['potongan'] = [int(np.searchsorted(sumber, p)) for p in r['potongan']]
json.dump(r, open(f'public/rekaman/{N}.json', 'w'), ensure_ascii=False, indent=2)
laju = [(round(a[1], 1), round((b[0] - a[0]) / (b[1] - a[1]), 2)) for a, b in zip(jangkar, jangkar[1:]) if b[1] - a[1] > .3]
print(f"{r['durasi']} dtk (semula {lama / FPS:.1f}); laju tak wajar:", [x for x in laju if not .6 < x[1] < 1.7])
