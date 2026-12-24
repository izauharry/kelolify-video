#!/usr/bin/env python3
"""Lembar periksa rekaman per bab: satu gambar per klik/sorot, kotaknya digambar di atas layar rekaman.
   python3 scripts/rekam/lihat-sorot.py A02-isi-menu-akun 2 keluar.jpg   (merah = klik, biru = sorot)"""
import json, subprocess, sys
from PIL import Image, ImageDraw
nama, bab, keluar = sys.argv[1:4]
f = f'public/rekaman/{nama}-b{bab}'
d = json.load(open(f + '.json')); FPS = 30
naskah = json.load(open(f'naskah/tutorial/{nama}.json'))['kalimat']
titik = []
for k in d['ketukan']:
    t = k['t'] + (0.15 if k.get('sorot') else -0.08)
    i = max([x['i'] for x in d['tanda'] if x['t'] <= k['t'] + 0.01], default=0)
    titik.append((t, i, k))
    if k.get('sorot') and k['lama'] > 2: titik.append((k['t'] + k['lama'] - 0.25, i, k))
nomor = [round((t + d['kilat']) * FPS) for t, _, _ in titik]
urut = sorted(set(nomor))
pilih = '+'.join(f'eq(n,{n})' for n in urut)
mentah = subprocess.run(['ffmpeg', '-v', 'error', '-i', f + '.mp4', '-vf', f"select='{pilih}',scale=390:844", '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
U = 390 * 844 * 3
gambar = {n: Image.frombytes('RGB', (390, 844), mentah[i * U:(i + 1) * U]) for i, n in enumerate(urut)}
KOL = 9; bar = -(-len(titik) // KOL)
lembar = Image.new('RGB', (KOL * 400, bar * 890), 'white'); g = ImageDraw.Draw(lembar)
for j, ((t, i, k), n) in enumerate(zip(titik, nomor)):
    im = gambar[n].copy(); w = ImageDraw.Draw(im)
    w.rectangle([k['x'], k['y'], k['x'] + k['w'], k['y'] + k['h']], outline=(0, 60, 255) if k.get('sorot') else (255, 0, 0), width=4)
    x, y = j % KOL * 400, j // KOL * 890
    lembar.paste(im, (x, y + 42)); g.text((x + 2, y + 2), f"k{i} {k['label']}"[:58], fill='black', font_size=16); g.text((x + 2, y + 21), naskah[i - 1]['teks'][:52] if i else '', fill=(120, 0, 0), font_size=14)
lembar.resize((lembar.width // 2, lembar.height // 2), Image.LANCZOS).save(keluar, quality=88)
print(len(titik), lembar.size)
