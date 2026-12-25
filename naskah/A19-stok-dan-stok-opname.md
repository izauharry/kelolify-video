# A19 · Atur stok dan Stok Opname (serial tutorial admin)

- **Status:** naskah versi 1 (164 kalimat, 17 langkah) DISETUJUI pemilik 25 Des 2026 00.35 WIB. Suara Laras (11:07, lewat API langsung atas izin pemilik) DI-ACC 01.12 WIB. Kalimat 57 dan 61 dibetulkan sesudahnya (label Penyesuaian dan Edit Manual tertukar di naskah). Rekam layar 17 langkah selesai 01.40 WIB, cek SOP 0 GAGAL 02.12 WIB. Pratinjau DI-ACC 06.36 WIB. Render penuh selesai 12.13 WIB, cek hasil lolos.
- **Data:** `naskah/tutorial/A19-stok-dan-stok-opname.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Stok (`/admin/stok`), Akun › Stok Opname (scan dan Excel), riwayat dan pembatalan, Laporan Stok Opname.
- **Batas dengan episode lain:** A02 hanya mengenalkan menunya; A04 mengisi stok awal waktu membuat produk; label barcode, Pengaturan Print, dan Scan Packing dibahas di episode lain.
- **Tidak dibahas:** isi form Pembelian Stok dan Barang Keluar (hanya kapan dipakai), Stok Opname Shopee/TikTok, sesi scan yang lama tidak dipakai, SKU yang sama di beberapa varian, tombol Template Excel, Export PDF laporan.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b` (`AdminStock.tsx`, `AdminStockOpname.tsx`, `stockScan/*`, `StockOpnameLogCard.tsx`, `stock.ts`, `stockOpname.ts`,
`stockScanOpname.ts`, `stockOpnameReport.ts`) dan percobaan di contoh.kelolify.com (25 Des 2026).
- Bebas = masih bisa dipesan; dipesan = belum dikirim. Isian fisik di ketiga cara = total di gudang, termasuk yang dipesan. Stok bebas baru = fisik dikurangi dipesan.
- Tambah/Kurangi wajib catatan dan tidak boleh minus. Pembelian Stok mencatat uang keluar; Barang Keluar masuk Biaya Operasional.
- Nilai aset = stok × HPP (HPP kosong: harga jual), butuh izin `stok.nilai-aset`.
- Opname di halaman Stok tidak masuk riwayat, jadi tidak punya tombol batal. Scan dan import punya; ditolak bila hasilnya minus.
- Scan: 1 pindaian = 1 pcs; beberapa HP dijumlahkan; stok baru berubah sesudah Terapkan. "Belum discan" bawaan tidak disentuh.
- Kartu Stok: tombol Tambah, Kurangi, dan pembatalan opname tercatat `adjustment` = Penyesuaian; Edit Manual = stok diubah dari form Edit Produk.
- Excel: dicocokkan lewat SKU; kolom Stok Fisik kosong = Error dan tidak diubah; angka sama = Lewati.
- Selisih dinilai modal barang dan masuk Laba Rugi; pengisian stok pertama tidak memengaruhi laba.

Sudah dicoba di layar: tambah, kurangi, dua penolakannya, Kartu, opname di halaman Stok, scan dengan Undo dan SKU asing, Export, Import dengan Ubah/Lewati/Error,
pembatalan scan dan import. Dari kode saja: Kamera, Gabung & Scan dari HP kedua, izin.

## Alur angka contoh (Khimar Hanum)
| Tahap | Mocca | Navy | Black |
|---|---|---|---|
| Awal (Wulan memesan 3 Navy) | 10 | 7 bebas + 3 dipesan | 10 |
| Tambah 2, Kurangi 1 | 12 | 7 + 3 | 9 |
| Opname di halaman Stok (Navy fisik 9) | 12 | 6 + 3 | 9 |
| Scan (Black 8) | 12 | 6 + 3 | 8 |
| Excel (Mocca 11) | 11 | 6 + 3 | 8 |
| Batalkan Import | 12 | 6 + 3 | 8 |

## Bug aplikasi yang memengaruhi episode ini
Di HP 390 px, halaman Stok melebar jadi 444 px karena kolom pencarian tidak mau mengecil (`AdminStock.tsx` ±1108, `flex-1` tanpa `min-w-0`):
tombol Stok Opname terpotong dan tombol di popup Tambah/Kurangi keluar layar. Waktu merekam ditambal dengan CSS `main input{min-width:0}` bila belum diperbaiki.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Buat produk baru Khimar Hanum (merek Naura Daily, Ready Stock, modal 50.000, tiga warna, masing-masing 10 pcs, ber-SKU) dan pelanggan fiktif Wulan yang memesan 3 Navy.
- Semua tulisan hanya ke Khimar Hanum. Cakupan scan Per produk; file Excel hanya berisi tiga barisnya.
- "UJI A19 Coba Khimar" khusus percobaan, jangan muncul di video. Data "UJI" lain disamarkan.
- Rekam berurutan sesuai tabel angka; alurnya mengubah stok, jadi pengulangan perlu mengembalikan angka dulu.

## Teks WA pengantar
Halo Kak, ini video cara mengatur stok dan stok opname: baca angka bebas dan dipesan, cek riwayat stok, lalu mencocokkan isi rak lewat tiga cara. Setelah nonton, coba hitung satu rak dulu ya.
