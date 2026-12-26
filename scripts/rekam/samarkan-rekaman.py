"""Ganti nomor HP, alamat, nomor resi, dan rekening di rekaman jadi dengan titik (YouTube/TikTok menghapus video yang memuatnya, 26 Des 2026).

Pakai: python3 scripts/rekam/samarkan-rekaman.py <masuk.mp4> <keluar.mp4>
Butuh: pip install opencv-python-headless, tesseract + ind. Suara dan waktu tidak berubah.
Cara kerja: OCR 2 bingkai/dtk mengumpulkan contoh tiap baris data, lalu SETIAP bingkai dicari contohnya (posisi x tetap, y bergulir,
termasuk baris yang terpotong tepi layar) dan digambar ulang memakai warna di bingkai itu. Gaya: 0899••••••••, Jl. ••••, kecamatan dan
kode pos •••••, JX••••, rekening semua titik; nama orang dan kota tetap. Periksa hasilnya dengan cek-data-pribadi.py.
"""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
from PIL import ImageFont

MASUK, KELUAR = sys.argv[1:3]
cv2.setNumThreads(1)
info = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', MASUK],
                      capture_output=True, text=True, check=True).stdout.strip().split(',')
W, H = int(info[0]), int(info[1]); FPS = round(eval(info[2]))
JENIS = [('hp', re.compile(r'^0?8\d{9,12}$')), ('resi', re.compile(r'^(JX|JP)\d{8,}$')), ('rek', re.compile(r'^\d{10}$')),
         ('jalan', re.compile(r'^Jl\. .*R[TI] ?[O0]\d')), ('kota', re.compile(r'^\w+, Bandung, Jawa Barat \d{5}$'))]
HURUF = ImageFont.truetype('public/font/Inter-variable.ttf', 100)

def bingkai():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', MASUK, '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    while len(b := p.stdout.read(W * H * 3)) == W * H * 3: yield np.frombuffer(b, np.uint8).reshape(H, W, 3)

def baca(g):
    s = subprocess.run(['tesseract', '-', '-', '-l', 'ind', '--psm', '11', 'tsv'], input=cv2.imencode('.png', g)[1].tobytes(), capture_output=True,
                       env={'OMP_THREAD_LIMIT': '1', 'PATH': '/usr/bin:/usr/local/bin'}).stdout.decode()
    baris = {}
    for l in s.split('\n')[1:]:
        c = l.split('\t')
        if len(c) == 12 and c[11].strip(): baris.setdefault(tuple(c[1:5]), []).append((c[11], *map(int, c[6:10])))
    return g, [(' '.join(q[0] for q in v), min(q[1] for q in v), min(q[2] for q in v), max(q[1] + q[3] for q in v), max(q[2] + q[4] for q in v))
               for v in baris.values()]

def ruas(jenis, teks, x0, x1, mono):
    """Potongan [xa, xb] yang disamarkan, dari lebar huruf Inter (atau huruf selebar sama)."""
    lebar = (lambda s: len(s)) if mono else (lambda s: HURUF.getlength(s))
    x = lambda n: x0 + (x1 - x0) * lebar(teks[:n]) / lebar(teks)
    if jenis == 'hp': return [(x(4), x1, 1)]
    if jenis == 'resi': return [(x(2), x1, 1)]
    if jenis == 'rek': return [(x0, x1, 1)]
    if jenis == 'jalan': return [(x(4), x(teks.index(', Bandung')) if ', Bandung' in teks else x1, 1)]
    return [(x0, x(teks.index(',')), 1), (x(len(teks) - 5), x1, 1)]

# 1. Contoh tiap baris.
pola = {}
sampel, lama = [], None
for i, f in enumerate(bingkai()):
    if i % (FPS // 2): continue
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    if lama is None or (cv2.absdiff(g, lama) > 25).sum() > 60: sampel.append(g.copy()); lama = g
with ThreadPoolExecutor(4) as ex:
    for g, L in ex.map(baca, sampel):
        for teks, x0, y0, x1, y1 in L:
            if y1 - y0 > 32 or y0 < 8 or y1 > H - 8: continue
            for jenis, r in JENIS:
                if not r.match(teks): continue
                a, b, c, d = y0 - 5, y1 + 5, x0 - 4, x1 + 6
                t = g[a:b, c:d]
                if t.std() < 8: continue
                if any(q['c'] == c and q['t'].shape == t.shape and cv2.matchTemplate(t, q['t'], cv2.TM_CCOEFF_NORMED)[0, 0] > .97 for q in pola.get(jenis, [])): break
                mono = jenis == 'resi' and t[:, :].shape[1] > 0 and 'JX' in teks and x0 > 100
                seg = []
                kosong = (t.max(0).astype(int) - t.min(0)) < 45
                for xa, xb, _ in ruas(jenis, teks, x0, x1, mono):
                    k = [q for q in range(t.shape[1]) if kosong[q]]  # rapatkan ke celah antar huruf terdekat
                    dekat = lambda v: min([q for q in k if abs(q - (v - c)) <= (3 if jenis == 'hp' else 6)] or [round(v - c)], key=lambda q: abs(q - (v - c)))
                    seg.append((dekat(xa) if xa > x0 else 0, dekat(xb) if xb < x1 else t.shape[1]))
                n = {'hp': [len(teks) - 4], 'resi': [len(teks) - 2], 'rek': [len(teks)], 'kota': [teks.index(',') if ',' in teks else 0, 5]}.get(jenis)
                pola.setdefault(jenis, []).append(dict(jenis=jenis, teks=teks, t=t, c=c, seg=seg, n=n, tinta=(y0 - a, y1 - a), isian=mono or (jenis == 'hp' and y1 - y0 > 18)))
                break
POLA = [q for v in pola.values() for q in v]
print(len(sampel), 'layar,', len(POLA), 'contoh:', {k: len(v) for k, v in pola.items()})
for q in POLA:
    q['kecil'] = cv2.resize(q['t'], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)
    hh = q['t'].shape[0]
    q['bagian'] = [(0, hh)] + [(k, hh) for k in range(8, hh - 11, 4)] + [(0, k) for k in range(hh - 8, 11, -4)]
# Isian HP yang sedang diketik: cukup empat angka pertama, sisanya sampai ujung tinta.
KETIK = [dict(q, t=q['t'][:, :q['seg'][0][0]], ketik=True) for q in pola.get('hp', []) if q['tinta'][1] - q['tinta'][0] > 18]

def cari(strip, t, batas):
    if strip.shape[0] < t.shape[0]: return []
    r = cv2.matchTemplate(strip, t, cv2.TM_CCOEFF_NORMED).max(1); hasil = []
    while (y := int(r.argmax())) >= 0 and r[y] > batas:
        hasil.append((y, float(r[y]))); r[max(0, y - 8):y + 9] = -1
    return hasil

def tulis(f, y, q, dari, sampai, seg):
    """Gambar ulang ruas di baris contoh `dari`..`sampai` (terpotong tepi layar = hanya bagian itu)."""
    c, hh = q['c'], q['t'].shape[0]
    if q['isian'] and (dari, sampai) == (0, hh): dari, sampai = -9, hh + 9  # ikut menutup kursor ketik
    ya, yb = max(0, y + dari), min(H, y + sampai)
    for j, (xa, xb) in enumerate(seg):
        X0, X1 = max(0, c + xa), min(W, c + xb + (10 if xb >= q['t'].shape[1] else 0)); A = f[ya:yb, X0:X1].astype(np.float32)
        if A.size == 0: continue
        abu = A.mean(2); latar = np.median(A.reshape(-1, 3)[abu.ravel() >= np.percentile(abu, 55)], axis=0)
        tepi = np.stack([np.median(np.concatenate([r[r.mean(1) > latar.mean() - 14], latar[None]]), axis=0) for r in A])
        warna = np.median(A.reshape(-1, 3)[abu.ravel() <= np.percentile(abu, 6)], axis=0)
        baru = np.repeat(tepi[:, None], X1 - X0, 1)
        t0, t1 = q['tinta']; tinggi = t1 - t0; jari = max(2.0, tinggi * .19)
        x_awal, x_akhir = (X0 + (4 if xa == 0 else 1), X1 - (16 if xb >= q['t'].shape[1] else 1))
        n = q['n'][j] if q['n'] and not q.get('ketik') else max(1, round((x_akhir - x_awal) / (tinggi * .72)))
        langkah = (x_akhir - x_awal) / n; cy = y + (t0 + t1) / 2 - ya
        m = np.zeros((baru.shape[0] * 4, baru.shape[1] * 4), np.uint8)
        for i in range(n): cv2.circle(m, (round((x_awal - X0 + (i + .5) * langkah) * 4), round(cy * 4)), round(jari * 4), 255, -1)
        m = cv2.resize(m, (baru.shape[1], baru.shape[0]), interpolation=cv2.INTER_AREA)[..., None] / 255.
        f[ya:yb, X0:X1] = np.clip(baru * (1 - m) + warna * m, 0, 255).astype(np.uint8)

def olah(f):
    f = f.copy(); g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); kecil = cv2.resize(g, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)
    temu = []
    for q in POLA:
        w = q['t'].shape[1]; s = kecil[:, max(0, q['c'] // 2 - 1):(q['c'] + w) // 2 + 2]; S = g[:, max(0, q['c'] - 1):q['c'] + w + 1]
        for dari, sampai in q['bagian']:
            k = q['kecil'][dari // 2:sampai // 2]
            utuh = (dari, sampai) == (0, q['t'].shape[0])
            for y, _ in cari(s, k, .62 if utuh else .72):
                a = max(0, y * 2 - 3); r = cari(S[a:y * 2 + (sampai - dari) + 4], q['t'][dari:sampai], .72 if utuh else .84)
                if r: temu.append((sampai - dari, r[0][1], a + r[0][0] - dari, q, dari, sampai))
    pakai = []
    for u in sorted(temu, key=lambda u: (-(u[0]), -u[1])):
        if all(abs(u[2] - v[2]) > 14 or u[3]['c'] > v[3]['c'] + v[3]['t'].shape[1] for v in pakai): pakai.append(u)
    for _, _, y, q, dari, sampai in pakai: tulis(f, y, q, dari, sampai, q['seg'])
    for q in KETIK:
        S = g[:, max(0, q['c'] - 1):q['c'] + q['t'].shape[1] + 1]
        for y, _ in cari(S, q['t'], .9):
            if any(abs(y - v[2]) < 15 and v[3]['c'] == q['c'] for v in pakai): continue
            x = q['c'] + q['t'].shape[1]; b = g[y:y + q['t'].shape[0], x:x + 230]; ada = np.where(b.max(0).astype(int) - b.min(0) > 40)[0]
            if len(ada):
                tulis(f, y, dict(q, seg=None), 0, q['t'].shape[0], [(q['t'].shape[1], q['t'].shape[1] + int(ada[-1]) + 3)])
    return f, len(pakai)

enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf',
                        'scale=out_color_matrix=bt601:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-g', str(FPS),
                        '-bsf:v', 'h264_metadata=matrix_coefficients=5:video_full_range_flag=0', '-movflags', '+faststart', KELUAR], stdin=subprocess.PIPE)
# Bingkai yang tidak berubah (selisih hanya derau kompresi) cukup dihitung sekali.
def pasangan():
    lama = None
    for f in bingkai():
        sama = lama is not None and cv2.absdiff(f, lama).max() <= 14
        if not sama: lama = f
        yield None if sama else f
n = beda = 0; akhir = None; antre = []
with ThreadPoolExecutor(4) as ex:
    def buang():
        global akhir
        u = antre.pop(0); 
        if u is not None: akhir = u.result()[0]
        enc.stdin.write(akhir.tobytes())
    for f in pasangan():
        antre.append(None if f is None else ex.submit(olah, f)); n += 1; beda += f is not None
        if len(antre) > 24: buang()
    while antre: buang()
enc.stdin.close(); assert enc.wait() == 0
print(n, 'bingkai,', beda, 'berbeda')
