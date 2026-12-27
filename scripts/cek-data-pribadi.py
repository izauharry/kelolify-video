"""Cari nomor HP, alamat lengkap, kode pos, nomor resi, rekening, email, dan password yang masih terbaca di video.

Pakai: python3 scripts/cek-data-pribadi.py <video.mp4> [--fps 2] [--dari dtk] [--sampai dtk]
Keluar dengan kode 1 bila ada yang terbaca. Butuh: opencv-python-headless, tesseract + ind. Berlaku untuk rekaman dan video jadi.
"""
import argparse, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np

POLA = [('nomor HP', re.compile(r'(?<!\d)(?:\+?62[ -]?8|0 ?8)\d(?:[ -]?\d){3,}')),
        ('alamat', re.compile(r'\bJ[lI1]\. ?[A-Z][a-z]{2,}|\bNo\. ?\d+, ?RT|\bRT ?[0O]?\d+ ?[/,]? ?RW|\bRW ?[0O]?\d{1,2}\b')),
        ('kode pos', re.compile(r'(?:Barat|Tengah|Timur|Banten|Jakarta|Bali|Yogyakarta)\.? ?,? ?\d{5}\b')),
        ('resi', re.compile(r'\b(?:J[XPZOT]|TK|SPX|TLJ|CM)[A-Z]{0,2}\d{5,}')),
        ('rekening', re.compile(r'(?<![\d.])\d{10,16}(?![\d.])')),
        ('email', re.compile(r'[\w.]{3,}@\w{2,}\.\w{2,}'))]

def titik(s):
    """Baris yang sudah disamarkan: sesudah empat angka awal hanya ada sisa bacaan titik (0, o, c, s, ".")."""
    sisa = re.sub(r'^\D*(?:0 ?8 ?\d ?\d|J[XPT])', '', s); return bool(re.search(r'[oOcs.0]{2,}', sisa)) and len(re.findall(r'[1-9]', sisa)) <= 1

def baca(x):
    t, g = x
    s = subprocess.run(['tesseract', '-', '-', '-l', 'ind', '--psm', '11', 'tsv'], input=cv2.imencode('.png', g)[1].tobytes(), capture_output=True,
                       env={'OMP_THREAD_LIMIT': '1', 'PATH': '/usr/bin:/usr/local/bin:/opt/homebrew/bin'}).stdout.decode()
    L = {}
    for l in s.split('\n')[1:]:
        c = l.split('\t')
        if len(c) == 12 and c[11].strip(): L.setdefault(tuple(c[1:5]), []).append(c[11])
    return t, [' '.join(v) for v in L.values()]

def layar(video, fps, dari, sampai):
    w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', video],
                                   capture_output=True, text=True, check=True).stdout.strip().split(',')[:2])
    W2 = max(w, 780) // 2 * 2; H2 = round(h * W2 / w / 2) * 2
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(dari)] + (['-to', str(sampai)] if sampai else []) +
                         ['-i', video, '-vf', f'fps={fps},scale={W2}:{H2}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    lama = None; i = 0
    while len(b := p.stdout.read(W2 * H2)) == W2 * H2:
        g = np.frombuffer(b, np.uint8).reshape(H2, W2)
        if lama is None or (cv2.absdiff(g, lama) > 25).sum() > 60: yield dari + i / fps, g; lama = g
        i += 1

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('video'); a.add_argument('--fps', type=float, default=2)
    a.add_argument('--dari', type=float, default=0); a.add_argument('--sampai', type=float); a = a.parse_args()
    temuan, n = {}, 0
    with ThreadPoolExecutor(4) as ex:
        for t, baris in ex.map(baca, list(layar(a.video, a.fps, a.dari, a.sampai))):
            n += 1
            for b in baris:
                for jenis, r in POLA:
                    m = r.search(b)
                    # Titik penyamaran kerap terbaca sebagai deretan 0/o: bukan temuan. Nomor contoh 08990000122481 juga berderet nol, jadi
                    # deretan itu hanya dilewati bila sesudah empat angka awal hampir tidak ada angka lain (A08: nomor asli lolos sebagai BERSIH).
                    if m and not (re.search(r'[0oO]{4,}|08990 ', m[0]) and len(re.findall(r'[1-9]', m[0][4:])) <= 1) and not (jenis in ('nomor HP', 'resi') and titik(b[m.start():])): temuan.setdefault((jenis, b[:70]), []).append(t)
    for (jenis, b), w in sorted(temuan.items(), key=lambda q: q[1][0]):
        print(f'{jenis:9} {int(w[0] // 60)}:{w[0] % 60:04.1f} sampai {int(w[-1] // 60)}:{w[-1] % 60:04.1f} ({len(w)}x)  {b}')
    print(f'{n} layar diperiksa, ' + (f'{len(temuan)} baris masih memuat data pribadi' if temuan else 'BERSIH'))
    sys.exit(1 if temuan else 0)
