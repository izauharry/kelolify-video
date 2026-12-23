#!/usr/bin/env bash
# Tutup putaran memuat tombol Bagikan di Jelajah (bingkai 796-802) dengan bingkai 803 yang sudah termuat.
# Jalankan sekali sesudah --gabung.
set -euo pipefail
O=public/rekaman/12-kenalan-halaman-toko.mp4
A=$(mktemp --suffix=.mp4); B=$(mktemp --suffix=.png)
cp "$O" "$A"
ffmpeg -v error -y -i "$A" -vf "select='eq(n,803)'" -frames:v 1 "$B"
ffmpeg -v error -y -i "$A" -i "$B" -filter_complex "[0][1]overlay=enable='between(n,796,802)',format=yuv420p" -c:v libx264 -crf 15 -r 30 "$O"
