# CLAUDE.md — kelolify-video

Video promosi Kelolify untuk **TikTok dan Instagram Reels**, dibuat dengan kode (Remotion). Kelolify adalah
platform toko online preorder + ready stock untuk distributor fashion grosir Indonesia (`kelolify.com`).
Penontonnya **pemilik toko/brand fashion yang jualan PO**, banyak yang tidak akrab teknologi.

Repo aplikasi Kelolify (`izauharry/kelolify`) adalah **sumber fakta dan merek, hanya dibaca**. Jangan pernah
mengubahnya dari pekerjaan video.

## Tech stack — jangan diganti tanpa diminta
Remotion 4 · React 19 · TypeScript. Tanpa Tailwind: gaya inline dari token `src/brand/`.

```bash
npm install
npm run studio                      # pratinjau di browser (localhost:3000)
npm run typecheck
npx remotion still <Id> out/cek.png --frame=<n> --scale=0.5   # potret satu frame
npx remotion render <Id> out/<nomor>-<slug>.mp4               # render MP4
```

Container tanpa Chrome Headless Shell: `npx remotion browser ensure` (unduh ±100 MB). Kalau unduhan diblok,
pakai browser terpasang: `REMOTION_BROWSER_EXECUTABLE=/path/ke/headless_shell` (dibaca `remotion.config.ts`).

## Hemat token (wajib)
- File ini singkat; rincian dibaca **saat dibutuhkan**: panduan rumah `.claude/skills/kelolify-video/`,
  SOP episode `.claude/skills/buat-episode/`, QA `.claude/skills/qa-visual/`. Jangan memuat semua skill.
- Pakai ulang komponen `src/komponen/` (termasuk `tutorial/`); jangan menulis ulang yang sudah ada.
- Cek murah dulu: `scripts/cek-naskah.mjs`, lalu potret beberapa frame (`remotion still --scale=0.4`),
  baru render penuh. Subtitle dari teks naskah; waktu kata dari Whisper lokal (gratis) bila perlu.
- Dokumen besar repo Kelolify dibaca dengan grep + offset, tidak utuh.

## Alur kerja satu video
1. **Naskah dulu.** Tulis `naskah/<nomor>-<slug>.md` dari templat `naskah/README.md`, termasuk bagian
   "Fakta yang dipegang naskah" yang dicek ke repo Kelolify (`docs/LAPORAN-FITUR.md`, kode fiturnya).
   Kirim naskahnya ke pemilik dan **tunggu persetujuan** sebelum merangkai animasi.
2. **Rangkai** `src/video/<NamaVideo>.tsx` dari komponen `src/komponen/`; daftarkan di `src/Root.tsx`.
   Komponen baru yang bisa dipakai video lain masuk `src/komponen/` + `src/komponen/index.ts`.
3. **Periksa** (gerbang di bawah), render MP4, kirim MP4 + satu potret per adegan ke pemilik.
4. Pemilik menambah musik tren / suara di CapCut. Jangan mencoba memasukkan musik tren lewat kode.

Satu video = satu PR berisi naskah + kode. MP4 tidak di-commit (`out/` di-.gitignore); hasilnya dikirim
lewat percakapan/berkas project.

## Format — aturan yang mengikat
- **1080 × 1920, 9:16, 30 fps, H.264** (`src/brand/format.ts`, `remotion.config.ts`).
- **Durasi 15–30 detik.** Satu video, satu fitur. Pengecualian: **serial tutorial pembeli** ±2 menit per episode,
  60 fps, sapaan **kamu**, ikuti SOP skill `buat-episode` (naskah disetujui dulu, template `EpisodeTutorial`).
  **SOP episode MENGIKAT** (pemilik 18 Des 2026): baca `.claude/skills/buat-episode/SKILL.md` (terutama §7b daftar
  cek revisi) SEBELUM naskah/narasi/rekam/render; `node scripts/cek-sop.mjs <id>` wajib 0 GAGAL sebelum pratinjau
  atau render; laporkan hasil tiap butir §7b ke pemilik. Revisi baru pemilik masuk §7b + cek-sop.mjs saat itu juga.
  **Serial tutorial admin** (pemilik 24 Des 2026): id `A01-…`, `"seri": "admin"`, sapaan **Anda**, layar HP 9:16, durasi boleh di atas
  5 menit, hasil di `out/tutorial-admin/`; bedanya di skill `buat-episode` §9. Episode laptop (A06) dua versi: mendatar 16:9 dan tegak.
  **Serial konten Reels/TikTok** (pemilik 25 Des 2026): id `R01-…`, **maksimal 60 detik** termasuk outro, bernarasi Laras, hasil di
  `out/konten-reels/<id>/`; aturannya di skill `kelolify-video` bagian "Serial konten Reels dan TikTok".
  Penutup tutorial **sengaja memperlihatkan Kelolify** (putusan pemilik 17 Des 2026: pembeli toko penyewa perlu
  kenal Kelolify); tidak ada versi bermerek penyewa.
- **Hook di 3 detik pertama**, ≤ 6 kata, berupa masalah yang dikenali pemilik toko dari mejanya sendiri
  ("Masih cek mutasi satu-satu?"). **Frame pertama sudah berisi teks**: frame 0 jadi kesan pertama di feed.
- Susunan: hook → masalah → solusi Kelolify (layar bergerak) → **ajakan**.
- **Ajakan selalu ke WhatsApp** (kampanye iklan klik-ke-WhatsApp): **`<SisipOutro>`** (outro merek yang sama di semua video, `src/komponen/OutroKelolify.tsx`) dengan tombol
  "Chat WA untuk demo gratis" dan `kelolify.com`, tahan ≥ 3 detik. Nomor WA dipasang di tombol iklan, bukan
  di video.
- **Zona aman:** teks dan tombol di dalam `<AreaAman>` (atas 220, bawah 420, kiri 60, kanan 120 px). Latar
  dan HP boleh sampai tepi. UI aplikasi berubah-ubah: tetap cek pratinjau di TikTok/IG sebelum tayang.
- Semua kalimat inti tampil sebagai teks di layar: banyak orang menonton tanpa suara.
- Video promosi dirender tanpa musik; musik dan suara ditambah di CapCut (atau `public/musik/`, `public/suara/`).
  Kecuali **sonic logo** (`public/suara/sonic-logo.mp3`) yang sudah tertanam di outro. Serial tutorial membawa
  musik bawaan `MUSIK_BAWAAN` (Happy Home, Mixkit; pilihan pemilik 17 Des 2026).

## Visual — arah "Label & Stempel" (sama dengan situs kelolify.com)
- Warna hanya dari `src/brand/warna.ts`. Navy `#27228F` = tinta stempel: judul besar, stempel, tombol
  utama. **Latar adegan = hero navy** (`<Latar varian="navy">`: gradasi navy → navy gelap + sapuan aksen
  diagonal samar, pemilik 17 Des 2026) dengan judul putih; abu `mailer`/putih untuk adegan dokumen besar. Stabilo `#FFE400` = sapuan di kata penting,
  **satu sapuan per adegan**. Teks badan `tinta` #222126; teks sekunder = tinta berpudar, bukan abu.
- Font (`src/brand/font.ts`): **Plus Jakarta Sans** Bold (`gayaMerek`) untuk slogan merek di outro, huruf besar di
  awal kata (pilihan pemilik 17 Des 2026); **Plus Jakarta Sans** ExtraBold (`gayaJudul`) untuk judul adegan & hook; **Archivo** `gayaPadat` hanya untuk
  label/stempel;
  **Inter** (`gayaSemiPadat` sub judul/angka/tombol, `gayaBadan` deskripsi) sebagai font sekunder (pemilik 17 Des 2026).
- **Stempel hanya untuk status yang memang informasinya** (Lunas, Siap kirim, Siap cetak, Gratis coba).
  Gerak khasnya: stempel mendarat dari 1,9× ke ukurannya, sekali.
- Dokumen = kertas (`<Kertas>`, sudut 4px, bayangan ber-offset), bukan kartu mengambang.
- **Dilarang:** kaca buram, pola titik, gelombang, kartu seragam ber-ikon, emoji.
- **Gradasi hanya latar hero navy** (`gradasiNavy`, navy → navy gelap, lewat `<Latar varian="navy">`; pemilik 17 Des
  2026), bukan di abu, kertas, atau teks. Varian navy membawa `AksenSapuan` (tiga sapuan diagonal samar). Serial
  tutorial memakainya di semua adegan. Teks di atas navy putih.
- Stabilo di atas navy = blok kuning setinggi huruf dengan teks gelap (`gelap` di `TeksHook`/`Stabilo`).
- **Mockup HP berdimensi** (`<LayarHP>`): rim logam, tombol samping, bayangan berlapis, pantulan kaca samar; di
  tutorial HP masuk sedikit miring lalu tegak (masukan pemilik 17 Des 2026: "terlalu flat"). Jangan diganti bingkai datar.
- **Tombol WhatsApp: teks gelap di atas hijau** (putih di atas #25D366 kontrasnya ±2:1). Ikon chat umum,
  bukan logo WhatsApp.
- Logo hanya dari berkas asli (`public/brand/`, `<Logo>`). Jangan menggambar ulang huruf K.
- Tanpa logo bank, logo marketplace, atau merek ponsel. Aplikasi bank ditulis "m-Banking" (`<IkonBank>`).
- Huruf terkecil di video 24 px (di layar HP ±9 pt). Teks inti ≥ 60 px.

## Bahasa
- **Natural, bukan terjemahan:** kalimat pendek seperti chat WA, bahasa percakapan; rapikan naskah dengan
  skill `humanizer-id` bila tersedia di sesi. Nama tombol dan istilah dari `naskah/tutorial/kamus-istilah.json`;
  ucapan narasi dari `naskah/tutorial/ejaan-bunyi.json`.
- Penonton = pemilik toko → sapaan **Anda**. Chat reseller di dalam adegan boleh gaya WA ("Kak", "aku").
- Kosakata reseller: **tagihan** (bukan nota/invoice), DP, ongkir, resi, PO, ready, keep, pcs, lunas, transfer.
- Tanpa HURUF KAPITAL untuk penekanan (label stempel dan "KEPADA" di kertas adalah gaya label, bukan penekanan).
- Satu baris di layar ≤ 8 kata. Kalimat pendek seperti chat WA, bukan brosur. Tanpa "solusi terbaik",
  "revolusioner", "all-in-one", dan kata kosong sejenis.
- **Klaim harus benar menurut repo Kelolify.** Jangan menjanjikan yang belum ada (contoh: Cek Transfer hanya
  BRI, Mandiri, BCA, lewat HP Android). Ragu → tanyakan pemilik.
- **Jangan menulis harga langganan Kelolify** di video: harga diatur dari panel platform dan bisa berubah.
- Data di video **fiktif**: nama pembeli, nomor tagihan, nominal. Jangan pakai nama/nomor pelanggan asli.
- Tangkapan layar asli hanya dari toko demo `contoh.kelolify.com` (`public/screenshot/`), tidak pernah dari
  toko penyewa sungguhan.

## Gerbang sebelum menyatakan video selesai
Jalankan skill `qa-visual` (`node scripts/qa-visual.mjs <mp4>`: cek format + potret berarsir zona aman).
1. `npm run typecheck` lolos.
2. Potret **satu frame per adegan** (`remotion still`) dan lihat sendiri: teks tidak terpotong/terbungkus
   aneh, semua di dalam zona aman, frame 0 berisi teks.
3. Render MP4, lalu `ffprobe` memastikan 1080×1920, 30 fps, durasinya sesuai naskah.
4. Laporan ke pemilik: MP4 + potret adegan + daftar teks di layar.

## Struktur
```
naskah/            naskah per video (+ templat di README.md)
src/brand/         warna, font, format & zona aman (satu sumber untuk semua video)
src/komponen/      potongan siap pakai: Latar, AreaAman, TeksHook, Stabilo, Stempel, Kertas, LayarHP,
                   NotifikasiHP, GelembungChat, KartuTagihan, LabelKeterangan, Penghitung, TombolChatWA,
                   Logo, OutroKelolify, ikon, pembantu gerak & rupiah
src/komponen/analogi/  benda analogi alur order: buku PO, kresek, rak, nota, kardus, orang (dipakai A03)
src/video/tutorial/analogi/  adegan analogi A03 (waktunya dari kata di suara jadi); dirangkai bergantian oleh Bergantian.tsx
src/video/         satu berkas per video
src/Root.tsx       daftar komposisi (id = nama video untuk perintah render)
public/brand/      logo asli + turunannya (scripts/salin-brand.py dari repo Kelolify)
public/font/       Archivo variable + lisensi OFL
public/musik/ · public/suara/ · public/screenshot/   lihat README di tiap folder
```

## Skill Claude
`.claude/skills/kelolify-video/` = **panduan rumah**, dimuat sebelum skill lain (cara memakai skill pihak
ketiga tanpa melanggar aturan ini, alur promosi dan serial tutorial). Lainnya: skill resmi Remotion (`remotion-*`; `remotion-captions` untuk subtitle per kata),
ElevenLabs (`text-to-speech`, `speech-to-text` untuk waktu tiap kata), `ui-demo` (rekam layar toko demo
dengan Playwright), `kinetic-typography` (teks bergerak), `remotion-bits` (katalog contoh gerak), dan `qa-visual` (gerbang visual).
Paket tambahan dan kapan dipakai (captions, media-utils, paths, google-fonts, lucide-react, Whisper): panduan rumah. Sumber, lisensi, dan cara memperbarui: `.claude/skills/SUMBER.md`. Blok "CATATAN LOKAL"
di tiap SKILL.md menang atas isi skill; CLAUDE.md ini menang atas semuanya.

## Lisensi
- Remotion gratis untuk perorangan dan organisasi ≤ 3 orang; lebih dari itu wajib Company License
  (remotion.dev/license). Tim Kelolify tumbuh > 3 orang → beri tahu pemilik.
- Archivo: SIL Open Font License (`public/font/OFL-Archivo.txt`).
- Musik di `public/musik/` wajib bebas royalti dan lisensinya dicatat di README folder itu.

## Gaya jawaban
Bahasa Indonesia, ringkas. Identifier dan path tetap Inggris/sesuai kode. Saat mengubah kode, sebutkan
berkas + alasan singkat.
