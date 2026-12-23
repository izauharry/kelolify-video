#!/usr/bin/env bash
# Koreksi rekaman ep7 SESUDAH `07-alamat-utama-dropship.cjs --gabung` (rekaman 23 Des 2026): bingkai memuat ("Memuat…",
# hitungan Keep Saya kosong, isian form lama, pilihan alamat sekejap) diganti bingkai diam yang sudah utuh. Durasi dan
# waktu ketukan tidak berubah. Rekam ulang = cek ulang nomor bingkainya.
set -euo pipefail
R=public/rekaman/07-alamat-utama-dropship.mp4
# awal:akhir:pengganti (nomor bingkai 30 fps)
DAFTAR="205:210:204 211:289:290 313:316:311 1745:1747:1749 3188:3193:3186 3337:3351:3352"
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
# Kotak sorot tampil 1 dtk sebelum `t`: digeser supaya tidak muncul di layar sebelumnya (jarak ke klik/gulir >= 1,2 dtk).
node -e '
const f="public/rekaman/07-alamat-utama-dropship.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.dipaskan){const G={"Alamat Utama":[1.35],"Rumah, alamat utama":[1.35],"Alamat Bu Sinta":[1.35],"Rumah Baru, alamat utama":[1.35],"Bu Sinta":[],"Alamat Bu Sinta terpilih":[1.35,1.1],"Alamat lama":[0,1,92.6],"Kecamatan":[0,1,143.4]};
let klik=0;for(const k of d.ketukan){if(!k.sorot){klik=k.t;continue}const g=G[k.label];if(!g||!g.length)continue;const akhir=k.t+k.lama;k.t=g[2]||Math.max(k.t,klik+g[0]);k.lama=Math.round(Math.max(akhir-k.t,g[1]||0.8)*1000)/1000}
d.dipaskan=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
