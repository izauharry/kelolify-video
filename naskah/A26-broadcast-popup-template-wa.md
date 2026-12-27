# A26 · Broadcast, Popup Toko, dan Template WhatsApp (serial tutorial admin)

- **Status:** naskah versi 1 (172 kalimat, 19 langkah, ±11,5 menit), disetujui pemilik 25 Des 2026 07.25 WIB. Suara di-ACC 07.45 WIB (10:53). Pratinjau di-OK 11.41 WIB. Render penuh selesai di AlbizaynPC 18.28 WIB (11:04), semua cek lolos. Versi akhir di-OK pemilik 18.47 WIB.
- **Data:** `naskah/tutorial/A26-broadcast-popup-template-wa.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Broadcast & Popup (`/admin/broadcast`, `/admin/popups`) dan Akun › Template WhatsApp (`/admin/settings/whatsapp`).
  Topik diambil dari usulan urutan di A16; pemilik meminta "episode 26" tanpa menyebut topiknya.

## Fakta yang dipegang naskah
Dari kode Kelolify (`AdminBroadcast.tsx`, `broadcast.ts`, `AdminPopups.tsx`, `PopupEditor.tsx`, `PopupDisplay.tsx`, `popups.ts`, `AdminWaTemplates.tsx`,
`waTemplates.ts`, `notifRoute.ts`, `notificationPrefs.ts`, migrasi 1411, 5730, 5840, 8962) dan layar contoh.kelolify.com (25 Des 2026).
- Broadcast masuk ke lonceng notifikasi pelanggan aktif yang punya akun; pengiriman lewat WhatsApp sudah dicabut (migrasi 5840). Muncul di layar HP hanya bila pelanggan mengaktifkan notifikasi HP.
- Judul maksimal 80 huruf, isi 500. Link tujuan harus alamat di dalam toko, diawali "/". Broadcast terkirim tidak bisa ditarik.
- Jadwal diproses cron `mitrahub-broadcasts` (`41 2 * * *` = 09.41 WIB, dicek di database 25 Des 2026) dan setiap halaman Broadcast dibuka.
- Kirim Ulang hanya mengisi formulir. Tandai Penting menembus pelanggan yang mematikan Pengumuman.
- Popup baru tercentang Aktif sejak awal. Yang cocok dan paling atas tampil dulu. Tidak ada halaman keranjang di pilihan. Salinan popup lahir Nonaktif.
- Hitung Mundur hanya tampilan, tidak menutup PO.
- Template: satu Simpan untuk semua pesan; kurung siku yang wajib hilang atau salah ketik menahan Simpan. Cache template 10 menit di perangkat lain.

## Tidak dibahas
- **Per level**: memakai kolom lama `customer_level`. Di toko contoh, Agen lewat grup = 9 orang, Agen lewat level = 0. Naskah mengarahkan ke pilihan per grup.
- Isi tiap template satu per satu (±50 pesan); A26 mengajarkan cara mengubahnya dengan satu contoh.

## Temuan di aplikasi (repo Kelolify tidak diubah)
- Broadcast "Per level" selalu 0 untuk Reseller dan Agen di toko contoh, akar yang sama dengan tab Assignment (temuan A12/A15).
- Teks konfirmasi masih menulis "Notifikasi (dan WA bila aktif)", padahal broadcast WA sudah dicabut.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Tidak ada broadcast yang terkirim dan tidak ada popup yang tersimpan: semua tulisan ke server dicegat, jawabannya ditiru (pola `A11-samarkan.js`).
  `admin_dispatch_due_broadcasts` terpanggil sendiri saat halaman Broadcast dibuka, jadi wajib dicegat juga.
- Riwayat Broadcast, daftar popup, lonceng Bu Rina, dan popup di Beranda = data tiruan di browser perekam. Toko contoh dipakai bersamaan oleh utas A21–A25.
- Unggah gambar popup dicegat (langsung tersimpan ke penyimpanan toko). Tab WhatsApp tidak dibuka.
- Teks konfirmasi digambar dari dialog asli. Nama lain, nomor HP, dan pelanggan "UJI …" disamarkan dengan daftar putih.
- Gamis Nayra (`/product/gamis-nayra`) berstatus OPEN PO saat dicek; cek lagi tombol dan jadwal PO-nya sebelum rekam.
- 26 Des 2026 (permintaan pemilik, SOP 5ah): 4 nomor WA pelanggan, email admin di halaman Akun, dan resi contoh JNE di pratinjau Template WhatsApp disamarkan dengan titik
  di potret rekaman (`samarkan-data.py`), langkah 1, 2, 16, 17, 18. Suara dan waktunya tidak berubah. Rekam ulang: nomornya sudah tersamar di `A26-tiruan.cjs`, email dan resi tetap lewat alat itu.

## Teks WA pengantar
Halo Kak, ini video cara kirim kabar ke pelanggan lewat Broadcast, Popup Toko, dan mengubah isi pesan WhatsApp di Kelolify. Mau coba cepat? Mulai dari Broadcast dulu ya.
