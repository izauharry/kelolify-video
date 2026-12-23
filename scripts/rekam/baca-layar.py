"""Baca (OCR) setiap layar berbeda di rekaman, lalu cari data asli yang belum disamarkan (SOP 5v).
Pakai: python3 scripts/rekam/baca-layar.py <rekaman.mp4> [...]   Perlu tesseract + bahasa ind. Teks lengkap: <tmp>/ocr-<nama>.txt"""
import re, subprocess, sys, tempfile, os
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
POLA = re.compile(r"\bUJI\b|uji[ _-]?\d|(?<!\d)(?:\+?62|0)8\d{2}[ -]?\d{3,}|\b\d{9,16}\b|mitrahub|@(?!tokocontoh)\w+\.|galea|kelolify\.id|error|gagal|galat|not found|Memuat", re.I)
L, T = 780, 1688
for f in sys.argv[1:]:
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps=2,scale={L}:{T},format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    unik, akhir, i = [], None, 0
    while len(b := p.stdout.read(L * T)) == L * T:
        a = np.frombuffer(b, np.uint8).reshape(T, L); k = a[::4, ::4].astype(int)
        if akhir is None or (np.abs(k - akhir) > 25).mean() > .004: unik.append((i / 2, a)); akhir = k
        i += 1
    def baca(u):
        t, a = u; g = tempfile.mktemp('.png'); Image.fromarray(a).save(g)
        o = subprocess.run(['tesseract', g, '-', '-l', 'ind', '--psm', '11'], capture_output=True, text=True, env={**os.environ, 'OMP_THREAD_LIMIT': '1'}).stdout; os.unlink(g)
        return t, o
    with ThreadPoolExecutor(int(os.environ.get('PARALEL', 4))) as ex: hasil = list(ex.map(baca, unik))
    nama = os.path.basename(f)[:-4]
    open(f'{tempfile.gettempdir()}/ocr-{nama}.txt', 'w').write('\n'.join(f'=== {t}\n{o}' for t, o in hasil))
    lihat = {}
    for t, o in hasil:
        for b in o.splitlines():
            if POLA.search(b): lihat.setdefault(b.strip(), t)
    print(f'{nama}: {len(unik)} layar', '| bersih' if not lihat else ''); [print('  ', t, b) for b, t in lihat.items()]
