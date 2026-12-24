# A14 · Grup Pelanggan (serial tutorial admin)

- **Status:** naskah versi 1 (151 kalimat, 15 langkah, ±11,5 menit), DISETUJUI pemilik 24 Des 2026 17.51 WIB. Suara Laras lengkap (151 kalimat), DI-ACC pemilik 24 Des 2026 19.23 WIB. Kalimat 1–40 dari flow IP6VOSYE4zwLONUYVBhJ (akun lama), 41–151 dari flow 1GZgdCYXjZYqkHe6LFyn (akun baru). Rekaman selesai 24 Des. Pratinjau di-OK 24 Des 22.10 WIB. Render penuh selesai 25 Des 00.19 WIB, versi akhir DI-OK 25 Des 00.35 WIB.
- **Data:** `naskah/tutorial/A14-grup-pelanggan.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** seluruh halaman Akun › Grup Pelanggan (`/admin/reseller-groups`). Fungsi admin handler dan mengubah level satu pelanggan ada di A12; promo di A13.
- Kata "reseller" tidak diucapkan (SOP 5r); level contohnya Agen dan Distributor.

## Fakta yang dipegang naskah
Dari kode Kelolify `771d861` (`AdminResellerGroups.tsx`, `GroupBrandDiscountSection.tsx`, `DefaultHandlerCard.tsx`, `GroupHandlerRulesCard.tsx`,
`pricing.ts`, `resellerLevels.ts`, `mitra.ts`, `groupHandler.ts`, migrasi 0940, 3060, 3810, 3820, 4990, 5180, 5670, 6890, 7070, 7300, 10267) dan layar contoh.kelolify.com (24 Des 2026).
- Maksimal 15 grup. Grup baru lahir Nonaktif, diskon 0%. Isian nama dan diskon baru terbuka sesudah Aktif.
- Urutan diskon: Diskon per Merek, lalu diskon level di halaman produk, lalu diskon % grup. Tidak dijumlah. Produk Non Web tidak ikut Diskon per Merek.
- Naik level hanya ke nomor grup yang lebih besar; yang dihitung uang tagihan yang sudah dibayar dan order yang tagihannya ada pembayarannya. Syarat beberapa grup tercapai = masuk grup tertinggi.
- Terapkan Aturan Sekarang hanya menaikkan. Grup 1 tidak punya Auto Naik.
- Pendaftaran Mandiri: syarat kosong = gratis dan langsung aktif; diisi = level naik saat top-up disetujui di Saldo.
- Masa Aktif Keanggotaan: turun ke harga normal (bukan turun satu tingkat), peringatan 7 hari sebelumnya.
- Aturan handler per grup menang atas default toko; handler lama dan pilihan manual tidak berubah.
- Hapus Grup ditolak bila masih ada pelanggan, pengajuan yang menunggu, diskon khusus produk, promo, atau voucher.
- Label "Dibatalkan" ada di kode, tetapi tidak ada alur yang menghasilkannya, jadi tidak disebut.

## Temuan di aplikasi (repo Kelolify tidak diubah)
- Kartu Grup 1 bertulisan "Level dasar — semua pelanggan mulai di sini", padahal pendaftar biasa masuk sebagai Customer Umum tanpa level (harga normal). Tidak dikutip di video.
- Peringatan Masa Aktif menyebut periode "Sepanjang Masa", sedangkan pilihannya bernama "Sepanjang waktu".

## Rencana rekam (sesudah naskah dan suara disetujui)
- Tidak ada yang disimpan ke toko contoh: jawaban simpan (`admin_save_reseller_group`, `admin_create_reseller_group`, `admin_set_group_brand_discounts`, aturan handler,
  `recompute_all_reseller_levels`) ditiru di perekam. Terapkan Aturan Sekarang jangan pernah sampai ke server: level pelanggan contoh bisa naik massal.
- Grup 3 kosong dipakai untuk Distributor. Nama admin yang tampil hanya Dewi dan Siska; nama "UJI …" dan nomor HP di Pengajuan Mitra Terbaru diganti.
- Kotak konfirmasi bawaan peramban dibuat tiruannya (`reel-halaman.js`). Merek Naura Daily dari A04; cek dulu keberadaannya di toko contoh.

## Teks WA pengantar
Halo Kak, ini video cara mengatur Grup Pelanggan: harga tiap level, diskon per merek, naik level otomatis, sampai admin handler. Kalau baru mulai, isi nama dan diskon levelnya dulu ya.
