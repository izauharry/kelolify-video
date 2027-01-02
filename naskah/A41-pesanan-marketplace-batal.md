# A41 · Pesanan batal? Jangan sampai terkirim (serial tutorial admin)

- **Status:** naskah disetujui pemilik 2 Jan 2027 13.56 WIB. Suara Laras 56 kalimat sudah dibuat (4:01, flow ElevenLabs Vz94ClZwn1wCWSGiy4rH, jangan dibuat ulang), disetujui 14.44 WIB. Layar 9 langkah sudah direkam dari salinan aplikasi dengan data karangan (`A41-langkah.cjs`, `A41-rapi.sh`); pratinjau (4:12) disetujui 16.10 WIB, render penuh selesai di PC pemilik 16.24 WIB (sha256 mp4 0f9100bc…), semua cek lolos.
- **Data:** `naskah/tutorial/A41-pesanan-marketplace-batal.json` (9 langkah, 56 kalimat, perkiraan 4 menit). SOP: skill `buat-episode` §7b dan §9. Sapaan Anda.
- **Halaman bertombol Tutorial (dari pemilik):** Pesanan Marketplace (Shopee dan TikTok Shop) dan Retur.

## Hasil cek video lama
- **A20 (Urus pesanan Shopee tiap hari): biarkan.** Membahas pembatalan di langkah 15 dan 16 dan paket gagal kirim di langkah 18, semuanya masih sesuai kode 2 Jan 2027. Lembar Jawab Pembatalan dan kartu retur tidak berubah sejak commit acuannya (5fd7ed8). Notifikasi dan cek status langsung belum disebut; itu isi A41.
- **A21 (Cetak label barang dan Scan Packing): biarkan.** Tidak menyebut pesanan Shopee, TikTok Shop, atau pesanan batal. Scan Packing di sana untuk pesanan website.

## Fakta yang dipegang naskah
Dibaca dari kode Kelolify `main` db8032a (PR 2587 dan 2589), lalu dilihat di layar salinan aplikasi dengan `scripts/rekam/A41-tiruan.cjs` sebelum suara dibuat. Hanya tulisan TikTok Shop dan tombol Selesai Dikemas › Catat Manual yang belum dilihat.
- Yang diganti sesudah melihat layar: kalimat 8 (Notifikasi HP (Push) ada di halaman Notifikasi, tab Pengaturan) dan kalimat 10 (di Pesanan Marketplace tidak ada tombol Scan Kemas, hanya kolom scan; tombol itu di Rekap Produk).
- Judul notifikasi: `marketplace_cancel_alert_text` di migrasi 10511. Terkirim hanya untuk pesanan yang sudah diatur atau dikemas.
- Ditolak lalu status Shopee kembali jalan = notifikasi "Tidak jadi batal, paket boleh dikirim" (`marketplace_cancel_alert_kind`, jenis `lanjut`).
- Peringatan panel kemas: `shopeePackUi.ts` (`packBanner`), `packTtUi.ts`. Cek langsung saat dibuka dan saat Selesai Dikemas: `packLive.ts`. Marketplace tidak menjawab 5 detik = kemas tetap bisa, dengan catatan kuning.
- Selama jawaban langsung mendahului data Kelolify, bagian Pengiriman (dan tombol Jawab Pembatalan) disembunyikan sampai datanya menyusul. Di video datanya sudah masuk, karena notifikasinya sudah datang.
- Jawab Pembatalan: `cancelAnswerUi.ts`. Stok kembali otomatis hanya bila belum dikemas. TikTok Shop wajib memilih alasan menolak.
- Atur Pengiriman dan Cetak Resi melewati pesanan batal: `splitCancelled` di `marketplaceShipCore.ts`.
- Notifikasi gagal kirim membuka `/admin/marketplace/retur?cari=<nomor>`. Tombol simpannya "Simpan Gagal Kirim" (`ReturnPanel.tsx`). Pengingat 14 hari sekali per pesanan.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Toko contoh tidak tersambung ke marketplace: rekam dari salinan aplikasi terbaru dengan data tiruan A20 (`scripts/rekam/A20h-tiruan.cjs`), semua tulisan ke server dicegat.
- Tambahan tiruan: `/api/admin/marketplace/orders/status` dan daftar notifikasi lonceng sudah ada di `A41-tiruan.cjs`; yang belum: layar kunci HP berisi notifikasi (mockup tanpa merek ponsel, SOP 5q).
- Maya: 1 Gamis Aruna Navy L, sudah diatur, resi dicetak, belum dikemas, minta batal. Dewi: 1 Gamis Aruna Navy L, batal sesudah diambil kurir. Langkah 4 dan 5 memakai keadaan awal Maya yang sama.
- Nama toko: Toko Contoh Utama. Nomor pesanan karangan, resi disamarkan (SOP 5ah).

## Tidak dibahas
Pembatalan sebagian barang, paket TikTok Shop yang tidak akan kembali, sisi uang retur (A36), dan mengatur pengiriman dari awal (A20).
