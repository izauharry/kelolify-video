#!/usr/bin/env bash
# Koreksi rekaman ep5 SESUDAH `05-website-toko-saya.cjs --gabung` (rekaman 23 Des 2026, dengan bagian 4 hasil revisi 1): bingkai memuat
# (skeleton, isian kosong, "Memeriksa harga…", keranjang kosong sesudah Keep) diganti bingkai diam terdekat yang
# sudah utuh. Durasi dan waktu ketukan tidak berubah. Rekam ulang = cek ulang nomor bingkainya.
set -euo pipefail
R=public/rekaman/05-website-toko-saya.mp4
# awal:akhir:pengganti (nomor bingkai 30 fps)
DAFTAR="186:191:184 192:211:214 561:566:559 567:580:584 1338:1346:1336 1458:1475:1456 1476:1503:1508 4460:4494:4458 4536:4576:4582"
[ -f "$R.asli" ] || cp "$R" "$R.asli"
masuk=(-i "$R.asli"); saring=""; lalu="0:v"; n=0
for d in $DAFTAR; do
  IFS=: read -r a b g <<<"$d"; n=$((n + 1))
  masuk+=(-ss "$(awk "BEGIN{printf \"%.4f\", $g/30-0.005}")" -t 0.1 -i "$R.asli")
  saring+="[$n:v]trim=end_frame=1,setpts=PTS-STARTPTS,loop=-1:1:0,setpts=N/30/TB[g$n];[$lalu][g$n]overlay=enable='between(n,$a,$b)':shortest=1[v$n];"
  lalu="v$n"
done
ffmpeg -v error -y "${masuk[@]}" -filter_complex "${saring%;}" -map "[$lalu]" -r 30 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p "$R.baru.mp4"
mv "$R.baru.mp4" "$R"
# Kotak sorot dipaskan: tidak memotong baris di atas "Total" dan ikon jam di "Batas keep".
node -e '
const f="public/rekaman/05-website-toko-saya.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.dipaskan){for(const k of d.ketukan){if(k.label==="Alamat dan total"){k.y+=4;k.h-=4}if(k.label==="Batas keep"){k.x-=24;k.w+=24}}d.dipaskan=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
