#!/usr/bin/env bash
# Koreksi rekaman ep8 SESUDAH `08-order-tanpa-akun.cjs --gabung` (rekaman 23 Des 2026): bingkai memuat diganti bingkai
# diam terdekat yang sudah utuh. Durasi dan waktu ketukan tidak berubah. Rekam ulang = cek ulang nomor bingkainya.
#  400–402   Beranda: kerangka abu-abu sesudah klik Ready Stock
#  892–896   keranjang: kotak "Memuat…" sesudah klik Beli tanpa akun
#  1171–1185 "Mencari kecamatan…" di bawah isian + lingkaran di isian (hanya bagian itu; ketikannya tetap)
#  1263–1302 "Menghitung ongkir…" di kartu Kurir (hanya bagian itu)
#  3439–3446 chat ditahan 0,27 dtk sesudah klik link, supaya kotak kliknya hilang sebelum halaman status muncul
#  3640–3658, 3792–3812 status Cek Pesanan: status lama ditahan sampai kotak dan subtitle-nya hilang
set -euo pipefail
R=public/rekaman/08-order-tanpa-akun.mp4
# awal:akhir:pengganti:x:y:lebar:tinggi (nomor bingkai 30 fps, piksel rekaman 780×1688)
DAFTAR="400:402:399:0:0:780:1688 892:896:891:0:0:780:1688 1171:1185:1169:0:836:780:282 1171:1185:1169:660:762:54:52 1263:1302:1303:0:1112:780:576 3439:3446:3438:0:0:780:1688 3640:3658:3639:0:0:780:1688 3792:3812:3791:0:0:780:1688"
[ -f "$R.asli" ] || cp "$R" "$R.asli"
masuk=(-i "$R.asli"); saring=""; lalu="0:v"; n=0
for d in $DAFTAR; do
  IFS=: read -r a b g x y w h <<<"$d"; n=$((n + 1))
  masuk+=(-ss "$(awk "BEGIN{printf \"%.4f\", $g/30-0.005}")" -t 0.1 -i "$R.asli")
  saring+="[$n:v]trim=end_frame=1,setpts=PTS-STARTPTS,crop=$w:$h:$x:$y,loop=-1:1:0,setpts=N/30/TB[g$n];[$lalu][g$n]overlay=$x:$y:enable='between(n,$a,$b)':shortest=1[v$n];"
  lalu="v$n"
done
ffmpeg -v error -y "${masuk[@]}" -filter_complex "${saring%;}" -map "[$lalu]" -r 30 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p "$R.baru.mp4"
# Jam UTC di layar (13.06) jadi WIB (20.06).
python3 scripts/rekam/08-koreksi-jam.py "$R.baru.mp4" "$R"
rm "$R.baru.mp4"
# Kotak sorot dipaskan: tidak menyentuh tulisan "Kode pesanan", dan kotak Alamat/Barang hilang sebelum kotak berikutnya muncul.
node -e '
const f="public/rekaman/08-order-tanpa-akun.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.dipaskan){for(const k of d.ketukan){
  if(k.label==="Kode pesanan"){k.y+=7;k.h-=12;k.x+=60;k.w-=120}
  if(k.label==="Menunggu konfirmasi toko"||k.label==="Dikemas"){k.y+=1;k.h-=6;k.x+=50;k.w-=100}
  if(k.label==="Alamat"||k.label==="Barang")k.lama=Math.max(0.6,k.lama-0.3);
}d.dipaskan=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
# Kotak chat ikut turun bersama pesannya (08-koreksi-jam.py, 816 px rekaman = 408 px layar).
node -e '
const f="public/rekaman/08-order-tanpa-akun.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.chatTurun){for(const k of d.ketukan)if(k.label==="Link tersimpan"||k.label==="Buka link pesanan")k.y+=408;
for(const k of d.ketukan)if(k.label==="Menunggu konfirmasi toko"){k.lama+=k.t-116.15;k.t=116.15} // kamera naik begitu halaman status terbuka
d.chatTurun=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
