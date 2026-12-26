# A30 · Patokan admin urus supplier (serial tutorial admin)

- **Status:** naskah versi 3 (189 kalimat, 21 langkah, 12:59), DISETUJUI pemilik 25 Des 2026 23.04 WIB. Versi 1 disetujui pemilik 25 Des 2026 22.24 WIB dengan tambahan (dua arti setor, dua mode Biaya Produksi, Cetak Barcode); 22.35 WIB ditambah tambahan stok, pembagiannya, dan riwayatnya. Alur dicoba di toko contoh 26 Des 2026 00.20 WIB: cocok, empat penyesuaian kecil (jadi 189 kalimat; lihat Hasil uji alur). Suara versi 2, pratinjau, dan versi penuh (13:11, 1080×1920, 60 fps) DISETUJUI pemilik 26 Des 2026. SELESAI.
- **Data:** `naskah/tutorial/A30-urus-supplier.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Penonton:** admin yang mengurus supplier. Permintaan pemilik 25 Des 2026: patokan belum disetor, belum ready, datang sebagian, catat DP dan riwayatnya, ditambah Pusat Tindakan untuk barang yang lewat estimasi.
- **Batas dengan episode lain:** A07 = cara kerja halaman PreOrder; A29 = Biaya Produksi lengkap (Saldo Merek, tagihan supplier, ongkir, HPP). Di sini hanya di mana mengeceknya dan apa yang langsung dicatat.

## Patokan
| Keadaan | Lihat di | Lalu |
|---|---|---|
| Sudah tutup, belum disetor | PreOrder › Closed PO | Salin & Kirim WA, lalu Submit ke Produksi |
| Kelupaan submit | Pusat Tindakan › PO Menunggu Produksi | Submit ke Produksi di Detail PO |
| Sudah disetor, belum lengkap | Produksi › Dalam Produksi | Isi Estimasi Ready |
| Datang sebagian | Produksi › Belum Ready, Pusat Tindakan › Ready Sebagian | Tagih sisanya |
| Lewat estimasi | Pusat Tindakan › PO Lewat Estimasi Ready | Tanya supplier, Ubah Estimasi Ready |
| Brand, dijahit di konveksi | Detail Produksi › Barcode › Cetak Semua | Titip label ke konveksi |
| Barang datang, mau dibagi | Detail Produksi › Barcode › Hanya yang Sudah Ready | Tempel per variasi, sortir per admin, bagi per pelanggan |
| Pesan lebih untuk stok toko | Detail Produksi › Tambahan stok › Atur (atau jendela Submit ke Produksi di Detail PO) | Kirim ulang rekap ke supplier |
| Tambahan stok datang | Detail Produksi › Tandai Ready | Isi semua yang datang; pelanggan dulu, sisanya ke Ready Stok |
| Riwayat tambahan stok | Atur › Riwayat, kartu Sisa PO › Riwayat, Stok › Kartu | Cek siapa menambah dan ke mana masuknya |
| DP dan riwayatnya | Detail Produksi › Biaya Produksi, Laporan Biaya Produksi | Catat di DP 1, DP 2, Pelunasan |
| Kapan barang datang | Detail Produksi › Riwayat › Produksi & barang | Cocokkan dengan surat jalan |
| Lengkap, belum lunas | Produksi › Ready, saringan Belum Lunas | Catat Pelunasan |

## Fakta yang dipegang naskah
Dari kode Kelolify `04e85f1` dan dilihat (tanpa mengubah data) di toko contoh 25 Des 2026.
- Admin Handler diatur di detail merek dan harus disimpan; merek yang sudah dipegang hanya bisa dipindahkan Super Admin (`AdminBrandDetail.tsx`).
- Merek Saya muncul bila admin memegang minimal satu merek (`BrandScope.tsx`). Saklar Orderan Saya ada di dalam kartu Pusat Tindakan.
- Closed PO: urutan bawaan Tutup PO terlama; kartu menulis "N pcs belum disubmit" bila baru sebagian (`ClosedPOPanel.tsx`).
- PO Menunggu Produksi memuat dua keadaan: Lewat jadwal tutup (masih Open PO) dan sudah tutup tapi belum submit.
- Barang yang datang sebagian tampil di Dalam Produksi DAN Belum Ready. Jangan ditulis "pindah".
- Batas estimasi: Awal = tanggal 10, Tengah = 20, Akhir = hari terakhir bulan itu. Produk tanpa estimasi tidak muncul di PO Lewat Estimasi Ready.
- PO Lewat Estimasi Ready juga memuat produk yang sudah datang sebagian. Ubah Estimasi Ready butuh izin kelola produk.
- Salin & Kirim WA di Detail Produksi mencantumkan "Tiba x/y pcs". WhatsApp terbuka tanpa nomor, kontaknya dipilih sendiri.
- Riwayat mencatat pcs per varian, jam, dan nama admin. Catatan kedatangan TIDAK tampil di Riwayat, jadi tidak dijanjikan.
- Setor ada dua (pemilik): online shop order ke supplier, brand order ke konveksi. Narasi memakai kata "supplier" untuk keduanya.
- Biaya Produksi: Belanja Supplier (DP 1/2/3, Pelunasan) dan Produksi Sendiri (Bahan Baku, Aksesoris, Produksi, Lain-lain, Ongkir). Pindah pilihan berlaku untuk satu produk; catatan lama tidak dihapus (`COST_MODE_META`, `ProductionDetailClient.tsx`).
- Barcode di Detail Produksi: Cetak Semua, Hanya yang Sudah Ready, Hanya yang Belum Ready; satu label per pcs pesanan, urut varian lalu nama pemesan; berisi varian, nama pemesan, dan nama admin handler pelanggan bila ada. Varian tanpa SKU dilewati (`ProductionBarcodeModal.tsx`, `barcodeLabel.ts`).
- Barcode massal di daftar Produksi tidak punya pilihan sudah/belum ready (`BulkBarcodeModal.tsx`).
- Serah terima dengan A31 dan A32: gudang menempel dan menyortir per nama admin, admin pembeli membagi per nama pelanggan.
- Biaya Produksi dan laporannya butuh izin Biaya produksi & HPP. Laporan tidak menampilkan produk yang sudah ready dan lunas.
- Tambahan stok (dicoba di layar 25 Des 2026): diatur per varian lewat Atur › Simpan Tambahan, atau dengan menaikkan jumlah di jendela Submit ke Produksi di Detail PO. Submit massal dari daftar Closed PO tidak punya isian jumlah. Ikut Pesan ke Supplier, rekap WA/PDF, dan taksiran biaya; tidak membuat tagihan. Pesanan baru di varian itu memakai jatahnya dulu (`poStockExtraScreen.ts`, `PoStockExtraSection.tsx`).
- Pembagian saat Tandai Ready: per varian, pesanan pelanggan dipenuhi dulu menurut waktu pesan (`readyAllocation.ts`), kelebihannya ke Ready Stok bila saklar "Sisa PO Otomatis Jadi Ready Stok" menyala (bawaan). Kalau mati atau gagal pindah, menunggu di kartu Sisa PO (Pindahkan / Pindahkan Otomatis).
- Kiriman di atas pesanan + tambahan tetap diterima, masuk stok, dan ikut dihitung di Pesan ke Supplier.
- Riwayat tambahan: Atur › Riwayat menulis varian, sebelum → sesudah, tanggal, nama admin. Kalau tambahan sudah datang semua, tombol Atur hilang dan riwayatnya tampil di baris Tambahan stok. Kartu Stok menulis "Masuk dari Sisa PO" (`stockMovementLabel`).
- "Barang datang" di tab Riwayat hanya menghitung pcs pesanan pelanggan. Tambahan stok yang datang tertulis di kartu Sisa PO.
- Laporan Biaya Produksi hanya memuat produk yang sudah punya catatan pembayaran.

## Hasil uji alur (26 Des 2026)
- Outer Aluna: tulisan "lima hari" dibuang, karena tanggal tutup tidak bisa dimundurkan.
- Laporan: ditambah kalimat bahwa yang muncul cuma produk yang pembayarannya sudah pernah dicatat.
- Riwayat: ditambah kalimat bahwa yang dihitung cuma pesanan pelanggan.
- Ready Stok: ditambah kalimat bahwa stoknya masuk produk bernama sama dengan tulisan Ready di belakangnya.

## Angka contoh
| Produk (merek Aluna Daily) | Keadaan | Angka |
|---|---|---|
| Gamis Aluna | Closed PO, lalu disubmit | 20 pcs |
| Gamis Aluna Hitam L | pesanan 8 + tambahan 5 = 13 | datang 10: 8 pelanggan, 2 Ready Stok, 3 tambahan ditunggu |
| Outer Aluna | sudah tutup, belum disubmit | 8 pcs |
| Tunik Aluna | Dalam Produksi, catat DP 1 | 12 × 70.000 = 840.000, DP 300.000, kurang 540.000 |
| Rok Aluna | datang sebagian | 6 dari 10 pcs, kurang 4 |
| Khimar Aluna | estimasi Awal Desember 2026, belum datang | 15 pcs |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Rekam Gamis Aluna urut: submit 20, Atur +5, cetak 20 label, lalu Tandai Ready 10. Saklar Sisa PO Otomatis hanya dilihat, tidak diubah.
- Merek, lima produk, dan pelanggan contoh dibuat baru. Data A07 (Safira, Nabila) dan A29 (seri Raisa, Naura Daily) tidak dipakai.
- Data demo sudah dibuat di toko contoh lewat `scripts/rekam/A30-siapkan.cjs`. Data lain di Pusat Tindakan disamarkan.
- WhatsApp hanya diperlihatkan sampai isi pesan, tidak dikirim. Alur dicoba dulu di layar sebelum suara dibuat, termasuk Admin Handler, submit, dan Ubah Estimasi Ready.

- Pelanggan contoh diberi admin handler supaya nama admin tercetak. Jendela cetak ditiru; Pengaturan Print dan Setelan Biaya Produksi tidak disimpan.

## Tidak dibahas
- Barang gagal produksi, batal submit, dan memindahkan barang ready antar pelanggan (A07).
- Pelunasan massal, Saldo Merek, ongkir, HPP, setelan biaya (A29). Retur ke supplier (A22).

## Teks WA pengantar
Halo Kak, ini video untuk admin yang mengurus supplier: cek PO yang belum disetor, barang yang telat atau baru datang sebagian, label nama pelanggan untuk membagi barang, sampai catatan DP-nya. Setelah nonton, coba buka Closed PO dan lihat ada yang tertinggal atau tidak ya.
