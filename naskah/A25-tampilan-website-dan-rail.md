# A25 · Atur Tampilan Website dan Rail Custom Beranda (serial tutorial admin)

- **Status:** naskah versi 1 (154 kalimat, 20 langkah, perkiraan ±11 menit), DISETUJUI pemilik 25 Des 2026 07.25 WIB. Render penuh selesai di PC 25 Des 14.36 WIB (10:14, 146 MB, semua cek lolos).
- **Data:** `naskah/tutorial/A25-tampilan-website-dan-rail.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Pengaturan › Tampilan Website (empat kartu) dan Akun › Katalog › Rail Custom Beranda. Rail ditambahkan atas permintaan pemilik 25 Des 2026.
- **Batas dengan episode lain:** nama toko, logo, dan SEO ada di A11; membuat promo dan bundling di A13.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b` (`AdminAppearance.tsx`, `AdminHomeRails.tsx`, `HomeRailEditor.tsx`, `TargetPicker.tsx`, `PopupLinkPicker.tsx`, `HomeClient.tsx`,
`HomeBannerCarousel.tsx`, `ResellerCatalogClient.tsx`, `appearance.ts`, `homeRails.ts`) dan layar contoh.kelolify.com (25 Des 2026).
- Tiap kartu Tampilan Website punya tombol simpan sendiri. Delapan warna siap pakai; warna juga dipakai di halaman admin. Reset ke Bawaan langsung menyimpan.
- Banner: maksimal 8, rasio 5:2 (sisi lain terpotong), bergantian tiap 5 detik. Unggah hanya mengisi daftar; baru tampil sesudah Simpan Banner. Tanpa link = tidak bisa diklik.
- Kolom Awal Beranda bawaannya Pre-Order, berlaku juga di katalog mitra. Link yang membawa `?type=` tetap membuka kolomnya sendiri.
- Susunan Beranda: 9 baris bawaan + tiap rail. Strip Program Poin tidak bisa digeser, Rekomendasi selalu paling bawah, Coming Soon selalu paling atas.
- Rail: isi dari produk, kategori, atau merek (dihitung dari aturannya, jadi barang baru di kategori/merek ikut sendiri). PO yang sudah tutup dan produk nonaktif tidak ikut.
- "Urutan pilihan saya" hanya untuk Produk tertentu; untuk kategori/merek jadi seperti Terbaru. Jumlah di beranda 1–50, bawaan 10; halaman rail memuat semuanya.
- Dua saklar: centang di Susunan Beranda (halaman rail tetap bisa dibuka) dan Matikan (halaman rail ikut tertutup). Mengganti alamat memutus link lama.
- Setelan tampilan: di layar tertulis ±2 menit. Rail: cache beranda sampai 5 menit. Banner dan rail tidak dirender di katalog mitra.

## Tidak dibahas
Isi Logo Media Sosial & Marketplace, batas ukuran dan jenis berkas banner, arti `?type=`, dan rail Coming Soon.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Tidak ada yang disimpan ke toko contoh: A21–A24 direkam bersamaan di toko yang sama. Tulisan ke server dicegat (pola `A11-samarkan.js`), termasuk unggah
  banner dan `admin_upsert_home_rail`; pesan berhasil, daftar rail, status rail, halaman rail, dan beranda yang berubah dibuat dari jawaban tiruan di browser perekam.
- Rail contoh: Koleksi Lebaran, isi Gamis Zahira, Gamis Zahra, Tunik Kirana, Khimar Hanum (semuanya ready stock Naura Daily, dicek 25 Des 2026).
- Banner contoh dibuat sendiri: "Gamis" dan "Lebaran", 1500 × 600.
- Sembunyikan produk "UJI …", produk demo episode lain, UJI Brand, dan ajakan pasang aplikasi. Hapus hanya disorot.

## Teks WA pengantar
Halo Kak, ini video cara mengatur tampilan toko: ganti warna, pasang banner, mengatur urutan halaman depan, sampai membuat baris produk pilihan sendiri. Siapkan satu gambar banner dulu, lalu ikuti langkahnya ya.
