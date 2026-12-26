# R10 · Satu barang, terjual dua kali

- **Status:** naskah disetujui pemilik 26 Des 2026 00.52 WIB; suara di-ACC 26 Des 2026 01.02 WIB; animasi dibuat, pratinjau 1 di-ACC 26 Des 2026 07.05 WIB; selesai, versi akhir di-OK 26 Des 2026 12.02 WIB
- **Seri:** Sehari Jadi Admin PO, episode 10 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SatuBarangTerjualDuaKali`
- **Durasi:** perkiraan 50 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Layar terbelah dua, toko di kiri dan online di kanan. Dua tangan menarik gamis terakhir yang sama. Begitu Kelolify masuk, garis tengahnya hilang dan kedua sisi jadi satu rak.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `32b6f71` (26 Des 2026).

- Kasir dan toko online memakai stok varian yang sama; stok dipotong saat admin klik **Bayar** di Kasir, bukan saat barang discan (`naskah/A24-kasir-di-laptop.md`, `src/lib/pos.ts`).
- Kasir hanya untuk layar ≥ 1024 px, jadi adegannya memakai laptop. Alat scan mengetik SKU ke kolom scan.
- Pesanan online untuk produk ready stock ikut memotong stok yang sama, dan jumlah di Kasir dibatasi sisa stok.
- Varian yang stoknya nol tertulis **Stok varian ini habis** di halaman produk (`ProductDetail.tsx`).
- Batas: hanya produk Ready Stock. Barang yang dibeli di toko harus dicatat lewat Kasir, kalau tidak, stoknya tidak berkurang.
- Sari, nama toko, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Satu barang, terjual dua kali? | sama |
| 2 | Gamis terakhir di rak baru saja dibeli orang yang datang ke toko. Lima menit kemudian, gamis yang sama dipesan di toko online. | sama |
| 3 | Barangnya satu, yang beli dua. Sari terpaksa minta maaf dan mengembalikan uangnya. | sama |
| 4 | Di Kelolify, kasir dan toko online memakai satu stok. | Di Kelolifai, kasir dan toko online memakai satu stok. |
| 5 | Scan barangnya di kasir, lalu klik Bayar. Stok di toko online ikut berkurang. | sama |
| 6 | Kalau yang laku barang terakhir, di toko online langsung tertulis habis. Tidak ada lagi yang telanjur pesan. | sama |
| 7 | Stok toko dan online Anda masih dicatat terpisah? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Layar terbelah dua. Satu gamis di tengah, ditarik dua tangan dari kiri dan kanan. | Satu barang, terjual dua kali? | Kain ditarik |
| 2 | 3–12 dtk | **Masalah.** Sisi kiri: pembeli membawa pulang gamis dari rak, raknya kosong. Jam di dinding maju lima menit. Sisi kanan: order baru masuk di HP untuk gamis yang sama. | Di toko: laku · Di online: masih ada 1 | Lonceng pintu, notifikasi |
| 3 | 12–18 dtk | **Puncak masalah.** Dua pembeli berdiri di depan meja, dusnya cuma satu dan kosong. Uang kembali keluar dari laci. | Barang 1, yang beli 2 | Uang kertas, laci |
| 4 | 18–22 dtk | **Kejutan.** Garis tengah layar tergulung hilang. Kedua sisi menyatu jadi satu rak dengan satu angka stok. | Kasir dan online, satu stok | Garis tergulung, rak mendarat |
| 5 | 22–28 dtk | **Caranya.** Gamis discan di laptop kasir, tombol Bayar diklik. Angka di rak dan di HP turun bersamaan. | Scan · Bayar · Stok 3 jadi 2 | Bunyi scan, klik |
| 6 | 28–35 dtk | **Hasil.** Barang terakhir laku. Di HP toko online muncul tulisan habis. Meja Sari tenang. | Stok varian ini habis | Stempel ringan |
| 7 | 35–40 dtk | **Ajakan.** Kamera menjauh dari rak. | Stoknya masih dicatat terpisah? | - |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
