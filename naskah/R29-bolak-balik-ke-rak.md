# R29 · Bolak-balik ke rak terus?

- **Status:** naskah disetujui pemilik 31 Des 2026 23.09 WIB (https://claude.ai/artifact/X4mgqGVX5LHrevqzTvF8Kq)
- **Seri:** Sehari Jadi Admin PO, episode 29 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BolakBalikKeRak`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Jejak langkah Sari dari meja ke rak menumpuk di lantai sampai kusut seperti benang. Satu tarikan, benangnya lurus jadi satu garis, dan troli meluncur di atasnya sekali jalan.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Pengiriman › **Siap Kirim** › **Rekap Produk** (`ShipmentProductRecapClient.tsx`, `shipmentProductRecap.ts`). Isinya semua paket di kolom Siap Kirim, dijumlahkan per produk lalu per varian.
- Barang yang sudah discan masuk dus dan yang belum datang tidak ikut dihitung.
- Centang dibagi langsung ke admin lain hanya di tampilan **Semua Orderan** (`recapPicks.ts`, realtime). Tampilan Orderan Saya tersimpan di HP masing-masing, jadi layar di video memakai Semua Orderan.
- Jumlah di rak kurang: klik angka pcs, isi yang ketemu. Kelolify menulis saran, contohnya “9 pcs cukup untuk … Kemas paket itu dulu.” Itu saran; paketnya tidak berubah sendiri.
- Halaman ini tidak mengubah stok, paket, atau uang.
- Beda dengan R06 (scan sebelum masuk dus) dan R17 (stok opname). Nama dan jumlahnya fiktif: delapan paket, 12 pcs Khimar Hitam.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Bolak-balik ke rak terus? | sama |
| 2 | Hari ini ada delapan paket. Paket pertama butuh Khimar Hitam, jadi Sari jalan ke rak. | sama |
| 3 | Paket kedua, Khimar Hitam lagi. Paket kelima juga. Sari balik lagi ke rak yang sama. | sama |
| 4 | Di Kelolify, isi semua paket yang siap dikirim dijumlahkan di Rekap Produk. Khimar Hitam, dua belas pcs, ambil sekaligus. | Di Kelolifai, isi semua paket yang siap dikirim dijumlahkan di Rekap Produk. Khimar Hitam, dua belas pis, ambil sekaligus. |
| 5 | Yang sudah diambil tinggal dicentang. Rani yang ikut membantu langsung melihatnya di HP-nya. | Yang sudah diambil tinggal dicentang. Rani yang ikut membantu langsung melihatnya di hapénya. |
| 6 | Di rak cuma ada sembilan? Isi jumlahnya. Kelolify kasih saran, paket mana yang bisa dikemas dulu. | Di rak cuma ada sembilan? Isi jumlahnya. Kelolifai kasih saran, paket mana yang bisa dikemas dulu. |
| 7 | Delapan paket, Anda ke rak berapa kali? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari berjalan cepat dari meja ke rak. Jejak langkahnya sudah menggaris di lantai. | Bolak-balik ke rak terus? |
| 2 | 3–9 dtk | **Awalnya.** Delapan dus berbaris di meja. Sari mengambil satu khimar dan kembali. | 8 paket hari ini |
| 3 | 9–16 dtk | **Masalah.** Sari makin cepat dan makin miring. Jejaknya menumpuk sampai kusut seperti benang. | Khimar Hitam lagi? |
| 4 | 16–24 dtk | **Kejutan.** Ujung benang ditarik, kusutnya lurus jadi satu garis. Troli meluncur ke rak dan pulang membawa 12 khimar. | Rekap Produk · Khimar Hitam 12 pcs |
| 5 | 24–30 dtk | **Berdua.** Dua HP berdampingan. Centang di HP Sari ikut muncul di HP Rani, dan Rani berbelok ke rak lain. | Semua Orderan · Dicentang Sari |
| 6 | 30–37 dtk | **Kalau kurang.** Angka 12 berganti 9. Enam dus maju dan menutup, dua dus menunggu di belakang. | Ketemu 9 pcs · Kemas paket itu dulu |
| 7 | 37–42 dtk | **Ajakan.** Kamera menjauh. Lantainya bersih, tinggal satu garis lurus dari meja ke rak. | 8 paket, berapa kali ke rak? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
