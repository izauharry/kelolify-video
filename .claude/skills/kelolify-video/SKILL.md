---
name: kelolify-video
description: Panduan rumah untuk membuat video Kelolify dengan Remotion (promosi fitur 15–30 dtk dan serial tutorial pembeli ±2 menit). Muat SEBELUM skill remotion-*, text-to-speech, speech-to-text, atau ui-demo di repo ini; isinya menang atas saran skill pihak ketiga.
---

# Panduan video Kelolify (Remotion)

Aturan yang mengikat ada di `CLAUDE.md` repo ini dan **selalu menang**. Panduan ini menjelaskan cara
memakai skill pihak ketiga di `.claude/skills/` tanpa melanggar aturan itu, plus alur kerja per jenis video.

## Urutan pemakaian skill
1. Baca `CLAUDE.md` + panduan ini.
2. `remotion-best-practices` sebagai router; ambil hanya bagian yang dibutuhkan (`remotion-markup`
   untuk animasi, sequencing, transitions, audio, embedding-videos; `remotion-captions` untuk subtitle).
3. Narasi: `text-to-speech`. Waktu tiap kata untuk subtitle: `speech-to-text` (Scribe, `timestamps_granularity: "word"`).
4. Rekam layar toko demo (khusus tutorial): `ui-demo` dengan catatan lokalnya.
5. Render + gerbang: `remotion-render`, lalu gerbang di `CLAUDE.md`.

## Saran skill Remotion yang TIDAK dipakai di repo ini
- **Tanpa Tailwind**, tanpa `create-video` baru: proyek sudah ada. Gaya inline dari token `src/brand/`.
- **Font lokal** dari `src/brand/font.ts` (`staticFile`), bukan `@remotion/google-fonts`: render tak boleh
  bergantung jaringan. Font merek: Plus Jakarta Sans Bold untuk slogan (huruf besar di awal kata),
  Inter untuk sub judul, deskripsi, angka, tombol; Archivo padat untuk judul adegan/label/stempel.
  (Putusan pemilik 17 Des 2026; ikuti `src/brand/font.ts` terbaru di `main`.)
- **Warna hanya dari `src/brand/warna.ts`.** Contoh warna sorot di `remotion-captions` (hijau) diganti
  stabilo `#FFE400` di belakang kata, teks tetap tinta `#222126`.
- **Dilarang** walau ada di skill: light leaks, gradasi, motion blur dekoratif, kaca buram, emoji, 3D,
  peta. Transisi cukup potong, geser, atau usap singkat (`@remotion/transitions`) bila memang perlu.
- Jangan menambah paket (`npx remotion add …`) tanpa menyebutkannya di PR; versi semua `@remotion/*`
  harus sama dengan `remotion` di `package.json`.
- Musik tren tidak lewat kode (CapCut). Audio yang boleh ditanam: narasi ElevenLabs dan sonic logo outro.

## Promosi fitur (TikTok/Reels)
- 1080 × 1920, 30 fps, **15–30 detik**, satu video satu fitur. Hook ≤ 6 kata di 3 detik pertama,
  frame 0 sudah berisi teks. Susunan hook → masalah → layar Kelolify bergerak → outro.
- Penutup = **outro merek yang sama di semua video** (`OutroKelolify` lewat `<SisipOutro>`): lambang K
  mendarat, slogan "Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan.", tombol
  "Chat WA untuk demo gratis", `kelolify.com`, sonic logo. Outro tidak memuat teks per video.
- Sapaan **Anda**. Naskah dulu (`naskah/`), tunggu persetujuan pemilik sebelum merangkai.

## Serial tutorial pembeli (±2 menit per episode)
Dibagikan penyewa ke pembelinya, jadi sapaan **kamu**. Satu episode = satu situasi pembeli, nama tombol
ditulis persis seperti di layar. Ambil pola dari referensi, jangan meniru tampilan platform lain.
1. **Naskah** per langkah: teks narasi per kalimat + tombol yang diketuk + kata kunci yang disorot.
2. **Rekam** `contoh.kelolify.com` dengan `ui-demo` (viewport HP, rekam bersih, simpan JSON waktu & posisi
   ketukan). Data yang diketik fiktif.
3. **Narasi** per kalimat dengan `text-to-speech` (hemat kuota: render ulang hanya kalimat yang berubah),
   lalu `speech-to-text` untuk waktu tiap kata.
4. **Rangkai** di Remotion: rekaman di dalam bingkai HP (`<LayarHP>`), bar langkah bernomor di atas,
   subtitle per kalimat (`remotion-captions`, kata kunci disapu stabilo), lingkaran ketukan + kotak sorot
   dari JSON rekaman, gerak kamera (zoom/geser ke area yang diketuk) secukupnya. Tutup dengan outro.
5. Subtitle tetap di zona aman `<AreaAman>`; huruf ≥ 24 px, teks inti ≥ 60 px.

## Bahasa
Bahasa Indonesia, kalimat pendek seperti chat WA, satu baris ≤ 8 kata. Kosakata: tagihan (bukan nota),
DP, ongkir, resi, PO, ready, keep, pcs, lunas, transfer. Klaim harus benar menurut repo Kelolify
(hanya dibaca). Tanpa harga langganan, tanpa logo bank/marketplace/merek ponsel.
