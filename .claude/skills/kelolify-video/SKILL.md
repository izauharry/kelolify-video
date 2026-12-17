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
   Teks bergerak: `kinetic-typography`; katalog contoh gerak: `remotion-bits` (dengan catatan lokalnya). Kamera dan komponen mikro: bagian di bawah.
5. Render + gerbang: `remotion-render`, lalu **`qa-visual`** (skrip `scripts/qa-visual.mjs`) dan gerbang di `CLAUDE.md`.

## Saran skill Remotion yang TIDAK dipakai di repo ini
- **Tanpa Tailwind**, tanpa `create-video` baru: proyek sudah ada. Gaya inline dari token `src/brand/`.
- **Font lokal** dari `src/brand/font.ts` (`staticFile`) untuk video jadi: render tak boleh bergantung
  jaringan. `@remotion/google-fonts` terpasang hanya untuk mencoba font baru di Studio; font yang dipilih
  pemilik disalin ke `public/font/` (+ lisensi OFL) sebelum dipakai di video. Font merek: Plus Jakarta Sans Bold untuk slogan (huruf besar di awal kata),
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

## Auto-caption (subtitle otomatis)
Narasi dibuat dari teks naskah, jadi kata-katanya sudah pasti; yang dicari hanya waktunya.
1. MP3 narasi (`text-to-speech`) → `speech-to-text` ElevenLabs Scribe dengan `timestamps_granularity: "word"`.
2. Ubah `words[]` (tipe `word`, detik) ke format `Caption` `@remotion/captions` (`text`, `startMs`, `endMs`,
   `timestampMs`, `confidence`), simpan `public/suara/<nomor>-<slug>.captions.json`. Ejaan kata diambil
   dari naskah, bukan dari hasil transkripsi, supaya nama tombol dan produk tidak salah tulis.
3. Tampilkan dengan `remotion-captions` (`createTikTokStyleCaptions`, satu kalimat per halaman), kata
   kunci disapu stabilo.
`remotion whisper transcribe` (`@remotion/whisper-webgpu`) butuh GPU: tidak jalan di container cloud.

### Jalur Whisper (gratis, tanpa kuota)
`node scripts/transkrip-whisper.mjs <audio> [model]` memakai `@remotion/install-whisper-cpp` (whisper.cpp
di CPU, model `small` ±490 MB, diunduh sekali ke `whisper.cpp/` yang di-.gitignore) dan menulis
`<audio>.captions.json` dalam format `Caption`. Diuji 17 Des 2026: ±20 dtk audio ±22 dtk proses. Hasilnya
potongan suku kata ("Ter", "ima") dan ejaan bisa meleset ("kerana"): gabungkan per kata dan ambil ejaan dari
naskah. Pakai Whisper untuk audio yang bukan dari ElevenLabs (rekaman suara pemilik) atau saat kuota habis.

## Paket pendukung (versi `@remotion/*` = versi `remotion`)
- `@remotion/captions`: `Caption`, `createTikTokStyleCaptions` untuk subtitle.
- `@remotion/media-utils`: durasi audio/video (`getAudioDurationInSeconds`, `getVideoMetadata`) untuk
  menghitung `durationInFrames` dari narasi; `visualizeAudio` hanya bila memang perlu gelombang suara.
- `@remotion/paths`: animasi garis (`evolvePath`) untuk garis stempel, centang, panah penunjuk tombol.
- `lucide-react` (ISC): ikon umum (chat, keranjang, truk, struk). Ukuran dan `strokeWidth` seragam per
  video, warna dari token. **Bukan** untuk logo merek (WhatsApp, bank, marketplace): logo merek dilarang.

## Angka bergerak (counter)
Pakai `<Penghitung>` (`src/komponen/`): naik `dari` → `ke` dengan easing keluar, format `id-ID`,
`tabular-nums` supaya lebar angka tak bergoyang. Rupiah lewat pembantu rupiah yang ada; contoh lain di
`remotion-bits` (`AnimatedCounter`) hanya sebagai rujukan. Durasi 20–40 frame, angka akhir ditahan ≥ 1 dtk.

## Kinetic typography
Skill `kinetic-typography` (resep Remotion saja). Teks muncul per kata atau per baris dengan mask/clip
reveal (naik dari garis dasar tersembunyi), jeda antarkata 2–3 frame, lalu diam terbaca. Penekanan cukup
sapuan stabilo di satu kata, bukan huruf membesar atau berwarna-warni. Gerak stempel (1,9× → 1×, sekali)
hanya untuk label status.

## Camera rig (zoom & geser ke bagian layar)
Tidak ada skill pihak ketiga yang layak; pakai pola ini. Satu komponen kamera membungkus `<LayarHP>`:
- Kamera = `transform: translate(x, y) scale(s)` pada pembungkus, `transformOrigin: "0 0"`, dihitung dari
  titik fokus (pusat elemen dari JSON rekaman `ui-demo`, dalam piksel rekaman 780×1688 dikali skala layar).
- Tiap gerak: `spring({ frame, fps, config: { damping: 200 } })` atau `interpolate` dengan
  `Easing.inOut(Easing.cubic)`, 12–18 frame. Zoom 1× → 1,6–2,2× ke tombol yang akan diketuk, tahan selama
  narasi kalimat itu, lalu kembali 1× sebelum pindah halaman. Satu zoom per langkah, tanpa goyang/whip pan.
- Fokus dijepit supaya tepi layar HP tidak keluar bingkai (clamp translate ke batas layar).
- Lingkaran ketukan dan kotak sorot ikut di dalam pembungkus kamera supaya tetap menempel di tombolnya;
  subtitle dan bar langkah di luar pembungkus (tidak ikut zoom), tetap di `<AreaAman>`.

## Komponen mikro tutorial (dibuat sendiri di `src/komponen/`)
- **Lingkaran ketukan:** lingkaran navy transparan ±60 px di titik ketukan, membesar 0,6× → 1× lalu
  memudar dalam ±10 frame, tepat di frame ketukan dari JSON rekaman.
- **Kotak sorot:** bingkai 4 px sudut 4 px warna stabilo di sekeliling tombol/kolom yang dibahas, muncul
  sebelum ketukan dan hilang sesudahnya. Satu sorotan pada satu waktu.
- **Bar langkah bernomor** di atas HP: "Langkah 2 dari 5 · Keep Produk"; nomor aktif navy, sisanya pudar.
- **Notifikasi/konfirmasi** pakai `<NotifikasiHP>`/`<GelembungChat>` yang sudah ada sebelum membuat baru.
- Semua komponen baru masuk `src/komponen/index.ts`, warna dan font dari token `src/brand/`.

## Bahasa
Bahasa Indonesia, kalimat pendek seperti chat WA, satu baris ≤ 8 kata. Kosakata: tagihan (bukan nota),
DP, ongkir, resi, PO, ready, keep, pcs, lunas, transfer. Klaim harus benar menurut repo Kelolify
(hanya dibaca). Tanpa harga langganan, tanpa logo bank/marketplace/merek ponsel.
