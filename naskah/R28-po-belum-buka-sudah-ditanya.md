# R28 · PO belum buka, sudah ditanya terus?

- **Status:** naskah disetujui pemilik 31 Des 2026 23.09 WIB (https://claude.ai/artifact/X4mgqGVX5LHrevqzTvF8Kq)
- **Seri:** Sehari Jadi Admin PO, episode 28 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `PoBelumBukaSudahDitanya`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Toko Sari tertutup pintu gulung, reseller sudah berkerumun di depannya. Hitung mundurnya habis, pintunya menggulung sendiri ke atas, dan antreannya masuk bersamaan.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Coming Soon tayang 24 Des 2026 (`src/lib/comingSoon.ts`, migrasi `coming_soon_po`). Status produknya tetap Open PO; yang dibandingkan hanya waktu bukanya.
- Isian **Buka PO** (tanggal) dan **Jam buka (WIB)** ada di Tambah/Edit Produk dan Buat Produk Cepat (`PoOpenFields.tsx`). Dikosongkan = PO langsung buka.
- Di beranda toko, produknya masuk deretan Coming Soon paling atas, lengkap dengan hitung mundur. Halaman produk menulis “PO dibuka dalam”, tombolnya bertulisan **PO Belum Dibuka** dan tidak bisa diklik.
- Harganya tampil kalau toko sudah mengisinya. Reseller melihat harga sesuai levelnya.
- Saat waktunya tiba, produknya pindah sendiri ke Pre-Order tanpa admin mengklik apa pun. Sebelum itu pembeli ditolak sampai ke database; admin tetap bisa membuatkan pesanan, jadi naskah menyebut reseller.
- Tidak ada notifikasi otomatis saat PO terbuka, jadi naskah tidak menjanjikannya.
- Beda dengan R23 (tanggal tutup PO) dan R27 (pengumuman). Nama produk dan jadwalnya fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | PO belum buka, sudah ditanya terus? | p.o. belum buka, sudah ditanya terus? |
| 2 | Sari baru pasang foto Gamis Hanum. PO-nya dibuka Sabtu, jam sepuluh pagi. | Sari baru pasang foto Gamis Hanum. p.o.-nya dibuka Sabtu, jam sepuluh pagi. |
| 3 | Baru hari Rabu, sudah ada yang mau titip pesanan. Sari catat di kertas, lalu kertasnya terselip. | sama |
| 4 | Di Kelolify, isi tanggal dan jam bukanya sekalian waktu membuat produk. Produknya tampil dengan tanda Coming Soon. | Di Kelolifai, isi tanggal dan jam bukanya sekalian waktu membuat produk. Produknya tampil dengan tanda Coming Soon. |
| 5 | Reseller bisa lihat foto dan harganya dulu, lengkap dengan hitung mundurnya. Tapi belum bisa pesan. | sama |
| 6 | Sabtu jam sepuluh, PO-nya terbuka sendiri. Semua reseller mulai pesan di waktu yang sama. | Sabtu jam sepuluh, p.o.-nya terbuka sendiri. Semua reseller mulai pesan di waktu yang sama. |
| 7 | PO Anda berikutnya dibuka kapan? Chat kami, demonya gratis. | p.o. Anda berikutnya dibuka kapan? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Pintu gulung toko Sari masih tertutup. Tiga reseller sudah berdiri di depannya sambil memegang HP. | PO belum buka, sudah ditanya terus? |
| 2 | 3–9 dtk | **Awalnya.** Sari menempel poster Gamis Hanum di pintu gulung. Kalender di sebelahnya menunjuk hari Rabu. | Gamis Hanum · PO dibuka Sabtu |
| 3 | 9–16 dtk | **Masalah.** Chat berdatangan dari samping. Kertas titipan menumpuk di meja, satu lembar meluncur ke kolong. | Kak, titip dua ya! |
| 4 | 16–23 dtk | **Caranya.** HP Sari: tanggal dan jam terisi. Label Coming Soon mendarat di poster, papan hitung mundur menyala di atas pintu. | Buka PO · Jam buka · Coming Soon |
| 5 | 23–29 dtk | **Yang dilihat reseller.** HP reseller menampilkan Gamis Hanum. Jarinya menekan tombol abu-abu, tombolnya diam saja. | PO dibuka dalam 2 hari · PO Belum Dibuka |
| 6 | 29–35 dtk | **Kejutan.** Hitung mundur sampai nol. Pintunya menggulung sendiri, cahaya keluar, resellernya masuk bersamaan. Sari masih memegang gelas tehnya. | 00:00:01 · PO dibuka |
| 7 | 35–40 dtk | **Ajakan.** Kamera menjauh. Toko Sari terang dan ramai, meja catatannya kosong. | PO berikutnya dibuka kapan? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
