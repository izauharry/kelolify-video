# A29 · Catat uang untuk supplier PO (serial tutorial admin)

- **Status:** naskah versi 1 (128 kalimat, 18 langkah, perkiraan ±10 menit) DISETUJUI pemilik 25 Des 2026 21.22 WIB. Suara Laras dibuat 25 Des malam (9:06), disetujui pemilik 21.59 WIB (kata "Ternyata" di awal kalimat 52 dipotong sesudahnya, sesuai SOP). Layar 18 langkah direkam 25 Des malam; pratinjau menyusul.
- **Data:** `naskah/tutorial/A29-biaya-produksi.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** kartu Biaya Produksi di PreOrder › Produksi, Invoice Supplier, Rincian Biaya, Bayar sekaligus, Laporan dan Setelan Biaya Produksi.
- **Batas dengan episode lain:** A07 = halaman PreOrder; A22 = Retur Produksi (asal Saldo Merek); A23 = Laba Rugi dan Biaya Operasional; A27 = belanja barang ready stock.

## Fakta yang dipegang naskah
Dari kode Kelolify `adedc82` (`ProductionDetailClient.tsx`, `ProductionCostEntryForms.tsx`, `ProductionSupplierInvoiceClient.tsx`, `SupplierInvoiceExtraCharges.tsx`,
`ProductionBulkPayModal.tsx`, `ProductionCostDetailClient.tsx`, `ProductionCostReportClient.tsx`, `AdminProductionCostSettings.tsx`). SUDAH dicoba di layar 25 Des 21.45 WIB, cocok; dicoba sebelum suara dibuat.
- Pembayaran dicatat di produknya. Menu Akun › Biaya Produksi hanya berisi Laporan, Saldo Merek, dan Setelan.
- Total Produksi = estimasi HPP × pcs, bisa diganti manual (pensil), kembali lewat Pakai Estimasi.
- Sudah Dibayarkan = DP 1 + DP 2 + DP 3 + Pelunasan. Ongkir di luar HPP.
- Saldo Merek kurang: Bayar Sebagian, atau Kombinasikan dengan sumber lain (2 sampai 10 sumber, tidak boleh sama).
- Catatan tidak bisa diedit, hanya dihapus (uang kembali ke sumber dana). Bukti bisa dilampirkan susulan.
- Ongkir ditagih supplier masuk Total Tagihan Supplier; ongkir ekspedisi dibayar langsung lewat kategori Ongkir.
- Bayar sekaligus: maks 50 produk, dicatat sebagai Pelunasan, saldo harus cukup, tanpa Saldo Merek dan tanpa kombinasi.
- Rincian Biaya belum menyentuh kas sampai dicatat ke Biaya Produksi.
- Laba Rugi: biaya produksi jadi modal waktu barang laku; Ongkir langsung masuk di tanggal bayar.
- Layar memakai tulisan "Invoice Supplier"; narasi menyebutnya tagihan supplier (kata "invoice" dihindari di serial ini).

## Angka contoh
| Produk | Hitungan | Hasil |
|---|---|---|
| Gamis Raisa (Mocca 12, Navy 8) | 20 × 90.000 | 1.800.000 |
| DP 1 | 600.000 BCA | kurang 1.200.000 |
| DP 2 | Saldo Merek 90.000 + BCA 410.000 | kurang 700.000 |
| Biaya tambahan | 2 × 10.000 + ongkir 80.000 | tagihan 1.900.000, dibayar 1.100.000, sisa 800.000 |
| Pelunasan, Ongkir | 720.000 + 80.000 BCA | lunas |
| Tunik Raisa, Rok Raisa | 10 × 70.000 + 8 × 65.000 | 700.000 + 520.000 = 1.220.000 |
| Khimar Raisa, 10 pcs, jual 60.000 | jahit 130.000 + kain 10 meter × 22.000 | 350.000, HPP 35.000, untung 25.000 per pcs |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Empat produk baru khusus episode ini, merek Naura Daily. Saldo Merek Naura Daily Rp90.000 (dari A22, dicek 25 Des) baru dipakai saat rekam.
- Data lama toko contoh tidak disentuh; laporan dan Saldo Bank disamarkan. Setelan toko dan izin admin hanya dilihat.
- Bukti transfer memakai gambar buatan tanpa nama bank atau orang asli.

## Teks WA pengantar
Halo Kak, ini video cara mencatat uang untuk supplier PO: dari DP pertama, ongkir, sampai lunas. Ada juga cara menghitung modal kalau barangnya dijahit sendiri. Setelah nonton, coba catat satu produk yang sedang diproduksi ya.
