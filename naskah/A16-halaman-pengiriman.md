# A16 · Kirim paket dari halaman Pengiriman (serial tutorial admin)

- **Status:** naskah draf 24 Des 2026, menunggu persetujuan pemilik. Suara, data contoh, dan rekaman belum dibuat.
- **Data:** `naskah/tutorial/A16-halaman-pengiriman.json` (17 langkah, 149 kalimat, perkiraan 11 menit). SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda.
- **Pilihan pemilik 24 Des 2026 22.49 WIB:** topik episode 16 = halaman Pengiriman, naskah lengkap 17 langkah.
- **Batas isi:** A08 berhenti saat paket masuk Pengiriman, A16 mulai dari situ. Bukti transfer dan ACC tetap di A09.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com (tanpa menyimpan apa pun): lima bagian Pengiriman, Filter, dua Detail Pengiriman,
Rekap Produk, Scan Packing. Dicek dari kode saja, belum dicoba di layar: Set Ongkir, Ganti Alamat, Revisi Isi, Gabungkan Kiriman,
Isi Resi, Ekspor/Impor Resi, pembatalan (`ShipmentDetailClient.tsx`, `OrderBoard.tsx`, `GantiAlamatSheet.tsx`, `GabungKirimanClient.tsx`).
- Lima bagian: Dikemas, Siap Kirim, Sedang Dikirim, Terkirim, Tertinggal. Dikemas dibagi Ready Lengkap dan Belum Ready.
- Penagihan ongkir: Terbitkan Tagihan Ongkir, Dibayarkan Pembeli, Gratis / Tanpa Tagihan (biaya kurir tercatat di Laba Rugi).
- Kirim Tanpa Lunas: langsung Siap Packing, tagihan ongkirnya tetap terbuka.
- Ganti Alamat hanya sebelum dikirim. Naik: selisih ditagihkan, paket tetap boleh dikirim. Turun: kelebihan ke saldo.
- Revisi Isi: barang yang dikurangi kembali ke Keep, tambahan diambil dari pesanan pelanggan di Keep, ongkir tidak berubah sendiri.
- Scan Packing: lengkap, semua barang ada, dan ongkirnya beres = otomatis Siap Kirim (mig 7480, 7840).
- Gabungkan Kiriman: satu pelanggan, belum dikirim, tidak bisa dipisah lagi. Resi Sendiri dan Dibayarkan Pembeli tidak bisa digabung.
- Ekspor Excel hanya berisi paket yang belum punya resi.
- Batalkan Pengiriman: barang kembali ke Keep, tagihan ongkir belum dibayar ikut batal, yang sudah dibayar perlu Batalkan Pelunasan dulu.
- Paket Belum Diterima di Pusat Tindakan: dikirim 14 hari lebih.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Pelanggan baru khusus A16: **Salwa** dan **Intan**. Jangan memakai pelanggan episode lain.
- Salwa: satu paket 3 khimar (Dusty 2, Black 1), 600 gram, ongkir belum ditentukan. Ongkir Rp12.000, ganti alamat jadi Rp15.000
  (selisih Rp3.000), Black dikurangi jadi sisa 2 pcs, scan 0 sampai 2, dikirim, diterima.
- Intan: dua paket Siap Packing ke alamat yang sama, ongkir Rp12.000 masing-masing, gabungannya di bawah 1 kg = Rp12.000,
  kelebihan Rp12.000 ke saldo.
- Nominal ongkir mengikuti tarif di layar. Kalau berbeda saat data dibuat, naskah disesuaikan sebelum suara dibuat.
- Yang hanya sekali jalan: Catat Pembayaran Ongkir, Ganti Alamat, Revisi Isi, Gabungkan, Kirim Sekarang, Tandai Diterima.
- Cek ongkir paling banyak 5 kali. WhatsApp hanya sampai pesannya siap. Nama dan nomor lain disamarkan.

## Tidak dibahas
Membuat tagihan dan Request Kirim (A08), konfirmasi bukti (A09), daftar ekspedisi dan lokasi toko (usulan A17),
ukuran kertas dan barcode (usulan A19), proses retur (usulan A20).

## Teks WA pengantar
Halo Kak, ini video cara mengurus paket di halaman Pengiriman: isi ongkir, ganti alamat, cetak label, gabung paket, isi resi, sampai paketnya diterima. Kalau ada yang belum jelas, langsung chat ya.
