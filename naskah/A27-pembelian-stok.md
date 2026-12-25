# A27 · Belanja stok dari supplier (serial tutorial admin)

- **Status:** naskah versi 1 (139 kalimat, 18 langkah, perkiraan ±10 menit) DISETUJUI pemilik 25 Des 2026 07.35 WIB. Suara Laras 9:24 DI-ACC pemilik 25 Des 17.27 WIB. Layar 18 langkah direkam 25 Des malam (Khimar Medina, pembelian f5c16aaa dan f9001549). Pratinjau 1 (9:35) dikirim 25 Des ±19.25 WIB, DI-OK 19.31 WIB. Render penuh selesai di PC 20.12 WIB, sama dengan pratinjau. Versi akhir DI-OK pemilik 25 Des 20.31 WIB. SELESAI.
- **Data:** `naskah/tutorial/A27-pembelian-stok.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Pembelian Stok (`/admin/purchases`): Beli Stok, Edit, Batalkan, Cetak Barcode, jalan cepat dari Stok, impor Excel, Laporan Pembelian Stok.
- **Batas dengan episode lain:** Biaya Produksi (uang untuk supplier PO) jadi episode sendiri. A19 = Tambah/Kurangi stok dan Stok Opname; A18 = Saldo Bank;
  A21 = pengaturan label dan printer; A22 = Retur Produksi dan Saldo Merek; A23 = Biaya Operasional dan Laba Rugi.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b` (`AdminPurchases.tsx`, `PurchaseForm.tsx`, `PurchaseDetailClient.tsx`, `PurchasePaymentPortions.tsx`,
`PurchaseBarcodeModal.tsx`, `purchases.ts`, `purchasePayments.ts`, `purchaseReport.ts`, `importExport.ts`, migrasi 8981, 10282, 10330, 10331).
Beli, edit, batalkan, dan Cetak Barcode dicoba di contoh.kelolify.com 25 Des 2026.
- Hanya barang ready stock, termasuk yang stoknya 0. Supplier dari Daftar Merek, boleh kosong. Sumber Dana wajib.
- Peringatan saldo minus tidak menghalangi simpan. Sumber dana campuran: 2 sampai 10, tidak boleh sama, totalnya harus pas.
- HPP = harga beli terakhir untuk seluruh stok varian (bukan rata-rata), hanya bila Perbarui HPP dicentang (bawaannya tercentang).
- Ongkir masuk Laba Rugi sebagai Ongkir Barang Masuk, tidak dibagi ke HPP. Belanja barang bukan biaya; jadi HPP waktu laku.
- Simpan: stok bertambah, kartu stok mencatat Pembelian, uang keluar di Saldo Bank per sumber dana.
- Edit menggeser stok dan uang sebesar selisihnya; ditolak bila stok yang tersisa tidak cukup. Bagian sumber dana harus dipaskan lagi.
- Batalkan: stok dan uang kembali, ditolak bila stok tidak cukup, tidak bisa diaktifkan lagi, HPP TIDAK kembali (terbukti di layar).
- Excel: satu baris satu pembelian; pratinjau dulu, baru Import Sekarang; file yang sama dua kali = belanja dobel. Tidak ada kolom ongkir atau sumber dana campuran.
- Laporan Pembelian Stok: Nilai Barang tanpa ongkir. Admin biasa hanya melihat pembelian yang dia catat; Super Admin melihat semua.

## Angka contoh
Khimar Medina (Naura Daily, ready stock, HPP Rp50.000, jual Rp75.000). Stok awal Mocca 2, Navy 1, Black 6.

| Kejadian | Hitungan | Hasil |
|---|---|---|
| Belanja 1 | 10 Mocca + 10 Navy × 52.000 = 1.040.000, ongkir 60.000 | 1.100.000 (Tunai 500.000, BCA 600.000); Mocca 12, Navy 11, HPP 52.000 |
| Edit | Navy 10 jadi 8, kembali 2 × 52.000 = 104.000 | 996.000 (BCA 496.000); Navy 9 |
| Belanja 2 | 5 Black × 45.000, HPP tidak diperbarui | 225.000 Tunai; Black 11, HPP tetap 50.000 |
| Batal belanja 2 | stok dan uang kembali | Black 6, Tunai +225.000 |
| Laporan | 18 pcs × 52.000 | Nilai Barang 936.000 |

## Sudah dicoba di toko contoh (25 Des 2026)
Semua cocok dengan naskah: beli dengan sumber dana campuran, edit, batalkan, Cetak Barcode, Cetak Tagihan (judul di kertasnya "Nota Pembelian Stok"), Lihat Bukti
Belanja (membuka tab baru), peringatan saldo minus, ikon keranjang di Stok, HPP tidak berubah bila centangnya dihilangkan, pembatalan ditolak
("stok "Black" tinggal 4 pcs (perlu 5 pcs)"), pratinjau impor Excel, izin Pembelian stok.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Produk Khimar Medina dibuat khusus episode ini. Urutannya sekali jalan: beli, edit, beli cepat, batalkan. Rekam ulang butuh produk baru.
- Ada empat pembelian percobaan berlabel Dibatalkan ("UJI A27 percobaan" 1 sampai 4) dan mungkin data utas lain: samarkan di daftar, Saldo Bank, dan laporan.
- Saldo Bank dan izin admin hanya dilihat, tidak ada yang disimpan. Impor Excel berhenti di pratinjau.
- Foto struk memakai gambar buatan tanpa nama toko atau orang asli.

## Teks WA pengantar
Halo Kak, ini video cara mencatat belanja stok dari supplier: barang masuk, uang keluar, dan modalnya langsung ikut tercatat. Ada juga cara membetulkan kalau barangnya kurang atau belanjanya batal. Setelah nonton, coba catat satu belanja terakhir ya.
