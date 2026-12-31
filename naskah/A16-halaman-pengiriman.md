# A16 · Kirim paket dari halaman Pengiriman (serial tutorial admin)

- **Revisi 29 Des 2026:** sebagian kalimat diganti untuk alur kirim baru, lihat `naskah/revisi-alur-kirim-baru.md`. JSON-nya yang berlaku.
- **Status:** naskah versi 2 disetujui pemilik 24 Des 2026 23.38 WIB. Versi 1 disetujui 23.11 WIB, lalu direvisi pemilik 23.28 WIB. Suara Laras 12:14 dikirim 24 Des 2026, DI-ACC pemilik 25 Des 2026 00.02 WIB. Layar 19 langkah direkam 25 Des 2026 (`scripts/rekam/A16-langkah.cjs`), pratinjau DI-OK pemilik 25 Des 06.36 WIB. Render penuh (12:25) selesai di PC 25 Des 09.18 WIB, versi akhir DI-OK pemilik 25 Des 10.47 WIB. SELESAI.
- **Data:** `naskah/tutorial/A16-halaman-pengiriman.json` (19 langkah, 169 kalimat, 12:14). SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda.
- **Pilihan pemilik 24 Des 2026 22.49 WIB:** topik episode 16 = halaman Pengiriman, naskah lengkap.
- **Revisi pemilik 24 Des 2026 23.28 WIB:** Siap Packing belum tentu dikirim (pelanggan minta tanggal tertentu atau menunggu barang lain ready),
  jadi paket dipilah dulu di Dikemas. Patokan yang dikirim = isi Siap Kirim. Sesudah dikemas dan alamatnya dicetak, baru ditandai dikirim
  (di aplikasi: Tandai Sedang Dikirim).
- **Revisi pemilik 24 Des 2026 23.32 WIB:** input resi dilakukan di halaman Sedang Dikirim, termasuk impor resi sekaligus.
- **Batas isi:** A08 berhenti saat paket masuk Pengiriman, A16 mulai dari situ. Bukti transfer dan ACC tetap di A09.

## Fakta yang dipegang naskah
Dicoba di layar 24 Des 2026 dengan pelanggan percobaan "UJI A16 Coba": Set Ongkir, Catat Pembayaran, Ganti Alamat, Revisi Isi, Scan Packing,
Gabungkan Kiriman, Tandai Siap Kirim, Tandai Sedang Dikirim (massal), Isi Resi, Ekspor Excel, Impor Resi. Dibaca dari layar atau kode, belum dijalankan: Tandai
Diterima, Kembalikan ke Siap Packing, Batalkan Pengiriman.
- Scan Packing, Cetak Label Alamat, dan Cetak Surat Jalan juga ada di Siap Kirim, jadi urutan revisi pemilik jalan tanpa mengubah aplikasi.
- Catatan pengiriman dari pelanggan tampil di Detail (kartu Catatan), tidak di kartu daftar Dikemas.
- Lima bagian: Dikemas, Siap Kirim, Sedang Dikirim, Terkirim, Tertinggal. Dikemas dibagi Ready Lengkap dan Belum Ready.
- Penagihan ongkir: Terbitkan Tagihan Ongkir, Dibayarkan Pembeli, Gratis / Tanpa Tagihan (biaya kurir tercatat di Laba Rugi).
- Kirim Tanpa Lunas: langsung Siap Packing, tagihan ongkirnya tetap terbuka.
- Ganti Alamat hanya sebelum dikirim. Naik: selisih ditagihkan, paket tetap boleh dikirim. Turun: kelebihan ke saldo.
- Revisi Isi: barang yang dikurangi kembali ke Keep, tambahan diambil dari pesanan pelanggan di Keep, ongkir tidak berubah sendiri.
- Scan Packing: lengkap, semua barang ada, dan ongkirnya beres = otomatis Siap Kirim (mig 7480, 7840).
- Gabungkan Kiriman: satu pelanggan, belum dikirim, tidak bisa dipisah lagi. Resi Sendiri dan Dibayarkan Pembeli tidak bisa digabung.
- Ekspor Excel hanya berisi paket yang belum punya resi dan mengikuti hasil pencarian. Impor Resi membuka lembar Isi Resi yang sudah terisi,
  lalu Simpan Resi, lalu tombol Kabari per paket. Saat merekam, cari dulu nama contohnya supaya file hanya memuat paket contoh.
- Batalkan Pengiriman: barang kembali ke Keep, tagihan ongkir belum dibayar ikut batal, yang sudah dibayar perlu Batalkan Pelunasan dulu.
- Paket Belum Diterima di Pusat Tindakan: dikirim 14 hari lebih.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Pelanggan baru khusus A16: **Salwa** dan **Intan**. Jangan memakai pelanggan episode lain.
- Salwa: satu paket 3 khimar (Dusty 2, Black 1), 600 gram, ongkir belum ditentukan. Ongkir Rp12.000, ganti alamat ke Yogyakarta jadi Rp18.000
  (selisih Rp6.000), Black dikurangi jadi sisa 2 pcs, scan 0 sampai 2, dikirim, diterima.
- Intan: dua paket Siap Packing ke alamat yang sama, ongkir Rp12.000 masing-masing, gabungannya di bawah 1 kg = Rp12.000,
  kelebihan Rp12.000 ke saldo. Catatan "kirim tanggal 28" diketik saat menggabungkan; paketnya tetap di Dikemas.
- Perlu satu-dua paket tambahan di Siap Kirim untuk kalimat tandai dikirim sekaligus dan Isi Resi.
- Data sudah dibuat: produk Khimar Nara cd5d3202, Salwa 08990000122433, Intan 08990000122432 (barang lunas di Keep, Request Kirim belum dibuat).
- Nominal ongkir mengikuti tarif di layar. Kalau berbeda saat data dibuat, naskah disesuaikan sebelum suara dibuat.
- Yang hanya sekali jalan: Catat Pembayaran Ongkir, Ganti Alamat, Revisi Isi, Gabungkan, Kirim Sekarang, Tandai Diterima.
- Cek ongkir paling banyak 5 kali. WhatsApp hanya sampai pesannya siap. Nama dan nomor lain disamarkan.

## Data yang dipakai saat direkam (25 Des 2026)
- Klik sekali pakai sudah dijalankan: Set Ongkir, Catat Pembayaran, Ganti Alamat (Salwa), Revisi Isi dan Gabungkan (Intan, paket baru 33886569), Tandai Siap Kirim, Scan Packing, Cetak, Tandai Dikirim, Impor Resi, Tandai Diterima (Salwa). Rekam ulang langkah itu butuh data baru.
- Hanya disorot, tidak diklik: Tandai Terkirim (2), Batalkan Pengiriman, Kembalikan ke Siap Packing, Retur Barang, Sudah Diambil.
- Tiruan di browser perekam: dialog konfirmasi, layar WhatsApp dan Excel, nomor HP dan nama paket uji lama. Data toko tidak diubah olehnya.

## Tidak dibahas
Membuat tagihan dan Request Kirim (A08), konfirmasi bukti (A09), daftar ekspedisi dan lokasi toko (usulan A17),
ukuran kertas dan barcode (usulan A19), proses retur (usulan A20).

## Teks WA pengantar
Halo Kak, ini video cara mengurus paket di halaman Pengiriman: isi ongkir, ganti alamat, cetak label, gabung paket, isi resi, sampai paketnya diterima. Kalau ada yang belum jelas, langsung chat ya.
