# A07 · Kelola pesanan di menu PreOrder (serial tutorial admin)

- **Status:** naskah disetujui pemilik 24 Des 2026 17.30 WIB, suara Laras disetujui 17.52 WIB, rekaman 16 langkah selesai. Pratinjau menunggu persetujuan; render penuh sesudahnya.
- **Kalimat yang diganti sesudah suara disetujui:** 31 ("lalu klik Tutup 2 PO", mengikuti nama tombolnya) dan 117 ("cari namanya di tiap bagian", karena kolom cari hanya mencari di bagian yang sedang dibuka).
- **Data demo (jangan diubah):** Gamis Safira `3d73c512…` (3 pelanggan, 6 pcs, sudah di Selesai) dan Rok Nabila `974faf91…` (Belum Ready 1/2), merek Naura Daily; pelanggan Maya, Lina, Putri 08990000122471 sampai 473.
- **Data:** `naskah/tutorial/A07-halaman-preorder.json` (117 kalimat, 16 langkah, 8:21 menurut suara).
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16. SOP: skill `buat-episode` §7b dan §9.
- **Topik (putusan pemilik 24 Des 2026 17.21 WIB):** halaman PreOrder, bukan Keep. Pengaturan website menyusul nanti.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin/preorder (layar HP, tidak ada yang disimpan) dan kode Kelolify (`OrderBoard.tsx`,
`PODetailClient.tsx`, `ProductionDetailClient.tsx`, `ClosedPOPanel.tsx`, `productionBoardFlags.ts`, `poStockExtraScreen.ts`, `productList.ts`).
- Open PO diurut menurut tanggal rencana tutup; "Tutup PO terlama" = yang tanggalnya paling awal di atas.
- Konfirmasi membuka WhatsApp berisi rekap pesanan dan memberi tanda centang. Pesanan berubah sesudahnya: label "Berubah sejak dikonfirmasi", tombol hijau lagi. Ada di Open PO dan Closed PO.
- Tutup PO bisa massal (centang atau Pilih Semua). Produk wajib DP: Tagihan DP dibuat untuk tiap pemesan (`closePoDpLine`).
- Buka Kembali: isi tanggal baru, Tagihan DP yang belum dibayar batal, ditolak bila ada DP yang sudah dibayar (`reopenSideEffectWarning`).
- Salin & Kirim WA dan Download PDF berisi varian dan jumlah, tanpa nama pelanggan (`buildPORecapText`).
- Submit ke Produksi: angka di atas pesanan jadi tambahan stok, tombolnya "Submit + N Tambahan". Kelebihan yang lebih besar dari pesanannya ditanya sekali lagi, jadi contohnya 3 menjadi 5.
- Label Belum Lunas/Lunas = pembayaran ke supplier; HPP Belum Diisi = modal kosong; Harga Belum Ditentukan = harga jual kosong.
- Biaya Produksi hanya di layar admin. DP 1: nominal, Sumber Dana (Tunai, Saldo Merek, rekening), bukti opsional, Simpan DP 1.
- Tandai Ready: urut pemesan duluan; bisa per pelanggan di Rekap Per Pelanggan; Pindahkan memindah pcs ready ke pelanggan yang masih menunggu.
- Gagal: hanya pcs yang belum datang yang batal, tagihannya ikut batal, uangnya kembali ke saldo pelanggan. Ada Batalkan Gagal.
- Batal Submit ke Produksi hanya selama Dalam Produksi. Tombol Belum Ready membatalkan tanda ready.
- Info Ready hanya muncul setelah produknya di Ready (`READY LENGKAP`). Selesai terisi otomatis setelah semua barang terkirim.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus video: PO **Gamis Safira** (merek Naura Daily), HPP Rp120.000, tanpa DP, warna Mocca/Navy, ukuran M/L. Pesanan berurutan: Maya 2 Mocca M, Lina 1 Mocca M + 1 Navy L, Putri 2 Navy L (6 pcs, 3 pelanggan).
- Submit Mocca M 3, Navy L 5 (2 tambahan). Total 8 × Rp120.000 = Rp960.000, DP 1 Rp400.000, kekurangan Rp560.000. Rumusnya dicocokkan dengan produk lain di toko contoh: Total Produksi ikut menghitung tambahan stok (20 pcs × HPP = Rp1.000.000, dibayar Rp100.000, kekurangan Rp900.000).
- Lembar yang hanya dibuka, tidak ditekan: Buka Kembali, Gagal, Batal Submit ke Produksi, Belum Ready, Pindahkan. WhatsApp tidak pernah dikirim.
- Selesai: Gamis Safira digeser dengan Tandai Selesai di akhir. Data A03, A04, A05, A06, dan UJI tidak disentuh; nama "UJI …" ditutup.

## Tidak dibahas
Sudah ada di episode lain: Merek Saya/Semua Merek (A01), Tambah Pesanan Manual dan Barcode (A03), Submit massal, Atur Harga, perpanjang PO, Buka PO Lagi (A05).
Dilewati supaya tidak terlalu panjang: Ambil dari Ready Stok, kartu Sisa PO, Produksi Sendiri, bayar kombinasi, Lihat Detail Invoice Supplier, Hadiah Pembelian.

## Teks WA pengantar
Halo Kak, ini video cara mengelola pesanan di menu PreOrder: konfirmasi pesanan, tutup PO, kirim rekap ke supplier, catat pembayaran supplier, sampai mengabari pelanggan waktu barangnya ready. Kalau ada yang belum jelas, langsung chat ya.
