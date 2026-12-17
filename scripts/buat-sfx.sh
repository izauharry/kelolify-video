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
ls -la public/sfx
