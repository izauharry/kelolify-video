#!/usr/bin/env python3
"""Buang kotak "Memuat…" dari rekaman jadi (cek-sop 4d): bingkainya diganti bingkai pertama sesudah halamannya siap. Durasi tetap.
  python3 scripts/rekam/tambal-memuat.py <masuk.mp4> <keluar.mp4> <detik contoh[@berkas lain]> [x0,y0,x1,y1 tulisan "Memuat…"] [--rentang a-b,…] [--daftar]
--rentang = nomor bingkai lain yang ikut diganti, mis. "Mencari kecamatan…" (2075-2083).
--hapus detik,x0,y0,x1,y1,dari,sampai = tulisan menunggu di dalam halaman (mis. "Memuat tagihan…") dicari di detik dari–sampai lalu dihapus, juga saat digulir."""
import subprocess, sys
import cv2, numpy as np
M, K, T = sys.argv[1:4]; X0, Y0, X1, Y1 = map(int, sys.argv[4].split(',')) if len(sys.argv) > 4 and ',' in sys.argv[4] else (320, 875, 460, 910)
q = lambda e: subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', f'stream={e}', '-of', 'csv=p=0:s=x', M], text=True).strip().strip('x')
W, H = map(int, q('width,height').split('x')); FPS = round(eval(q('r_frame_rate')))
def baca(vf, w, h, ss=0, n=None, M=M):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{ss:.4f}', '-i', M, *(['-frames:v', str(n)] if n else []), *(['-vf', vf] if vf else []), '-f', 'rawvideo', '-pix_fmt', 'gray' if vf else 'bgr24', '-'], stdout=subprocess.PIPE); u = w * h * (1 if vf else 3)
    while len(x := p.stdout.read(u)) == u: yield np.frombuffer(x, np.uint8)
C = f'format=gray,crop={X1-X0}:{Y1-Y0}:{X0}:{Y0}'; w, h = X1 - X0, Y1 - Y0; tp = next(baca(C, w, h, float(T.split('@')[0]), 1, T.split('@')[-1] if '@' in T else M)).reshape(h, w)
S = [cv2.matchTemplate(g.reshape(h, w), tp, cv2.TM_CCOEFF_NORMED)[0, 0] if g.std() > 1 else 0 for g in baca(C, w, h)]
R = []
for i, s in enumerate(S):
    if s > .55: R[-1].__setitem__(1, i) if R and i - R[-1][1] < 12 else R.append([i, i])
R = [(max(0, a - 5), b + 6) for a, b in R]
if '--rentang' in sys.argv: R = sorted(R + [tuple(map(int, r.split('-'))) for r in sys.argv[sys.argv.index('--rentang') + 1].split(',')])
print(len(S), 'bingkai; dibuang:', ', '.join(f'{a/FPS:.2f}-{b/FPS:.2f}' for a, b in R))
if '--daftar' in sys.argv: raise SystemExit
G = {b: next(baca(None, W, H, (b - .2) / FPS, 1)).tobytes() for _, b in R}
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-g', str(FPS // 2), '-vf', 'scale=out_color_matrix=bt601:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p', '-colorspace', 'bt470bg', '-color_range', 'tv', '-movflags', '+faststart', K], stdin=subprocess.PIPE)
if '--hapus' in sys.argv:
    t, x0, y0, x1, y1, da, sa = map(float, sys.argv[sys.argv.index('--hapus') + 1].split(',')); x0, y0, x1, y1 = map(int, (x0, y0, x1, y1)); TP = next(baca(None, W, H, t, 1)).reshape(H, W, 3)[y0:y1, x0:x1]
def hapus(f):
    f = f.reshape(H, W, 3).copy(); _, n, _, (_, y) = cv2.minMaxLoc(cv2.matchTemplate(f[:, x0:x1], TP, cv2.TM_CCOEFF_NORMED))
    if n > .6: f[y:y + y1 - y0, x0:x1] = np.median(f[y:y + y1 - y0, x1:x1 + 40], axis=1, keepdims=True)
    return f
for i, f in enumerate(baca(None, W, H)): e.stdin.write(next((G[b] for a, b in R if a <= i < b), None) or (hapus(f) if '--hapus' in sys.argv and da <= i / FPS < sa else f).tobytes())
e.stdin.close(); print(K, e.wait())
