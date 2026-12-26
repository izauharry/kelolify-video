# R11 · Tiga tempat jualan, satu stok

- **Status:** naskah disetujui pemilik 26 Des 2026 00.52 WIB; suara di-ACC 26 Des 2026 01.02 WIB; animasi dibuat, pratinjau 1 di-ACC 26 Des 2026 07.05 WIB; selesai, versi akhir di-OK 26 Des 2026 12.02 WIB
- **Seri:** Sehari Jadi Admin PO, episode 11 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TigaTempatSatuStok`
- **Durasi:** perkiraan 50 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Tiga keran mengucur ke tiga ember dengan angka stok yang berbeda. Embernya merapat dan menyatu jadi satu, angkanya jadi sama.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `32b6f71` (26 Des 2026).

- Integrasi Shopee dan TikTok Shop memotong stok website saat pesanan **siap dikirim**, lalu stok terbaru dikirim lagi ke Shopee dan TikTok Shop (`docs/LAPORAN-FITUR.md`, `naskah/A20-shopee-dan-tiktok-shop.md`).
- Berbeda dari rencana: rencananya memakai cara scan resi. Cara otomatis sudah jalan di toko sungguhan, jadi naskah memakai yang otomatis. Cara scan tetap ada untuk pesanan yang tidak terhubung.
- Syarat: toko Shopee dan TikTok Shop dihubungkan dulu, produknya ditautkan, dan Sinkron stok dinyalakan. Hanya produk Ready Stock.
- Jeda: kabar pesanan dan kiriman stok bisa butuh beberapa menit. Naskah tidak menyebut "detik itu juga" atau "tidak mungkin kelebihan jual".
- Pesanan dengan barang yang belum ditautkan tidak memotong stok dan tampil di Perlu perhatian.
- Nama Shopee dan TikTok Shop ditulis sebagai teks biasa. Logonya tidak ditampilkan.
- Sari, nama toko, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Jualan di mana-mana, stoknya aman? | sama |
| 2 | Sari jualan di Shopee, di TikTok Shop, dan di toko online sendiri. Stoknya dicatat di tiga tempat. | sama |
| 3 | Laku satu di Shopee, dua tempat lain harus diubah juga. Sekali lupa, barang yang sudah habis masih bisa dipesan. | sama |
| 4 | Di Kelolify, hubungkan toko Shopee dan TikTok Shop Anda, lalu tautkan produknya. | Di Kelolifai, hubungkan toko Shopee dan TikTok Shop Anda, lalu tautkan produknya. |
| 5 | Begitu pesanannya siap dikirim, stoknya terpotong sendiri. Stok terbaru lalu dikirim lagi ke Shopee dan TikTok Shop. | sama |
| 6 | Jualannya tetap di tiga tempat, stoknya cukup satu. | sama |
| 7 | Masih ubah stok satu per satu? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Tiga ember berjajar di meja, masing-masing dengan angka stok berbeda. Keran di atasnya mengucur. | Jualan di mana-mana, stoknya aman? | Air mengucur |
| 2 | 3–10 dtk | **Masalah.** Label muncul di tiap ember. Sari menulis angka di tiga buku. | Shopee 12 · TikTok Shop 9 · Toko online 14 | Pop label, coretan pulpen |
| 3 | 10–17 dtk | **Puncak masalah.** Satu barang laku. Sari berlari dari ember ke ember mengganti angkanya, makin lama makin cepat. Satu angka tertinggal dan embernya meluap. | Lupa satu, kelebihan jual | Langkah kaki, air tumpah |
| 4 | 17–23 dtk | **Balik arah.** Keran berhenti. HP berdiri di meja, dua sambungan menyala. | Hubungkan · Tautkan produk | Hening, klik |
| 5 | 23–31 dtk | **Kejutan.** Tiga ember merapat dan menyatu jadi satu. Pesanan masuk dari kiri, angka di ember turun dari 12 jadi 11, lalu angka yang sama muncul di ketiga label. | Stok 12 jadi 11 · sama di semua | Ember menyatu, angka berputar |
| 6 | 31–35 dtk | **Hasil.** Sari menutup dua buku dan menaruhnya di rak. Satu ember di meja, airnya tenang. | Tiga tempat, satu stok | Buku ditutup |
| 7 | 35–40 dtk | **Ajakan.** Kamera menjauh dari meja. | Masih ubah stok satu per satu? | - |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
