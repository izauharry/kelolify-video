# A36 · Uang Shopee, untungnya berapa? (serial tutorial admin)

- **Status:** naskah versi 1, menunggu persetujuan pemilik. Suara dan rekaman belum dibuat.
- **Data:** `naskah/tutorial/A36-uang-shopee.json` (28 langkah, 195 kalimat, perkiraan 15–16 menit). SOP: skill `buat-episode` §7b dan §9.
- **Asal:** pemilik 27 Des 2026: Shopee dibahas dalam dua rencana, admin harian (A20 baru) dan owner. Bagian owner dipilih dua video: A36 uang, A37 setelan dan produk.
- **Batas isi:** memproses pesanan, scan, Rekap Produk, dan menerima paket retur di A20 baru. Setelan toko, tab Marketplace di Edit Produk, dan arti logo di daftar Produk di A37.

## Fakta yang dipegang naskah
Dari kode Kelolify `5fd7ed8` (26 Des 2026): `components/admin/marketplace/*`, `lib/marketplace/{adsReport,feeAuto,withdrawAuto}.ts`, `lib/{marketplaceWallet,marketplaceReport,marketplaceReturn}.ts`, `lib/adminPermissions.ts`. Belum dilihat di layar; nama tombol dicek lagi di layar sebelum suara dibuat (pelajaran A19).
- Izin: Catat pesanan marketplace (`marketplace.catat`), Keuangan marketplace (`marketplace.keuangan`), Laporan penjualan & operasional (HPP, laba, ROAS impas), Kelola Saldo Bank / Kas (Tarik Dana). Memilih Rekening Tarik Dana butuh izin Hubungkan & atur sinkron marketplace juga.
- Biaya terisi sendiri sesudah dana dilepas. Umur Menunggu Biaya: 0–7, 8–14, lebih dari 14 hari. Angka laporan resmi atau otomatis tidak tertimpa angka manual.
- Gagal Kirim: Biaya Final Rp0 kalau belum final; angka resmi tetap dipakai. Pcs rusak tetap menjadi modal terjual, pcs layak kembali ke stok.
- Rekening Tarik Dana dipilih sekali; penarikan lama diputuskan lewat Catat Semua atau Lewati. Saldo Bank ikut naik.
- Catat Potongan masuk Laba Rugi. Samakan Saldo hanya mengubah Neraca dan terkunci selama ada Perlu dicek.
- Iklan: salinan tiap 6 jam, hanya Shopee. ROAS impas = 1,11 ÷ margin. Penjualan dari iklan bisa bertambah sampai 7 hari. Laba Rugi mencatat isi saldo iklan.
- Laba marketplace = penjualan bersih − biaya − PPh 22 − HPP − iklan & potongan saldo. Dasar Tanggal Dana Diterima sama dengan Laba Rugi; bulan yang sudah tutup buku bisa berbeda.
- Saran di luar aplikasi (ganti foto utama, target ROAS, jadwal cek) = usulan, bukan fitur.

## Angka contoh (saling nyambung)
| Bagian | Angka |
|---|---|
| Satu gamis | jual 200.000 − biaya 30.000 = dana 170.000; modal 110.000; sisa 60.000 (30%) |
| Menunggu Biaya | 12 pesanan × 170.000 = 2.040.000 |
| Saldo Toko Utama | dana 5.950.000 − iklan 1.110.000 = 4.840.000; tarik dana 3.000.000 → 1.840.000; potongan 25.000 → 1.815.000; samakan 15.000 → 1.800.000 |
| Iklan 7 hari | Gamis Aruna 200.000 → 1.000.000 (ROAS 5, untung 78.000); Khimar Naura 200.000 → 600.000 (ROAS 3, rugi 42.000); iklan modal kosong 100.000 → 400.000; total 500.000 → 2.000.000 (ROAS 4); impas 3,7 |
| Laporan | 10.000.000 − 1.500.000 − 5.500.000 − 1.135.000 = 1.865.000 |
| Toko Utama | 7.000.000 − 1.050.000 − 3.850.000 − 1.135.000 = 965.000 |
| Toko Cabang | 3.000.000 − 450.000 − 1.650.000 = 900.000 |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Layar asli Kelolify dengan data tiruan; semua tulisan ke server diblok. Nama: Toko Contoh Utama, Toko Contoh Cabang, Gamis Aruna, Khimar Naura (sama dengan A20 baru).
- Nomor pesanan, resi, dan rekening disamarkan sejak direkam (SOP 5ah).
- Ucapan baru yang perlu contoh suara: ROAS, PPN, PPh 22, HPP, refund.

## Tidak dibahas
Memasang iklan di aplikasi Shopee, pendaftaran Shopee Partner Center, dan TikTok Shop (halaman Iklan hanya untuk Shopee).

## Teks WA pengantar
Halo Kak, ini video cara mengecek uang Shopee di Kelolify: biaya, retur, saldo, tarik dana, iklan, sampai labanya. Setelah nonton, coba buka tab Laporan bulan ini dulu ya.
