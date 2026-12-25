# A24 · Layani pembeli pakai Kasir di laptop (serial tutorial admin)

- **Status:** versi 1 (110 kalimat, 17 langkah) DISETUJUI pemilik 25 Des 2026 07.25 WIB. Suara Laras 7:50 dibuat lewat API akun lama (diizinkan pemilik khusus episode ini), di-ACC 07.45 WIB. Pratinjau disetujui 10.47 WIB, versi akhir (mendatar dan tegak, 8:00) disetujui 13.49 WIB.
- **Data:** `naskah/tutorial/A24-kasir-di-laptop.json`. SOP: skill `buat-episode` §7b dan §9.
- **Asal topik:** pemilik 25 Des 2026 minta lanjut ke episode berikutnya; topik Kasir diambil dari usulan urutan sesudah A16.
- **Cakupan:** Penjualan & Pembelian › Kasir (POS) (`/admin/kasir`) dan Riwayat Kasir (`/admin/kasir/riwayat`).
- **Bentuk:** laptop, dua versi seperti A06: mendatar 16:9 dan tegak 9:16, suara dan rekaman sama.
- **Batas isi:** label barcode, Pengaturan Print, Scan Packing di A21; Laporan Kasir di A23; Kasir Marketplace di A20; Saldo Bank dan hitung kas laci di A18; promo dan
  hadiah yang berlaku di Kasir di A13; izin lengkap di A15.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b57` (`AdminKasir.tsx`, `PosHistoryClient.tsx`, `src/lib/pos.ts`, `supabase/pos.ts`, `posReceipt.ts`, `adminPermissions.ts`, migrasi 1790 dan 1472)
dan dari layar contoh.kelolify.com 1120 × 640 yang dicoba tanpa menyimpan transaksi (25 Des 2026).
- Hanya layar ≥ 1024 px; di HP tampil tombol Lihat Riwayat Kasir. Hanya produk Ready Stock; SKU milik produk PO ditolak dengan pesan merah.
- Alat scan bekerja seperti keyboard: mengetik SKU lalu Enter di kolom scan. Kursor di kolom lain = hasil scan masuk ke kolom itu.
- Scan ulang menambah qty; qty dibatasi stok. Stok dipotong saat Bayar, bukan saat masuk daftar atau ditahan.
- Metode kosong sampai dipilih. Uang tunai kurang → Bayar belum bisa diklik ("Uang tunai kurang dari nominal."). Uang Pas mengisi sesuai total.
- Saldo hanya sesudah pelanggan dipilih dan harus cukup. Transfer/QRIS/E-Wallet memakai rekening aktif; Kasir tidak memeriksa mutasi.
- Pembayaran masuk Saldo Bank sendiri (tunai ke Tunai, lainnya ke rekening); pembatalan dicatat balik.
- Pelanggan ber-level: harga semua barang dihitung ulang. Harga nego tidak ikut berubah saat pelanggan diganti.
- Pelanggan dengan pesanan di akunnya: kotak kuning "Pelanggan ini punya pesanan di akunnya" + tombol Buka Keep & Buat Tagihan.
- Diskon baris (Rp atau %) dan Diskon (Rp) transaksi hanya memotong harga dasar, bukan harga tambahan varian.
- Tahan/Parkir disimpan di peramban laptop itu, maksimal 20. Sesudah Lanjutkan: diskon tetap, metode bayar dipilih lagi.
- Batalkan: stok kembali, porsi saldo kembali otomatis, uang tunai/transfer dikembalikan di luar aplikasi. Tabel riwayat memberi tanda Batal.
- Izin: Akses kasir (POS), Batalkan transaksi kasir, Ubah harga & diskon di Kasir. Tanpa izin terakhir kolom harga, diskon, dan Item Manual terkunci.

## Angka contoh
Tunik Salma 175.000, Pashmina Kaira 45.000, level Anisa diskon 10%, saldo Anisa 300.000.
| Transaksi | Isi | Total |
|---|---|---|
| 1. Pembeli Umum, tunai | 2 tunik + 1 pashmina | 395.000, diterima 400.000, kembali 5.000 |
| 2. Anisa, saldo | 1 tunik (157.500) + 2 pashmina (40.500) | 238.500, sisa saldo 61.500 |
| 3. Pembeli Umum, ditahan lalu Bayar Campuran | tunik diskon 10% 157.500 + pashmina nego 40.000 + paper bag 5.000 − 2.500 | 200.000 = tunai 100.000 + transfer 100.000 |
| 4. Pembeli Umum, Uang Pas (di sela transaksi 3), lalu dibatalkan | 1 pashmina | 45.000 |

Semua angka ini sudah dicoba di Kasir toko contoh dengan data di bawah (25 Des 2026, tombol Bayar diblok) dan cocok.

## Data demo (sudah dibuat, `scripts/rekam/A24-siapkan.cjs`)
- Tunik Salma b1a92754-…: Denim/Black × M/L, SKU TNKSA1–TNKSA4, stok 20. Pashmina Kaira 010128f8-…: Dusty/Sage, SKU PSHMN1–PSHMN2, stok 30.
- Anisa (Anisa Hijab, 08990000122541, level Reseller 10%, saldo 300.000). Citra (08990000122542): 1 Pashmina Kaira Sage di Keep, stok Sage jadi 29, batas keep 7 hari
  (sampai ±1 Jan 2027). Saat mencari "Citra" muncul juga "UJI T3 1206 TS Citra": sembunyikan.

## Rencana rekam (sesudah naskah disetujui)
- Data baru khusus A24: Tunik Salma, Pashmina Kaira, pelanggan Anisa (level 10%, saldo 300.000) dan Citra (satu pesanan di Keep). Semua angka di atas dicoba di form
  sungguhan sebelum suara dibuat.
- Yang benar-benar disimpan hanya empat transaksi di atas dan satu pembatalan. Bayar hanya bisa direkam sekali.
- Toko contoh tidak punya rekening QRIS dan E-Wallet aktif: daftar rekening memakai tiruan. Rekening toko contoh tidak diubah.
- Kasir di layar setinggi 640 px: kolom Catatan dan tombol Bayar di kanan menciut (temuan aplikasi); beri `flex-shrink: 0` di layar rekaman.
- Jendela cetak struk tidak ikut terpotret: pakai struk hasil `buildPosReceiptHtml` di halaman tiruan. Alat scan digambar atau dijelaskan lewat ketikan SKU.
- Riwayat berisi 3 transaksi lama toko contoh (#193, #253, #254): sembunyikan di layar rekaman.

## Tidak dibahas
Promo dan hadiah di Kasir, Laporan Kasir, komisi kasir, penomoran struk, Stasiun Cetak, stok per gudang.

## Teks WA pengantar
Halo Kak, ini video cara melayani pembeli yang datang ke toko pakai Kasir di laptop: scan barang, hitung kembalian, cetak struk, sampai membatalkan transaksi yang salah. Setelah nonton, coba satu transaksi kecil dulu ya.
