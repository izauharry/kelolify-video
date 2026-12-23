#!/bin/bash
# Koreksi bingkai ep4 tahap 2 (22 Des 2026), dijalankan sesudah 04-koreksi-bingkai.sh.
# Pakai: bash scripts/rekam/04-koreksi-bingkai-2.sh <masuk.mp4> <keluar.mp4> <folder-sementara>
# Berbasis NOMOR bingkai (30 fps), bukan detik, supaya tidak meleset satu-dua bingkai.
set -e
SRC=$1; OUT=$2; TMP=$3; mkdir -p "$TMP"
# bingkai-sumber:awal:akhir
L="620:610:614 1879:1880:1885 3010:2995:3006 3545:3546:3556 3595:3585:3590"
# 610 Memuat di Top-up; 1880 Memuat di Notifikasi; 2995 daftar lama belum lunas sesudah Bayar;
# 3546 sisa Memuat samar di Tagihan; 3585 "memuat..." di pilihan Saldo
args=(); fc="[0:v]null[v0]"; i=1
for e in $L; do IFS=: read s a b <<<"$e"
  ffmpeg -v error -y -i "$SRC" -vf "select='eq(n,$s)'" -frames:v 1 "$TMP/$s.png"
  args+=(-i "$TMP/$s.png")
  fc="$fc;[v$((i-1))][$i:v]overlay=0:0:enable='between(n,$a,$b)'[v$i]"; i=$((i+1)); done
ffmpeg -v error -y -i "$SRC" "${args[@]}" -filter_complex "$fc;[v$((i-1))]format=yuv420p[out]" -map "[out]" -map 0:a? -c:v libx264 -preset medium -crf 16 -r 30 "$OUT"
ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 "$OUT"
