# A04 · Buat produk ready stock (serial tutorial admin)

- **Status:** naskah versi 3 DISETUJUI pemilik 24 Des 2026, 11.46 WIB (164 kalimat, 15 langkah). Suara Laras selesai (11:27, flow ElevenLabs 782SXZnG0OzxsRw3BwkH). Pemilik minta pekerjaan dilanjutkan dengan suara ini 24 Des 13.57 WIB. Rekaman layar selesai 24 Des (Tunik Alesha + merek Naura Daily tersimpan di toko contoh, jangan diubah); pratinjau 1 disetujui 24 Des 16.54 WIB, render penuh selesai di PC pemilik 24 Des (11:39, cek-hasil 0 GAGAL), versi akhir DI-OK pemilik 17.52 WIB. Sempat ditahan pemilik sampai Coming Soon tayang; form Ready Stok, hitungan harga, dan halaman tokonya dicek ulang 24 Des 13.55 WIB (Kelolify 542cb41): naskah dan suara tidak perlu berubah.
- **Data:** `naskah/tutorial/A04-buat-produk-ready-stock.json`. SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16.
- **Putusan pemilik 24 Des 2026:** Buat Produk dipecah dua: A04 ready stock, A05 PreOrder (utas terpisah). Pengaturan toko mundur ke A06.

- **Revisi pemilik 24 Des 2026, 11.31 WIB:** "apa sudah lengkap skenario diskon HPP harga jualnya dsb? buat variasinya". Versi 2 menambah semua cara
  mengisi variasi, harga jual, harga tambahan, diskon, dan HPP dengan contoh angka.
- **Revisi pemilik 24 Des 2026, 11.42 WIB:** "Tambahkan foto per variasi juga di bagian episode 4". Versi 3 punya langkah sendiri untuk foto tiap warna,
  dan hasilnya diperlihatkan di halaman toko.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin/products/new (layar HP, tidak ada yang disimpan) dan kode Kelolify
(`ProductForm.tsx`, `newProductVisibility.ts`).
- Enam tab: General, Variasi, Harga, Berat, Stok, Foto. Tipe produk tidak bisa diubah sesudah disimpan.
- Nama wajib. Brand wajib bila toko sudah punya merek; merek baru dibuat lewat "Buat brand". Kategori, Segmen, Deskripsi opsional.
- Paling banyak 3 grup variasi. Kombinasi tanpa centang tidak dibuat.
- "Ya, beda per varian" di Harga awalnya mencentang SEMUA grup: untuk harga per ukuran, hilangkan centang Warna (9 kombinasi jadi 3 harga).
- Diskon level kosong = diskon bawaan Grup Pelanggan (toko contoh: Reseller 10%, Agen 15%).
- Harga modal: Harga langsung, Diskon %, Diskon Rp. Bawaannya Diskon %. Tidak tampil ke pembeli.
- Angka contoh dibaca langsung dari form (24 Des 2026), level Reseller 10% dan Agen 15%. Di narasi disebut "level pertama/kedua" (SOP 5r).
  | Isian | Hasil |
  | --- | --- |
  | Harga 150.000 | mitra 135.000 / 127.500 |
  | XL 160.000 | mitra 144.000 / 136.000 |
  | XL 150.000 + tambahan 10.000 | umum 160.000, mitra 145.000 / 137.500 (tambahan ditempel setelah diskon) |
  | Diskon level pertama 20% / Rp 20.000 | 120.000 / 130.000 |
  | Diskon per varian: XL 160.000, level pertama 5% | 152.000 (M dan L kosong = ikut Pengaturan Diskon) |
  | Modal per varian: XL Diskon 25% | modal 120.000, margin 40.000 (25%) |
  | Modal langsung 100.000 | margin 50.000 (33%) |
  | Modal Diskon 30% / Rp 40.000 | modal 105.000, margin 45.000 / modal 110.000, margin 40.000 (XL 160.000: modal 120.000) |
- Margin dihitung dari harga umum. Diskon merek di Grup Pelanggan mengalahkan diskon produk.
- Centang "Harga tambahan" berlaku untuk semua varian; melepasnya membuat semua tambahan jadi 0.
- SKU dibuat otomatis saat disimpan. Semua stok kosong = produk masuk Arsip dan tampil sendiri begitu stok diisi.
- Gambar per opsi: satu foto per opsi, ikut masuk slider halaman produk sesudah foto produk; klik opsi melompatkan slider ke fotonya. Opsi tanpa
  foto boleh, slidernya tidak bergeser (`productGallery.ts`).
- Foto maksimal 10, foto pertama Cover, tanda penggaris = Panduan Ukuran. Draf disimpan di perangkat, fotonya tidak ikut.
- Sesudah disimpan muncul "Produk tersimpan pukul …" dan tombol Bagikan ke WhatsApp.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus video: Tunik Alesha, merek baru fiktif "Naura Daily", Mocca/Olive/Black × M/L/XL tanpa Black XL, harga 150.000 (XL 160.000),
  modal 100.000 (XL 108.000), berat 300 gram, stok Mocca M 10 pcs. Untuk data ini saja Simpan boleh diklik. Data lama tidak disentuh.
- Mengetik "Naura Daily" lalu Buat brand langsung menyimpan merek baru: lakukan sekali saja. Daftar merek memuat merek sungguhan dan "UJI …": samarkan.
- Centang Black XL dihilangkan di papan "Warna · Black". Buang draf lama sebelum merekam supaya kotak kuning tidak tampil di awal.
- Adegan Pulihkan Draf direkam terpisah (isi sebagian, muat ulang halaman), tidak disimpan. Bagikan ke WhatsApp hanya diperlihatkan, tidak dikirim.
- Urutan demo harga: tiap cara diisi, hasilnya disorot, lalu dikembalikan sebelum cara berikutnya. Yang disimpan: XL 160.000 tanpa tambahan,
  diskon kosong, modal beda per ukuran.
- Nama level Reseller dan Agen tampil di layar; narasi tidak menyebutnya.
- Beranda toko kini memuat rail Coming Soon paling atas selama ada PO yang belum dibuka (Gamis Nayra sampai 26 Des 10.00 WIB). Tunjukkan produk lewat tab
  Ready Stock atau langsung halaman produknya, supaya rekaman tidak bergantung pada rail itu.
- Butuh foto produk contoh: tiga warna, satu tabel ukuran.

## Tidak dibahas
Produk PreOrder (A05), Tambah Produk v2, Tambah Produk dari Link, Katalog Instagram, gudang, tab Shopee dan TikTok Shop.

## Teks WA pengantar
Halo Kak, ini video cara memasukkan barang ready stock ke toko: dari nama, warna, ukuran, harga, stok, sampai foto. Bisa diikuti sambil praktik langsung. Kalau ada yang belum jelas, langsung chat ya.
