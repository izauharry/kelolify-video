#!/bin/bash
# Koreksi bingkai ep4 (contoh pola): jalankan di folder kerja berisi salinan rekaman sebelum koreksi.
# rebuild.sh: rek-sebelum-tutup.mp4 -> out.mp4 (overlay bingkai termuat + kotak putih)
set -e
SRC=rek-sebelum-tutup.mp4
# still_time:start:end
L="9.15:9.19:9.38 12.75:9.38:12.6 30.3:30.12:30.28 57.3:57.5:58.6 58.95:58.6:58.85 63.6:62.85:63.45 73.2:68.85:73.0 102.75:100.22:102.7 118.2:118.28:118.55 118.8:118.55:118.78 125.15:124.52:125.1 170.8:168.45:170.75 173.1:171.5:173.05"
args=(); fc="[0:v]null[v0]"; i=1
for e in $L; do IFS=: read st a b <<<"$e"
  ffmpeg -v error -y -i $SRC -ss $st -frames:v 1 s2/$st.png
  args+=(-framerate 30 -loop 1 -t 184 -i s2/$st.png)
  fc="$fc;[v$((i-1))][$i:v]overlay=0:0:enable='between(t,$a,$b)'[v$i]"; i=$((i+1)); done
fc="$fc;[v$((i-1))]drawbox=x=150:y=1034:w=300:h=30:color=white:t=fill:enable='between(t,9.38,20.45)',drawbox=x=150:y=1230:w=300:h=30:color=white:t=fill:enable='between(t,9.38,20.45)',format=yuv420p[out]"
ffmpeg -v error -y -i $SRC "${args[@]}" -filter_complex "$fc" -map "[out]" -map 0:a? -frames:v 5516 -c:v libx264 -preset medium -crf 18 -r 30 out.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out.mp4
