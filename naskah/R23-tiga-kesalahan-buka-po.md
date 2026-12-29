# R23 · Tiga kesalahan saat buka PO

- **Status:** naskah disetujui pemilik 28 Des 2026 20.35 WIB; suara Laras sudah dibuat (jangan dibuat ulang), suara disetujui 28 Des 2026 22.18 WIB; pratinjau disetujui 29 Des 2026 05.53 WIB; versi akhir disetujui 29 Des 2026 06.16 WIB
- **Seri:** Sehari Jadi Admin PO, episode 23 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TigaKesalahanBukaPo`
- **Durasi:** ±51 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** PO digambarkan sebagai menara balok. Tiap kesalahan mencabut satu balok, di kesalahan ketiga menaranya runtuh. Adegannya lalu berputar mundur, balok-baloknya terbang kembali dan mengunci di tempatnya.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `c0ef949` (28 Des 2026).

- Tanggal **Tutup PO** wajib diisi untuk produk pre-order (`ProductForm.tsx`, `QuickProductForm.tsx`) dan tampil di halaman produk (`ProductDetail.tsx`).
- PO ditutup otomatis sesudah tanggalnya lewat, dihitung waktu WIB (mig 5340, `preorder_deadline < hari ini`).
- Produk wajib DP menampilkan label DP di halaman produk, mis. “DP 50%” (`getDpBadgeLabel`).
- Tagihan DP dibuat saat PO ditutup, manual atau otomatis (trigger `issue_dp_invoices_on_po_close`). Syaratnya: produk wajib DP, harga sudah diisi, pemesan punya akun (`closePoDp.ts`).
- **Rekap Per Varian** menghitung pesanan yang tercatat di Kelolify, dan bisa dikirim lewat **Salin & Kirim WA** atau **Download PDF** (`PODetailClient.tsx`).
- Beda dengan R01 (rekap) dan R02 (DP): di sini tipsnya, tiap fitur hanya disebut sekilas. Nama dan tanggal fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Tiga kesalahan saat buka PO. | Tiga kesalahan saat buka pé-o. |
| 2 | Pertama, tanggal tutupnya tidak jelas. Pesanan masuk terus, jahitnya tidak mulai-mulai. | sama |
| 3 | Kedua, DP baru dibahas belakangan. Barang sudah dijahit, pemesannya batal. | Kedua, dé-pé baru dibahas belakangan. Barang sudah dijahit, pemesannya batal. |
| 4 | Ketiga, rekapnya disalin dari chat. Terlewat satu pesanan, kurang satu baju. | sama |
| 5 | Di Kelolify, tanggal Tutup PO wajib diisi dari awal. Kalau tanggalnya lewat, PO ditutup otomatis. | Di Kelolifai, tanggal Tutup p.o. wajib diisi dari awal. Kalau tanggalnya lewat, p.o. ditutup otomatis. |
| 6 | DP-nya sudah tertulis di halaman produk. Waktu PO ditutup, tagihan DP langsung dibuat untuk pemesannya. | Dé-pé-nya sudah tertulis di halaman produk. Waktu p.o. ditutup, tagihan dé-pé langsung dibuat untuk pemesannya. |
| 7 | Rekap tiap warna dan ukuran juga sudah dihitung. Sari tinggal kirim ke konveksi. | sama |
| 8 | Dari tiga ini, mana yang pernah Anda alami? Chat kami, demonya gratis. | sama |

## Adegan
Waktu mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Menara balok bertulisan PO berdiri di meja Sari, sudah miring sedikit. | Tiga kesalahan saat buka PO |
| 2 | 3–9 dtk | **Kesalahan 1.** Balok “Tanggal tutup” tercabut. Kertas pesanan terus berdatangan, mesin jahit diam. | 1. Tanggal tutup tidak jelas |
| 3 | 9–15 dtk | **Kesalahan 2.** Balok “DP” tercabut, menaranya bergoyang. Gamis jadi menggantung, kertas pesanannya terbang pergi. | 2. DP dibahas belakangan |
| 4 | 15–21 dtk | **Kesalahan 3.** Balok “Rekap” tercabut, menaranya runtuh. Satu gantungan di rak kosong. | 3. Rekap disalin dari chat |
| 5 | 21–28 dtk | **Kejutan.** Adegan berputar mundur. Balok pertama kembali saat tanggal terisi di HP Sari, stempel PO ditutup mendarat. | Tutup PO · 20 Januari · PO ditutup |
| 6 | 28–34 dtk | **Caranya.** Label DP 50% tampil di halaman produk. Balok kedua mengunci, tagihan DP keluar beruntun. | DP 50% · Tagihan DP |
| 7 | 34–40 dtk | **Caranya.** Balok ketiga mengunci. Lembar rekap meluncur ke mesin jahit, mesinnya mulai jalan. | Rekap Per Varian · Salin & Kirim WA |
| 8 | 40–44,5 dtk | **Ajakan.** Kamera menjauh. Menaranya tegak, Sari menepuk puncaknya dan tidak bergoyang. | Mana yang pernah Anda alami? |
| 9 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
