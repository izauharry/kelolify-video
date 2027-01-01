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
  pemilik disalin ke `public/font/` (+ lisensi OFL) sebelum dipakai di video.
  Pembagian font (putusan pemilik 17 Des 2026): **Plus Jakarta Sans ExtraBold (`gayaJudul`) untuk judul
  adegan, hook, dan judul tutorial**; Plus Jakarta Sans Bold untuk slogan (huruf besar di awal kata); Inter
  untuk sub judul, deskripsi, angka, tombol, subtitle; Archivo padat hanya untuk label dan stempel.
  Komponen tutorial mengambil judul dari `gayaJudulTutorial` (= `gayaJudul`, `src/komponen/tutorial/gaya.ts`).
- **Warna hanya dari `src/brand/warna.ts`.** Contoh warna sorot di `remotion-captions` (hijau) diganti
  stabilo `#FFE400` di belakang kata, teks tetap tinta `#222126`.
- **Gradasi hanya navy hero** (`gradasiNavy` di `src/brand/warna.ts`, lewat `<Latar varian="navy">`):
  navy → navy gelap; varian navy membawa `AksenSapuan` (tiga sapuan diagonal samar, disetujui pemilik 17 Des). **Dilarang** walau ada di skill: gradasi warna-warni, light leaks, motion blur
  dekoratif (blur hanya untuk gerak kamera), kaca buram, emoji, 3D, peta. Transisi cukup potong, geser, atau usap singkat (`@remotion/transitions`) bila memang perlu.
- Jangan menambah paket (`npx remotion add …`) tanpa menyebutkannya di PR; versi semua `@remotion/*`
  harus sama dengan `remotion` di `package.json`.
- Musik tren tidak lewat kode (CapCut). Audio yang boleh ditanam: narasi ElevenLabs, sonic logo outro,
  efek suara `public/sfx/`, dan musik bebas royalti tercatat di `public/musik/README.md`.

## Promosi fitur (TikTok/Reels)
- 1080 × 1920, 30 fps, **15–30 detik**, satu video satu fitur. Hook ≤ 6 kata di 3 detik pertama,
  frame 0 sudah berisi teks. Susunan hook → masalah → layar Kelolify bergerak → outro.
- Penutup = **outro merek yang sama di semua video** (`OutroKelolify` lewat `<SisipOutro>`): lambang K
  mendarat, slogan "Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan.", tombol
  "Chat WA untuk demo gratis", `kelolify.com`, sonic logo. Outro tidak memuat teks per video.
- Sapaan **Anda**. Naskah dulu (`naskah/`), tunggu persetujuan pemilik sebelum merangkai.

## Serial konten Reels dan TikTok (pemilik 25 Des 2026)
"Sehari Jadi Admin PO": tokoh Sari, satu episode satu kerepotan admin PO, untuk pemilik dan admin toko (sapaan **Anda**).
- **Maksimal 60 detik** termasuk outro (`<SisipOutro>`), target 45–58. 1080 × 1920, 30 fps, bernarasi Laras.
- Id `R01-<slug>`, naskah `naskah/R01-<slug>.md`. Hasil di `out/konten-reels/<id>/` pada AlbizaynPC
  (`D:\kelolify-video\out\konten-reels`): video, sampul, caption. Jangan render di komputer GUDANG.
- Urutan: naskah disetujui, suara di-ACC, pratinjau ringan, lalu render penuh. Naskah memuat fakta yang dicek ke repo Kelolify.
- Suara: satu kali buat untuk seluruh episode (nada menyambung, hemat batas 1.000 suara per hari), lalu jeda 0,45 dtk
  disisipkan di tiap pergantian adegan. Kalimat yang berakhir "d.p." diakhiri "dé-pé!" dan kalimat berikutnya jadi paragraf
  baru; tanpa itu "ditagih d.p. Sari hitung" terbaca tanpa jeda. Cocokkan hasilnya dengan `transkrip-whisper.mjs`.
  Kata warna di tengah kalimat diberi tanda kutip (`tulisan "Navy" di`); tanpa kutip terdengar "Maybe" (R20).
- Susunan: hook (0–3 dtk) → kerepotan Sari → balik arah → caranya di Kelolify → hasil → ajakan → outro.
- **Bahasa gerak "meja kerja kertas":** satu panggung (meja Sari dari depan; `Sari`, `JamDinding`, `LampuMeja`), benda kertas dari `src/komponen/analogi/`.
  Masalah: gerak cepat dan menumpuk. Solusi: gerak tenang dan rapi. Benda masuk melambat ke tempatnya, status memakai
  stempel, benda dari satu adegan jadi awal adegan berikutnya. **Satu kejutan besar per episode**; transisi hanya potong
  atau geser (`@remotion/transitions`).
- Rakitan: satu jam `t` untuk seluruh video, bukan `<Sequence>` per adegan, supaya benda menyambung antaradegan; contoh
  `src/video/RekapPoDariChat.tsx`. Narasi di `public/suara/konten/` (tidak di-commit, salin dari folder project sebelum render).
  Benda yang jatuh datang dari samping, tidak melewati judul. Pratinjau `--scale=0.6` (0,667 ditolak: ukuran tidak bulat).
  Judul, meja, chat besar, tombol HP, dan efek suara bersama ada di `src/video/reels/bersama.tsx`; `qa-visual.mjs` mengenali `R01-…` (maks 60 dtk).
  Angka milik satu nama harus sama di semua adegan: ambil dari satu daftar, jangan diacak ulang (R02: pcs dan DP pernah berbeda).
- Label kecil di meja atau kolong meja tetap di atas y = 1500 (batas bawah 420 px), termasuk sesudah bergerak: di R44 label "Saksi"
  terlalu rendah dan bisa tertutup keterangan TikTok/IG.
- Waktu tiap kata sudah ada di jawaban `creative_get_flow_run_status` (`media[].words`); Whisper cukup untuk mencocokkan ucapan.
  Kerangka adegan, HP di panggung, isian, dan rakitan akhir ada di `src/video/reels/panggung.tsx` (dipakai sejak R48).
- Skill: `viral-hooks` (hook), `explainer-video` (susunan), `motion-art-direction` dan `animation-principles` (gerak).
- Bahan ide: konsep foto lama pemilik, ambil konteksnya saja. Cek ulang klaimnya ke repo Kelolify.

## Serial tutorial pembeli (±2 menit per episode)
Dibagikan penyewa ke pembelinya: sapaan **kamu**, satu episode satu situasi pembeli, nama tombol persis
seperti di layar. Jenis komponen setara referensi (ChicSpace), tampilan tetap gaya Kelolify, bukan tiruan.
**SOP lengkap: skill `buat-episode`.** Episode = data, bukan kode: `naskah/tutorial/<id>.json` +
rekaman, dirangkai template `src/video/tutorial/EpisodeTutorial.tsx` (60 fps):
kartu judul (3 dtk) → rekaman di bingkai HP → ringkasan (4 dtk) → penutup "Selamat belanja!" + Kelolify (3,5 dtk).
Komposisi per episode: `Tutorial-<id>` (yang dirender, selalu bernarasi), `Tutorial-<id>-tanpa-narasi` (hanya
untuk pratinjau, TIDAK dirender: pemilik 18 Des 2026), `Sampul-<id>` (gambar diam).
Skrip: `scripts/rekam/`, `cek-naskah.mjs`, `narasi-elevenlabs.mjs`, `render-tutorial.mjs` (render sekaligus +
sampul + caption unggahan + QA).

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

## Komponen tutorial (`src/komponen/tutorial/`, sudah ada: pakai ulang)
- `LayarRekaman`: rekaman di `<LayarHP>` + **camera rig** (zoom & geser ke tombol, dari `DataRekaman`),
  kotak sorot stabilo, **titik sentuh** (jalur melengkung, jeda sebelum menekan, tekan, riak), motion blur
  hanya saat kamera bergerak (`@remotion/motion-blur`, `blurGerak={false}` untuk pratinjau cepat).
  Zoom bawaan 1,15–1,6× (lebih dari itu HP menutupi bar langkah); `zoom` per ketukan bisa menimpa.
- `BarLangkah` (kertas di atas HP, nomor aktif navy) dan `SubtitleKalimat` (kertas, satu kata disapu
  stabilo): di luar kamera, di zona aman. Huruf subtitle 52 px.
- `KartuJudul` (tempat ilustrasi opsional, judul terlihat sejak frame 0), `RingkasanLangkah`,
  `PenutupTutorial` (Kelolify sengaja diperlihatkan), `MusikLatar` (mengecil saat narasi, `volumeMusik`).
- Hitungan murni di `rekaman.ts` (`kameraPada`, `kemajuanKamera`, `volumeMusik`, `langkahPada`).
- **Gerak seragam:** semua waktu dalam detik dari `PRESET_GERAK` (`src/komponen/gerak.ts`): pegas masuk,
  kurva kamera, transisi 0,4 dtk, teks tampil ≥ 1,5 dtk, sapuan 0,4 dtk, ketuk (jeda 0,35 / tekan 0,12 /
  riak 0,5). Komponen baru memakai preset ini, bukan angka frame (tutorial 60 fps, promosi 30 fps).
- **Efek suara:** `public/sfx/ketuk.wav` dan `langkah.wav`, buatan sendiri (`scripts/buat-sfx.sh`), pelan.
- **Latar:** `<Latar varian="navy">` di semua adegan (sama dengan outro). Teks di atas navy putih,
  `<Stabilo gelap>`, `<Logo varian="putih">`; bar langkah & subtitle tetap chip kertas.
- **HP:** `<LayarHP>` berdimensi (rim logam, tombol samping, bayangan, pantulan); `LayarRekaman` memiringkannya
  sebentar saat masuk lalu tegak, supaya kamera tetap tepat. Tebal bingkai = `BEZEL_HP`.
- Notifikasi/konfirmasi pakai `<NotifikasiHP>`/`<GelembungChat>` yang sudah ada sebelum membuat baru.

## Bahasa
Bahasa Indonesia natural (bukan terjemahan), kalimat pendek seperti chat WA, satu baris ≤ 8 kata; rapikan
dengan `humanizer-id` bila ada. Istilah dari `naskah/tutorial/kamus-istilah.json`, ucapan narasi dari
`naskah/tutorial/ejaan-bunyi.json`. Kosakata: tagihan (bukan nota),
DP, ongkir, resi, PO, ready, keep, pcs, lunas, transfer. Klaim harus benar menurut repo Kelolify
(hanya dibaca). Tanpa harga langganan, tanpa logo bank/marketplace/merek ponsel.
