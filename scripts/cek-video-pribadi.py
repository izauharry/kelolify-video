#!/usr/bin/env python3
"""Baca tulisan di video JADI dan daftar nomor HP, email, alamat, atau resi yang masih terbaca (SOP 5ah).

cek-sop 4r membaca rekaman; ini membaca video sesudah render, jadi menangkap potongan lama yang tersisa di sambungan.
Pakai: python3 scripts/cek-video-pribadi.py <mp4> [--fps 2] [--titik 212.5,310.3]   (titik = detik yang diperiksa rapat, tiap 0,1 dtk selama 1 dtk)
"""
import re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

POLA = re.compile(r"\b(?:\+?62|0)8\d{6,}|\b08\d\d[- ]\d{3,4}[- ]\d{3,}|[a-z][\w.]{2,}@[a-z]{3,}\.[a-z]{2,}|\bJ[l1I][.,]? ?[A-Z][a-z]{3,}|\bJ(?:NE|X|P|T)\d{6,}")


def arg(nama, bawaan):
    return sys.argv[sys.argv.index(nama) + 1] if nama in sys.argv else bawaan


def baca(isi):
    t, f = isi
    hasil = subprocess.run(["tesseract", str(f), "-", "--psm", "11"], capture_output=True, text=True, env={"OMP_THREAD_LIMIT": "1", "PATH": "/usr/bin:/usr/local/bin:/opt/homebrew/bin"}).stdout
    return t, sorted({m[0] for m in POLA.finditer(hasil)})


mp4, fps = sys.argv[1], float(arg("--fps", 2))
with tempfile.TemporaryDirectory() as d:
    d, antre = Path(d), []
    lebar = "scale=1080:-1"
    subprocess.run(["ffmpeg", "-v", "error", "-i", mp4, "-vf", f"fps={fps}:round=up,{lebar}", f"{d}/a%06d.png"], check=True)
    antre += [((i) / fps, f) for i, f in enumerate(sorted(d.glob("a*.png")))]
    for n, s in enumerate(x for x in arg("--titik", "").split(",") if x):
        subprocess.run(["ffmpeg", "-v", "error", "-ss", s, "-i", mp4, "-t", "1", "-vf", f"fps=10,{lebar}", f"{d}/b{n:03}-%03d.png"], check=True)
        antre += [(float(s) + i / 10, f) for i, f in enumerate(sorted(d.glob(f"b{n:03}-*.png")))]
    with ThreadPoolExecutor(int(arg("--serentak", 4))) as p:
        temuan = [(t, h) for t, h in p.map(baca, antre) if h]
for t, h in sorted(temuan):
    print(f"{int(t // 60)}:{t % 60:04.1f}  {', '.join(h)}")
print(f"{len(antre)} gambar dibaca, {len(temuan)} masih memuat data pribadi")
sys.exit(1 if temuan else 0)
