"""Cek video jadinya, bukan datanya (SOP 5w dan 5y; A03, 24 Des 2026). Jalankan pada pratinjau dan pada render penuh.

  python3 scripts/cek-hasil.py <id> <video.mp4>

1. Kedipan: layar lain yang menyela 1-6 bingkai lalu kembali seperti semula. Semua bingkai dipindai.
2. Sambungan potongan (render-potongan.mjs): gambar yang meloncat tepat di bingkai sambungan.
3. Dua klik berjarak < 1,2 dtk: potret -0,7 s.d. +0,4 dtk untuk dilihat sendiri.
4. Suara: tiap kalimat narasi terdengar tepat waktu (dicocokkan dengan mp3 aslinya), dan musiknya tidak pernah bolong di sela narasi.
Potretnya di out/qa/<id>-hasil/. Ada butir 1, 2, atau 4 yang GAGAL = keluar dengan kode 2.
"""
import json, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ID, MP4 = sys.argv[1:3]
MENDATAR = '-mendatar' in os.path.basename(MP4)
FPS, JUDUL, W, H = 60, 3, *((192, 108) if MENDATAR else (108, 192))
KELUAR = f"out/qa/{ID}{'-mendatar' if MENDATAR else ''}-hasil"
nas = json.load(open(f'naskah/tutorial/{ID}.json'))
rek = json.load(open(f"public/{nas['rekaman']}.json"))
menit = lambda f: f'{int(f // FPS // 60)}:{f / FPS % 60:05.2f}'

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
    hasil = []
    for f, k in sorted(temu):
        if not hasil or f - hasil[-1][0] >= 30:
            hasil.append((f, k))
    return hasil

def lembar(nama, daftar, kolom, lebar=220):
    """daftar = [(nomor bingkai, label)]"""
    tinggi = round(lebar * H / W)
    huruf = ImageFont.load_default(14)
    o = Image.new('RGB', (kolom * (lebar + 4), -(-len(daftar) // kolom) * (tinggi + 22)), 'white')
    g = ImageDraw.Draw(o)
    gugus = []
    for f in sorted({f for f, _ in daftar}):
        if gugus and f - gugus[-1][-1] < 120:
            gugus[-1].append(f)
        else:
            gugus.append([f])
    gambar = {}
    for gg in gugus:
        pilih = '+'.join(f'eq(n,{f - gg[0]})' for f in gg)
        b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(0, gg[0] - .4) / FPS:.5f}', '-i', MP4, '-vf', f"select='{pilih}',scale={lebar}:{tinggi}",
                            '-vsync', '0', '-frames:v', str(len(gg)), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
        for f, x in zip(gg, np.frombuffer(b, np.uint8).reshape(-1, tinggi, lebar, 3)):
            gambar[f] = Image.fromarray(x)
    for i, (f, l) in enumerate(daftar):
        x, y = (i % kolom) * (lebar + 4), (i // kolom) * (tinggi + 22)
        g.text((x + 3, y + 2), l, fill='black', font=huruf)
        if f in gambar:
            o.paste(gambar[f], (x, y + 20))
    o.save(f'{KELUAR}/{nama}.png')
    print(f'  lihat {KELUAR}/{nama}.png')

shutil.rmtree(KELUAR, ignore_errors=True)
os.makedirs(KELUAR)
petak, beda = pindai()
N = len(petak)
print(f'{N} bingkai ({menit(N)})')

kedip = cari_kedipan(petak)
print(f'{len(kedip)} kedipan')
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

R = 16000
def suara(berkas):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', berkas, '-vn', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)
dB = lambda x: 20 * np.log10(max(1e-6, float(np.sqrt(np.mean(np.square(x))))))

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
