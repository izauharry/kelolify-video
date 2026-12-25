# R06 · Salah kirim warna

- **Status:** naskah disetujui pemilik 25 Des 2026; suara di-ACC 25 Des 19.06 WIB; selesai, versi penuh di-OK pemilik 25 Des 20.12 WIB
- **Seri:** Sehari Jadi Admin PO, episode 6 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SalahKirimWarna`
- **Durasi:** perkiraan 50 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dus jadi tembus pandang. Gamis Navy melompat masuk, bunyi salah, lalu terpental keluar dan diganti Black.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ae09a8f` (25 Des 2026).

- **Scan Packing** ada di tiap kartu pengiriman. Scan bisa pakai kamera HP atau alat scanner (`PackingScanClient.tsx`, metode `kamera`, `scanner`).
- Satu scan menambah satu pcs. Barang di luar isi paket ditolak dengan bunyi dan tulisan **Bukan isi paket ini**, dan tidak dihitung.
- Sesudah semua pcs terscan, layarnya menulis **Paket lengkap ✓**. Tombol Selesai & Kirim muncul bila ongkirnya juga beres.
- Warna dibedakan lewat SKU: Navy dan Black punya label barcode sendiri.
- Batas: barang perlu berlabel barcode ber-SKU, dan discan sebelum masuk dus. Barang yang tidak discan tidak bisa dicegah.
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Pernah salah kirim warna? | sama |
| 2 | Paketnya sudah sampai di luar kota. Waktu dibuka, isinya Navy. Padahal yang dipesan Black. | sama |
| 3 | Harus kirim ulang, bayar ongkir lagi, dan pelanggannya sudah telanjur kesal. | sama |
| 4 | Di Kelolify, tiap barang discan dulu sebelum masuk dus. Bisa pakai kamera HP. | Di Kelolifai, tiap barang di-scan dulu sebelum masuk dus. Bisa pakai kamera hapé. |
| 5 | Kalau barangnya benar, hitungannya naik. Kalau salah warna, langsung bunyi. Bukan isi paket ini. | sama |
| 6 | Sari ganti dengan yang Black, scan lagi, paket lengkap. Baru dusnya dilakban. | sama |
| 7 | Salahnya ketahuan di meja Sari, sebelum paketnya berangkat. | sama |
| 8 | Mau paket Anda dicek seperti ini? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dus terbuka di depan Sari. Gamis Navy terangkat keluar, padahal label dusnya tertulis Black. | Pernah salah kirim warna? | Dus dibuka, nada salah |
| 2 | 3–10 dtk | **Masalah.** Dus kecil menempuh garis putus-putus ke luar kota. Rumah Sekar membukanya, isinya Navy. | Dipesan: Black · Isinya: Navy · "Kak, kok Navy?" | Dus meluncur, pop chat |
| 3 | 10–16 dtk | **Puncak masalah.** Dus kembali lewat garis yang sama, lalu berangkat lagi. Lembar ongkir bertumpuk di meja. | Kirim ulang, bayar ongkir lagi | Dus bolak-balik, kertas |
| 4 | 16–22 dtk | **Balik arah.** Waktu diputar mundur ke saat dusnya belum ditutup. HP berdiri di meja dengan garis scan menyala. | Scan dulu sebelum masuk dus | Putar balik, scanner menyala |
| 5 | 22–30 dtk | **Caranya (kejutan).** Dus tembus pandang. Satu gamis benar masuk dan hitungannya 1/2. Gamis Navy melompat masuk, layar merah, lalu terpental keluar. | 1/2 · Bukan isi paket ini | Bip benar, bip salah, pantulan |
| 6 | 30–36 dtk | **Gamis Black masuk, hitungan 2/2, lakban menutup dus..**  | 2/2 · Paket lengkap ✓ | Bip benar, lakban |
| 7 | 36–40 dtk | **Hasil.** Dus berangkat, kali ini isinya benar. Sari melambaikan tangan. | Ketahuan sebelum berangkat | Dus meluncur |
| 8 | 40–44 dtk | **Ajakan.** Kamera menjauh dari meja. | Mau paket Anda dicek seperti ini? | - |
| 9 | 44–50 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
