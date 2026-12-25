#!/usr/bin/env bash
# Efek suara kecil buatan sendiri (sintesis ffmpeg): bebas lisensi karena dibuat di sini, bukan
# diunduh. Hasil di public/sfx/ (di-commit, beberapa KB). Jalankan ulang hanya bila bunyinya diubah.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/sfx
# Ketuk: klik pendek 1,6 kHz, 45 ms, peluruhan cepat.
ffmpeg -v error -y -f lavfi -i "sine=frequency=1600:sample_rate=48000:duration=0.045" \
  -af "afade=t=out:st=0.004:d=0.041:curve=exp,volume=0.5" -ac 2 public/sfx/ketuk.wav
# Langkah: "pop" lembut naik 520 → 880 Hz, 110 ms.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.6*sin(2*PI*(520*t+1600*t*t))':s=48000:d=0.11" \
  -af "afade=t=in:d=0.008,afade=t=out:st=0.03:d=0.08:curve=exp,volume=0.45" -ac 2 public/sfx/langkah.wav
# Efek serial konten Reels (R01…).
# Jatuh: gedebuk rendah, benda atau chat mendarat keras di meja.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.8*sin(2*PI*(130*t-170*t*t))+0.12*(random(0)*2-1)*exp(-60*t)':s=48000:d=0.24" \
  -af "afade=t=out:st=0.03:d=0.21:curve=exp,volume=0.7" -ac 2 public/sfx/jatuh.wav
# Cap: stempel karet, gedebuk pendek dengan gesekan kertas.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.8*sin(2*PI*95*t)*exp(-16*t)+0.35*(random(0)*2-1)*exp(-45*t)':s=48000:d=0.26" \
  -af "afade=t=out:st=0.06:d=0.2,volume=0.8" -ac 2 public/sfx/cap.wav
# Kertas: gesekan lembut, kertas digeser atau dibalik.
ffmpeg -v error -y -f lavfi -i "anoisesrc=color=pink:sample_rate=48000:duration=0.32:seed=7" \
  -af "highpass=f=1400,lowpass=f=7000,afade=t=in:d=0.1,afade=t=out:st=0.12:d=0.2,volume=0.5" -ac 2 public/sfx/kertas.wav
# Sedot: angin yang naik lalu berhenti mendadak (semua chat masuk ke HP).
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.5*(random(0)*2-1)*pow(t/1.5\,2)+0.16*sin(2*PI*(140*t+190*t*t))*pow(t/1.5\,2)':s=48000:d=1.5" \
  -af "highpass=f=200,lowpass=f=3800,afade=t=out:st=1.42:d=0.08,volume=0.7" -ac 2 public/sfx/sedot.wav
# Saklar: dua klik kecil, lampu meja dimatikan.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.6*sin(2*PI*2100*t)*exp(-190*t)+0.5*sin(2*PI*1300*t)*exp(-150*max(t-0.05\,0))*gte(t\,0.05)':s=48000:d=0.12" \
  -af "volume=0.6" -ac 2 public/sfx/saklar.wav
# Bip: alat scan membaca barang yang benar.
ffmpeg -v error -y -f lavfi -i "sine=frequency=1960:sample_rate=48000:duration=0.13" \
  -af "afade=t=in:d=0.004,afade=t=out:st=0.09:d=0.04,volume=0.45" -ac 2 public/sfx/bip.wav
# Salah: dua dengung rendah, barang ditolak.
ffmpeg -v error -y -f lavfi -i "aevalsrc='(0.5*sin(2*PI*196*t)+0.28*sin(2*PI*392*t)+0.16*sin(2*PI*588*t))*(lt(t\,0.17)+gte(t\,0.24))':s=48000:d=0.5" \
  -af "afade=t=in:d=0.005,afade=t=out:st=0.4:d=0.1,volume=0.7" -ac 2 public/sfx/salah.wav
ls -la public/sfx
