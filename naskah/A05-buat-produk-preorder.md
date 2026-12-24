# A05 · Buat produk PreOrder (serial tutorial admin)

- **Status:** draf, menunggu persetujuan pemilik. 79 kalimat, 11 langkah, perkiraan 6 menit. Suara, rekaman, dan render belum dibuat.
- **Data:** `naskah/tutorial/A05-buat-produk-preorder.json`. Lanjutan A04 (produk ready stock, form lengkap); yang sama cukup disebut singkat.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16. SOP: skill `buat-episode` §7b dan §9.
- **Susunan (putusan pemilik 24 Des 2026):** A04 ready stock, A05 PreOrder, A06 pengaturan toko.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tidak ada yang disimpan) dan kode Kelolify (`ProductForm.tsx`,
`QuickProductForm.tsx`, `productList.ts`, `poQuota.ts`, `pricing.ts`, `productShare.ts`, migrasi 5340).
- Tab form: General, Variasi, Harga, Berat, Stok, Foto. Tipe Produk tidak bisa diubah setelah disimpan.
- **Tanggal Buka PO hanya tersimpan sebagai catatan.** Tidak ada kode yang menunda tayang: produk PO langsung Open PO dan tampil setelah Simpan.
- Tutup PO wajib, harus sesudah Buka PO. PO ditutup otomatis bila tanggalnya sudah lewat (sehari sesudahnya, waktu WIB).
- DP: Nominal / Pcs atau % dari harga /pcs. Tagihan DP dibuat untuk tiap pemesan saat PO ditutup.
- Stok PO Terbatas: kuota berlaku per varian, sisanya dihitung dari pesanan. Angka kuota tidak berkurang sendiri. Sisa kuota tampil di halaman produk.
- Tombol Bagikan ke WhatsApp muncul setelah produk tersimpan. Pesannya: nama, tanggal tutup, estimasi ready, diskon level, link. Tanpa harga.
- Buat Produk Cepat: satu halaman, khusus PO, tanpa harga jual, berat, dan kuota. Harga diisi lewat Edit; pesanan harga menyusul ikut terisi.
- Buka PO Lagi hanya untuk Closed PO (tab Arsip), tanggal barunya harus sesudah hari ini, dan ditolak bila ada DP yang sudah dibayar.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Buat dua produk baru khusus video di toko contoh (pola SOP §7c): "Gamis Nadira" (merek "Naura Daily" dari A04) Rp195.000, DP Rp50.000/pcs, Olive/Mocca, M/L, kuota 20; dan
  "Tunik Salwa" lewat Buat Produk Cepat, harganya diisi belakangan. Data lama tidak disentuh.
- Sebelum merekam pesanan masuk/harga menyusul: kalimat "pesanan yang sudah masuk ikut" cukup diucapkan, tidak perlu membuat pesanan.
- Buka PO Lagi: buka lembarnya di PO contoh yang sudah tutup, isi tanggal, jangan ditekan. Perpanjang PO boleh disimpan di Gamis Nadira.
- Tanggal 5 Januari dan Awal Februari 2027 disesuaikan bila perekaman mundur sampai lewat tanggal itu.
- Jangan membuka Langganan Toko, Backup & Restore Toko, dan Reset Data. Nama "UJI …" di daftar produk ditutup.

## Tidak dibahas
Form tabel (v2), Tambah Produk dari Link, Harga Perkiraan dan Katalog Instagram, Gudang, submit ke produksi (sudah di A01 dan A03).

## Teks WA pengantar
Halo Kak, ini video cara membuat produk PreOrder: jadwal PO, estimasi ready, DP, kuota, sampai cara buka PO waktu harganya belum ada. Kalau ada yang belum jelas, langsung chat ya.
