# R65 · Produk supplier, diketik ulang semua?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 65 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ProdukSupplierKetikUlang`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Link toko berubah jadi cetakan kue. Sekali ditekan ke lembaran kain, satu loyang produk jadi sekaligus, lengkap dengan warna dan ukurannya. Kotak modal dan stoknya tetap kosong.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Tambah Produk dari Link** ada di Daftar Produk: tempel link, pilih produk, **Import … ke toko saya** (`ProductImportLink.tsx`, mig 5850).
- Hanya untuk sesama toko Kelolify, dan toko sumbernya mengizinkan (bawaannya boleh). Syarat ini disebut di narasi dan caption.
- Yang tersalin: foto, nama, deskripsi, varian, harga normal, berat. Yang tidak ikut: HPP, diskon, SKU, stok, DP, kuota PO.
- Hasilnya nonaktif di tab Arsip. Batasnya 20 produk sekali impor dan 100 produk per hari.
- Angka fiktif: 8 warna × 5 ukuran = 40 varian.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Produk supplier, diketik ulang semua? | sama |
| 2 | Sari juga jual gamis dari brand lain. Fotonya disimpan satu-satu, namanya diketik ulang. | sama |
| 3 | Satu produk ada delapan warna, lima ukuran. Baru selesai tiga produk, sudah jam sebelas malam. | sama |
| 4 | Kalau brand itu juga pakai Kelolify, tempel saja link tokonya. Pilih produknya, lalu klik Import. | Kalau brand itu juga pakai Kelolifai, tempel saja link tokonya. Pilih produknya, lalu klik Import. |
| 5 | Foto, warna, ukuran, sampai harga normalnya ikut tersalin. Modal dan stok brand itu tidak ikut. | sama |
| 6 | Produknya masuk Arsip dulu. Sari atur harga dan stoknya sendiri, baru dijual. | sama |
| 7 | Produk dari supplier Anda, masih diketik ulang? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari mengetik di depan tumpukan foto gamis setinggi kepalanya. | Produk supplier, diketik ulang semua? |
| 2 | 3–10 dtk | **Awalnya.** Foto disimpan satu-satu, nama produk diketik ulang. | Simpan foto · Ketik nama |
| 3 | 10–18 dtk | **Masalah.** Kartu varian bertambah terus, jam dinding menunjuk sebelas. | 8 warna × 5 ukuran = 40 varian |
| 4 | 18–25 dtk | **Kejutan.** Link jadi cetakan kue, menekan kain, satu loyang produk jadi. | Tambah Produk dari Link |
| 5 | 25–32 dtk | **Caranya.** Satu produk diperbesar, isinya dicentang satu-satu. | Foto ✓ Warna ✓ Ukuran ✓ · Modal dan stok kosong |
| 6 | 32–38 dtk | **Hasil.** Loyang masuk laci Arsip. Sari menempel label harganya sendiri. | Arsip · atur harga, lalu jual |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, jam masih menunjuk delapan. | Produk supplier Anda masih diketik ulang? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
