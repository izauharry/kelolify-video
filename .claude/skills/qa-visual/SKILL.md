---
name: qa-visual
description: Cek visual video Kelolify sebelum dinyatakan selesai atau dikirim ke pemilik — format MP4, zona aman 9:16, teks terpotong, frame 0 berisi teks, kontras, font, warna merek, outro, durasi. Jalankan sesudah render dan sebelum melapor.
---

# QA visual video Kelolify

Gerbang wajib sebelum menyebut video selesai (melengkapi §Gerbang di `CLAUDE.md`). Hasilnya dilaporkan
apa adanya: yang gagal disebut, bukan disembunyikan.

## 1. Siapkan bahan (otomatis)
```bash
npm run typecheck
npx remotion render <Id> out/<nomor>-<slug>.mp4
node scripts/qa-visual.mjs out/<nomor>-<slug>.mp4 --setiap=2            # promosi
node scripts/qa-visual.mjs out/<nomor>-<slug>.mp4 --setiap=6 --jenis=tutorial
```
Container tanpa Chrome Headless Shell: `REMOTION_BROWSER_EXECUTABLE=$(find /opt/pw-browsers -name headless_shell -type f | head -1)`.

Skrip memeriksa format (1080×1920, H.264, yuv420p; promosi 30 fps 15–30 dtk, tutorial 60 fps ≤ 300 dtk, affiliate F.. ≤ 420 dtk)
dan membuat potret berkala + `lembar-kontak.png` di `out/qa/<nama>/` dengan **area di luar zona aman
diarsir merah**. Exit code ≠ 0 = ada syarat format yang gagal.

## 2. Lihat sendiri (wajib, dengan Read pada gambar)
Buka `lembar-kontak.png`, lalu potret satu per satu yang meragukan. Tambah potret di titik adegan dengan
`npx remotion still <Id> out/qa/<nama>/adegan-<n>.png --frame=<n>` bila potret berkala melewatkannya.

| # | Periksa | Gagal bila |
|---|---|---|
| 1 | Frame 0 | tidak ada teks hook yang terbaca (frame 0 = kesan pertama di feed) |
| 2 | Zona aman | teks, angka, atau tombol menyentuh arsiran merah (latar dan HP boleh) |
| 3 | Teks terpotong | huruf terpotong tepi/kotak, baris terbungkus aneh, kata tergantung sendirian |
| 4 | Ukuran huruf | ada teks < 24 px; teks inti < 60 px (bandingkan dengan lebar 1080) |
| 5 | Kontras | teks pudar di atas latar mirip; tombol WA berteks putih (wajib teks gelap di hijau) |
| 6 | Font | bukan font di `src/brand/font.ts`: judul/hook Plus Jakarta Sans ExtraBold, slogan Plus Jakarta Sans Bold, sekunder & subtitle Inter, label/stempel Archivo padat |
| 7 | Warna | warna di luar `src/brand/warna.ts`; gradasi selain `gradasiNavy` (warna hero); tutorial tanpa `<Latar varian="navy">`; teks gelap di atas navy atau teks putih di atas stabilo; HP bingkai datar (bukan `<LayarHP>`); lebih dari satu sapuan stabilo per adegan; kaca buram, emoji |
| 8 | Layar kosong | ada potret tanpa teks sama sekali di tengah video (penonton tanpa suara kehilangan alur) |
| 9 | Outro | promosi: potret terakhir bukan outro merek (lambang K, slogan, tombol "Chat WA untuk demo gratis", kelolify.com); tutorial: bukan penutup "Selamat belanja!" + logo Kelolify |
| 10 | Data | nama, nomor tagihan, nominal bukan data fiktif; ada logo bank/marketplace/merek ponsel |
| 11 | Tutorial: kamera | bar langkah dan subtitle ikut zoom; zoom > 1,6× atau HP menutupi bar langkah; titik sentuh tidak tepat di tombol yang dinarasikan |
| 12 | Tutorial: SETIAP ketukan | `node scripts/cek-ketukan.mjs <id>` lalu lihat semua `out/qa/<id>-ketukan/lembar-*.png` (12 potret per lembar): titik sentuh/kotak stabilo meleset dari tombolnya (layar belum digulir saat ketukan), HP terseret keluar bingkai, bar langkah menutupi target. Wajib untuk tutorial (pemilik 18 Des 2026: QA format saja tidak cukup). Meleset → perbaiki skrip rekam/data ketukan, bukan dibiarkan |
| 12 | Tutorial: takaran | `scripts/cek-naskah.mjs --rekaman` ada GAGAL (teks < 1,5 dtk, kalimat bertumpuk, istilah di luar kamus) |
| 13 | Tutorial: urutan | bukan kartu judul → rekaman → ringkasan → penutup Kelolify; ringkasan tak sama dengan langkah |
| 14 | Tutorial: suara | versi bernarasi tanpa musik yang mengecil saat narasi; efek ketuk tidak pas di frame ketukan; versi tanpa narasi masih bersuara narasi |
| 15 | Tutorial: ekspor | sampul, caption unggahan, atau MP4 tanpa narasi tidak ada di `out/tutorial/<id>/` |

## 3. Laporkan
Ke pemilik: MP4 + `lembar-kontak.png` + daftar teks di layar + hasil tabel di atas (LOLOS/GAGAL per baris,
dengan detik potretnya). Video dengan GAGAL tidak disebut selesai; perbaiki dulu, atau tanyakan pemilik bila
perbaikannya mengubah naskah.
