---
name: buat-episode
description: SOP membuat satu episode serial tutorial pembeli Kelolify dari nol sampai ekspor — naskah, persetujuan pemilik, rekam layar toko demo, narasi, subtitle, render, qa-visual, sampul dan caption. Pakai setiap kali diminta membuat atau mengubah episode tutorial.
---

# SOP satu episode tutorial pembeli

> **WAJIB dipatuhi tanpa kecuali** (pemilik 18 Des 2026: "semua revisi jadi SOP, agent selalu mematuhi SOP").
> Sebelum mengirim pratinjau atau render: `node scripts/cek-sop.mjs <id>` harus 0 GAGAL (render-tutorial
> menjalankannya otomatis dan berhenti bila GAGAL), lalu cek mata §7b butir yang tak bisa dicek mesin, dan
> laporkan hasil tiap butir ke pemilik. Revisi baru dari pemilik → tambahkan ke §7b DAN ke cek-sop.mjs bila
> bisa dihitung, di giliran yang sama.

Urutan ini tetap. Jangan melompati langkah 2: narasi dan render tanpa naskah yang disetujui membuang
kuota ElevenLabs dan waktu render. Rincian komponen: `.claude/skills/kelolify-video/SKILL.md`.

## 1. Naskah (`naskah/tutorial/<nomor>-<slug>.json`)
- Salin `naskah/tutorial/00-contoh.json`. Isi `judul`, `langkah`, `kalimat`, `ringkasan`, `caption`.
  `"status": "draf"`. Waktu kalimat boleh perkiraan dulu; dirapikan sesudah rekaman (langkah 4).
- Alur pembeli diambil dari repo Kelolify (hanya dibaca): `src/lib/tutorial.ts`, `docs/ALUR-ORDER.md`.
  Nama tombol dari layar toko demo, ejaannya dari `naskah/tutorial/kamus-istilah.json`; istilah baru
  ditambahkan ke kamus hanya setelah dilihat di layar.
- **Gaya bahasa:** sapaan **kamu**, kalimat pendek seperti chat WA, bahasa percakapan sehari-hari
  ("Ketuk Ready Stock, ya." bukan "Silakan melakukan pemilihan tab Ready Stock"). Satu kalimat satu
  tindakan, ≤ 12 kata. Rapikan dengan skill `humanizer-id` bila ada di sesi, tanpa mengubah fakta
  dan nama tombol.
- **Jangan kaku** (SOP pemilik 18 Des, revisi ep3: "masih kaku dan kurang jelas"). Baca nyaring tiap kalimat
  sebelum diajukan; tulis seperti menjelaskan ke teman lewat chat WA:
  - Jangan mengumumkan layar ("Halamannya terbuka."); langsung sebut langkah atau tujuannya.
  - Tombol "belum bisa diklik" / "sudah bisa diklik", bukan "mati"/"nyala".
  - Beberapa tombol sekaligus: satu tombol satu kalimat, sebut **gunanya** ("Buat Tagihan Saja: kamu bayar dulu,
    barangnya dikirim nanti."), kotak sorot pindah tepat saat namanya disebut.
  - Jangan hanya mengulang nama tombol ("Sudah punya resi sendiri? Klik Punya Resi Sendiri."): sebut kapan dipakai
    ("Sudah pesan kurir sendiri? …"). Pilihan di layar disebut persis ("Pilih Sudah saya bayar.").
  - Kata rujukan harus jelas: "sisanya" sisa apa, "nomor langkah" di mana ("di atas").
  - Hindari kata kaku/kantor: "terbit", "…pun", "konfirmasi" sebagai nama langkah, "Ternyata"; jangan membuka
    banyak kalimat dengan "Begitu …" (pakai "Setelah …", "Kalau …").
  - **Baca berurutan sebelum dikirim** (pemilik 23 Des 2026, menanyakan "masih ada yang belum nyambung dan kaku?" di ep6,
    ep7, dan ep8): lakukan sendiri sebelum diminta. Cek: tiap kalimat menyambung ke layar sebelumnya; dua pilihan ditulis
    berpasangan ("Kalau sudah punya akun, … Kalau belum, …"), bukan penggalan ("Tombol Masuk untuk …"); urutan kalimat =
    urutan mata di layar, info tidak menyela di antara dua klik; kata yang bisa salah arti diganti ("pesanan terkirim" bisa
    dikira paketnya dikirim → "pesananmu sudah masuk"); waktu yang meloncat disebut ("Besoknya …").
  - **Tentukan dulu siapa yang menerima videonya** (pemilik 23 Des 2026, ep8): video untuk pembeli umum dikirim toko langsung
    ke pembelinya, jadi mulai dari cara ordernya. Jangan membuka dengan keadaan akun mereka ("belum punya akun?"), menjelaskan
    tombol yang tidak mereka pakai, atau kemungkinan di toko lain ("belum semua toko punya …").
  - **Pembuka menyapa dulu, baru masuk ke cara** (pemilik 23 Des 2026, ep8: "tiba-tiba begini cara ordernya"): kalimat pertama
    berisi sapaan + keadaan penonton + ajakan ("Halo! Sudah dapat link toko dari admin? Yuk, kita order bareng."), bukan
    langsung "Begini caranya".
  - Penjelasan uang ditulis dari sisi pembeli ("Tagihanmu otomatis dipotong DP yang sudah kamu bayar.").
  `cek-sop.mjs` GAGAL pada pola kaku yang bisa dikenali mesin (lihat §7b butir 5i).
- `node scripts/cek-naskah.mjs naskah/tutorial/<id>.json` sampai tanpa GAGAL.

## 2. Persetujuan pemilik (berhenti di sini)
Kirim daftar kalimat + langkah ke pemilik. Tunggu jawabannya. Sesudah disetujui: `"status": "disetujui"`.

## 3. Rekam layar (`scripts/rekam/<id>.cjs`, skill `ui-demo` + catatan lokalnya)
- Salin `scripts/rekam/00-contoh.cjs`. Hanya `contoh.kelolify.com`, data fiktif, akun pembeli uji dari env.
- **Jeda sesuai naskah:** sesudah tiap ketukan tunggu minimal sepanjang kalimat yang menjelaskannya
  (huruf ÷ 15 detik, ≥ 1,5 dtk), supaya narasi tidak berlari.
- `--rehearse` dulu, lalu rekam. Cek satu frame tepat sebelum dan sesudah ketukan pertama (ffmpeg).

## 4. Rapikan waktu
Sesuaikan `potong`, `langkah[].mulai`, dan `kalimat[].mulai/selesai` ke `public/rekaman/<id>.json`.
`node scripts/cek-naskah.mjs naskah/tutorial/<id>.json --rekaman` sampai tanpa GAGAL.

## 5. Narasi (butuh naskah disetujui, lalu ACC suara dari pemilik)
Suara final: **Laras (`xmeqfYv3CimyxhI8WGDT`) + `eleven_v4` lewat konektor ElevenLabs MCP**
(`creative_generate_speech`, generations_count 1), bukan API langsung. Tag arahan di awal kalimat
(`[cheerfully]`/`[friendly]`/`[warmly]`): narasi harus bersemangat dan ramah. Ucapan dari
`naskah/tutorial/ejaan-bunyi.json` (PO = "p.o." sejak ep12, DP = "d.p.", Keep = "kip" (BUKAN "kiip"; revisi pemilik 18 Des), pcs = "pis"); tulis prompt
lengkap di `narasiDari` tiap kalimat. Kirim gabungan semua kalimat ke pemilik dan **tunggu ACC sebelum
render**. Cek panjang tiap mp3 terhadap jendelanya (mulai kalimat bernarasi berikutnya − mulai); kelebihan
kecil → `atempo` ≤ 1,10 dan catat di `narasiDari`.

## 6. Pratinjau murah dulu
Daftarkan episode di `src/video/tutorial/daftar.ts`. Potret beberapa frame (kartu judul, tiap ketukan,
ringkasan, penutup) dengan `npx remotion still Tutorial-<id> … --scale=0.4` sebelum render penuh.

## 7. Render + QA + ekspor
`node scripts/cek-ketukan.mjs <id>` DULU (murah, ±1 menit, sebelum render ±50 menit): lihat semua `lembar-*.png`-nya,
perbaiki yang meleset. Lalu `node scripts/render-tutorial.mjs <id>` → `out/tutorial/<id>/`: SATU MP4 bernarasi
(pemilik 18 Des 2026: render satu jenis saja, selalu dengan narasi; jangan render versi tanpa narasi), sampul, caption unggahan, dan bahan QA. Jalankan daftar lihat-sendiri skill `qa-visual`
pada lembar kontaknya. Hanya audio yang berubah (musik/narasi)? Render audio saja
(`npx remotion render Tutorial-<id> out/a.wav --codec=wav`) lalu ganti trek audionya dengan ffmpeg `-c:v copy`,
jangan render ulang video. Musik latar tutorial rata dan kecil (`VOLUME_MUSIK_TUTORIAL`), tanpa naik-turun.

**SOP pemilik 18 Des 2026 (mengikat):**
- **Kamera:** sekali zoom in, kamera tetap dekat lalu bergeser naik/turun ke tombol berikutnya, tanpa zoom out
  di antaranya. Zoom out hanya bila jeda ketukan > 7 dtk (`JEDA_GABUNG_KAMERA`, `kelompokKamera` di `rekaman.ts`);
  sambungan bagian TIDAK lagi memicu zoom out, dan satu kelompok memakai satu perbesaran (`ZOOM_DASAR`) (pratinjau 3
  ep3, §7b 5j). Jangan kembali ke zoom in/out per ketukan.
- **Jeda antar narasi rapat:** sesudah `hapus-jeda.mjs`, jalankan `node scripts/rapatkan-narasi.mjs <id>`
  (mempercepat rekaman di sela narasi ×6, jendela ketukan 0,6 dtk sebelum s.d. 0,3 dtk sesudah tetap normal,
  sorot hanya 0,9 dtk pertama; sela yang masih > 1,9 dtk: kalimat berikutnya dimajukan, paling awal 0,3 dtk
  sebelum klik terakhir di selanya), lalu cek ulang tiap narasi muat.
- **Pratinjau dulu:** render versi ringan (`--scale=0.5 --props='{"pratinjau":true}'` = tanpa motion blur) untuk dicek pemilik sebelum
  render penuh. Render penuh hanya satu versi, selalu bernarasi.
  Episode panjang: `node scripts/render-potongan.mjs <id> --pratinjau` merender per bagian lalu menyambungnya; sesudah revisi cukup `--ulang 3,14` (nomor dari `--daftar`), tetapi
  jumlah langkah atau kalimat berubah = `--ulang semua` (A00: potongan lama tersambung dan penutup lama muncul di tengah video),
  bagian lain dan suaranya tidak dirender lagi. Tanpa `--pratinjau` = render penuh, lengkap dengan bahan QA, sampul, dan caption. Jangan menjalankan dua
  sekaligus: bundelnya dipakai bersama.
- **Cek video jadinya:** `python3 scripts/cek-hasil.py <id> <video.mp4>` sesudah pratinjau dan sesudah render penuh (±1 menit). Skrip ini memindai kedipan di semua
  bingkai (5y), sambungan potongan, dan mencetak potret klik yang berdekatan (5w) untuk dilihat sendiri. Lalu `qa-visual`.
  Daftar panjang digulir ±1,2 dtk, bukan 0,5 dtk (A08, Riwayat: barisnya tidak terbaca); guliran halus tidak dihitung kedipan.
  Render penuh juga dibandingkan dengan pratinjau yang sudah disetujui (`--banding <pratinjau.mp4>`): gambar atau huruf yang hilang, warna yang bergeser, dan suara yang lain ketahuan.
- **Caption:** kertas putih gaya Kelolify, tanpa sapuan stabilo kuning.

## 7b. Daftar cek wajib sebelum mengirim (pelajaran revisi episode 1, 17–18 Des 2026)
Setiap butir ini pernah lolos dan ditegur pemilik. Cek semuanya, jangan hanya format.
1. **Data akun demo**: nama profil di Akun Saya benar ("Rima"), tidak ada salah ketik. Login: nomor
   WhatsApp dan password wajib disamarkan dengan titik (butir 5ah; mengganti aturan 18 Des 2026 "tidak diburamkan").
   Kecuali episode yang menunjukkan pendaftaran akun baru (ep9): pakai nama fiktif lain (Nina Kartika, Dewi Anggraini).
2. **Kamera**: zoom sekali lalu bergeser antar tombol; zoom out hanya bila jeda > 7 dtk (bukan di sambungan, 5j). Kamera
   tidak mengarah ke elemen yang tidak dibahas (ketukan pendukung pakai `ketuk(..., { diam: true })`).
3. **Animasi klik**: potret per frame −0,6/−0,3/0/+0,2 dtk tiap ketukan (`cek-ketukan.mjs` + still).
   Kotak kuning dan titik sentuh harus menempel di tombol yang benar, tidak melayang saat halaman masih
   bergulir, dan hilang begitu diklik. Tombol tampak "Memuat/Menyimpan" SEBELUM titik menekan = waktu
   ketukan meleset → perbaiki waktunya di JSON rekaman.
4. **Jeda**: tidak ada diam di sambungan (`hapus-jeda.mjs`), jeda antar narasi rapat
   (`rapatkan-narasi.mjs`; jendela ketukan tidak ikut dipercepat). Lalu cek ulang tiap narasi muat.
   Pemilik 18 Des (pratinjau ep3: "masih ada beberapa jeda"): sela antar narasi > 2,0 dtk = GAGAL cek-sop,
   berisi klik atau tidak. Sela berisi banyak klik → geser kalimat sebelumnya agar bicara selama klik.
5. **Narasi**: ejaan bunyi sesuai daftar (p.o., d.p., kip, pis; "Keep"/"kiip" di teks ucapan = GAGAL cek-sop), nada bersemangat, tidak tumpang tindih.
5b. **Narasi harus nyambung** (pemilik 18 Des): buat tabel per kalimat (mulai, sela dari akhir suara
   sebelumnya, ketukan di dalamnya). Setiap sela > 2,0 dtk ATAU layar yang berganti tanpa disebut
   (pindah halaman, kembali ke Beranda, halaman produk dimuat, waktu meloncat ke "PO sudah ditutup")
   wajib diisi kalimat penyambung, atau dipotong bila memang tidak ada yang perlu dijelaskan. Pola:
   - Konfirmasi hasil klik sebelumnya: "Berhasil masuk!", "Sudah masuk keranjang.", "Perubahan tersimpan."
   - Sebut layar baru: "Di halaman produk, ...", "Sekarang kembali ke Beranda."
   - Penanda waktu bila adegan meloncat: "Nanti, begitu PO ditutup, ..."
   - Alasan sebelum perintah: "Supaya orderanmu masuk, klik Keep Produk."
   - Arah ke langkah berikutnya: "Tagihan DP-nya ada di menu Tagihan."
   Ajukan daftar kalimat penyambung ke pemilik (waktu, sela, usulan) sebelum membuat suaranya.
6. **Caption**: kertas putih gaya Kelolify, tanpa sapuan kuning; tidak menutupi info yang sedang dibahas.
7. **Musik**: Happy Home kecil dan rata dari awal sampai akhir, tanpa lubang hening di titik ulang lagu
   (cek RMS per detik versi audio).
5c. **Waktu narasi vs klik**: kalimat yang mengonfirmasi hasil klik ("Sudah masuk keranjang", "Perubahan
   tersimpan", "Berhasil masuk") mulai SESUDAH klik itu, bukan sebelumnya. Kurang ruang → `atempo` ≤ 1,10.
   **Klik tidak boleh terlambat** (pemilik 22 Des, ep4 1:13: "animasinya terlambat"): kotak sorot muncul saat nama
   tombol disebut dan kliknya ≤ 1,0 dtk sesudah nama itu selesai diucapkan, terutama bila namanya di AWAL kalimat
   ("Pilih Semua, supaya …"). Isi `sorot` kalimat dengan nama tombolnya supaya cek-sop 4e bisa memeriksa. Perbaiki
   dengan `scripts/geser-klik.mjs` (jeda diam dipindah ke sesudah klik; narasi dan durasi tetap).
5d. **Tombol yang tergulir saat ditekan** (koordinat baru benar tepat saat tap): tandai ketukan `segera: true`
   di JSON rekaman dan samakan `t` dengan frame tombol berubah (cek YAVG area tombol dengan ffmpeg).
5e. **Kotak sorot** (pelajaran ep2, 18 Des): kotak tidak boleh berada di bawah subtitle atau bar langkah
   (pilih blok lain yang memuat info yang sama), dan `lama` sorot dipotong sampai akhir kalimat yang
   membahasnya. Sorot yang menahan layar lebih lama dari narasinya = jeda baru.
5g. **Tombol di tepi atas/bawah layar** (pemilik 18 Des, pratinjau ep3: "bagian bawah tertutup subtitle", "bagian
   atas juga tertutup"): saat zoom, kamera membawa tombol ke tengah, HP boleh terangkat/turun (latar terlihat).
   `BATAS_FOKUS_BAWAH`/`ATAS` di `LayarRekaman.tsx`; cek-sop GAGAL bila kotak klik/sorot masuk zona subtitle
   (≥ 1290 px) atau bar langkah (≤ 345 px). Judul bar langkah tidak boleh terpotong (ekor p/g/j). Judul yang terlalu lebar jadi "…": cek-sop 2c mengukur lebar hurufnya (A11, 24 Des 2026), bukan jumlah hurufnya.
5h. **Waktu rekaman vs ketukan** (ep3): video Playwright bisa mendahului jam peristiwa ±1 dtk per bagian
   (bingkai pertama telat). Ukur per bagian (efek ketukan/gulir di video vs `t`) dan koreksi di `--gabung`
   (`MENDAHULUI`). Layar yang membeku kosong saat memuat dibuang; bila tak ada bingkai bersih, bingkai diam
   tambalan (`TAHAN`) dan sebut di laporan. Kotak sorot baru boleh muncul SESUDAH layar yang disorotnya tampil
   (cek bingkai video, bukan hanya data), dan beri jarak ≥ 1,2 dtk antara klik dan sorot berikutnya supaya kamera
   tidak sudah bergeser (dan menutup tombol yang diklik) saat klik (pratinjau 3 ep3: kotak "Dikemas" di layar kosong).
   Sorot di dalam bingkai diam: `PINDAH` `{ t, lewat }`.
5j. **Revisi pratinjau 3 ep3** (pemilik 18 Des): (a) **layar error/belum terisi** ("0 dari 4 item dipilih",
   "Pilih minimal satu item", "error", "gagal") tidak boleh tampil, sekejap pun: buang bingkainya (`BUANG`); cek-sop 4d
   meng-OCR rekaman tiap 0,5 dtk (butuh tesseract + bahasa `ind`/paket tesseract-ocr-ind; tanpa itu cek-sop AWAS).
   Termasuk "Memuat…", "Mencari…" di bawah kotak cari (A03), kerangka abu-abu, halaman kosong, dan ekor kotak klik di atas halaman baru (pelajaran ep4 19 Des):
   ganti dengan bingkai termuat (overlay still, pola `scripts/rekam/04-koreksi-bingkai.sh`), lalu tinjau ulang tiap
   0,05 dtk di sekitar setiap pindah halaman, karena OCR 0,5 dtk melewatkan kedipan pendek.
   Tutup berdasarkan NOMOR bingkai, bukan detik (22 Des: tambalan berbasis detik meleset 3-6 bingkai, "Memuat" tetap
   berkedip; pola `04-koreksi-bingkai-2.sh`). Daftar lama yang belum lunas sesudah klik Bayar juga dihitung kedipan. (b) **Kotak sorot pas dengan elemennya**: tepi
   kotak tidak memotong teks dan elemennya benar-benar tampil di layar saat itu (bukan sudah tergulir keluar);
   cek-sop 4c memeriksa tepi kotak di bingkai rekaman. Kotak kartu = seluruh kartu, bukan mulai dari judulnya.
   (c) **Zoom in/out jarang**: kamera tidak lagi menjauh di sambungan bagian, satu kelompok satu perbesaran
   (`ZOOM_DASAR`); cek-sop 4a GAGAL bila > 3 kali mendekat-menjauh per 60 dtk atau perbesaran melompat > 0,25×.
   (d) Tombol di tab paling atas (mis. Pengiriman) harus terlihat di bawah bar langkah saat diklik: potret bingkai klik.
5i. **Gaya bahasa tidak kaku** (pemilik 18 Des, ep3): semua kalimat lolos aturan "Jangan kaku" di §1. cek-sop
   GAGAL bila subtitle/ucapan memuat "halaman(nya) terbuka", tombol "mati"/"nyala", "terbit", kata berakhiran
   " pun", atau "Begitu" dipakai > 2 kali per episode. Sisanya dicek dengan membaca nyaring, lalu dilaporkan.
5k. **Revisi naskah ep5** (pemilik 23 Des 2026, WIB): (a) jangan membandingkan dengan toko induk ("bukan nama toko ini");
   cukup sebut milik pembelinya ("Di atas ada nama tokomu sendiri."). (b) Langkah menyiapkan Website Toko Saya wajib
   menyebut isi **Nama Toko**, bukan hanya rekening. (c) Langkah yang sudah dibahas di episode lain cukup "seperti
   biasanya", tidak diulang seolah baru. (d) Sebelum suara dibuat, baca seluruh naskah berurutan: pindah adegan/orang harus ada
   sambungannya ("Misalnya, Bu Sinta buka link itu dari HP-nya."), dan jangan membuka banyak kalimat dengan "Mau …?". Dicek dengan membaca naskah (tidak bisa dihitung cek-sop).
5l. **Rekam dengan jadwal narasi** (cara ep5, 23 Des 2026): contoh `scripts/rekam/05-website-toko-saya.cjs`. Klik dijadwalkan ke
   waktu kata ElevenLabs (`05-waktu-kata.json`), layar memuat dibuang dari jam video (`muat`), jam disamakan lewat kilat
   magenta; `hapus-jeda`/`rapatkan-narasi`/`geser-klik` tidak perlu. Sesudah `--gabung`: potret tiap 2 bingkai sesudah
   setiap klik, tutup skeleton/isian kosong/"Memeriksa harga"/keranjang kosong lewat `05-koreksi-bingkai.sh`.
   Ep8: kilat magenta perlu titik bergerak + 2,5 dtk (halaman diam tidak direkam); ukur jarak efek klik di video dan isi
   `MENDAHULUI`. Layar WhatsApp/m-Banking/galeri = lapisan `#lapis` di atas halaman, jadi isian toko tidak hilang.
   Pergantian layar (pemilik 23 Des, "rapihkan"): (a) isi yang baru muncul sesudah klik langsung terlihat tanpa menunggu
   kamera, jadi pesan chat terkirim ditaruh tepat di atas isian, bukan di atas layar; (b) kotak dan subtitle lama hilang
   dulu, baru status/halaman berikutnya muncul (tahan bingkai lama ±0,3–0,7 dtk); (c) kamera sudah di elemen yang disebut
   saat halaman baru terbuka. Potret 10 bingkai/dtk di tiap pergantian SEBELUM pratinjau dikirim.
   Jam di layar = zona waktu browser: `newContext` wajib `timezoneId: "Asia/Jakarta"` (cek-sop). Kartu judul dilihat di
   pratinjau: teks tidak boleh melewati zona aman kanan (sorotan di atas 17 huruf otomatis dikecilkan).
5m. **Promosi produk = Katalog Saya, bukan Bagikan ke WA** (pemilik 23 Des 2026): link Bagikan ke WA mengarah ke website toko,
   link Katalog Saya ke website reseller sendiri. Episode untuk reseller tidak mengajarkan tombol Bagikan ke WA.
5n. **Ucapan HP = "hapé"** (pilihan pemilik 23 Des 2026 dari 4 contoh): teks TTS "hapénya", "nomor hapé"; subtitle tetap HP. cek-sop
   GAGAL pada "ha-pe"/"HP".
5o. **Salam penutup sama di suara dan layar** (23 Des 2026): isi `salam` di naskah bila narasi terakhir bukan "Selamat belanja".
   cek-sop GAGAL bila beda.
5z. **Revisi naskah ep7** (pemilik 23 Des 2026): jangan pakai kata "kios" untuk contoh tempat pembeli; pakai "rumah"/"alamat baru".
   Sebut langsung tujuannya ("Kalau mau ganti alamat utama, …"), jangan mengarang cerita pengantar seperti pindah kios/rumah.
   Orang atau tempat contoh dikenalkan dulu sebelum disebut ("Misalnya buat Bu Sinta."). cek-sop GAGAL pada "kios".
5p. **Toko yang di-install disebut "aplikasi"** (pemilik 23 Des 2026, ep6: "aplikasi saja, jangan ikonnya, kaku"): tulis "aplikasinya",
   bukan "ikonnya"/"ikon toko"; "install aja", bukan "pasang tokonya". Nama tombol di layar tetap persis (Pasang sekarang, Instal).
   Pembuka memakai masalah pembeli apa adanya ("Masih cari link order tiap mau order produk?"). cek-sop GAGAL pada "ikonnya".
   Kata baku juga dihindari: "tawaran" → "popup"; "Kalau ditanya lagi" → sebut yang benar-benar tampil ("Di kotak yang muncul, …").
5q. **Layar di luar toko (Chrome, Safari, layar utama HP) = mockup** (cara ep6, 23 Des 2026): contoh `scripts/rekam/06-pasang-di-hp.cjs`
   + `06-mockup.html/js`. Halaman toko tetap potret asli dari contoh.kelolify.com; tanpa logo/merek ponsel. Waktu klik dari waktu kata
   narasi, kotak klik diukur dari mockup, warna bilah status lewat `bilahStatus` di JSON rekaman. Bagian mockup yang belum dicocokkan
   dengan HP sungguhan disebut di laporan.
5r. **Sebutan umum = "mitra", bukan "reseller"** (pemilik 23 Des 2026, ep9): nama level (Reseller, Agen, …) tergantung kebijakan tiap
   toko. Narasi, judul, ringkasan, dan caption memakai "mitra"; level di layar disebut "yang ini"/"levelnya". cek-sop GAGAL
   pada "reseller" mulai episode 09. `cek-naskah.mjs` tidak menangkapnya: cari "reseller" dan "ternyata" di naskah sebelum suara dibuat
   (A33, 26 Des 2026: baru ketahuan sesudah suara jadi, tiga kata terpaksa dipotong dari mp3).
5s. **Syarat yang berbeda tiap toko tidak dijanjikan di video** (pemilik 23 Des 2026, ep9): satu video umum mengajarkan langkahnya;
   angka/syarat disebut sebagai contoh ("Contohnya di toko ini, …") dan jalur lain disinggung singkat. Syarat tiap toko ditulis di
   teks WA pengantar yang diisi toko (simpan di naskah .md). cek-sop GAGAL pada "nggak perlu nunggu admin" mulai episode 09.
5t. **Satu kotak kuning pada satu waktu** (temuan QA ep9, 23 Des 2026): kotak baru muncul sesudah kotak sebelumnya hilang dan
   halaman selesai bergulir. Pop-up yang menutupi elemen yang sedang dijelaskan ditutup lewat koreksi bingkai. Cek 4k di cek-sop.
5x. **Akun seller Shopee/TikTok Shop hanya untuk direkam** (pemilik 23 Des 2026, ep11): akun itu toko sungguhan. Boleh membuka
   halaman, tab, dan menu; jangan unggah, simpan, ubah, tampilkan, atau hapus apa pun. Klik tombol akhir (Upload, Buat, Tampilkan)
   dibuat sebagai animasi di atas potret layar. Nama toko, jumlah pesanan, penjualan, dan produk asli ditutup di video.
5u. **Jual lewat Shopee/TikTok Shop wajib menyebut alamat pickup** (pemilik 23 Des 2026, ep11): video yang mengajarkan jualan di
   marketplace memuat peringatan untuk mengganti alamat pickup/alamat toko ke alamat toko supplier, supaya kurir tidak salah alamat.
   Ada di narasi, ringkasan, caption, dan teks WA pengantar. cek-sop GAGAL bila naskah menyebut Seller Center tanpa "alamat pickup".
   Tidak berlaku untuk serial admin: admin toko mengirim dari gudangnya sendiri (A20 baru, 27 Des 2026).
   **Episode dibuat ulang dengan nomor yang sama** (A20 baru): jalankan `susun-reel.py` dengan `KODE_REKAM=A20-harian` supaya berkas waktu kata dan
   geser episode lama tidak tertimpa.
5x. **Label status dijelaskan semua, dan yang bisa diklik ditunjukkan** (pemilik 23 Des 2026, ep12): episode yang mengenalkan satu
   halaman menyebut arti tiap label status di sana (daftar lengkapnya dari kode, bukan hanya yang kebetulan tampil di akun demo),
   dan label yang bisa diklik (mis. nomor Tagihan di Keep) diklik di video. Dicek dengan membaca naskah.
   Termasuk badge/logo status fitur itu di halaman lain, mis. logo Shopee/TikTok Shop di daftar Produk (pemilik 25 Des 2026, A20).
5v. **Layar komputer dan nomor asli** (ep11, 23 Des 2026): halaman yang dipakai di komputer (Seller Center) memakai `bingkai: "laptop"` di JSON
   rekaman (`LayarLaptop`). Potret Seller Center disensor di luar repo (`11-tutup-data.py`), yang masuk repo hanya hasil sensornya. Sesudah
   `--gabung`, OCR seluruh rekaman tiap 1 dtk untuk nomor HP (`08…`): hanya nomor contoh yang boleh ada. Mengganti teks di DOM tidak cukup karena
   layar merender ulang nomor aslinya (pola penutupnya: `11-tutup-nomor.py`).
5w. **Dua klik berdekatan (< 1,2 dtk)** (ep11, 23 Des 2026): kotak berikutnya sempat melayang di layar lama dan tombol sudah keluar layar saat
   diklik. Kini kotak, titik, dan kamera menunggu klik sebelumnya (`bebasSejak` di `LayarRekaman.tsx`, `dari`/`sampai` di `rekaman.ts`). Tetap
   potret −0,7 s.d. +0,4 dtk pada tiap klik yang berjarak < 1,2 dtk dari klik sebelumnya di PRATINJAU jadi, bukan hanya di rekaman (`cek-hasil.py`).
   Ep12: kotak sorot yang menyusul klik juga menunggu kamera selesai bergeser, dan bar langkah baru berganti saat kalimat langkah itu mulai
   (cek `langkah[].mulai` = `mulai` kalimat pertamanya, jangan satu kalimat lebih awal).
5y. **Kedipan 1-3 bingkai saat halaman berganti** (ep11, 23 Des 2026): lolos dari OCR 0,5 dtk, cek klik, dan pratinjau yang sudah di-OK. Sesudah `--gabung`
   pindai SEMUA bingkai (kerapatan tepi gambar mendekati nol = layar kosong), ganti dengan bingkai halaman berikutnya, dan beri `tampilSejak`
   pada kotak yang muncul saat halaman masih bergeser. Contoh: `11-koreksi-bingkai.py` (`--cek` = periksa saja).
   Ep13: kedipan juga bisa berisi teks ("Menghitung ulang...", formulir kosong) selama 2-4 bingkai: lihat potret tiap keadaan layar yang
   umurnya < 10 bingkai, bukan hanya layar kosong. Contoh: daftar bingkai di `13-rapatkan.py`.
5aa. **PO ditulis "p.o." di teks ucapan** (pemilik 23 Des 2026, ep12: "revisi pengucapan PO"): "P,O" dibaca "P… O" dengan jeda sampai 0,7 dtk; "p.o."
   dibaca menyatu "pe-o" seperti "d.p." (contohnya disetujui pemilik 24 Des 00.00 WIB). Cek panjang katanya di `media[].words` ElevenLabs (≤ 0,4 dtk). cek-sop GAGAL pada "P,O" mulai episode 12.
5ab. **Hening dan kotak sorot diukur dari hasilnya, bukan dari data** (pemilik 23 Des 2026, ep12: "masih ada jeda atau animasi terlambat"):
   (a) mp3 ElevenLabs membawa 0,3-0,4 dtk hening di ujung, jadi sela "0,35" terdengar 0,7-0,9. Buang hening ujung, hening dalam kalimat ≤ 0,3 dtk;
   cek-sop 2b mengukurnya. (b) kotak sorot muncul 1 dtk sebelum `t`: tanpa `tampilSejak` kotak menyala saat label lama masih tampil atau halaman masih
   bergulir (cek-sop 4l). (c) klik jatuh di tengah nama tombolnya dan kotaknya tampil 0,9 dtk sebelumnya (`dahulu`). (d) layar tidak diam > 3 dtk saat narasi
   menunjuk sesuatu: beri sorot. Tanpa rekam ulang: `scripts/rekam/12-rapatkan.py` menyusun ulang waktu rekaman, klik, sorot, dan suara.
   Video yang lewat rawvideo kehilangan penanda warna (merah toko jadi jingga): pakai `-bsf:v h264_metadata=…`, diperiksa cek-sop 4m.
5ac. **Kotak sorot hilang sebelum halaman bergeser** (ep13, 24 Des 2026): sesudah `--gabung`/perapatan jalankan `python3 scripts/rekam/tampil-sampai.py <id>`; tanpa itu kotak
   tersisa 0,1-0,3 dtk di atas isi yang sudah berganti atau terseret ke bawah subtitle. Diperiksa cek-sop mulai episode 13. Menyambung potongan render ulang: `trim`+`concat` per bingkai, jangan `overlay` (bingkai lama terselip).
5ad. **Kotak sorot tampil minimal ±0,6 dtk** (A02, 24 Des 2026): sesudah `rapikan-kotak.py <id>` jalankan `python3 scripts/rekam/panjangkan-sorot.py <id>`; yang tercetak SISA < 0,6 digabung jadi satu
   kotak atau babnya direkam ulang. Tiga sorot beruntun dalam satu kalimat pendek = satu kotak gabungan. Data asli di layar dicari dengan `python3 scripts/rekam/baca-layar.py <rekaman.mp4>` (OCR tiap layar berbeda).
   Halaman berat (Stok): isi sudah ada di DOM tetapi gambarnya bisa tertinggal di rekaman; lihat lembar `lihat-sorot.py`, jangan percaya pencarian elemen saja.
5ae-2. **Benda yang dibicarakan ikut terlihat** (A21, 25 Des 2026): saat kotak menyorot hasil di bawah layar (kartu hasil scan), kamera yang berpusat di
   kotak mendorong label yang sedang discan ke bawah bar langkah. Isi `fokusY` (px CSS) butir itu di `<kode>-geser.json` supaya keduanya terlihat; cek potretnya.
5ae-3. **Cek kotak memakai kamera yang sebenarnya** (A21, 25 Des 2026): `potonganLayar` dulu memutus kamera di tiap potongan walaupun rendernya bersambung, jadi 4n
   meloloskan kotak yang tepi atasnya masuk ke bawah bar langkah 2 detik. Potongan bersambung kini digabung di `muat-template.mjs`; jalankan cek-sop lagi sesudah menggabungkan main.
5ae. **Kotak sorot tidak boleh terseret kamera** (A03, 24 Des 2026): kotak yang masih tampil waktu kamera bergeser ikut masuk ke bawah bar langkah atau subtitle. Template sekarang
   menghilangkan kotak begitu kamera pergi, kamera menunggu kotaknya sempat dibaca, dan kotak baru menunggu kameranya hampir sampai (`rentangKotak`, `tungguKamera` di `rekaman.ts`).
   Diperiksa cek-sop 4n di setiap bingkai, memakai kode template yang sebenarnya. Garis kotaknya juga diberi sela ±2 px dari tulisan sebelah (`bersihkan-garis.py`); ikon di depan
   tulisan ikut masuk kotak.
5af. **Kamera tidak menunggu di layar kosong** (A03, 24 Des 2026): sesudah klik yang mengganti halaman, tempat yang tadi diklik sering kosong, padahal kameranya
   baru berangkat ±1,2 dtk sebelum elemen berikutnya. Di A03 layarnya putih sampai 1,8 dtk saat narasi sudah membahas hasilnya; lolos dari potret per klik karena
   terjadi di antara dua klik. `node scripts/kamera-kosong.mjs <id>` membuat kameranya langsung berangkat. Diperiksa cek-sop 4o (maks 0,9 dtk).
5ag. **Judul langkah utuh, kata tidak terbelah** (A05, 24 Des 2026): judul yang terlalu lebar terpotong jadi "…" di bar langkah (dihitung `cek-sop.mjs`).
  Dengan ≤ 5 langkah ruangnya lebih sempit, ±20 huruf (A00, 25 Des 2026),
  dan "DP-nya" atau "dua-duanya" tidak boleh terbelah di ujung baris subtitle (`SubtitleKalimat` memakai tanda hubung tak terputus). Lihat juga tanggal
  dan angka contoh di pembuka: harus sama dengan yang diisi di langkah-langkahnya.
   Judul pembuka juga dilihat di potret detik 2: tiap baris di `judul` paling lebar 900 px (±15 huruf), supaya tidak lewat zona aman kanan (A13: "promo dan diskon"
   lewat 38 px dan baru ketahuan sesudah render penuh).
5ah. **Data pribadi tidak boleh terbaca, walaupun fiktif** (26 Des 2026: YouTube menghapus A12 karena chat contoh berisi nomor WA + password, TikTok menghapus
   episode 13 pembeli karena informasi pribadi; pemilik setuju disamarkan). Berlaku untuk semua serial, juga Reels:
   nomor HP `0899•••••••` (empat angka awal saja), password semua titik (termasuk password bawaan 123456789), email `s••••••`, jalan `Jl. ••••••••`,
   kode pos dan kecamatan di alamat tersimpan jadi titik, resi `JX••••••••`, rekening semua titik. Nama orang, kota, dan daftar pilihan wilayah boleh tampil.
   Titik memakai warna tulisan aslinya, bukan kotak blur. Berlaku juga saat angka sedang diketik, di chat tiruan, label kirim, dan halaman yang digelapkan di belakang
   lembar pilihan. Rekaman baru: ganti sejak di `<kode>-samarkan.js`. Rekaman lama: `python3 scripts/rekam/samarkan-data.py` (rekening dan kecamatan tidak dicari sendiri: sebutkan di `--rahasia`, A34, A08), lalu susun ulang dengan `susun-reel.py`.
   `susun-reel.py` dijalankan tanpa `--data`, karena pilihan itu tidak menulis ulang videonya (A22).
   Sesudahnya lihat potret yang berubah (angka kelima bisa tersisa sepotong). Render ulang langkah itu DAN langkah sesudahnya (awal potongan masih memutar layar terakhir
   potongan sebelumnya ±0,5 detik, A08 dan A21; `--ulang` menambahkannya sendiri), atau semuanya: `--ulang semua`.
   Periksa **video jadi ukuran penuh**, bukan hanya rekamannya dan bukan pratinjau: `cek-data-pribadi.py <mp4> --fps 10` di ±1 dtk tiap sambungan, dan `--fps 1` untuk seluruh video.
   Rekaman jadi yang bahan mentahnya tidak disusun ulang (ep13): `python3 scripts/rekam/samarkan-video.py <masuk.mp4> <keluar.mp4> 0-85.6,149.8-224.9`; waktu dan suara tetap.
   Rekaman lama yang dipakai lagi (ep3, ep7; 1 Jan 2027) sering masih memuat "Memuat…": buang dengan `tambal-memuat.py`. Halaman yang tetap kosong > 0,9 dtk sesudahnya ditutup dengan `--rentang a-b` (nomor bingkai), dan klik berikutnya dimajukan (ep3, 2 dtk). Mengganti bagian tengah video lama: `P2-sambung.py`.
   Video hasil render diperiksa lagi: `python3 scripts/cek-data-pribadi.py <video.mp4>` harus BERSIH.
   Narasi, subtitle, ringkasan, dan caption tidak menyebut nomor atau alamat lengkap, dan caption tidak menyuruh "kirim password" (tulis "kirim data login").
   Diperiksa cek-sop 4r (OCR tiap layar); rekamannya tetap dilihat sendiri, karena OCR bisa melewatkan tulisan separuh.
   Yang luput dari `samarkan-data.py` di A15: email di kepala jendela yang melekat waktu isinya digulir, angka yang sedang diketik (OCR terganggu kursor), dan password
   bawaan 123456789 (isikan di `--rahasia`). Lihat dua potret di tengah tiap gulir, bukan hanya potret diamnya. Contoh tambalannya: `scripts/rekam/A15-samar.py`.
   Hasil `samarkan-data.py` di-OCR ulang (`--ocr-saja` ke folder baru) dan potret diamnya dilihat berjajar: di A32 nomor yang terpotong bilah bawah dan nomor saat menggulir di atas
   bilah aksi yang diam sempat lolos (alatnya sudah diperbaiki). Kalimat naskah tidak berubah: salin `.json` lama sesudah `susun-reel.py`, supaya letak kotak sorotnya tetap.
   Isian berbingkai warna (kolom resi yang sudah tersimpan) tidak terbaca OCR sama sekali (A31): lihat semua layar diam yang memuat nomor, lalu tutup dengan
   `--tambah '{"13/017.png":[[x0,y0,x1,y1]]}'`. Tulisan yang sama di layar tetangganya tidak menjamin layar itu ikut tertutup.
   Nomor dokumen toko sendiri (`INV2612270001`, `KRM2612270001`) bukan data pribadi dan tidak dihitung cek-sop (A35). Email akun admin di menu Akun ikut disamarkan (A35), juga saat halamannya digulir.
5ai-2. **Sorot potongan nomor memakai `rapat`** (A35, 27 Des 2026): sela antarhuruf ±1 px, sedangkan garis kotak ±3 px, jadi kotak biasa di "0001" pada INV2612270001 menutupi
   angka sebelahnya walaupun cek-sop lolos. Isi `kotak: {…, "rapat": true}` di `<EP>-geser.json` dengan letak huruf yang tepat: yang tampil hanya garis atas dan bawah.
5ah-2. **Sesudah menyamarkan, OCR ulang semua potret hasilnya** (A16, 29 Des 2026): satu nomor resi (`JX0051209A`) lolos karena OCR pertama salah membacanya. Cari
   juga pola campuran huruf dan angka, bukan hanya deret angka, lalu lihat lembar potret video jadinya sebelum dikirim. Tombol lama yang diganti lewat gambar dicari
   dengan pencocokan gambar di semua posisi layar: "Cetak Label Alamat" di bab 9 dan 10 terlewat karena letaknya 156 px lebih bawah daripada di bab 13.
5ai-3. **Aturan rekaman pemilik** (29 Des 2026): rekam hanya di contoh.kelolify.com; resi marketplace selalu PDF tiruan dan alamat selalu karangan (tetap disamarkan, 5ah);
   nama atau akun toko lain tidak boleh tampil karena video yang sama tayang di semua toko penyewa. Dicek dengan melihat potret tiap layar.
5ag-2. **Judul pembuka utuh** (A20, 25 Des 2026): `sorotJudul` tidak bisa membungkus, jadi maksimal 18 huruf; sorot kata intinya saja (cek-sop). Lihat juga
  potret detik 0 dan 1,5 sebelum render panjang.
5f. **Angka yang bisa membingungkan pembeli dijelaskan** (mis. kode unik +Rp1 di nominal transfer).
8a. **Pratinjau juga dirender di PC pemilik** (pemilik 24 Des 2026), bukan di cloud, selama PC-nya tersambung (`list_devices`, folder `D:\kelolify-video`).
   PC mati, tidak tersambung, atau izinnya tidak dijawab: render di cloud supaya pekerjaan tidak menunggu, lalu sebutkan di pesan hasil bahwa dirender di cloud.
   **Antre:** satu render sekaligus di PC, untuk semua thread (serial pembeli dan admin). Sebelum mulai, cek proses Remotion/Chrome Headless yang berjalan dan
   thread video lain; ada yang merender → tunggu selesai. Jangan berganti cabang git, `git pull`, atau menghapus aset di folder itu saat thread lain merender.
   Cek SOP, cek klik per bingkai, dan `qa-visual` tetap dijalankan pada hasilnya sebelum dikirim.
   **Mengirim aset ke PC** (A03, 24 Des 2026): repo ini publik, jadi rekaman, suara, dan video tidak lewat GitHub. Bungkus jadi satu zip, pecah ≤ 24 MB, taruh di
   `/mnt/project-files`, salin lewat akses folder (`device_commit_files`), gabungkan di sana, lalu cocokkan sha256-nya. Folder project menambah penanda di mp3 dan mp4
   (isinya sama, hash-nya beda), jadi kirim zip-nya, bukan berkas media satu per satu. Ikutkan `out/.cek/lolos-<id>-*.txt` (tanda cek-sop 0 GAGAL dari cloud): selama isi
   naskah, rekaman, suara, dan kodenya persis sama, render penuh di PC tidak mengulang cek-sop, yang di sana bisa GAGAL karena ffmpeg-nya mengukur hening lebih panjang.
   **Memeriksa dan mengambil hasilnya** (A03): begitu Remote Control dimulai di sebuah utas, akses folder utas itu tertutup dan tidak kembali walaupun sesinya sudah
   dihentikan. Jadi kirim semua aset sebelum Remote Control dimulai, dan periksa hasilnya di PC lewat Remote Control juga: `cek-hasil.py` jalan di Windows (Python yang sudah
   punya numpy dan Pillow: bawaan ekstensi Windows-MCP). Pemilik di luar rumah dan perlu menontonnya dari HP → render salinannya di cloud (8 menit video ±55 menit).
   **Zip aset** (A05): ikutkan juga suara jadi `out/.render/<id>-suara-*` (.wav atau .flac; PC tidak membuat ulang, hemat ±9 menit) dan pratinjaunya untuk `--banding`. Komponen bersama
   berubah sesudah pratinjau → render ulang semua potongan yang terkena, supaya `--banding` tidak GAGAL karena baris subtitle berbeda.
   **Tab render di PC: jangan isi `--serentak` dan `--cache-video`** (25 Des 2026, RAM 32 GB): `render-potongan.mjs` memilih sendiri dari sisa memori Windows:
   ≥ 14 GB → 8 tab / 3000 MB, ≥ 8 GB → 4 / 600, di bawahnya 2 / 300. Diukur pada 600 bingkai A23: 4 tab 19,0 bingkai/dtk, 6 tab 21,6, 8 tab 22,0, 12 tab 22,2;
   di 8 tab CPU 85% dan RAM masih bebas 14 GB, jadi menambah tab, cache, atau dua render berjajar tidak menolong. PC sedang dipakai kerja → `--serentak 6`.
   Gagal karena memori (0xC000012D, "Compositor quit"): jalankan ulang perintah yang sama, potongan yang jadi dipakai lagi. `remotion render` biasa (Reels):
   `--concurrency=8`. Perangkat berubah → ukur lagi dengan `scripts/ukur-render.mjs` saat tidak ada render lain.
   Tiap episode memakai worktree sendiri (`out/kerja-<id>`, `node_modules` = junction), jadi cabang di folder utama tidak perlu diganti.
   **Salin hasilnya ke folder biasa sebelum mengirim** (pemilik 25 Des 2026, A22: "episode 22 kok belum ada di out"): render di worktree berakhir di
   `out/kerja-<id>/out/...`, sedangkan pemilik mencarinya di `D:\kelolify-video\out\tutorial-admin\<id>\` (serial pembeli: `out\tutorial\<id>\`). Salin mp4,
   sampul, dan caption ke sana di akhir skrip antre, cocokkan sha256 mp4-nya, lalu sebut folder itu di pesan hasil, bukan folder kerjanya.
   **Antrean di PC dipasang terlepas dari sesi** (A19, 25 Des 2026): sesi PC bisa dijeda saat menganggur dan penantian di dalamnya ikut berhenti. Pakai `antre.ps1` di `out/kirim-<id>`
   yang menunggu mp4 episode sebelumnya, lalu merender dan mengulang sendiri kalau gagal (A19 gagal dua kali karena memori walaupun `--serentak 2`, lolos di ulangan ketiga).
   **RAM PC 32 GB sejak 25 Des 2026:** `--serentak 4 --cache-video 600` lancar (A23, 16–19 bingkai/dtk). PC mati di tengah render: cek jumlah bingkai tiap potongan, lalu jalankan ulang.
   **Tanda lolos dibuat sesudah commit terakhir:** kuncinya ikut berubah bila `scripts/rekam/` berubah, jadi jalankan cek-sop pada commit yang dikirim ke PC, baru bungkus asetnya.
8. **Render**: kirim pratinjau ringan (`--scale=0.5`, ±8 menit) dulu; render penuh satu versi bernarasi
   hanya sesudah pratinjau di-OK. Audio saja yang berubah → ganti trek audio, jangan render ulang video.

## 7c. Episode beranalogi dan demo cara (pemilik 24 Des 2026, A03)
- **Contoh geraknya dikirim dulu**: analogi yang dianimasikan, tanpa suara, sebagai halaman yang bisa diputar di HP, bukan render video. Naskah
  ditulis sesudah alurnya dibahas dengan pemilik. Pembuat halamannya: `git show 5fb285f:pratinjau/a03-analogi/bangun.mjs` (sudah dihapus dari folder kerja).
- **Bergantian tiap langkah** (pilihan pemilik): analogi bergerak dulu, lalu layar Kelolify untuk hal yang sama. Tiap kalimat di JSON ditandai
  `"tampilan": "analogi"` atau `"layar"`, dan `"adegan"` = id di `src/video/tutorial/analogi/daftar.ts`.
  Pengecualian: `"seri": "affiliate"` (F01, naskah disetujui 31 Des 2026) memakai animasi dan layar per langkah, tidak bergantian; `cek-sop.mjs` tahu ini.
- **Layar Kelolify menunjukkan caranya, bukan cuma menampilkan halamannya** (pemilik: "Layar kelolify ya tunjukkan juga caranya"): tiap langkah
  didemokan dari klik pertama sampai hasilnya terlihat. Contoh dari pemilik: order lewat chat = pesanan manual, buat tagihan, tandai ready,
  cetak barcode. Tiap tombol yang diklik disebut namanya; isian yang banyak dipecah jadi beberapa kalimat supaya kliknya tidak menumpuk.
- **Demo memakai data baru khusus video** di toko contoh, sama persis dengan analoginya (nama, barang, jumlah, nominal). Untuk data itu saja tombol
  akhirnya boleh diklik (Buat Pesanan, Terbitkan Tagihan, Tandai Ready, Konfirmasi, Kirim Sekarang), dan baru dilakukan waktu merekam. Data lama
  toko contoh tidak disentuh; Langganan Toko, Backup & Restore, dan Reset Data tetap tidak dibuka.
- Kata "nota" hanya di kalimat analogi ("notanya"); di kalimat layar selalu "tagihan". Bagian yang tidak bisa didemokan (mis. lewat tempo, harus
  menunggu 3 hari) disebut ke pemilik waktu mengirim naskah.
- cek-sop 2d GAGAL bila ada kalimat tanpa `tampilan`, langkah tanpa bagian layar, urutannya bukan analogi lalu layar, layarnya tidak menyebut
  satu klik atau pilihan, atau "nota" di kalimat layar. Langkah terakhir (ringkasan) boleh analogi saja.
- **Ejaan ucapan hasil uji A03** (24 Des 2026): "kresek" ditulis "krésék" (tanpa aksen dibaca pepet, seperti "kelas"), "tempo" ditulis "témpo",
  "Closed PO" ditulis "Closed pé-o" ("Closed p.o." dibaca "pi-o"). "DP" di awal kalimat atau sesudah kata berakhiran n ditulis "dé-pé" ("d.p." terdengar
  "di-pe" atau "be-pe"). Kalimat pernyataan yang nadanya naik di akhir dibuat ulang. Speech-to-text tidak menangkap salah vokal: dengarkan kata yang
  baru pertama kali dipakai, dan sebutkan menitnya ke pemilik waktu mengirim suara.
- **Waktu kalimat dari suara asli**: sesudah suara jadi, `mulai`/`selesai` diisi dari panjang mp3 yang sudah dipangkas, dengan sela 0,35 dtk antar kalimat,
  0,5 dtk saat berganti analogi/layar, dan 0,65 dtk di awal langkah. Animasi analogi dan rekaman layar mengikuti waktu itu, bukan sebaliknya.
- **Rekam per keadaan layar, bukan video** (A03): `scripts/rekam/reel.cjs` memotret tiap keadaan layar (sebelum klik, sesudah klik, tiap isian) memakai
  langkah di `scripts/rekam/<kode>-langkah.cjs`, lalu `susun-reel.py` menatanya ke waktu kata di suara jadi. Klik dan sorot disebut dengan kata yang
  diucapkan (`"w": "Tandai"`), jadi tidak ada jeda memuat, tidak ada kedipan halaman, dan rekaman tidak perlu diulang saat waktunya digeser.
  Langkah yang mengubah data hanya bisa dipotret sekali: catat mana saja, dan jangan jalankan ulang.
- **Sorot menunggu gulirnya selesai** (A15, 24 Des 2026): sorot yang waktunya jatuh saat layar masih bergulir dianggap "isinya berganti" oleh `tampil-sampai.py`, jadi
  kotaknya cuma tampil 0,1 dtk. Mulai sorot ±0,12 dtk sesudah gulir berhenti (lihat `tampilSejak` di keluaran `--cek`). Sesudah kotaknya rapi, gambar semua kotak di atas
  rekaman jadi dan lihat satu per satu. Kode internal di layar (mis. "(mig 4330)") dihapus dari potretnya, lalu dilaporkan sebagai temuan aplikasi.
- **Episode dua bentuk: kotak sorot dilihat di tegak DAN mendatar** (A24, 25 Des 2026): `cek-ketukan.mjs <id>` lalu `cek-ketukan.mjs <id> --mendatar`. Di tegak, baris
  selebar layar tidak muat dan gambar di bawah tengah tertutup subtitle, padahal cek-sop lolos. Persempit kotaknya ke bagian yang dibahas lewat `-geser.json`.
  Sorot baru di `"tambah"` memakai `no` pecahan (2.5); nomor yang sama dengan butir lain tercampur isinya. Sorot di atas gambar yang baru berganti mulai ±0,2 dtk sesudahnya.
- **Transaksi yang sudah dibatalkan atau dibayar tidak bisa direkam ulang**: siapkan cara memotret "sebelum" di berkas langkahnya (`SEBELUM=<nomor struk>` di `A24-langkah.cjs`).
- **Kertas hitungan yang barisnya muncul satu per satu** (A36, 27 Des 2026): `panjangkan-sorot.py` memajukan sorot yang singkat ke layar yang masih kosong, jadi kotaknya
  menyorot baris yang belum ada lalu hilang saat barisnya muncul. Sorot baris baru minimal 0,2 dtk sesudah gambarnya berganti dan 0,8 dtk lamanya; sesudah panjangkan-sorot,
  bandingkan `tampilSejak` di JSON dengan keluaran `--cek`. Nomor panjang di contoh isian (placeholder) ikut disamarkan, karena cek-sop membacanya sebagai data pribadi.
- `susun-reel.py` sudah mengisi `tampilSampai`; jangan menjalankan `tampil-sampai.py` sesudahnya, sebagian nilainya hilang (A11).
- **Halaman pengaturan** (A11, 24 Des 2026): tidak ada setelan toko contoh yang disimpan. `A11-samarkan.js` mencegat semua tulisan ke server, jadi
  Simpan Setelan boleh diklik dan "Setelan tersimpan." muncul dari jawaban tiruan. Nilai di dalam isian (nomor WhatsApp) tidak memicu
  MutationObserver: disapu berkala, lalu tiap potret dibaca OCR. Awal langkah harus sama dengan akhir langkah sebelumnya (saklar dan isian yang sudah diubah).
- **Data tiruan dipasang di SETIAP proses rekam** (A21, 25 Des 2026: satu langkah dijalankan terpisah tanpa pencegat, jadi Simpan dan Pakai Ini benar-benar mengubah
  Pengaturan Print toko contoh). Fungsi penyambung langkah wajib berhenti dengan galat bila tiruannya belum terpasang (`sambung` di `A21-langkah.cjs`). Terlanjur tersimpan:
  pulihkan saat itu juga, cek ke data, catat di memory, dan beri tahu pemilik.
- **Jumlah bingkai hasil gabungan harus sama** dengan yang dicetak `susun-reel.py` ("seharusnya N"). Butir terakhir yang melewati ujung langkah
  membuat semua langkah sesudahnya terlambat dari suara (A04: 0,2 dtk); skripnya memberi AWAS, majukan butir itu lewat `-geser.json`.
- **Urutan sesudah direkam:** `susun-reel.py <id> --reel <folder>` → `rapikan-kotak.py` → `panjangkan-sorot.py` → `bersihkan-garis.py` (garis kuning digambar di luar
  kotak, jadi di baris yang rapat bisa menimpa tulisan sebelah) → `node scripts/kamera-kosong.mjs <id>` (5af) → cek-sop. Hanya letak atau waktu sorot yang berubah: pakai `--data`, videonya tetap.
- **Samarkan data lama toko contoh dengan daftar putih**, bukan daftar hitam: hanya nama, nomor, dan email data khusus video yang boleh tampil, sisanya diganti
  atau disembunyikan (`A03-samarkan.js`). Dialog bawaan peramban dan layar cetak tidak ikut terpotret, jadi dibuat tiruannya di halaman (`reel-halaman.js`).
- **Benda analogi yang kecil punya bentuk ringkas** (`mini`): kartu, buku, atau rak yang tampil di bawah separuh ukurannya hanya memuat nama besar, karena rincian
  di bawah 24 px tidak terbaca. Stempel "Lunas" tidak menimpa angka: rinciannya diredupkan dulu. Label dan benda tidak masuk zona tombol TikTok di kanan.
- **Lihat semua adegan dengan lembar potret**: `node scripts/potret-lembar.mjs Tutorial-<id> out/lembar.png --geser 3 25:34:12` (12 potret ±6 dtk). Lihat tiap adegan analogi
  dan tiap bagian layar sebelum pratinjau dirender.

- **Pelajaran A07** (24 Des 2026): di langkah rekam, tunggu isi halaman sesudah klik (`muat` = teks yang hanya ada di layar tujuan, lalu tunggu angka saringan dan label kartu terisi).
  Nama produk ada di daftar dan di detail, jadi tidak cukup sebagai tanda. Potret yang meleset ditukar berkasnya di folder reel lalu `--segmen N`. `w2` berupa angka positif dihitung dari
  awal kalimat, bukan sesudah kata `w`; pakai `-0.05` untuk "sampai kalimatnya habis". `potong(n)` membuang butir nomor n ke atas.
- **Pelajaran A19** (25 Des 2026): label yang diterangkan narasi dilihat di layar toko contoh sebelum suara dibuat, bukan dari kode saja (di Kartu Stok, Tambah dan Kurangi
  tertulis "Penyesuaian", bukan "Edit Manual"; dua kalimat harus dibuat ulang). Kata yang disebut dua kali di satu kalimat dipilih dengan `#2` (`"w": "terapkan#2"`), tanda bacanya
  tidak membedakan. Lembar Excel dibuat tiruannya di atas halaman dari kolom berkas export asli (`A19-lembar.js`), berkas yang diunggah tetap asli. Kotak sorot di tabel
  bergaris maksimal 3 kolom kalau tepinya jatuh di garis baris, supaya tidak dianggap memotong tulisan.
- **Revisi A34** (pemilik 26 Des 2026): "pesanan lama biasanya di excel atau di buku". Pesanan yang ada sebelum toko memakai Kelolify digambarkan tercatat di
  Excel atau buku, bukan di chat WhatsApp.

## 8. Laporan
Kirim ke pemilik: kedua MP4, sampul, caption, lembar kontak, hasil QA (LOLOS/GAGAL per baris).
Satu episode = satu PR (naskah + skrip rekam + daftar episode). MP4 dan rekaman tidak di-commit.

## 9. Serial tutorial admin (pemilik 24 Des 2026)
Semua aturan di atas tetap berlaku, kecuali yang disebut di sini.
- **Penonton:** pemilik dan admin toko penyewa. Sapaan **Anda** (cek-naskah GAGAL pada "kamu"). Orang yang berbelanja disebut **pelanggan**.
- **Id** `A01-<slug>`, `A02-…`, dengan `"seri": "admin"` di naskahnya. Nama tombol dari `naskah/tutorial/kamus-istilah-admin.json`.
- **Pelajaran A01** (24 Des 2026): rekam per bab, lalu `--gabung`, lalu geser garis kotak yang memotong tulisan (`A01-rapikan-kotak.py`, sekaligus `tampil-sampai.py`), baru cek-sop.
  ffmpeg di PC mengukur hening lebih panjang (sampai 0,28 dtk) dan cek-sop di sana bisa GAGAL: bawa tanda lolos dari cloud (8a). Foto bukti transfer toko contoh bertulisan "UJI": ganti di perekam.
- **Ajak menonton Video Tutorial** (A00, revisi pemilik 25 Des 2026): episode login/pengenalan ditutup dengan tiga hal: Akun › Video Tutorial, tombol
  "Tutorial" di kanan atas tiap halaman yang sudah punya video, dan link `alamat-toko/tutorial` untuk pembeli yang tanya cara order.
- **Folder hasil sendiri** (permintaan pemilik): `out/tutorial-admin/<id>/` di PC, `/mnt/project-files/video/tutorial-admin/<id>/` di project.
- **Layar HP tegak 9:16** (pilihan pemilik 24 Des 2026). Fitur khusus laptop (Kasir) memakai `bingkai: "laptop"`.
- **Durasi boleh lebih dari 5 menit**; tiap tab dijelaskan satu per satu. Salam penutup "Selamat bekerja!".
- **Rinci sampai ke dalam** (revisi pemilik 24 Des 2026, "apa bisa di detailkan lagi"): episode pengenalan tidak berhenti di nama tab. Buka
  satu kartu di tiap menu, lalu jelaskan label di kartunya, isi halaman detailnya, dan guna tiap tombol utamanya.
- **Rekam sebagai admin di contoh.kelolify.com, hanya melihat.** Jangan menekan ACC, Setujui, Tolak, Hapus, Arsipkan, atau Simpan; tombol itu
  hanya disorot. Nama data uji berawalan "UJI …" dan nomor HP diganti nama fiktif di layar rekaman, lalu dicek dengan OCR (pola 5v).
- **Suara episode panjang (>60 kalimat) lewat list node** (24 Des 2026, A01 169 kalimat): isi `creative_add_flow_list_node` maks 20 kalimat per
  list (53 ditolak 429 "too many content generations queued"), sambungkan ke satu node tts mode `each`, jalankan satu node per ±28 dtk. Jangan
  baca hasilnya lewat `creative_get_flow_run_status` (±3 rb token per kalimat): ambil mp3-nya dari `GET /v1/history` +
  `/v1/history/<id>/audio` (kunci dummy, `dialogue[0].text` = prompt). Pangkas hening, lalu cocokkan ucapan tiap bab dengan speech-to-text.
- **Ejaan ucapan hasil uji A02** (24 Des 2026): "AI" dan "ChatGPT" ditulis apa adanya ("ei-ai"/"ji-pi-ti" dibaca berantakan). Huruf sesudah
  "p.o." ditulis kecil ("p.o. datang"); "p.o. Datang" dibaca seperti kalimat baru dengan jeda 0,4 dtk. Tanda "/" jadi "atau", "&" jadi "dan".
- **Episode mengisi form harus lengkap pilihannya** (pemilik 24 Des 2026, A04: "apa sudah lengkap skenario diskon HPP harga jualnya dsb?"):
  daftar dulu semua pilihan di tiap tab dari kode dan layar, lalu tiap pilihan disebut kapan dipakai. Yang menghitung uang (harga beda per varian, harga
  tambahan, diskon persen/rupiah, modal) wajib punya contoh angka dan hasilnya, dan hasilnya dibaca dari form sungguhan, bukan dihitung sendiri.
  Foto per variasi (Gambar per opsi) punya langkah sendiri, dan hasilnya diperlihatkan di halaman toko (pemilik 24 Des 2026).
  Pilihan yang sengaja dilewati ditulis di "Tidak dibahas". Dicek dengan membaca naskah (tidak bisa dihitung cek-sop).
  Berlaku juga untuk episode lanjutan yang form-nya sama (A05, pemilik 24 Des 2026): jangan dipotong dengan alasan "sudah di episode sebelumnya".
- **Fitur penghemat waktu dibuka dari masalahnya** (pemilik 24 Des 2026, A05 harga menyusul): ceritakan dulu kerepotan admin (puluhan PO sehari, harga
  diisi satu per satu), lalu solusinya, lalu tunjukkan caranya sampai tuntas di menu lain bila perlu (Closed PO, Submit ke Produksi, Atur Harga).
- **Pelajaran A08** (24 Des 2026): nama tombol bisa berubah menurut data ("Buat Pesanan" jadi "Tambahkan ke Pesanan" kalau barangnya sudah ada di Keep):
  coba alurnya dengan data contoh yang sama persis sebelum suara dibuat. Potret layar yang nanti berubah (Batas keep, lembar Filter, lembar Cancel) disimpan dulu
  sebagai titipan sebelum langkah pertama yang mengubah data. Nama pelanggan di layar titipan harus sama dengan nama yang diucapkan (menit 7:12: narasi Tika, layar Nisa). Kotak pada label ber-ikon diukur dari labelnya, bukan teksnya, supaya ikonnya tidak terpotong.
- **Pelajaran A09** (24 Des 2026): (a) kotak yang membungkus beberapa kartu sering memotong tepi kartu atau masuk ke bawah subtitle: sorot satu kartu, atau hanya
  angka dan baris yang disebut narasinya. (b) Foto atau pesan setinggi layar tidak disorot utuh; sorot nominalnya saja. (c) Waktu klik diatur lewat `<kode>-geser.json`
  dengan `w` positif, karena angka negatif berarti sebelum kalimatnya mulai. (d) Gulir melewati daftar kartu yang mirip ditandai "kedipan" oleh `cek-hasil.py`: lihat
  `kedipan.png` dulu sebelum mengubah apa pun. (e) Nama tombol ikut status: "Batalkan Pembayaran" jadi "Batalkan Pelunasan" sesudah lunas; siapkan tagihan yang baru dibayar sebagian.
- **Episode cara cepat mendemokan semua jalan pintasnya** (pemilik 24 Des 2026, A06: tempel Excel, filter, dan tarik ke bawah diminta menyusul satu per
  satu): fitur yang dijanjikan "seperti Excel" didemokan tiap caranya dengan data yang sama, masing-masing langkah sendiri, lalu ditutup kapan memakai yang
  mana. Coba tiap cara di toko contoh dulu, termasuk yang gagal (nama tidak cocok). Dicek dengan membaca naskah (tidak bisa dihitung cek-sop).
- **Episode laptop A06 dirender dua versi, mendatar 16:9 dan tegak 9:16** (pemilik 24 Des 2026), dari suara dan rekaman yang sama. Naskahnya memuat
  `"bentuk": ["mendatar", "tegak"]`; komposisi mendatar = `Tutorial-<id>-mendatar`, render dengan `render-potongan.mjs <id> --mendatar`. Letak bar langkah,
  subtitle, dan kamera tiap versi dari `tataLayar` (`rekaman.ts`); JSON rekaman bisa menyesuaikan lewat `tampilan`. Rekam 1120 × 640 (halaman laptop
  butuh lebar ≥ 1100 px) dengan `penunjuk: "kursor"`. cek-sop 4n memeriksa kedua versi; potret keduanya dilihat sendiri (`cek-ketukan.mjs <id> --mendatar`).
- **Tabel laptop harus terbaca di HP** (A06, 24 Des 2026): isi `tataLayar` di naskah (`zoomDasar` tegak 1,9, mendatar 1,5). Kotak tinggi (satu kolom tabel)
  otomatis dijaga di antara bar langkah dan subtitle. Kata yang disebut beruntun (harga, modal, diskon, …) memakai satu kotak gabungan lewat `kotak` + `buang`
  di `A06-geser.json`, bukan satu kotak per kata. Urutan perapihan: rapikan-kotak, panjangkan-sorot, bersihkan-garis, tampil-sampai, kamera-kosong.
  Aturan "satu versi" tetap berarti: tidak ada versi tanpa narasi.
- **Pelajaran A25** (25 Des 2026): (a) situs contoh menolak dengan pelindung bot kalau terlalu banyak permintaan (`ctx.route` mematikan cache). Rekam dari salinan aplikasi di mesin
  sendiri: clone repo Kelolify ke folder lain, `next build` + `next start -p 3100`, lalu `lokal()` di `A25-tiruan.cjs` menjawab `https://contoh.kelolify.com` dari sana
  (`AWAL=about:blank`). Halaman setelan yang disimpan ke server dicegat dan dijawab tiruan yang ingat isinya. (b) Kolom cari yang memuat ulang tiap huruf: `ketik(…, { tunggu: true })`, dan `muat`
  menunggu baris hasilnya, bukan kolomnya, supaya "Memuat…" tidak terpotret. (c) Daftar pilihan (merek, kategori) bisa berisi nama merek sungguhan: saring di tiruan. (d) `w` yang katanya diucapkan dua kali
  mengenai yang pertama: pakai `kata#2` atau angka.
- **Halaman uang: semua data tiruan, jam ikut digeser** (A18, 25 Des 2026): Pengaturan Rekening dan Saldo Bank toko contoh tidak boleh berubah, jadi saldo dan
  riwayatnya dihitung `A18-tiruan.cjs` dari satu daftar kejadian (`kejadian: 0–6`), sehingga angka antarlangkah selalu nyambung dan tiap langkah bisa direkam ulang
  sendiri. Direkam lewat tengah malam → jam halaman digeser ke siang, kalau tidak "Hari Ini" kosong. Setelan yang disimpan di satu langkah ikut dibawa ke langkah
  berikutnya. Teks ber-huruf besar dari gaya (`uppercase`) dicari dengan RegExp `/i`. Sorot tidak dimulai saat guliran belum berhenti (`cek-sop` membacanya sebagai garis memotong tulisan).
  Kata pemicu klik yang muncul dua kali dalam satu kalimat ("Manajemen Admin, bagian Perizinan Admin") ditulis `Admin#2` atau dengan detik; `susun-reel.py` berhenti kalau urutan kliknya terbalik.
- **Pelajaran A23** (25 Des 2026): (a) situs contoh menampilkan "bukan robot" saat beberapa utas merekam: jangan dilewati. Episode yang datanya sepenuhnya
  tiruan direkam dari salinan aplikasi (`scripts/rekam/lokal/siapkan.sh` + `peramban.cjs`), **wajib** bersama `*-tiruan.cjs` yang memblokir semua tulisan.
  Peramban butuh `LANG=id_ID.UTF-8`, kalau tidak kolom tanggal tampil mm/dd/yyyy. (b) Kartu angka di laporan disorot satu kartu penuh, bukan judulnya saja.
  (c) Tabel yang bisa digeser menyamping: geser dulu sampai kolom yang disebut terlihat; `reel.cjs` memotong kotak baris di tepi wadahnya.
  (d) Kalimat yang dibuat ulang sesudah suara disetujui disebut menitnya saat mengirim pratinjau, supaya pemilik bisa mendengarnya.
- **Pelajaran A40** (2 Jan 2027): (a) di halaman dengan tombol melayang (Catat Biaya), gulir dulu sampai baris yang disorot jauh dari tombolnya, supaya kotak tombol tidak
  memotong tulisan di bawahnya. (b) Gambar di dalam layar (bukti transfer) ikut menampilkan nomor rekening: pakai gambar yang rekeningnya sudah bertitik, karena penyamaran halaman
  tidak menjangkau isi gambar. (c) Kalau aplikasinya direvisi di tengah jalan, bandingkan kodenya dengan commit acuan naskah, ganti hanya kalimat yang berubah, minta ACC, baru rekam.
- **Urutan naskah mengikuti kerja toko, bukan urutan tombol** (pemilik 24 Des 2026, A16): label di layar belum tentu berarti boleh dikerjakan. Siap Packing
  belum tentu dikirim (pelanggan minta tanggal tertentu, menunggu barang lain ready), jadi paket dipilah dulu di Dikemas, yang pasti dikirim ditandai Siap Kirim,
  dan Siap Kirim jadi patokan. Baru sesudah dikemas dan alamatnya dicetak, paket ditandai dikirim. Dicek dengan membaca naskah (tidak bisa dihitung cek-sop).
- **Link Bio dibuka dari untungnya** (pemilik 25 Des 2026, A28): tidak perlu Linktree atau sejenisnya yang ada iklannya, cukup buat sendiri di website toko,
  gratis dan tanpa iklan. Di seri admin tetap sapaan Anda. Tulis "kadang ada iklannya": iklan Linktree hanya di versi gratis dan masih uji terbatas.
- **Merekam dari salinan aplikasi di container** (A28, 25 Des 2026): repo Kelolify disalin ke `/tmp`, di-build, lalu dibuka lewat TLS lokal (`scripts/rekam/salinan-app/`;
  sertifikat dibuat sendiri, jangan di-commit), jadi tidak perlu giliran antarutas dan tidak kena cek robot. `NO_PROXY` untuk contoh.kelolify.com **wajib**
  (`--proxy-bypass-list` tidak berlaku bila proxy datang dari env), dan perekam berhenti sendiri bila jawabannya tidak bertanda `x-salinan`. Tulisan tetap dicegat tiruan.
  Pesan hijau yang hilang sesudah beberapa detik ditahan dulu (s07), dan status yang tingginya berbeda diberi ruang di bawah supaya kartunya tidak melompat (s12).
- **Episode per peran = patokan kerja** (pemilik 25 Des 2026, A31): isinya bukan keliling menu, tetapi "lihat di bagian mana, lalu kerjakan apa", diurutkan
  menurut kerja sehari, dan ditutup ringkasan urutannya. Serah terima antarperan wajib disebut: admin pembeli menandai Siap Kirim, admin gudang mengambil barang
  lewat Rekap Produk sekali jalan. Sebut juga bahwa peran gudang opsional dan bisa dirangkap. Dicek dengan membaca naskah (tidak bisa dihitung cek-sop).
  Serah terimanya ditulis sama di A30, A31, dan A32: gudang memegang paket sampai Tandai Sedang Dikirim, lalu resi dan Kabari kembali ke admin pembeli.
  Patokan gudang memuat Scan Packing, disebut opsional tetapi berguna supaya tidak salah isi paket (A32).
- **Ritme harian toko** (pemilik 25 Des 2026, A31): pagi sibuk balas chat, siang menyiapkan pesanan, sore kurir datang. Resi biasanya keluar H+1, jadi diisi
  dan dikabari besok paginya, bukan sore itu juga. Berlaku untuk semua naskah yang menyebut jam kerja atau resi. Dicek dengan membaca naskah.
- **Barang datang dibagi lewat label** (pemilik 25 Des 2026, A30/A31): label barcode memuat nama pelanggan dan nama adminnya. Barang disortir per nama admin, lalu
  admin pembeli membaginya per nama pelanggan. Jangan menulis cara absen "produk ini siapa yang pesan". Dicek dengan membaca naskah.
- **Episode mendalam ditutup tanya jawab** (pemilik 2 Jan 2027, A40: "tambahkan FAQ juga agar lebih lengkap"): episode admin yang diminta rinci atau panjangnya di atas
  8 menit wajib punya bagian "Tanya jawab" sebelum rangkuman. Isinya pertanyaan yang belum dijawab di langkah sebelumnya, jawaban 1–3 kalimat, tiap jawaban dicek ke kode.
  Tulis sejak naskah pertama, supaya suara dan rekaman tidak tertahan. `cek-sop.mjs` memberi AWAS bila belum ada (mulai A40).
- **Aplikasi bisa berubah di tengah pengerjaan** (pemilik 2 Jan 2027, A40: kartu Tutup Buku dirombak sesudah suaranya jadi): sebelum membuat suara dan sekali lagi
  sebelum merekam, ambil `main` Kelolify terbaru dan bandingkan berkas fitur yang dibahas dengan commit acuan di naskah. Ada yang berubah: lihat layarnya, ganti hanya
  kalimat yang tidak cocok, minta ACC. Commit acuannya ditulis di `naskah/<id>.md`.
- **Pelajaran A37** (27 Des 2026): halaman yang dipakai bersama Shopee dan TikTok Shop punya tombol yang hanya muncul di salah satunya. Saat menulis naskah,
  cek syarat tampilnya di kode untuk marketplace yang dibahas, bukan hanya teks tombolnya. Klik tab yang berada di luar layar wajib didahului `gulir` ke tab itu;
  `x` + `w` kotak di `reel.json` tidak boleh melebihi 390.
- **Pelajaran A32** (26 Des 2026): kotak sorot di bagian bawah layar kamera membuat label QR di atasnya tertutup bar judul langkah. Beri `"fokusY"` di `<kode>-geser.json`
  supaya label dan pesannya terlihat bersamaan. Beberapa nama yang disebut cepat berurutan ("Vera, Desi, dan Rosa") disorot dari satu posisi gulir, bukan digulir untuk tiap nama.
- **Pelajaran A41** (2 Jan 2027): layar kunci HP berisi notifikasi dibuat mockup tanpa merek (`kunci()` di `A41-langkah.cjs`), jamnya sama dengan bilah status (09.41), dan
  bilah statusnya ikut navy lewat `bilahStatus` (`A41-rapi.sh`). Tombol lembar bawah diklik sesudah lembarnya berhenti bergerak (jeda ±0,6 dtk), kalau tidak kliknya meleset.
- **Pelajaran A29** (25 Des 2026): daftar pilihan (Sumber Dana) atau pemilih foto yang dibuka dari lembar bawah dibaca `susun-reel.py` sebagai "lembar turun",
  sehingga layarnya berkedip gelap ±0,2 dtk. Beri `"gerak": "lebur"` di `<kode>-geser.json` untuk klik itu. `cek-hasil.py` tidak menandainya: lihat baris "lembar turun"
  di keluaran `susun-reel.py --cek`, tiap barisnya harus benar-benar menutup lembar.
