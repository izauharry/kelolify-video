# A23 · Catat biaya, baca laba toko (serial tutorial admin)

- **Status:** naskah versi 1 disetujui pemilik 25 Des 2026 07.25 WIB. Suara Laras (12:37) disetujui 25 Des 07.45 WIB. Sesudah itu dua kalimat dibuat ulang agar cocok dengan layar: "Butuh yang baru? Tulis namanya, lalu klik Tambah." (langkah kategori) dan "Pilih Sumber Dana BCA, lalu klik Tambah Biaya Rutin." (langkah Biaya Rutin). Layar direkam dari salinan aplikasi (`scripts/rekam/lokal/`), semua tulisan dijawab tiruan. Pratinjau disetujui 25 Des 11.42 WIB, render penuh selesai 17.45 WIB, versi akhir disetujui 18.10 WIB.
- **Perbaikan 2 Jan 2027** (pemilik setuju 18.02 WIB): kartu Tutup Buku di aplikasi berubah, jadi layar langkah 18 dan 19 direkam ulang, dan kalimat 152 jadi "klik bulannya, lalu klik Buka Kembali" (suara baru). Video 1,65 detik lebih panjang; kalimat lain dan kotak sorotnya tidak berubah. Semua 22 langkah direkam ulang dari aplikasi yang sama supaya kartu lama tidak lagi terlihat sekilas dan email, rekening, serta nomor HP contoh menjadi titik (`scripts/rekam/A23-samarkan.js`).
- **Data:** `naskah/tutorial/A23-laporan-dan-biaya.json` (22 langkah, 181 kalimat, ±12 menit). SOP: skill `buat-episode` §7b dan §9.
- **Topik:** Laporan dan Biaya Operasional, dari usulan urutan A17–A25.
- **Cakupan:** Akun › Biaya Operasional (`/admin/biaya` dan semua isinya) dan Akun › Laporan (`/admin/laporan`), dengan Laporan Laba Rugi sebagai inti.
- **Batas isi:** Catat Biaya Tunai dan mutasi rekening di A18, Laporan Stok Opname di A19, Laporan Penjualan Marketplace di A20.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b57` (`components/admin/biaya/*`, `components/admin/reports/*`, `lib/reports/plReport.ts`, `registry.ts`, `reportNav.ts`,
`expenses.ts`, `expenseBudget.ts`, `stockIssue*`, migrasi 7630, 3080, 5730) dan layar contoh.kelolify.com yang dibuka tanpa mengubah data (25 Des 2026).
- Sumber Dana wajib, saldonya ikut berkurang. Kategori berjenis Biasa, Ongkir Jual, Ongkir Masuk, Biaya Produksi; dua yang terakhir dihitung sebagai modal barang.
- Biaya Rutin: tanggal 1–28, dibuat lewat Buat Sekarang, saat halamannya dibuka, atau jadwal otomatis tanggal 1–3.
- Anggaran: kuning mulai 80%, merah kalau lewat, tidak pernah menghalangi simpan.
- Barang Keluar: tombol Proses lalu Ya, Keluarkan; stok berkurang, modalnya jadi biaya, saldo bank tidak dipotong. Dibatalkan lewat tab Riwayat.
- Penyusutan garis lurus = (harga beli − residu) ÷ masa bulan, masuk Laba Rugi sejak bulan pembelian (migrasi 7630).
- Prive dan Setoran Modal tidak memengaruhi laba. Prive tampil di Catatan Laba Rugi.
- Saldo Ekspedisi: Top Up bukan biaya; potongan paket Dikirim masuk Beban Ongkir Penjualan.
- Penjualan diakui saat pcs-nya lunas dan barangnya tersedia. Kartu Laba Rugi: Penjualan Bersih, Modal Barang Terjual, Laba Kotor, Biaya Operasional, Laba Bersih.
- Tutup Buku otomatis tanggal 1 pukul 00:05 WIB. Buka Kembali: hanya bulan tertutup terakhir, alasan wajib, sesudahnya ditutup manual.
- Laba Rugi, Penjualan vs Uang Masuk, Arus Kas, dan Neraca khusus Super Admin.

## Angka contoh (berurutan, sudah dihitung)
| Kejadian | Nominal | Total biaya bulan ini |
|---|---|---|
| Awal: gaji 2.500.000, iklan 600.000, ongkir kurir 380.000, internet 350.000, packing 200.000 | 4.030.000 | 4.030.000 |
| Catat listrik | 450.000 | 4.480.000 |
| Biaya rutin sewa toko | 1.000.000 | 5.480.000 |
| Iklan lagi (anggaran 1.000.000, terpakai 850.000, sisa 150.000) | 250.000 | 5.730.000 |
| Barang keluar 2 pcs × 90.000 | 180.000 | 5.910.000 |
| Penyusutan etalase 3.600.000 ÷ 36 (hanya di Laba Rugi) | 100.000 | 6.010.000 |

Laba Rugi: reseller 24.000.000 + kasir 1.600.000 + ongkir 400.000 = Penjualan Bersih 26.000.000; modal 15.600.000; Laba Kotor 10.400.000 (40%);
biaya 6.010.000; **Laba Bersih 4.390.000 (16,9%)**.
Uang masuk: penjualan dari tagihan 24.400.000 − cicilan bulan lain 1.200.000 − saldo pelanggan 900.000 − Kredit DP 800.000 = 21.500.000;
+ DP 1.500.000 + tagihan belum lunas 500.000 = 23.500.000. Selisih 900.000.
Khimar Salma: modal 60.000, dijual 55.000, 10 pcs, rugi 50.000.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Biaya dan laporan toko contoh TIDAK diubah: semua tulisan diblok dan dijawab tiruan (pola `A18-tiruan.cjs`), termasuk hasil RPC laporan, supaya angkanya persis
  tabel di atas. Laba Rugi toko contoh berisi produk "UJI …" dan modal kosong, jadi tidak bisa dipakai apa adanya.
- Halaman Biaya Rutin memanggil `admin_generate_recurring_expenses` begitu dibuka: wajib diblok. `window.confirm` dan jendela cetak PDF pakai tiruan `reel-halaman.js`.
- Tombol status dan label dilihat lagi di layar sebelum suara dibuat (pelajaran A19).
- Tidak memakai data demo utas lain (A16, A21, A22).

## Tidak dibahas
Laporan Biaya Produksi, Komisi Admin, Kinerja Merek, Poin, Voucher, Hadiah, Iklan, Direktori Mitra, Laporan Kasir, Laporan Ekspedisi, Tagihan DP, Uang Muka Pelanggan,
serta Tarik Saldo, Penyesuaian, dan Cocokkan di Saldo Ekspedisi.

## Teks WA pengantar
Halo Kak, ini video cara mencatat biaya toko dan membaca Laporan Laba Rugi: listrik, gaji, sewa, iklan, sampai ketahuan untung bersihnya. Setelah nonton, coba catat biaya bulan ini dulu ya.
