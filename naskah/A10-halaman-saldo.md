# A10 · Halaman Saldo (serial tutorial admin)

- **Status:** naskah disetujui pemilik 24 Des 2026 17.30 WIB (125 kalimat, 15 langkah). Suara Laras 8:27 di-ACC pemilik 17.50 WIB (flow `Ew6IZcj5aovuGG2r0qzr`). Kalimat 22, 24, 61, dan 99 disesuaikan sedikit supaya ucapannya jelas. Rekaman layar 15 langkah selesai 18.30 WIB. Pratinjau 1 (8:37) dikirim 19.50 WIB, disetujui 19.52 WIB. Render penuh di PC selesai 20.30 WIB (8:37, 1080×1920, 119 MB), versi akhir disetujui 20.31 WIB.
- **Data:** `naskah/tutorial/A10-halaman-saldo.json`. SOP: skill `buat-episode` §7b, §7c, dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda. Layar HP tegak 9:16.
- **Permintaan pemilik 24 Des 2026 17.22 WIB:** halaman Saldo jadi episode 10, urutannya mengikuti tab yang dikenalkan di A01; pengaturan website belakangan.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tanpa menyimpan apa pun), dicek ke kode Kelolify (`AdminSaldo.tsx`) dan
definisi fungsi di database (hanya dibaca).
- Tiga tab: Perlu Dicek, Saldo Pelanggan (terbuka lebih dulu), Riwayat Top-up. Saringan Pelanggan Saya / Semua Pelanggan.
- Pengajuan kembar = pelanggan dan nominal sama, jarak paling lama 30 menit. Tandanya hanya peringatan.
- Tanda Pendaftaran Mitra: disetujui = level naik bila memenuhi syarat; ditolak = pendaftarannya ikut ditolak.
- Setujui: saldo bertambah sebesar Nominal disetujui; bila diubah, nominal asli tersimpan dan notifikasi pelanggan menyebut keduanya.
  Uang di Saldo Bank = nominal ± kode unik, dicatat trigger `bank_on_topup`. Karena itu angka di tombol Setujui bisa beda sedikit.
- Tolak: alasan wajib, dikirim ke pelanggan. Pilihan: Dana belum masuk, Bukti tidak terbaca, Nominal tidak cocok.
- Top-up Saldo oleh admin: bukti wajib untuk rekening, boleh kosong untuk Tunai; langsung masuk tanpa Perlu Dicek.
  Di toko yang memakai Cek Transfer ada pilihan tambahan "Cara mencatat" (Tunggu cek otomatis / Langsung masuk saldo); tidak dibahas dan disembunyikan di rekaman.
- Penyesuaian: alasan dan rekening/Tunai wajib, alasannya terbaca pelanggan, ikut menambah catatan Saldo Bank, tidak bisa melebihi saldo.
  Koreksi tanpa uang berpindah dicocokkan di Saldo Bank.
- Bagikan ke WhatsApp: sisa saldo dan paling banyak lima transaksi terakhir, tanpa catatan admin.
- Potong Saldo ada di Catat Pembayaran › Metode; saldo tidak memotong tagihan sendiri.
- Izin `saldo.topup` dan `saldo.kelola` terpisah, diatur di Akun › Manajemen Admin › Perizinan Admin.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Pelanggan baru khusus video: Lina, Tari, Wati, Putri. Data lama dan data episode lain tidak disentuh.
- Lina: ajukan 500 ribu BCA, setujui, bayar tagihan 150 ribu pakai saldo (sisa 350), tarik 100 ribu (sisa 250).
- Tari: ajukan 300 ribu tunai tanpa bukti, disetujui 250 ribu, refund ongkir 15 ribu.
- Wati: dua pengajuan 200 ribu berjarak kurang dari 30 menit, satu disetujui, satu ditolak.
- Putri: top-up 300 ribu dicatat admin, sengaja dobel jadi 600 ribu, dikoreksi kembali 300 ribu.
- Contoh tagihan yang belum dibayar (langkah 10) memakai tagihan Tari; Pengembalian Dana (langkah 8) memakai saldo Wati yang barangnya dibatalkan. Barangnya: Tunik Kanaya, Rp150.000.
- Pendaftaran Mitra dan Perizinan Admin hanya diperlihatkan, tidak ada yang disimpan. Nama pada data uji disamarkan.

## Tidak dibahas
- Cara mencatat pembayaran tagihan selengkapnya = A09. Saldo Bank dan Rekonsiliasi hanya disebut.
- Mencari transfer dengan Cek Transfer Otomatis: tidak muncul di form toko contoh.

## Teks WA pengantar
Halo Kak, ini video cara mengurus saldo pelanggan: mengecek top-up, mencatat titipan, menarik saldo, sampai membetulkan salah catat. Kalau ada yang belum jelas, langsung chat ya.
