# R57 · Mau jadi reseller, tanya syarat terus?

- **Status:** naskah disetujui pemilik 1 Jan 2027 18.21 WIB; suara Laras disetujui 1 Jan 2027 18.53 WIB; pratinjau disetujui 20.33 WIB; versi akhir disetujui 21.23 WIB (https://claude.ai/artifact/79CJJpgQNGyE1yT3DRHdSi)
- **Seri:** Sehari Jadi Admin PO, episode 57 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TanyaSyaratReseller`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Ruang tunggu Sari berubah jadi bilik foto. Calon reseller masuk, tirainya menutup, lampunya berkedip, dan dia keluar membawa kartu anggotanya sendiri.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Di **Grup Pelanggan**, tiap grup punya saklar **Pendaftaran Mandiri** dengan syarat top-up saldo minimal (`AdminResellerGroups.tsx`). Syarat kosong = gratis dan langsung aktif.
- Calon reseller membuat akun, memilih level, mengisi alamat, lalu mengirim bukti top-up (`MitraClient.tsx`).
- Sesudah admin menyetujui top-up, level aktif otomatis dan uangnya jadi saldo belanja, bukan biaya pendaftaran.
- Selama menunggu, dia tetap bisa belanja dengan harga normal. Tidak disebut di narasi.
- Angka fiktif: top-up Rp500.000.
- Beda dengan R51 (naik level karena belanja) dan R24 (jumlah reseller bertambah).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Mau jadi reseller, tanya syarat terus? | sama |
| 2 | Kak, cara jadi reseller bagaimana? Sari kirim syaratnya, tunggu datanya, lalu tunggu transfernya. | sama |
| 3 | Hari ini tiga orang yang tanya. Datanya di tiga chat, yang satu malah lupa dibalas. | sama |
| 4 | Di Kelolify, buka Grup Pelanggan, nyalakan Pendaftaran Mandiri. Isi syaratnya, misalnya top-up lima ratus ribu. | Di Kelolifai, buka Grup Pelanggan, nyalakan Pendaftaran Mandiri. Isi syaratnya, misalnya top-ap lima ratus ribu. |
| 5 | Calon resellernya daftar sendiri. Pilih level, isi alamat, kirim bukti top-up. | Calon resellernya daftar sendiri. Pilih level, isi alamat, kirim bukti top-ap. |
| 6 | Sari cek uangnya, lalu setujui. Levelnya langsung aktif, dan top-upnya jadi saldo buat belanja. | Sari cek uangnya, lalu setujui. Levelnya langsung aktif, dan top-apnya jadi saldo buat belanja. |
| 7 | Minggu ini, berapa orang yang tanya syarat ke Anda? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Tiga calon reseller duduk di kursi tunggu. Gelembung pertanyaannya sama semua. | Mau jadi reseller, tanya syarat terus? |
| 2 | 3–10 dtk | **Awalnya.** Sari membacakan gulungan syarat ke orang pertama, lalu mengulang ke orang kedua. | Syarat · Data · Transfer |
| 3 | 10–18 dtk | **Masalah.** Tiga formulir bercampur di meja. Orang ketiga tertidur di kursi. | Kak, aku belum dibalas |
| 4 | 18–26 dtk | **Caranya.** HP berdiri di meja, saklarnya dinyalakan, syaratnya diisi. | Pendaftaran Mandiri · Top-up Rp500.000 |
| 5 | 26–33 dtk | **Kejutan.** Bilik foto berdiri di tempat kursi tunggu. Tiap orang masuk, lampunya berkedip, lalu keluar membawa kartu. | Pilih level · Isi alamat · Kirim bukti |
| 6 | 33–38 dtk | **Hasil.** Sari menekan Setujui. Kartunya dicap, koin top-up masuk ke saldo. | Reseller aktif · Saldo Rp500.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Kursi tunggunya kosong, kartu baru berjajar di dinding. | Berapa yang tanya minggu ini? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
