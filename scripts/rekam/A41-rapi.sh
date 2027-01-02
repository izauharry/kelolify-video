#!/bin/bash
# Sesudah susun-reel.py A41: rapikan kotak sorot, kamera, lalu warnai bilah status navy selama layar kunci HP.
I=A41-pesanan-marketplace-batal; REEL=${1:?folder reel}
python3 scripts/rekam/rapikan-kotak.py $I | tail -4; python3 scripts/rekam/panjangkan-sorot.py $I | grep SISA; python3 scripts/rekam/bersihkan-garis.py $I | grep SISA; node scripts/kamera-kosong.mjs $I | grep SISA
python3 scripts/rekam/susun-reel.py $I --reel "$REEL" --cek | python3 -c "
import sys,re,json
p='public/rekaman/$I.json'; d=json.load(open(p)); g=False; h=[]
for b in sys.stdin:
    m=re.match(r'\s*\d+ diam\s.*gambar ([\d.]+)-[\d.]+ (.*)',b)
    n=re.match(r'== \d+ .* ([\d.]+)-[\d.]+\s*$',b)
    if not m and not n: continue
    kunci=bool(m) and m[2].strip() in ('layar HP','notifikasi masuk','dua minggu kemudian','pengingat masuk'); m=m or n
    if kunci!=g: g=kunci; h.append({'t':round(float(m[1])+.05,2),'latar':'#27228F' if g else '#FFFFFF','teks':'#FFFFFF' if g else '#222126'})
d['bilahStatus']=[{'t':0,'latar':'#FFFFFF','teks':'#222126'}]+h; json.dump(d,open(p,'w'),ensure_ascii=False,indent=1); print(len(h),'pergantian bilah status',[x['t'] for x in h])"
