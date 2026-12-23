"""Koreksi jam rekaman ep8: browser perekam memakai UTC, jadi batas bayar tertulis 13.06 padahal 20.06 WIB.
Dipanggil 08-koreksi-bingkai.sh. Tulisan dicari per bingkai (ikut geseran halaman), lalu diganti potongan "20.06." berhuruf
sama (08-jam/). Rekam ulang memakai timezoneId Asia/Jakarta, jadi skrip ini tidak diperlukan lagi.
Pakai: python3 scripts/rekam/08-koreksi-jam.py masuk.mp4 keluar.mp4   (butuh opencv-python-headless)"""
import subprocess, sys
import cv2, numpy as np
W, H, AWAL, AKHIR = 780, 1688, 52 * 30, 115 * 30
def baca(f): return cv2.imread(f"scripts/rekam/08-jam/{f}.png")[26:54].astype(np.float32)
lama, baru = baca("lama"), baca("baru")
tinta = np.where((lama.min(2) < 200).any(0))[0]
kiri = tinta[0]
lama, baru = lama[:, kiri - 2:kiri + 142], baru[:, kiri - 2:kiri + 142]
cari = lama[:, :130].mean(2).astype(np.uint8)  # "pukul 13.06."
# Chat "Rina (kamu)": pesan terkirim dipindah ke atas isian, seperti WhatsApp. Dulu di atas layar, jadi sesudah klik Kirim
# chat tampak kosong ±0,9 dtk sampai kamera naik (pemilik 23 Des, "rapihkan"). Bingkai 3256–3446, turun 816 px.
CHAT, TURUN = range(3256, 3447), 816
def kode(*a): return subprocess.Popen(["ffmpeg", "-v", "error", "-y", *a[0]], stdin=a[1], stdout=a[2])
masuk = kode(["-i", sys.argv[1], "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], None, subprocess.PIPE)
keluar = kode(["-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset",
  "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", sys.argv[2]], subprocess.PIPE, None)
n, kena = 0, []
while True:
    data = masuk.stdout.read(W * H * 3)
    if len(data) < W * H * 3: break
    if AWAL <= n < AKHIR:
        g = np.frombuffer(data, np.uint8).reshape(H, W, 3).copy()
        abu = g[:, 200:640].mean(2).astype(np.uint8)
        _, s, _, (x, y) = cv2.minMaxLoc(cv2.matchTemplate(abu, cari, cv2.TM_CCOEFF_NORMED))
        if s > 0.82:
            x += 200
            a = g[y:y + 28, x:x + 144].astype(np.float32)
            latar = np.median(a.reshape(-1, 3), 0)
            dalam = 255 - lama.mean(2)
            k = float(((latar.mean() - a.mean(2)) * dalam).sum() / (dalam ** 2).sum())  # pudar saat transisi
            tutup = np.zeros((28, 144, 1), np.float32); tutup[:, 56:] = 1
            g[y:y + 28, x:x + 144] = np.clip(a * (1 - tutup) + (latar - (255 - baru) * k) * tutup, 0, 255).astype(np.uint8)
            kena.append((n, x, y, round(s, 2), round(k, 2)))
        elif s > 0.6: print("ragu", n, x + 200, y, round(s, 2))
        if n in CHAT:
            pesan = g[376:724, 110:770].copy(); g[376:724, 110:770] = g[800:1148, 110:770]
            g[376 + TURUN:724 + TURUN, 110:770] = pesan
        data = g.tobytes()
    keluar.stdin.write(data); n += 1
keluar.stdin.close(); keluar.wait()
r = []
for t in kena:
    if r and t[0] == r[-1][1] + 1: r[-1][1] = t[0]
    else: r.append([t[0], t[0], t[1:]])
print(n, "bingkai; diganti:", r)
