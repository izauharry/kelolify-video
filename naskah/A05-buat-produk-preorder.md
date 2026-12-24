# A05 · Buat produk PreOrder (serial tutorial admin)

- **Status:** naskah versi 4 disetujui pemilik 24 Des 2026 (173 kalimat, 17 langkah). Suara Laras di-ACC 24 Des 2026 14.49 WIB. Kalimat 173 direkam ulang sesudahnya karena video berikutnya jadi buat produk lewat laptop (A06). Rekaman layar selesai 24 Des 2026; render penuh menunggu pratinjau di-OK.
- **Data:** `naskah/tutorial/A05-buat-produk-preorder.json`. Lanjutan A04 (produk ready stock, form lengkap); yang sama cukup disebut singkat.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16. SOP: skill `buat-episode` §7b dan §9.
- **Susunan (putusan pemilik 24 Des 2026):** A04 ready stock, A05 PreOrder, A06 buat produk lewat laptop (diubah pemilik 24 Des 2026 sore), pengaturan toko mundur ke A07.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tidak ada yang disimpan) dan kode Kelolify (`ProductForm.tsx`,
`QuickProductForm.tsx`, `productList.ts`, `poQuota.ts`, `pricing.ts`, `productShare.ts`, migrasi 5340).
- Tab form: General, Variasi, Harga, Berat, Stok, Foto. Tipe Produk tidak bisa diubah setelah disimpan.
- **Coming Soon** (Kelolify PR #2497, tayang 24 Des 2026; dilihat di toko contoh, produk Gamis Nayra). Buka PO + Jam buka (WIB): kosong = langsung buka; tanggal tanpa jam = 00.00 WIB;
  waktu mendatang = "Tampil sebagai Coming Soon", terbuka sendiri tepat waktunya. Rail Coming Soon paling atas di beranda dengan hitung mundur; halaman produk bisa dibuka, tombolnya "PO Belum Dibuka".
  Pesan Bagikan ke WhatsApp: judul Coming Soon, "PO dibuka …", tutup, estimasi, diskon, link. Mengosongkan Buka PO di Edit membuat PO langsung buka (`ProductForm.tsx`, `po_open_at` jadi null).
- Sejak Kelolify PR #2498 harga perkiraan tampil selama Coming Soon (tanpa harga: "Harga menyusul.").
- Tutup PO wajib, harus sesudah Buka PO. PO ditutup otomatis bila tanggalnya sudah lewat (sehari sesudahnya, waktu WIB).
- DP: Nominal / Pcs atau % dari harga /pcs. Tagihan DP dibuat untuk tiap pemesan saat PO ditutup.
- Stok PO Terbatas: kuota berlaku per varian, sisanya dihitung dari pesanan. Angka kuota tidak berkurang sendiri. Sisa kuota tampil di halaman produk.
- Tombol Bagikan ke WhatsApp muncul setelah produk tersimpan. Pesannya: nama, tanggal tutup, estimasi ready, diskon level, link. Tanpa harga.
- Buat Produk Cepat: satu halaman, khusus PO, tanpa harga jual, berat, dan kuota. Harga diisi lewat Edit; pesanan harga menyusul ikut terisi.
- Buka PO Lagi hanya untuk Closed PO (tab Arsip), tanggal barunya harus sesudah hari ini, dan ditolak bila ada DP yang sudah dibayar.
- DP persen dihitung dari harga yang dibayar pelanggan (`dp.ts`: jumlah × `unit_price` × persen); barang harga menyusul dihitung 0. Rp52.650 = 30% × Rp175.500 (hitungan rumus).
- **Harga menyusul untuk banyak PO** (permintaan pemilik 24 Des 2026): Closed PO hanya menampilkan produk yang ada pesanannya (`data.ts` `totalPcs > 0`, `get_closed_po_summary`).
  Submit ke Produksi massal: centang produk, tombol "Submit N Produk". Tab Produksi punya saringan "Harga Jual Belum Diisi" (dilihat di toko contoh).
  Detail Produksi, Atur Harga: hanya varian dengan pesanan (`qtyActive > 0`), kolom Harga dasar dan Tambahan; pesanan yang belum berharga ikut terisi dengan diskon level (`backfillUnitPrice.ts`).

### Skenario harga (dibaca dari form, contoh Olive/Mocca × M/L/XL = 6 varian; level 1 = diskon bawaan 10%, level 2 = 15%)
| Skenario | Isi | Hasil di form |
|---|---|---|
| Harga sama, diskon kosong | 195.000 | 175.500 / 165.750 |
| Diskon persen produk | 12% dan 18% | 171.600 / 159.900 |
| Diskon nominal produk | 20.000 dan 30.000 | 175.000 / 165.000 |
| Harga beda per ukuran | centang Ukuran saja, 3 isian; XL 210.000 | 189.000 / 178.500 |
| Diskon khusus varian | XL level 1 = 5% | 199.500 (level 2 tetap 178.500) |
| Harga tambahan | 195.000 + 15.000 | umum 210.000, level 190.500 / 180.750 |
| Modal langsung | 120.000 | margin 75.000 (38%) |
| Modal Diskon % | 40% dari 195.000 | modal 117.000, margin 40% |
| Modal Diskon Rp | 70.000 dari 195.000 | modal 125.000, margin 36% |
| Modal potongan + harga tambahan | 40% atau 70.000, tambahan 15.000 | modal 132.000 atau 140.000 (tambahan ikut) |
| Modal beda per ukuran | M/L 120.000, XL 130.000 | margin 38% semua |
- Penentu harga jual dan penentu modal dicentang terpisah; awalnya semua grup tercentang, jadi yang tidak berpengaruh dilepas.
- Diskon merek dari Grup Pelanggan mengalahkan diskon produk. Berat dan Kuota PO juga bisa sama semua atau beda per varian.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Buat dua produk baru khusus video di toko contoh (pola SOP §7c): "Gamis Nadira" (merek "Naura Daily" dari A04) Rp195.000, DP Rp50.000/pcs, Olive/Mocca, M/L/XL (XL Rp210.000, modal 120.000/120.000/130.000), kuota 20 (XL 10); dan
  "Tunik Salwa" lewat Buat Produk Cepat, harganya diisi belakangan. Data lama tidak disentuh.
- Sebelum merekam pesanan masuk/harga menyusul: kalimat "pesanan yang sudah masuk ikut" diperlihatkan di Atur Harga (lihat butir berikut).
- Langkah Atur Harga butuh PO contoh milik video ini yang sudah ditutup dan ada pesanannya: Tunik Salwa dan satu produk cepat lain, masing-masing satu pesanan pelanggan demo, plus satu produk tanpa pesanan. Data UJI tidak disubmit.
- Gamis Nadira disimpan dengan Buka PO besok 10.00 supaya tampil Coming Soon, lalu Buka PO dikosongkan lewat Edit untuk merekam keadaan Open PO.
- Buka PO Lagi: buka lembarnya di PO contoh yang sudah tutup, isi tanggal, jangan ditekan. Perpanjang PO boleh disimpan di Gamis Nadira.
- Tanggal 5 Januari dan Awal Februari 2027 disesuaikan bila perekaman mundur sampai lewat tanggal itu.
- Jangan membuka Langganan Toko, Backup & Restore Toko, dan Reset Data. Nama "UJI …" di daftar produk ditutup.

## Tidak dibahas
Form tabel (v2), Tambah Produk dari Link, Harga Perkiraan dan Katalog Instagram, Gudang, submit ke produksi (sudah di A01 dan A03).
Template Variasi, Salin pola, dan cara membuat grup sampai tombolnya (sudah di A04). Efek ubah harga ke pesanan yang sudah berharga (aturannya bercabang).

## Teks WA pengantar
Halo Kak, ini video cara membuat produk PreOrder: jadwal PO, estimasi ready, DP, harga dan diskon tiap varian, HPP, kuota, sampai cara buka PO waktu harganya belum ada. Kalau ada yang belum jelas, langsung chat ya.
