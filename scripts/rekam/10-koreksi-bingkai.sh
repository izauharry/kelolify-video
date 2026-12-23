#!/usr/bin/env bash
# Koreksi rekaman ep10 SESUDAH `10-cari-dan-simpan-produk.cjs --gabung` (rekaman 23 Des 2026): bingkai memuat ("Memuat…",
# kerangka abu-abu saat mengetik, foto yang belum tampil, hitungan Keep Saya kosong) diganti bingkai diam yang sudah utuh. Durasi dan
# waktu ketukan tidak berubah. Rekam ulang = cek ulang nomor bingkainya.
set -euo pipefail
R=public/rekaman/10-cari-dan-simpan-produk.mp4
# awal:akhir:pengganti[:y] (nomor bingkai 30 fps; y = hanya bagian layar di bawah y piksel yang diganti)
DAFTAR="483:502:503 979:1000:976:104 1001:1005:1006 1990:1997:1988 2471:2478:2469 2541:2548:2551 2928:2934:2926 2935:2989:2990 2994:2998:2991"
[ -f "$R.asli" ] || cp "$R" "$R.asli"
masuk=(-i "$R.asli"); saring=""; lalu="0:v"; n=0
for d in $DAFTAR; do
  IFS=: read -r a b g y <<<"$d"; y=${y:-0}; n=$((n + 1))
  masuk+=(-ss "$(awk "BEGIN{printf \"%.4f\", $g/30-0.005}")" -t 0.1 -i "$R.asli")
  saring+="[$n:v]trim=end_frame=1,crop=iw:ih-$y:0:$y,setpts=PTS-STARTPTS,loop=-1:1:0,setpts=N/30/TB[g$n];[$lalu][g$n]overlay=0:$y:enable='between(n,$a,$b)':shortest=1[v$n];"
  lalu="v$n"
done
ffmpeg -v error -y "${masuk[@]}" -filter_complex "${saring%;}" -map "[$lalu]" -r 30 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p "$R.baru.mp4"
mv "$R.baru.mp4" "$R"
# Kotak sorot tampil 1 dtk sebelum `t`: digeser supaya tidak muncul di layar sebelumnya (jarak ke klik >= 1,35 dtk).
node -e '
const f="public/rekaman/10-cari-dan-simpan-produk.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.dipaskan){const K={"Pre-Order dan Ready":[8,445,374,187],"Produk yang disimpan":[8,86,374,318],"Klik produknya":[8,408,187,318]}; // Pre-Order dan Ready = foto kedua kartu; Produk Disimpan = kartu utuh (SOP 5j)
let klik=0;for(const k of d.ketukan){if(!k.sorot){klik=k.t;continue}const b=K[k.label];if(b)[k.x,k.y,k.w,k.h]=b;const akhir=k.t+k.lama;k.t=Math.max(k.t,klik+1.35);k.lama=Math.round(Math.max(akhir-k.t,0.8)*1000)/1000}
// Satu kotak pada satu waktu (SOP 5t): Kategori lalu Merek, tidak tumpang tindih.
const P={"Produk yang punya ukuran 10":[46.357,1.9],"Kategori":[49.6,0.1],"Merek":[51,0.7]};for(const k of d.ketukan)if(P[k.label])[k.t,k.lama]=P[k.label];
d.dipaskan=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
