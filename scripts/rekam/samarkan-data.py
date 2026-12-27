#!/usr/bin/env python3
"""Mengganti nomor HP, password, email, dan alamat di potret rekaman dengan titik (SOP 5ah). Isi aslinya hilang dari gambar, bukan diburamkan.

  python3 scripts/rekam/samarkan-data.py --dari <reel asli> --ke <reel baru> --ocr <folder tsv> [--rahasia 4c7zag88d5,123456789]
  python3 scripts/rekam/samarkan-data.py --ocr-saja --dari <reel> --ocr <folder tsv>      # OCR semua potret, bisa dilanjutkan

Dua tahap: (1) OCR tiap potret, (2) potongan yang sudah ketemu dicari lagi di potret lain (saat digulir OCR sering melewatkan tulisan yang
terpotong kepala halaman). Perlu tesseract (ind+eng), numpy, Pillow, opencv-python-headless. Sesudahnya OCR ulang <reel baru> harus bersih.
"""
import argparse, collections, csv, glob, json, os, re, shutil, subprocess
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

p = argparse.ArgumentParser(); p.add_argument('--dari', required=True); p.add_argument('--ke'); p.add_argument('--ocr', required=True)
p.add_argument('--ocr-saja', action='store_true'); p.add_argument('--rahasia', default=''); p.add_argument('--tambah', default='{}'); A = p.parse_args()
# Kotak yang tidak terbaca OCR (isian berbingkai warna): {"13/017.png": [[x0, y0, x1, y1]]}
TAMBAH = {f: [tuple(k) for k in K] for f, K in json.loads(A.tambah).items()}
RAHASIA = [r for r in A.rahasia.split(',') if r]
SEMUA = sorted(os.path.relpath(f, A.dari) for f in glob.glob(f'{A.dari}/[0-9]*/*.png'))
tsv = lambda f: f'{A.ocr}/{f.replace("/", "_")[:-4]}'


def ocr(f):
    if not os.path.exists(tsv(f) + '.tsv'):
        subprocess.run(['tesseract', f'{A.dari}/{f}', tsv(f), '-l', 'ind+eng', '--psm', '11', 'tsv'], env={**os.environ, 'OMP_THREAD_LIMIT': '1'}, stderr=subprocess.DEVNULL)


def baris(f):
    L = collections.defaultdict(list)
    for r in csv.DictReader(open(tsv(f) + '.tsv'), delimiter='\t', quoting=csv.QUOTE_NONE):
        if (r['text'] or '').strip():
            x, y, w, h = (int(r[k]) for k in ('left', 'top', 'width', 'height')); L[r['block_num'], r['par_num'], r['line_num']].append((r['text'], x, y, x + w, y + h))
    return L.values()


def latar(g, x0, y0, x1, y1):
    """Warna latar terbanyak; dibulatkan dulu supaya latar bergradasi (dekat bilah bawah) tidak kalah oleh warna tulisannya."""
    k = g[y0:y1, x0:x1].reshape(-1, 3).astype(int); kode = (k // 32) @ np.array([64, 8, 1]); v, n = np.unique(kode, return_counts=True); return k[kode == v[n.argmax()]].mean(0)


def huruf(g, x0, y0, x1, y1):
    """Kolom mulai-selesai tiap huruf di kotak itu."""
    b = latar(g, x0, y0, x1, y1); isi = (np.abs(g[y0:y1, x0:x1].astype(int) - b).max(2) > 60).any(0); tepi = np.flatnonzero(np.diff(np.r_[0, isi.astype(int), 0]))
    return [(x0 + a, x0 + z) for a, z in zip(tepi[::2], tepi[1::2])]


def titik(g, x0, y0, x1, y1, tinta, boleh=None):
    """Tutup kotak dengan warna latar tiap barisnya, lalu gambar titik sebesar huruf kecil berwarna tulisan aslinya. `boleh` = baris yang terlihat."""
    H = g.shape[0]; ada = [y for y in range(max(0, y0), min(H, y1)) if boleh is None or y in boleh]; b = latar(g[ada], x0, 0, x1, len(ada)); batas = .3 * np.abs(tinta - b).max(); t = y1 - y0; r = t * .13; cy = (y0 + y1) / 2; n = max(1, round((x1 - x0) / (t * .46))); xx = np.arange(x0, x1); pusat = x0 + (np.arange(n) + .5) * (x1 - x0) / n
    for y in ada:
        k = g[y, x0:x1].astype(float); dekat = k[np.abs(k - b).max(1) < batas]; dasar = dekat.mean(0) if len(dekat) > 4 else b
        a = np.clip(r + .5 - np.hypot(xx[:, None] - pusat, y + .5 - cy), 0, 1).max(1)[:, None]; g[y, x0:x1] = (dasar * (1 - a) + tinta * a).astype(np.uint8)


def baris_sama(kini, y0, asal, ay, x0, x1, t):
    """Baris di `kini` yang isinya tulisan yang sama dengan kotak di `asal` (tidak peduli terang-gelap). Baris kosong dilewati: tidak perlu ditutup."""
    ada = set(); h = kini.shape[0]
    for d in range(-4, t + 4):
        if not 0 <= ay + d < h: continue
        R = asal[ay + d, x0:x1].astype(float); R -= R.mean()
        if R.std() < 3: continue
        for j in range(-3, 4):
            if not 0 <= y0 + d + j < h: continue
            B = kini[y0 + d + j, x0:x1].astype(float); B -= B.mean()
            if B.std() > .8 and (B * R).mean() / (B.std() * R.std()) > .72: ada.add(y0 + d); break
    # Baris di sela yang terlewat ikut ditutup, asal diapit tulisan yang sama.
    return {y for y in range(min(ada), max(ada) + 1)} if len(ada) > 3 else set()


def gulir(arg):
    """Satu gerakan gulir: kotak dari semua bingkainya digeser ke bingkai lain menurut jarak gulirnya, jadi baris yang baru terlihat separuh ikut tertutup."""
    import cv2; cv2.setNumThreads(1)
    F, T = arg; abu = [cv2.cvtColor(cv2.imread(f'{A.dari}/{f}'), cv2.COLOR_BGR2GRAY) for f in F]; h = abu[0].shape[0]; geser = [0]
    # Potongan acuan diambil dari bagian yang memang bergeser: bilah aksi yang diam di bawah membuat jaraknya terbaca 0 (A32).
    ubah = np.flatnonzero((np.max([np.abs(a.astype(int) - abu[0]).max(1) for a in abu[1:]] or [np.zeros(h)], axis=0) > 25)); m0, m1 = (ubah[0], ubah[-1]) if len(ubah) else (0, h - 1)
    p0, p1 = (int(h * .4), int(h * .68)) if m0 < h * .3 and m1 > h * .8 else (int(m0 + (m1 - m0) * .3), int(m0 + (m1 - m0) * .7))
    for a, b in zip(abu, abu[1:]):
        hsl = cv2.matchTemplate(b[:, ::3], a[p0:p1, ::3], cv2.TM_SQDIFF); geser.append(geser[-1] + p0 - int(np.unravel_index(hsl.argmin(), hsl.shape)[0]))
    if geser[-1] == 0: return []
    semua = []  # (kotak di koordinat halaman, bingkai asalnya, y di bingkai asalnya)
    for i, f in enumerate(F):
        for x0, y0, x1, y1 in sorted(T[f], key=lambda k: k[0] - k[2]):
            y = y0 + geser[i]; c = next((c for c in semua if abs(c[0] - x0) < 40 and abs(c[1] - y) < 24), None)
            if not c: semua.append([x0, y, x1, y1 - y0, i, y0])
            elif x1 - x0 > c[2] - c[0] + 6 or (x1 - x0 >= c[2] - c[0] - 6 and y1 - y0 > c[3]): c[:] = [x0, y, x1, y1 - y0, i, y0]
    hasil = []
    for i, f in enumerate(F):
        K = []
        for x0, y, x1, t, ai, ay in semua:
            # Hanya baris yang isinya memang tulisan itu: kepala halaman, tab, dan bilah bawah tidak boleh ditimpa.
            y0 = y - geser[i]; ada = baris_sama(abu[i], y0, abu[ai], ay, x0, x1, t)
            if ada: K.append(((x0, y0, x1, y0 + t), ada))
        # Yang terbaca di bingkai ini sendiri lebih tepat daripada taksiran jarak gulir (meleset 6 px menyisakan kaki angka, A31): kotaknya menggantikan taksiran.
        sendiri = lambda k: next((b for b in T[f] if abs(b[0] - k[0]) < 40 and abs(b[1] - k[1]) < 24 and b[2] - b[0] > .9 * (k[2] - k[0])), None)
        K = [(k, ada) for k, ada in K if not sendiri(k)] + [(b, None) for b in T[f]]
        hasil.append((f, K))
    return hasil


def rapat(g, x0, y0, x1, y1):
    """Kotak OCR kadang ikut memuat kaki huruf baris di atasnya: ambil pita tulisan tertinggi saja, supaya titiknya di tengah baris (A31)."""
    b = latar(g, x0, y0, x1, y1); isi = (np.abs(g[y0:y1, x0:x1].astype(int) - b).max(2) > 60).any(1); tepi = np.flatnonzero(np.diff(np.r_[0, isi.astype(int), 0])); pita = max(zip(tepi[::2], tepi[1::2]), key=lambda q: q[1] - q[0], default=(0, y1 - y0))
    return y0 + int(pita[0]), y0 + int(pita[1])


def cari(g, f):
    """Kotak yang harus ditutup: (x0, y0, x1, y1)."""
    H = []
    for l in baris(f):
        teks = ' '.join(w[0] for w in l); jl = next((i for i, w in enumerate(l) if re.fullmatch(r'Jl\.?', w[0])), None)
        if jl is not None and jl + 1 < len(l) and l[jl + 1][0] != '...':
            r = l[jl + 1:]; H.append((r[0][1], min(w[2] for w in r), max(w[3] for w in r), max(w[4] for w in r))); continue
        for t, x0, y0, x1, y1 in l:
            if t.strip('.,') in RAHASIA: H.append((x0, y0, x1, y1)); continue
            # Nomor bertanda hubung di chat ("0812-0000-3112") dan resi ("JX3100261187"): empat angka atau dua huruf awal tetap (A31).
            m = re.fullmatch(r'\W?(?:(0\d{3})-\d{4}-\d{3,5}|(JNE|J[XPTZO]|TK|SPX|TLJ|CM)[A-Z]{0,2}[\dOl]{6,})\W?', t)
            if m:
                k = huruf(g, x0, y0, x1, y1); n = len(m[1] or m[2]); H.append((k[n][0] if len(k) >= len(t) - 1 else round(x0 + (x1 - x0) * n / len(t)), y0, x1, y1)); continue
            if re.fullmatch(r'[\w.-]+@[\w.-]*\w', t):
                k = huruf(g, x0, y0, x1, y1); H.append((k[1][0], y0, x1, y1)); continue
            m = re.search(r'(08[\d/]{3,})$', t)
            if m and len(m[1]) > 4:
                if y1 - y0 > 36: y0, y1 = rapat(g, round(x1 - (x1 - x0) * .5), y0, x1, y1)
                n = len(m[1]); k = huruf(g, x0, y0, x1, y1)[-n:]  # huruf yang menempel: taksir dari lebar rata-rata
                H.append((k[4][0] if len(k) == n else round(x1 - (x1 - x0) * (n - 4) / len(t)), y0, x1, y1)); continue
            if re.fullmatch(r'\d{5}', t) and re.search(r'(Barat|Timur|Tengah|Jakarta|Banten|Yogyakarta),?\s+\d{5}$', teks): H.append((x0, y0, x1, y1))
        # Kecamatan di depan "Bandung, Jawa Barat, 40132" (label kirim, A32).
        if re.match(r'\w+, \w+, (Jawa|DKI|Banten|DI)\b.*\d{5}$', teks): t, x0, y0, x1, y1 = l[0]; H.append((x0, y0, huruf(g, x0, y0, x1, y1)[-1][0] - 1, y1))
    return H


def diam(arg):
    """Potret diam berurutan di satu langkah: tulisan di tempat yang sama tapi digelapkan atau separuh tertutup lembar pilihan."""
    F, T = arg; abu = {f: np.array(Image.open(f'{A.dari}/{f}').convert('L')) for f in F}; hasil = []
    for i, f in enumerate(F):
        K = []
        for g in F[max(0, i - 8):i + 9]:
            for x0, y0, x1, y1 in T[g] if g != f else []:
                if any(abs(x0 - k[0][0]) < 60 and abs(y0 - k[0][1]) < 24 and x1 - x0 < k[0][2] - k[0][0] + 9 for k in K) or any(abs(y0 - k[1]) < 24 and k[0] < x0 + 40 and k[2] > x1 - 40 for k in T[f]): continue
                ada = baris_sama(abu[f], y0, abu[g], y0, x0, x1, y1 - y0)
                if ada: K.append(((x0, y0, x1, y1), ada))
        hasil.append((f, K))
    return hasil


def tahap1(f):
    g = np.array(Image.open(f'{A.dari}/{f}').convert('RGB')); return f, cari(g, f) + TAMBAH.get(f, [])


def tahap2(arg):
    import cv2; cv2.setNumThreads(1)
    f, H, contoh, gerak, tetap = arg; g = np.array(Image.open(f'{A.dari}/{f}').convert('RGB')); semua = list(H) + [k for k, _ in tetap]; tambahan = 0; K = 3  # dicocokkan di ukuran sepertiga: cepat, letaknya masih cukup teliti
    kecil = lambda a: cv2.resize(a, (a.shape[1] // K, a.shape[0] // K), interpolation=cv2.INTER_AREA)
    abu = kecil(cv2.cvtColor(g, cv2.COLOR_RGB2GRAY)); tinggi = g.shape[0]
    tertutup = lambda x0, y0, x1, y1: any(min(x1, b[2]) - max(x0, b[0]) > .6 * (x1 - x0) and min(y1, b[3]) - max(y0, b[1]) > .5 * (y1 - y0) for b in semua)
    # Pencocokan tidak peduli terang-gelap, jadi halaman yang digelapkan di belakang lembar pilihan ikut ketemu.
    for dx, pot in contoh if gerak is None else []:
        q = kecil(pot); t, w = q.shape; X0 = max(0, dx // K - 2)
        # Utuh, separuh atas (terpotong bilah bawah), separuh bawah (terpotong kepala halaman).
        for y0, y1 in ((0, t), (0, t // 2 + 1), (t // 2 - 1, t)):
            c = q[y0:y1]; jalur = abu[:, X0:dx // K + w + 3]
            if c.std() < 8 or jalur.shape[1] < w: continue
            hsl = cv2.matchTemplate(jalur, c, cv2.TM_CCOEFF_NORMED)
            for y, x in zip(*np.where(hsl > .85)):
                k = ((X0 + x) * K, max(0, (y - y0) * K), (X0 + x + w) * K, min(tinggi, (y - y0 + t) * K))
                if not tertutup(*k): semua.append(k); tambahan += 1
    # Separuh huruf yang terpotong bilah bawah atau kepala halaman hilang di ukuran sepertiga: dicari lagi di ukuran asli (A32).
    terlihat = dict(tetap); penuh = cv2.cvtColor(g, cv2.COLOR_RGB2GRAY) if gerak is None and contoh else None
    for dx, pot in contoh if gerak is None else []:
        t, w = pot.shape
        if w < 100: continue
        for y0, y1 in ((0, t // 2), (t - t // 2, t), (0, t // 4), (t - t // 4, t)):
            c = pot[y0:y1]; X0 = max(0, dx - 4); jalur = penuh[:, X0:dx + w + 5]
            if c.std() < 8 or jalur.shape[1] < w: continue
            hsl = cv2.matchTemplate(jalur, c, cv2.TM_CCOEFF_NORMED)
            for y, x in zip(*np.where(hsl > .8)):
                k = (int(X0 + x), max(0, int(y - y0)), int(X0 + x + w), min(tinggi, int(y - y0 + t)))
                if tertutup(*k): continue
                # Hanya baris yang memang bertulisan: bilah atau kepala halaman yang memotongnya tidak ditimpa.
                a, b = int(y), int(y + y1 - y0); isi = lambda j: 0 <= j < tinggi and penuh[j, k[0]:k[2]].std() > 3
                while b < k[3] and isi(b): b += 1
                while a > k[1] and isi(a - 1): a -= 1
                semua.append(k); terlihat[k] = set(range(a, b)); tambahan += 1; print('  separuh:', f, k, round(float(hsl[y, x]), 2), flush=True)
    asli = g.copy()
    for (x0, y0, x1, y1), boleh in gerak if gerak is not None else [(k, terlihat.get(k)) for k in semua]:
        x0, y0, x1, y1 = max(0, x0 - 2), y0 - 5, min(g.shape[1], x1 + 3), y1 + 5; Y0, Y1 = max(0, y0), min(g.shape[0], y1)
        if Y1 - Y0 < 3: continue
        r = [y for y in range(Y0, Y1) if boleh is None or y in boleh]
        if len(r) < 3: continue
        k = asli[r][:, x0:x1].reshape(-1, 3).astype(int); b = latar(asli[r], x0, 0, x1, len(r)); j = np.abs(k - b).max(1)
        if j.max() < 12: continue
        titik(g, x0, y0, x1, y1, k[j >= .8 * j.max()].mean(0), boleh)
    os.makedirs(os.path.dirname(f'{A.ke}/{f}'), exist_ok=True); Image.fromarray(g).save(f'{A.ke}/{f}', compress_level=1); return f, len(gerak if gerak is not None else semua), tambahan


if __name__ == '__main__':
    os.makedirs(A.ocr, exist_ok=True)
    with ProcessPoolExecutor(os.cpu_count()) as P:
        list(P.map(ocr, SEMUA, chunksize=4))
        if not A.ocr_saja:
            T = dict(P.map(tahap1, SEMUA, chunksize=8)); contoh = {}
            for f, H in T.items():
                if not H: continue
                g = np.array(Image.open(f'{A.dari}/{f}').convert('L'))
                for x0, y0, x1, y1 in H:
                    if x1 - x0 < 140 or y1 - y0 < 15: continue  # potongan pendek (kecamatan, kode pos) atau setipis itu cocok dengan apa saja (menimpa label J&T, A32; nama pelanggan, A31)
                    # Satu contoh per isi: kunci = letak x, lebar, dan gambar yang dikecilkan.
                    pot = g[y0:y1, x0:x1]; kunci = (x0 // 9, (x1 - x0) // 24, int(pot.mean()) // 24, round(y1 - y0, -1)); contoh.setdefault(kunci, (x0, pot))
            urut = sorted(contoh.values(), key=lambda c: -c[1].shape[1]); gerak = {}; kelompok = []; tetap = {}; urutan = []
            for r in sorted(glob.glob(f'{A.dari}/[0-9]*/reel.json')):
                d = os.path.basename(os.path.dirname(r)); B = [b for b in json.load(open(r))['butir'] if 'gambar' in b or 'bingkai' in b]
                kelompok += [([f'{d}/{x}' for x in b['bingkai']], T) for b in B if b['jenis'] == 'gulir']
                urutan.append(([f'{d}/{x}' for b in B for x in ([b['gambar']] if 'gambar' in b else b['bingkai'][-1:])], T))
            for G in P.map(diam, urutan): tetap.update(G)
            for G in P.map(gulir, kelompok):
                for f, K in G: gerak[f] = K
            hasil = list(P.map(tahap2, [(f, T[f], urut, gerak.get(f), tetap.get(f, [])) for f in SEMUA], chunksize=4))
            for r in glob.glob(f'{A.dari}/[0-9]*/reel.json'): shutil.copy(r, f'{A.ke}/{os.path.relpath(r, A.dari)}')
            print(f'{len(SEMUA)} potret, {len(contoh)} contoh, {sum(1 for h in hasil if h[1])} potret ditutup, {sum(h[2] for h in hasil)} kotak tambahan dari tahap 2')
            for h in hasil:
                if h[2]: print('  tahap 2:', *h)
