#!/usr/bin/env python3
"""Tutup nomor WA profil demo di rekaman bagian 1 ep11 dengan nomor contoh.
Layar Akun Saya merender ulang nomornya sesudah diganti di DOM, jadi ditutup di bingkai videonya.
Jalankan sesudah `--bagian=1`, sebelum `--gabung`:  python3 scripts/rekam/11-tutup-nomor.py
"""
import json, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

F = 'public/rekaman/11-dropship-shopee-tiktok-b1.mp4'
W, H, FPS = 1200, 1080, 30
X0, X1, Y0, Y1 = 346, 560, 162, 196   # kotak nomor saat halaman belum digulir (piksel 2x)
MERAH = np.array([237, 76, 43])
d = json.load(open(F.replace('.mp4', '.json')))
mulai = next(s for m, s in d['buang'] if 59 < s < 61) + d['kilat']
a, b = int((mulai - 3) * FPS), int((mulai + 6) * FPS)
potong = lambda i, j: ['-vf', f'trim=start_frame={i}:end_frame={j},setpts=PTS-STARTPTS']
mentah = subprocess.run(['ffmpeg', '-v', 'error', '-i', F, *potong(a, b), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                        capture_output=True, check=True).stdout
fr = np.frombuffer(mentah, np.uint8).reshape(-1, H, W, 3).copy()
acuan = fr[int((3.3) * FPS), Y0:Y1, X0:X1].astype(int)
latar = np.median(acuan.reshape(-1, 3), axis=0)
assert abs(latar - MERAH).max() < 14, latar
h = Y1 - Y0
gb = Image.new('RGB', (X1 - X0, h), tuple(int(v) for v in latar))
ft = ImageFont.truetype('public/font/Inter-variable.ttf', 28)
ft.set_variation_by_axes([14, 400]) if len(ft.get_variation_axes()) == 2 else ft.set_variation_by_axes([400])
ys = np.where(np.abs(acuan - latar).max(axis=(1, 2)) > 60)[0]
xs = np.where(np.abs(acuan - latar).max(axis=(0, 2)) > 60)[0]
kiri, _, _, bawah = ft.getbbox('0', anchor='ls')
warna = tuple(int(v) for v in latar * .2 + 255 * .8)
ImageDraw.Draw(gb).text((xs[0] - kiri, ys[-1]), '089900001218', font=ft, fill=warna, anchor='ls')
gb = np.array(gb)
n = 0
for f in fr:
    kol = f[:, X0:X1].astype(int)
    c = [(np.abs(kol[y:y + h] - acuan).mean(), y) for y in range(0, Y0 + 1)]
    s, y = min(c)
    if s < 9: f[y:y + h, X0:X1] = gb; n += 1
    elif abs(kol[0:4].mean(axis=(0, 1)) - latar).max() < 14 and y < 6: f[:h, X0:X1] = latar.astype(np.uint8); n += 1
print('bingkai ditutup:', n)
enc = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '13', '-pix_fmt', 'yuv420p', '-r', str(FPS)]
tmp = '/tmp/T11-tutup.mkv'; keluar = '/tmp/T11-b1.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                '-c:v', 'ffv1', tmp], input=fr.tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', F, '-i', tmp, '-filter_complex',
                f'[0:v]split[p][q];[p]trim=end_frame={a},setpts=PTS-STARTPTS[p1];[q]trim=start_frame={b},setpts=PTS-STARTPTS[q1];'
                f'[1:v]scale=out_color_matrix=bt601,format=yuv420p,setpts=N/{FPS}/TB[t];[p1][t][q1]concat=n=3:v=1:a=0', *enc, keluar], check=True)
subprocess.run(['cp', keluar, F], check=True)
