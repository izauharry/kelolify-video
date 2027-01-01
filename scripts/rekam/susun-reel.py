#!/usr/bin/env python3
"""Menata potret per keadaan (hasil reel.cjs) ke waktu suara: satu rekaman 60 fps + data ketukannya.

  python3 scripts/rekam/susun-reel.py <id> --reel <folder> --cek            # cetak jadwal + peringatan, tanpa video (±2 dtk)
  python3 scripts/rekam/susun-reel.py <id> --reel <folder> [--segmen 3,4]   # tulis public/rekaman/<id>.mp4 + .json
  python3 scripts/rekam/susun-reel.py <id> --reel <folder> --data           # hanya .json (letak kotak diubah, videonya tetap)
Sesudahnya selalu: python3 scripts/rekam/rapikan-kotak.py <id>

<folder>/NN/reel.json + PNG = satu potongan layar (urutan kalimat "tampilan": "layar" di naskah). Waktu kata: scripts/rekam/<kode>-waktu-kata.json.
Waktu yang perlu digeser sesudah direkam ditulis di scripts/rekam/<kode>-geser.json ({"NN": {"no": {"w": …}, "tambah": [sorot baru]}}); potretnya tidak diubah. `gerak: "lebur"` mematikan gerak lembar bawah.

Arti waktu butir: `w` = kata yang diucapkan ("PO#2" = kemunculan kedua) atau detik sejak kalimat `k` mulai; `w2` = kata terakhir, atau
angka negatif = sebelum kalimat selesai. Klik jatuh di tengah kata itu, gambarnya berganti 0,05 dtk sesudahnya.
`seret` = tarik dengan tetikus selama `lama` detik mulai awal kata (LAYAR=laptop). Pergantian: klik = lebur singkat (lembar bawah naik/turun), `diam` = halaman bergeser masuk, `tempat` = berubah di tempat.
"""
import argparse, json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

FPS = 60
LEBUR, LEMBAR, GESER, TEMPAT = 0.13, 0.28, 0.42, 0.2   # lama pergantian (detik)
p = argparse.ArgumentParser(); p.add_argument('id'); p.add_argument('--reel', required=True); p.add_argument('--cek', action='store_true'); p.add_argument('--data', action='store_true')
p.add_argument('--segmen'); p.add_argument('--keluar', default='public/rekaman'); p.add_argument('--kerja', default='out/reel')
A = p.parse_args(); KODE = os.environ.get('KODE_REKAM') or A.id.split('-')[0]  # KODE_REKAM: episode yang dibuat ulang dengan nomor sama (A20-harian), berkas lamanya tidak tertimpa
# Ukuran layar dari perekamnya: HP 390 × 844 (video 976 × 2112) atau laptop 1120 × 640 (2240 × 1280, A06).
_u = next((json.load(open(f'{A.reel}/{d}/reel.json')) for d in sorted(os.listdir(A.reel)) if os.path.exists(f'{A.reel}/{d}/reel.json')), {'lebar': 390, 'tinggi': 844})
LCSS, TCSS = _u['lebar'], _u['tinggi']; LAPTOP = LCSS >= 600; W, H = (LCSS * 2, TCSS * 2) if LAPTOP else (976, 2112)
N = json.load(open(f'naskah/tutorial/{A.id}.json')); KATA = json.load(open(f'scripts/rekam/{KODE}-waktu-kata.json')); KAL = N['kalimat']
G = json.load(open(f)) if os.path.exists(f := f'scripts/rekam/{KODE}-geser.json') else {}
bulat = lambda t: round(t * FPS) / FPS


def potongan():
    """Kalimat beruntun bertampilan layar = satu potongan: (kalimat pertama, kalimat terakhir, mulai, selesai)."""
    hasil = []
    if not any('tampilan' in k for k in KAL):  # naskah tanpa analogi (A04): satu potongan per langkah
        akhir = N['potong']['selesai']; awal = [next(i for i, k in enumerate(KAL, 1) if k['mulai'] >= l['mulai'] - .01) for l in N['langkah']]
        ujung = awal[1:] + [len(KAL) + 1]
        return [(a, b - 1, KAL[a - 1]['mulai'], KAL[b - 1]['mulai'] if b <= len(KAL) else akhir) for a, b in zip(awal, ujung)]
    for i, k in enumerate(KAL, 1):
        if k['tampilan'] != 'layar': continue
        baru = N.get('potongPerLangkah') and any(abs(l['mulai'] - k['mulai']) < .01 for l in N['langkah'])  # F01: bagian layar yang panjang dipotong per langkah
        if hasil and hasil[-1][1] == i - 1 and not baru: hasil[-1][1] = i
        else: hasil.append([i, i])
    akhir = lambda i: KAL[i]['mulai'] if i < len(KAL) else N['potong']['selesai']
    return [(a, b, KAL[a - 1]['mulai'], akhir(b)) for a, b in hasil]


norm = lambda s: re.sub(r'[^\w&+]', '', s).lower()


def kata(k, w, dari=0):
    nama, _, ke = w.partition('#')
    ada = [i for i, x in enumerate(KATA[str(k)]) if i >= dari and norm(x[0]) == norm(nama)]
    if len(ada) < int(ke or 1): sys.exit(f'k{k}: kata "{w}" tidak ada sesudah kata ke-{dari}: {KAL[k - 1]["teks"]}')
    return ada[int(ke or 1) - 1]


def jadwal(n, seg):
    """Butir satu potongan dengan waktu mutlak: t, plus rentang gambar berganti (a, b)."""
    a, b, t0, t1 = seg; f = f'{A.reel}/{n:02d}'
    B = json.load(open(f'{f}/reel.json'))['butir']; geser = G.get(f'{n:02d}', {})
    hasil = []
    for x in B + geser.get('tambah', []):
        x = {k: v for k, v in {**x, **geser.get(str(x['no']), {})}.items() if v is not None}  # null di geser = buang isian itu (gulir dijadikan lebur)
        if x.get('buang'): continue
        if x['jenis'] == 'awal': hasil.append({**x, 't': t0, 'a': t0, 'b': t0}); continue
        K = KAL[x['k'] - 1]; w = x['w']; i = None
        if not a <= x['k'] <= b: sys.exit(f'potongan {n} butir {x["no"]}: k{x["k"]} di luar {a}-{b}')
        if isinstance(w, str): i = kata(x['k'], w); _, s, e = KATA[str(x['k'])][i]
        else: s = e = w
        if x['jenis'] == 'klik': t = K['mulai'] + s + .6 * (e - s)
        else: t = K['mulai'] + s
        x['t'] = t = bulat(t)
        if x['jenis'] == 'sorot':
            w2 = x.get('w2', -.05)
            if isinstance(w2, str): akhir = K['mulai'] + KATA[str(x['k'])][kata(x['k'], w2, i or 0)][2]
            else: akhir = (K['selesai'] + w2) if w2 <= 0 else K['mulai'] + w2
            x['akhir'] = bulat(akhir)
        elif x['jenis'] == 'klik': x['a'] = t + 3 / FPS; x['b'] = x['a'] + LEBUR
        elif x['jenis'] in ('gulir', 'seret'): x['a'], x['b'] = t, bulat(t + x['lama'])
        elif x['jenis'] == 'ketik': x['a'], x['b'] = t, bulat(t + x['per'] * len(x['bingkai']))
        elif x.get('tempat') or LAPTOP: x['a'], x['b'] = t, bulat(t + TEMPAT)
        else: x['a'], x['b'] = bulat(t - GESER + .1), bulat(t + .1)
        hasil.append(x)
    urut = sorted(hasil[1:], key=lambda x: x['t'])
    # Layar berganti sesuai urutan rekaman; kata pemicu yang terbalik membuat layar mundur sekejap.
    ubah = [x for x in urut if x['jenis'] != 'sorot' and ('gambar' in x or 'bingkai' in x)]
    for p_, q in zip(ubah, ubah[1:]):
        if p_['no'] > q['no']: sys.exit(f'potongan {n}: butir {p_["no"]} (k{p_["k"]} {p_["w"]}) mendahului butir {q["no"]} (k{q["k"]} {q["w"]}); periksa kata pemicunya')
    return hasil[:1] + urut


def buka(f):
    im = Image.open(f).convert('RGB')
    return np.asarray(im if im.size == (W, H) else im.resize((W, H), Image.LANCZOS))


def lembar(im):
    """Baris teratas lembar bawah (bottom sheet): tepi kiri gelap di atas (halaman di belakangnya), putih sampai dasar. None = tidak ada."""
    if LAPTOP: return None
    s = W / 390; kiri = im[:, 6:14].mean((1, 2)); tengah = im[:, W // 2 - 6:W // 2 + 6].mean((1, 2))
    if kiri[int(12 * s):int(24 * s)].mean() > 200: return None
    gelap = np.nonzero(kiri < 200)[0]; y = int(gelap[-1]) + 1
    if not 40 * s < y < 800 * s: return None
    while y > 0 and tengah[y - 1] > 215: y -= 1   # sudut lembar membulat: tepi atasnya diukur di tengah
    return y


def yuv(im):
    """RGB → I420 BT.601 rentang terbatas (sama dengan swscale; penandanya matrix_coefficients=5)."""
    x = im.astype(np.int32); R, G_, B_ = x[..., 0], x[..., 1], x[..., 2]
    Y = (16829 * R + 33039 * G_ + 6416 * B_ + 32768 + (16 << 16)) >> 16
    q = x.reshape(H // 2, 2, W // 2, 2, 3).sum((1, 3)); r, g, b = q[..., 0], q[..., 1], q[..., 2]
    U = (-9714 * r - 19070 * g + 28784 * b + (128 << 18) + (1 << 17)) >> 18
    V = (28784 * r - 24103 * g - 4681 * b + (128 << 18) + (1 << 17)) >> 18
    return b''.join(np.clip(c, 0, 255).astype(np.uint8).tobytes() for c in (Y, U, V))


halus = lambda u: u * u * (3 - 2 * u)
keluar = lambda u: 1 - (1 - u) ** 3
campur = lambda a, b, u: (a.astype(np.float32) * (1 - u) + b.astype(np.float32) * u + .5).astype(np.uint8)


def ganti(x, A_, B_):
    """Bingkai antara dua gambar (tanpa A di awal dan B di akhir)."""
    if x['jenis'] == 'klik':
        la, lb = (None, None) if x.get('gerak') == 'lebur' else (lembar(A_), lembar(B_))
        if (la is None) != (lb is None):
            naik = lb is not None; y0 = lb if naik else la; x['lembar'] = f"lembar {'naik' if naik else 'turun'} y{round(y0 * 390 / W)}"
            polos, ber = (A_, B_) if naik else (B_, A_); g = ber[40:y0].mean() / max(1, polos[40:y0].mean()); isi = ber[y0:]
            n = round((LEMBAR if naik else LEMBAR * .8) * FPS)
            for i in range(1, n):
                u = keluar(i / n) if naik else 1 - halus(i / n); f = np.empty_like(A_)
                f[:y0] = campur(polos[:y0], ber[:y0], u); f[y0:] = (polos[y0:].astype(np.float32) * (1 - (1 - g) * u) + .5).astype(np.uint8)
                y = y0 + round((H - y0) * (1 - u))
                if y < H: f[y:] = isi[:H - y]
                yield f
            return
        n = round(LEBUR * FPS)
        for i in range(1, n): yield campur(A_, B_, halus(i / n))
    elif x.get('tempat') or LAPTOP:   # di laptop halaman tidak bergeser masuk seperti di HP
        n = round(TEMPAT * FPS)
        for i in range(1, n): yield campur(A_, B_, halus(i / n))
    else:
        # Halaman lain masuk dari kanan (seperti pindah halaman di HP), halaman lama ikut bergeser sepertiganya.
        n = round((x['b'] - x['a']) * FPS); bay = np.linspace(.80, 1, 40, dtype=np.float32)[None, :, None]
        for i in range(1, n):
            u = halus(i / n); g = W - round(W * u); f = np.empty_like(B_); d = round(W * .3 * u)
            f[:, :W - d] = A_[:, d:]; f[:, W - d:] = B_[:, :d]
            if g < W: f[:, g:] = B_[:, :W - g]
            s = max(0, g - 40); f[:, s:g] = (f[:, s:g].astype(np.float32) * bay[:, 40 - (g - s):]).astype(np.uint8)
            yield f


def beda(a, b, k):
    s = W / LCSS; x0, y0, x1, y1 = (int(max(0, v * s)) for v in (k['x'], k['y'], k['x'] + k['w'], k['y'] + k['h']))
    return np.abs(a[y0:y1:2, x0:x1:2].astype(np.int16) - b[y0:y1:2, x0:x1:2].astype(np.int16)).mean() > 3


def kerjakan(arg):
    """Satu potongan → potongan video [f0, f1) + ketukan."""
    n, B, f0, f1, tulis = arg; map_ = f'{A.reel}/{n:02d}'; keadaan, AWAS = [], []  # keadaan: (a, b, gambar sebelum, gambar sesudah, no)
    enc = None
    if tulis:
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'animation',
                                '-crf', '15', '-g', '60', '-threads', '2', '-pix_fmt', 'yuv420p', '-bsf:v', 'h264_metadata=matrix_coefficients=5:video_full_range_flag=0', f'{A.kerja}/{n:02d}.mp4'], stdin=subprocess.PIPE)
    di = f0; kini = buka(f'{map_}/{B[0]["gambar"]}'); buf = yuv(kini)
    def tahan(sampai):
        nonlocal di
        while di < sampai:
            if enc: enc.stdin.write(buf)
            di += 1
    def pasang(im):
        nonlocal kini, buf
        kini = im
        if enc: buf = yuv(im)
    for x in B[1:]:
        if x['jenis'] == 'sorot': continue
        seb = kini; fa = round(x['a'] * FPS); tahan(fa)
        if di > fa: AWAS.append(f'{n:02d} butir {x["no"]} {x.get("label")}: gambar sebelumnya belum selesai berganti ({(di - fa) / FPS:.2f} dtk)')
        if 'bingkai' in x:
            jml = len(x['bingkai'])
            for i, b in enumerate(x['bingkai']):
                im = buka(f'{map_}/{b}') if enc or i == jml - 1 else kini
                keadaan_akhir = round((x['a'] + (x['per'] * (i + 1) if x['jenis'] == 'ketik' else (i + 1) * (x['b'] - x['a']) / jml)) * FPS)
                pasang(im); tahan(keadaan_akhir)
        else:
            im = buka(f'{map_}/{x["gambar"]}'); mulai = di
            for f in ganti(x, seb, im) if enc or x['jenis'] == 'klik' else ():
                if enc: enc.stdin.write(yuv(f))
                di += 1
            pasang(im); x['b'] = max(di, round(x['b'] * FPS) if x['jenis'] != 'klik' else di) / FPS
        keadaan.append((x['a'], x['b'], seb, kini, x['no'], x.get('lembar', '')))
    # Butir terakhir yang melewati ujung potongan memanjangkan videonya: semua potongan sesudahnya jadi terlambat dari suara (A04).
    if di > f1: AWAS.append(f'{n:02d}: butir terakhir melewati ujung potongan {(di - f1) / FPS:.2f} dtk, majukan')
    tahan(f1)
    if enc:
        enc.stdin.close()
        if enc.wait(): sys.exit(f'ffmpeg gagal di potongan {n}')
    # Ketukan: kotak hanya tampil selama isinya sudah benar.
    ket = []
    for x in B:
        if x['jenis'] not in ('klik', 'sorot', 'seret'): continue
        k = x['kotak']; t = x['t']
        ubah = [(a, b) for a, b, s, d, no, _ in keadaan if not (x['jenis'] in ('klik', 'seret') and no == x['no']) and beda(s, d, k)]
        sejak = max([b for a, b in ubah if a <= t + .02], default=None); habis = min([a for a, b in ubah if a > t + .02], default=None)
        r = {'t': round(t, 3), **k, 'label': x.get('nama') or x['label']}
        if x['jenis'] in ('klik', 'seret'):
            r['dahulu'] = .9
            if x['jenis'] == 'seret': r['seret'] = {**x['ke'], 'lama': x['lama']}
        else:
            r['sorot'] = True; r['lama'] = round(x['akhir'] - t, 3)
            sejak = max(sejak or 0, t - .25)
            if habis and habis < x['akhir'] + .4: r['tampilSampai'] = round(habis - .02, 3)
        if 'fokusY' in x: r['fokusY'] = x['fokusY']  # kamera berpusat di sini, bukan di tengah kotak
        if sejak and sejak > t - (1 if x['jenis'] == 'sorot' else .9): r['tampilSejak'] = round(sejak + .02, 3)
        if x['jenis'] in ('klik', 'seret') and ket and ket[-1][0].get('sorot'): r['dahulu'] = round(min(.9, max(.45, t - ket[-1][1]['akhir'] - .02)), 3)
        ket.append((r, x))
    return n, ket, [(a, b, no, l) for a, b, _, _, no, l in keadaan], AWAS


def main():
    S = potongan(); akhir = N['potong']['selesai']; pilih = {int(x) for x in A.segmen.split(',')} if A.segmen else set(range(1, len(S) + 1))
    J = [jadwal(n, s) for n, s in enumerate(S, 1)]
    # Di sela analogi gambar akhir potongan ditahan, lalu diganti gambar awal potongan berikutnya di tengah sela.
    batas = [0] + [round((S[i][3] + S[i + 1][2]) / 2 * FPS) for i in range(len(S) - 1)] + [round(akhir * FPS)]
    os.makedirs(A.kerja, exist_ok=True); os.makedirs(A.keluar, exist_ok=True)
    kerja = [(n, J[n - 1], batas[n - 1], batas[n], not A.cek and not A.data and n in pilih) for n in range(1, len(S) + 1)]
    kerja.sort(key=lambda x: x[2] - x[3])
    with ProcessPoolExecutor(4) as e: H_ = sorted(e.map(kerjakan, kerja))
    ketukan = []; awas = []
    for (n, ket, ubah, aw), s in zip(H_, S):
        awas += aw; print(f'\n== {n:02d}  k{s[0]}-{s[1]}  {s[2]:.2f}-{s[3]:.2f}')
        baris = [(x['t'], x, r) for r, x in ket] + [(x['t'], x, None) for x in J[n - 1] if x['jenis'] in ('gulir', 'ketik', 'diam')]
        for t, x, r in sorted(baris, key=lambda b: (b[0], b[1]['no'])):
            u = next(((a, b, l) for a, b, no, l in ubah if no == x['no']), None)
            print(f"  {x['no']:>2} {x['jenis']:<6}{t:8.2f} (+{t - KAL[x['k'] - 1]['mulai']:.2f} k{x['k']})", f"s.d. {x['akhir']:.2f}" if 'akhir' in x else f"gambar {u[0]:.2f}-{u[1]:.2f}{' ' + u[2] if u[2] else ''}" if u else '', x.get('label') or '', ' '.join(f'{a}={r[a]}' for a in ('tampilSejak', 'tampilSampai') if r and a in r))
        ketukan += [r for r, _ in ket]
        # Layar diam terlalu lama.
        gerak = sorted([(s[2], s[2] + .9)] + [(a, b) for a, b, *_ in ubah] + [(r['t'] - r['dahulu'], r['t']) if 'dahulu' in r else (r['t'] - .2, x['akhir']) for r, x in ket])
        lalu = s[2]
        for a, b in gerak + [(s[3], s[3])]:
            if a - lalu > 2.6: awas.append(f'{n:02d}: layar diam {a - lalu:.1f} dtk mulai {lalu:.2f}')
            lalu = max(lalu, b)
    ketukan.sort(key=lambda r: r['t'])
    # Lama tiap kotak benar-benar tampil, dihitung seperti KotakSorot di LayarRekaman.tsx.
    def awal(i):
        k, p_ = ketukan[i], ketukan[i - 1] if i else None
        bebas = max(k.get('tampilSejak', 0), p_['t'] + .12 if p_ and not p_.get('sorot') else 0) + (.35 if p_ and k.get('sorot') and not p_.get('sorot') else 0)
        return min(k['t'] - .13, max(bebas, k['t'] - (1 if k.get('sorot') else k['dahulu'])))
    for i, k in enumerate(ketukan):
        habis = min(k['t'] + k['lama'] + .4, k.get('tampilSampai', 9e9), awal(i + 1) if i + 1 < len(ketukan) else 9e9) if k.get('sorot') else k['t']
        lama = habis - awal(i)
        if lama < (.7 if k.get('sorot') else .45): awas.append(f"{'sorot' if k.get('sorot') else 'klik'} {k['label']} ({k['t']:.2f}): kotak tampil cuma {lama:.2f} dtk")
        if i and not k.get('sorot') and not ketukan[i - 1].get('sorot') and k['t'] - ketukan[i - 1]['t'] < .9: awas.append(f"klik {ketukan[i - 1]['label']} lalu {k['label']}: jaraknya {k['t'] - ketukan[i - 1]['t']:.2f} dtk ({k['t']:.2f})")
    print('\n' + '\n'.join('AWAS ' + a for a in awas))
    if A.cek: return
    # Nama situs di bilah alamat: butir bertanda `situs` (halaman toko, lembar Excel); berlaku sampai butir bertanda berikutnya.
    situs = [{'t': 0 if i == 0 else round(x['t'], 3), 'nama': x['situs']} for i, x in enumerate(x for b in J for x in b if x.get('situs'))]
    data = {'lebar': LCSS, 'tinggi': TCSS, **({'bingkai': 'laptop', 'penunjuk': 'kursor', 'situs': situs} if LAPTOP else {}), **({'tampilan': N['tataLayar']} if 'tataLayar' in N else {}), 'durasi': akhir, 'langkah': N['langkah'], 'potongan': [{'mulai': s[2], 'selesai': s[3]} for s in S], 'ketukan': ketukan}
    json.dump(data, open(f'{A.keluar}/{A.id}.json', 'w'), ensure_ascii=False, indent=1)
    if A.data: return
    ada = [f'{A.kerja}/{n:02d}.mp4' for n in range(1, len(S) + 1)]
    if not all(map(os.path.exists, ada)): sys.exit('belum semua potongan ada; jalankan tanpa --segmen')
    open(f'{A.kerja}/daftar.txt', 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in ada))
    mp4 = f'{A.keluar}/{A.id}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{A.kerja}/daftar.txt', '-c', 'copy', '-movflags', '+faststart', mp4], check=True)
    q = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=width,height,avg_frame_rate,nb_read_packets,color_space', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout.strip()
    print(mp4, q, '| seharusnya', round(akhir * FPS), 'bingkai')


if __name__ == '__main__': main()
