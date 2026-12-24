# A08 · Kelola pesanan di halaman Keep (serial tutorial admin)

- **Status:** naskah menunggu persetujuan pemilik (159 kalimat, 15 langkah, ±11 menit 40 detik). Suara, rekaman, dan render belum dibuat.
- **Data:** `naskah/tutorial/A08-halaman-keep.json`. SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda.
- **Permintaan pemilik 24 Des 2026 17.21 WIB:** halaman Keep jadi episode 8, urutan mengikuti menu yang dikenalkan di A01, Pengaturan Website belakangan.
- **Batas isi dengan A09 (Tagihan):** A08 berhenti saat tagihan dibuat dari Keep. ACC, bukti transfer, gabung, catat pembayaran, edit dan batal tagihan dibahas A09.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com (tanpa menyimpan apa pun) dan dicek ke kode Kelolify
(`AdminCartClient.tsx`, `OrderBoard.tsx`, `cartBoardFilter.ts`, `orderCart.ts`).
- Daftar: Orderan Saya / Semua Orderan, cari nama atau nomor HP, Filter tujuh pilihan (dengan jumlah), Riwayat, tombol Pesanan.
- Tab Belum Ready / Sudah Ready. Batas keep hanya untuk ready stock, bawaan 7 hari; barang bertagihan mengikuti tempo tagihan.
- Ubah Pcs langsung mengubah stok. Ubah Harga dan Ubah Diskon perlu izin dan tidak muncul bila sudah ditagih atau ada yang dibayar.
- Diskon manual pada Rp80.000: 10 persen = Rp72.000; potong Rp10.000 = Rp70.000; harga akhir 70.000 = potong Rp10.000.
- Edit Variasi hanya sebelum produksi dan sebelum masuk tagihan.
- Buat Tagihan Saja bisa sebagian pcs. Buat Tagihan + Kirim menggabungkan tagihan lama yang belum dibayar; paket dibuat saat lunas.
- Cancel: ready stock kembali ke stok, barang PO yang sudah datang dialihkan dulu ke pelanggan yang menunggu, uang pcs lunas masuk saldo.

## Harus dicoba saat menyiapkan data, sebelum suara dibuat
- Potongan DP di Keep sesudah perbaikan "total belum lunas" tayang: DP hanya dipotong untuk pcs yang sudah datang. Layar jangan direkam sebelum itu.
- Penggabungan tagihan 2 pcs ke tagihan + kirim, dan DP Rp50.000 yang ikut dipotong.
- Isi kalimat "stok berkurang 1 dan nilai pesanan naik Rp80.000".

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus A08, belum dibuat: pelanggan **Tika** dan **Nisa** (jangan pakai Maya, Wulan, Ratna, Lina, Putri: dipakai A07/A09).
- Khimar Salma ready stock Rp80.000 (Dusty, Black). Gamis Aruna PO Rp200.000, DP Rp50.000/pcs lunas, Olive M sudah datang, Olive L belum. Rok Laila Open PO Rp120.000.
- Awal: Sudah Ready 3 pcs (Gamis M + 2 Khimar Dusty) = 200 + 160 − 50 = Rp310.000. Belum Ready 2 pcs (Gamis L + Rok Laila M) = 200 + 120 − 50 = Rp270.000. Kartu Rp580.000.
- Tambah Black 1 pcs, Dusty 2 jadi 3, diskon Rp10.000/pcs, Black di-cancel: Sudah Ready 200 + 210 − 50 = Rp360.000. Tagihan pertama 2 × 70.000 = Rp140.000.
- Label yang tidak ada di data Tika diperlihatkan di potret berlabel yang disiapkan khusus. Nama dan nomor lain di daftar disamarkan.
- WhatsApp hanya diperlihatkan sampai pesannya siap, tidak dikirim.

## Tidak dibahas
Banner sesekali (Perbaiki Harga, Isi Harga, Terbitkan Tagihan DP pemulihan, hadiah), HPP dan SKU di Produk Non Web, harga katalog dari Ubah Harga, bundel.
Isi menu Tagihan ada di A09.

## Teks WA pengantar
Halo Kak, ini video cara mengelola pesanan pelanggan di halaman Keep: baca kartunya, cari yang perlu dikerjakan, ubah pesanan, sampai buat tagihan dan minta kirim. Kalau ada yang belum jelas, langsung chat ya.
