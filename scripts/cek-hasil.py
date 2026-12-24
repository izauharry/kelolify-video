"""Cek video jadinya, bukan datanya (SOP 5w dan 5y; A03, 24 Des 2026). Jalankan pada pratinjau dan pada render penuh.

  python3 scripts/cek-hasil.py <id> <video.mp4>
  python3 scripts/cek-hasil.py <id> <video penuh.mp4> --banding <pratinjau.mp4>   # render penuh saja, boleh berbarengan dengan perintah di atas

1. Kedipan: layar lain yang menyela 1-6 bingkai lalu kembali seperti semula. Semua bingkai dipindai.
2. Sambungan potongan (render-potongan.mjs): gambar yang meloncat tepat di bingkai sambungan.
3. Dua klik berjarak < 1,2 dtk: potret -0,7 s.d. +0,4 dtk untuk dilihat sendiri.
4. Suara: tiap kalimat narasi terdengar tepat waktu (dicocokkan dengan mp3 aslinya), dan musiknya tidak pernah bolong di sela narasi.
5. --banding: render penuh harus sama dengan pratinjau yang sudah disetujui (gambar atau huruf yang hilang di mesin lain, warna bergeser, suara
   lain). Tiap petak yang diam dibandingkan, 30 bingkai per detik; petak yang bergerak dilewati karena hanya render penuh yang memakai motion blur.
Potretnya di out/qa/<id>-hasil/ (butir 5: out/qa/<id>-banding/). Ada butir 1, 2, 4, atau 5 yang GAGAL = keluar dengan kode 2.
"""
import json, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ID, MP4 = sys.argv[1:3]
MENDATAR = '-mendatar' in os.path.basename(MP4)
ACUAN = sys.argv[sys.argv.index('--banding') + 1] if '--banding' in sys.argv else None
FPS, JUDUL, W, H = 60, 3, *((192, 108) if MENDATAR else (108, 192))
KELUAR = f"out/qa/{ID}{'-mendatar' if MENDATAR else ''}-{'banding' if ACUAN else 'hasil'}"
sys.stdout.reconfigure(encoding='utf-8')  # Windows memakai cp1252
nas = json.load(open(f'naskah/tutorial/{ID}.json', encoding='utf-8'))
rek = json.load(open(f"public/{nas['rekaman']}.json", encoding='utf-8'))
menit = lambda f: f'{int(f // FPS // 60)}:{f / FPS % 60:05.2f}'

R = 16000
def suara(berkas):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', berkas, '-vn', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)
dB = lambda x: 20 * np.log10(max(1e-6, float(np.sqrt(np.mean(np.square(x))))))

def pindai():
    """Rata-rata tiap petak 12 x 12 titik (untuk kedipan) dan beda tiap bingkai dengan bingkai sebelumnya (untuk sambungan)."""
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', MP4, '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    petak, beda, lalu = [], [], None
    while True:
        b = p.stdout.read(W * H * 600)
        n = len(b) // (W * H)
        if not n:
            break
        a = np.frombuffer(b[:n * W * H], np.uint8).reshape(n, H, W).astype(np.float32)
        petak.append(a.reshape(n, H // 12, 12, W // 12, 12).mean(axis=(2, 4)))
        beda.append(np.abs(np.diff(a, axis=0, prepend=a[:1] if lalu is None else lalu)).mean(axis=(1, 2)))
        lalu = a[-1:]
    if p.wait():
        sys.exit(f'ffmpeg gagal membaca {MP4}')
    return np.concatenate(petak), np.concatenate(beda)

def cari_kedipan(P):
    temu = []
    for k in range(1, 7):
        a, c = P[:len(P) - k - 1], P[k + 1:]
        m = P[1 + (k - 1) // 2:][:len(a)]
        jarak = lambda x, y: np.abs(x - y).reshape(len(a), -1).mean(axis=1)
        sama, beda = jarak(a, c), np.minimum(jarak(a, m), jarak(c, m))
        temu += [(int(i) + 1, k) for i in np.where((beda > 5) & (sama < .45 * beda))[0]]
    hasil, gulir = [], []
    for f, k in sorted(temu):
        if not hasil or f - hasil[-1][0] >= 30:
            (gulir if guliran(f, k) else hasil).append((f, k))
    return hasil, gulir

def guliran(f, k):
    """Daftar berbaris kembar yang digulir tampak "kembali seperti semula" tiap satu baris (A08, Riwayat). Bukan kedipan bila SETIAP bingkai
    di situ adalah bingkai sebelumnya yang bergeser naik (atau semuanya turun); titik yang tetap di tempat (bar, subtitle) boleh diam."""
    w, h, n = 270, 480, k + 2
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{(f - 1 - .4) / FPS:.5f}', '-i', MP4, '-vf', f'scale={w}:{h}:flags=area,format=gray', '-frames:v', str(n), '-f', 'rawvideo', '-'],
                       capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.uint8).reshape(-1, h, w).astype(np.float32)
    def pas(a, c, s):  # c = a yang naik s titik
        a, c, diam = (a[s:], c[:-s], np.abs(c - a)[:-s]) if s > 0 else (a[:s], c[-s:], np.abs(c - a)[-s:])
        return np.minimum(np.abs(c - a), diam).mean() / max(diam.mean(), 1e-6)
    return any(all(min(pas(a, c, arah * s) for s in range(1, 41)) < .35 for a, c in zip(x, x[1:])) for arah in (1, -1))

def lembar(nama, daftar, kolom, lebar=220):
    """daftar = [(nomor bingkai, label)] atau [(nomor bingkai, label, video lain)]"""
    tinggi = round(lebar * H / W)
    huruf = ImageFont.load_default(14)
    o = Image.new('RGB', (kolom * (lebar + 4), -(-len(daftar) // kolom) * (tinggi + 22)), 'white')
    g = ImageDraw.Draw(o)
    gugus = []
    for v, f in sorted({((d[2:] or (MP4,))[0], d[0]) for d in daftar}):
        if gugus and v == gugus[-1][0] and f - gugus[-1][1][-1] < 120:
            gugus[-1][1].append(f)
        else:
            gugus.append((v, [f]))
    gambar = {}
    for v, gg in gugus:
        pilih = '+'.join(f'eq(n,{f - gg[0]})' for f in gg)
        b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(0, gg[0] - .4) / FPS:.5f}', '-i', v, '-vf', f"select='{pilih}',scale={lebar}:{tinggi}",
                            '-fps_mode', 'passthrough', '-frames:v', str(len(gg)), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
        for f, x in zip(gg, np.frombuffer(b, np.uint8).reshape(-1, tinggi, lebar, 3)):
            gambar[v, f] = Image.fromarray(x)
    for i, (f, l, *v) in enumerate(daftar):
        x, y = (i % kolom) * (lebar + 4), (i // kolom) * (tinggi + 22)
        g.text((x + 3, y + 2), l, fill='black', font=huruf)
        if ((v or [MP4])[0], f) in gambar:
            o.paste(gambar[(v or [MP4])[0], f], (x, y + 20))
    o.save(f'{KELUAR}/{nama}.png')
    print(f'  lihat {KELUAR}/{nama}.png')

def banding():
    """Beda penuh dan pratinjau per petak 12 x 12 titik. Diam = petak itu di pratinjau tidak berubah dari 4 bingkai sebelum s.d. 4 bingkai sesudahnya."""
    jumlah = [int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout) for f in (MP4, ACUAN)]
    if jumlah[0] != jumlah[1]:
        print(f'  GAGAL jumlah bingkainya beda: {jumlah[0]} dan {jumlah[1]}')
        return 1
    buka = lambda f: subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f"select='not(mod(n,2))',scale={W}:{H}:flags=area,format=rgb24", '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    rata = lambda x: x.reshape(len(x), H // 12, 12, W // 12, 12, 3).mean(axis=(2, 4, 5), dtype=np.float32)
    selisih = lambda x, y: np.maximum(x, y) - np.minimum(x, y)
    pa, pb = buka(MP4), buka(ACUAN)
    D, T, warna, lalu = [], [], [], None
    while True:
        a, b = (np.frombuffer(p.stdout.read(W * H * 3 * 150), np.uint8).reshape(-1, H, W, 3) for p in (pa, pb))
        if not len(a):
            break
        D.append(rata(selisih(a, b)))
        warna.append(a.mean(axis=(0, 1, 2)) - b.mean(axis=(0, 1, 2)))
        T.append(rata(selisih(b, np.concatenate([b[:1] if lalu is None else lalu, b[:-1]]))))
        lalu = b[-1:]
    D, T = np.concatenate(D), np.pad(np.concatenate(T), ((1, 2), (0, 0), (0, 0)))
    diam = np.max([T[i:i + len(D)] for i in range(4)], axis=0) < .3
    M = np.where(diam, D, 0).reshape(len(D), -1)
    puncak, salah = np.repeat(M.max(axis=1), 2), []
    for f in np.where(puncak > 10)[0]:
        if not salah or f - salah[-1][1] > 30:
            salah.append([int(f), int(f)])
        salah[-1][1] = int(f)
    print(f'{len(D)} bingkai dibandingkan, {diam.mean():.0%} petaknya diam: beda biasa {np.median(D[diam]):.1f}, terbesar {puncak.max():.1f} dari 255, {len(salah)} GAGAL (batas 10)')
    for a, b in salah[:20]:
        print(f'  GAGAL {menit(a)} s.d. {menit(b)}: gambarnya beda dari pratinjau ({puncak[a:b + 1].max():.0f})')
    warna = np.array(warna)
    geser = warna[np.abs(warna).max(axis=1).argmax()]
    print(f"warna bergeser paling jauh {' '.join(f'{x:+.1f}' for x in geser)} dari 255 (merah hijau biru, rata-rata 5 detik, batas 2)")
    if np.abs(geser).max() > 2:
        print('  GAGAL warna render penuh tidak sama dengan pratinjau')
        salah.append(None)
    # Suara: selisih kedua suara tiap setengah detik. Suara yang sama tetapi disandikan ulang tersisa jauh di bawah suaranya sendiri.
    x, y = suara(MP4), suara(ACUAN)
    n = min(len(x), len(y)) // (R // 2)
    sisa = np.array([(dB(x[i:i + R // 2] - y[i:i + R // 2]), dB(y[i:i + R // 2])) for i in range(0, n * (R // 2), R // 2)])
    lain = [i for i, (d, k) in enumerate(sisa) if d > -60 and d > k - 12]
    print(f'suara: selisihnya {np.median(sisa[:, 1] - sisa[:, 0]):.0f} dB di bawah suara pratinjau, {len(lain)} dari {n} setengah detik GAGAL (batas 12); panjangnya {len(x) / R:.2f} dan {len(y) / R:.2f} dtk')
    for i in lain[:10]:
        print(f'  GAGAL suara di {menit(i * FPS // 2)} tidak sama dengan pratinjau')
    salah += lain
    if abs(len(x) - len(y)) > R // 10:
        print('  GAGAL panjang suaranya beda')
        salah.append(None)
    # Dilihat sendiri: 12 saat yang paling beda, penuh di kiri dan pratinjau di kanan.
    pilih = []
    for f in np.argsort(-puncak):
        if all(abs(int(f) - x) > 300 for x in pilih):
            pilih.append(int(f))
        if len(pilih) == 12:
            break
    lembar('banding', [d for f in sorted(pilih) for d in ((f, f'{menit(f)} penuh {puncak[f]:.1f}'), (f, 'pratinjau', ACUAN))], 8)
    return len(salah)

shutil.rmtree(KELUAR, ignore_errors=True)
os.makedirs(KELUAR)
if ACUAN:
    sys.exit(2 if banding() else 0)
petak, beda = pindai()
N = len(petak)
print(f'{N} bingkai ({menit(N)})')

kedip, gulir = cari_kedipan(petak)
print(f'{len(kedip)} kedipan' + (f" (guliran daftar di {', '.join(sorted({menit(f)[:-3] for f, _ in gulir}))} tidak dihitung)" if gulir else ''))
for f, k in kedip:
    print(f'  GAGAL {menit(f)}: layar lain menyela {k} bingkai (bingkai {f})')
if kedip:
    lembar('kedipan', [(f + d, f'{menit(f)} {d:+d}') for f, k in kedip[:20] for d in (-2, -1, 0, 1, 2, 3, 5, 8)], 8)

loncat = 0
if any(k.get('tampilan') == 'analogi' for k in nas['kalimat']):
    daftar = subprocess.run(['node', 'scripts/render-potongan.mjs', ID, '--daftar'], capture_output=True, text=True, check=True).stdout.strip().split('\n')
    potret = []
    for baris in daftar[1:]:
        no, _, c = baris.split()[:3]
        c = int(c)
        sekitar = max(beda[c - 1], beda[c + 1], .25)
        if beda[c] > 3 * sekitar:
            loncat += 1
            print(f'  GAGAL sambungan potongan {no} di {menit(c)}: gambarnya meloncat ({beda[c]:.1f}, sekitarnya {sekitar:.1f})')
        potret += [(c + d, f'{no}: {menit(c)} {d:+d}') for d in (-24, -1, 0, 24)]
    print(f'{len(daftar) - 1} sambungan potongan, {loncat} meloncat')
    lembar('sambungan', potret, 12, 160)

rapat = [b for a, b in zip(rek['ketukan'], rek['ketukan'][1:]) if not a.get('sorot') and not b.get('sorot') and b['t'] - a['t'] < 1.2]
print(f'{len(rapat)} klik menyusul klik lain dalam < 1,2 dtk')
awal = JUDUL - nas['potong']['mulai']
for i in range(0, len(rapat), 5):
    lembar(f'klik-{i // 5 + 1}', [(round((awal + k['t'] + d) * FPS), f"{menit((awal + k['t']) * FPS)} {d:+.2f} {k['label'][:9]}") for k in rapat[i:i + 5] for d in (-.7, -.5, -.3, -.15, 0, .07, .2, .4)], 8)

narasi = [k for k in nas['kalimat'] if k.get('narasi')]
campur = suara(MP4)
with ThreadPoolExecutor(4) as kolam:
    asli = list(kolam.map(suara, [f"public/{k['narasi']}" for k in narasi]))
salah, geser, keras, isi = 0, [], [], np.zeros(len(campur), bool)
for k, x in zip(narasi, asli):
    mulai, tepi = round((awal + k['mulai']) * R), round(.3 * R)
    y = campur[max(0, mulai - tepi):mulai + len(x) + tepi]
    n = len(x) + len(y)
    r = np.fft.irfft(np.fft.rfft(y, n) * np.conj(np.fft.rfft(x, n)), n)[:2 * tepi + 1]
    i = int(np.argmax(r))
    z = y[i:i + len(x)]
    mirip = float(r[i] / (np.linalg.norm(x[:len(z)]) * np.linalg.norm(z) + 1e-9))
    g = (i - min(mulai, tepi)) / R
    geser.append(g)
    keras.append(dB(z))
    isi[max(0, mulai - R // 10):mulai + len(x) + R // 10] = True
    if abs(g) > .06 or mirip < .6:
        salah += 1
        print(f"  GAGAL suara {menit((awal + k['mulai']) * FPS)}: \"{k['teks'][:40]}\" bergeser {g * 1000:+.0f} md, kemiripan {mirip:.2f}")
print(f'{len(narasi)} kalimat narasi, {salah} salah; bergeser {min(geser) * 1000:+.0f} s.d. {max(geser) * 1000:+.0f} md, kerasnya {min(keras):.0f} s.d. {max(keras):.0f} dB')

# Musik hanya terukur sendirian di luar narasi. Pudar 1,5 dtk di akhir memang disengaja.
langkah, jendela = R // 10, 3 * R // 10
sela = [(i, dB(campur[i:i + jendela])) for i in range(0, len(campur) - 2 * R, langkah) if not isi[i:i + jendela].any()]
bolong = [i for i, d in sela if d < -62]
print(f'musik di sela narasi {min(d for _, d in sela):.0f} s.d. {max(d for _, d in sela):.0f} dB, {len(bolong)} bolong')
for i in bolong[:10]:
    print(f'  GAGAL musik tidak terdengar di {menit(i / R * FPS)}')
print(f'panjang suara {len(campur) / R:.2f} dtk, gambar {N / FPS:.2f} dtk')
sys.exit(2 if kedip or loncat or salah or bolong else 0)
