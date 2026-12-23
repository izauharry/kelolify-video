#!/usr/bin/env bash
# Koreksi rekaman ep9 SESUDAH `09-daftar-jadi-mitra.cjs --gabung` (rekaman 23 Des 2026): bingkai memuat diganti bingkai
# diam terdekat yang sudah utuh. Durasi dan waktu ketukan tidak berubah. Rekam ulang = cek ulang nomor bingkainya.
#  596–598, 3188–3189  kotak "Memuat…" sesudah klik Daftar / Tunik Alnaira
#  2641–2644           "Mencari kecamatan…" + lingkaran di isian (hanya bagian itu; ketikannya tetap)
#  2801–2803           "Menyimpan…"; 2933–2935 dan 4121–4123 "Mengirim…"
#  3115–3117           kerangka abu-abu Beranda
#  3929–3932           angka Keep Saya masih "–"
#  2936–3067, 4124–4238  pop-up "Selamat, Kamu Naik Level!" yang menutupi kepala halaman dan kotak Selamat
set -euo pipefail
R=public/rekaman/09-daftar-jadi-mitra.mp4
# awal:akhir:pengganti:x:y:lebar:tinggi (nomor bingkai 30 fps, piksel rekaman 780×1688)
DAFTAR="596:598:595:0:0:780:1688 2641:2644:2645:0:1160:780:528 2641:2644:2645:640:1070:80:70 2801:2803:2800:0:0:780:1688 2933:2935:2932:0:0:780:1688 2936:3067:3100:0:0:780:420 3115:3117:3114:0:0:780:1688 3188:3189:3187:0:0:780:1688 3929:3932:3936:0:0:780:1688 4121:4123:4120:0:0:780:1688 4124:4238:4250:0:0:780:420"
[ -f "$R.asli" ] || cp "$R" "$R.asli"
masuk=(-i "$R.asli"); saring=""; lalu="0:v"; n=0
for d in $DAFTAR; do
  IFS=: read -r a b g x y w h <<<"$d"; n=$((n + 1))
  masuk+=(-ss "$(awk "BEGIN{printf \"%.4f\", $g/30-0.005}")" -t 0.1 -i "$R.asli")
  saring+="[$n:v]trim=end_frame=1,setpts=PTS-STARTPTS,crop=$w:$h:$x:$y,loop=-1:1:0,setpts=N/30/TB[g$n];[$lalu][g$n]overlay=$x:$y:enable='between(n,$a,$b)':shortest=1[v$n];"
  lalu="v$n"
done
ffmpeg -v error -y "${masuk[@]}" -filter_complex "${saring%;}" -map "[$lalu]" -r 30 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p "$R.baru.mp4"
mv "$R.baru.mp4" "$R"
# Kotak sorot dipaskan: tidak menyentuh tulisan label di atasnya, dan baru muncul sesudah kotak sebelumnya hilang
# dan halaman selesai bergulir.
node -e '
const f="public/rekaman/09-daftar-jadi-mitra.json",fs=require("fs"),d=JSON.parse(fs.readFileSync(f));
if(!d.dipaskan){for(const k of d.ketukan){if(!k.sorot)continue;
  if(["Nama toko","Nomor WhatsApp","Email opsional","Password"].includes(k.label)){k.y+=5;k.h-=5}
  if(k.label==="Jadi saldo belanja"){k.y+=6;k.h-=6}
  if(k.label==="Alamat sudah masuk")k.t=94.55;
  if(k.label==="Alamat"){k.t=135.35;k.lama=0}
  if(k.label==="Daftar sebagai")k.lama=1.25;
  if(k.label==="Nomor WhatsApp")k.lama=3.15;
  if(k.label==="Petunjuk transfer"){k.t=120.85;k.lama=0.55}
  if(k.label==="Kirim pendaftaran"){k.t=123.2;k.lama=0.45}
}d.dipaskan=true;fs.writeFileSync(f,JSON.stringify(d,null,2))}'
