# A22 · Retur barang (serial tutorial admin)

- **Status:** naskah versi 1 (119 kalimat, 16 langkah, ±9 menit), DISETUJUI pemilik 25 Des 2026 07.24 WIB. Kalimat 51, 53, 54, dan 80 disesuaikan dengan layar sesudah dicoba. Suara Laras 8:17 dibuat 25 Des 2026, DI-ACC pemilik 25 Des 2026 17.27 WIB. Pratinjau DI-ACC 25 Des 2026 19.31 WIB, render penuh selesai 20.41 WIB, versi akhir disetujui 20.50 WIB. 26 Des 2026: resi, alamat, email, dan rekening disamarkan jadi titik sebelum tayang di YouTube (pilihan pemilik); suara dan alur tetap. Versi tersamar dirender penuh 27 Des 02.56 WIB.
- **Data:** `naskah/tutorial/A22-retur-barang.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Retur (`/admin/retur`): Retur Pelanggan dan Retur Produksi, pesanan pengganti, riwayat, dan Saldo Merek.
- **Batas dengan episode lain:** A02 hanya mengenalkan menunya; A08 membahas Keep dan Buat Tagihan + Kirim; A09 Catat Pembayaran; A10 halaman Saldo dan Refund ongkir.
- **Tidak dibahas:** retur Shopee/TikTok Shop (Kasir Marketplace), pencairan saldo, form Penyesuaian Saldo Merek, memindahkan Sisa PO manual, izin admin.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b` (`AdminRetur.tsx`, `returns.ts`, `productionReturns.ts`, `ShipmentDetailClient.tsx`, `InvoiceReturnsCard.tsx`) dan fungsi
`admin_process_customer_return` yang hidup (dibaca 25 Des 2026).
- Retur hanya untuk barang yang sudah dikirim. Refund = harga per pcs × pcs yang sudah lunas; ongkir tidak ikut. Total tagihan tidak berubah.
- Alasan rusak/cacat memindahkan Nasib barang ke "Tidak dijual lagi (rusak)"; admin bisa menggantinya. Rusak = stok tetap, modal tetap di Modal Barang Terjual.
- "Buat Pesanan Pengganti" hanya muncul bila alasannya memuat "tukar" dan pelanggannya punya akun.
- Barang PO masuk Sisa PO, lalu otomatis ke Ready Stok bila saklar "Sisa PO Otomatis Jadi Ready Stok" menyala (Pengaturan Website).
- Retur Pelanggan tidak punya tombol batal. Retur Produksi bisa dibatalkan selama Saldo Mereknya cukup.
- Retur Produksi mengambil dari stok dan hanya menampilkan produk bermerek; nilai bawaannya HPP. Barang rusak yang tidak masuk stok tidak bisa diretur ke supplier.
- Pembeli umum: refund masuk Dana Perlu Dikembalikan, bukan saldo.

Semua alur sudah dicoba di contoh.kelolify.com (25 Des 2026), termasuk pembeli umum. Yang perlu diingat saat merekam:
- Potong Saldo mengisi nominalnya sendiri. "Tambah metode lain (kombinasi)" memunculkan dropdown berisi rekening bank, tanpa pilihan "Transfer".
- Retur barang yang belum dibayar: Refund ke saldo Rp 0, total tagihan tetap. Edit Tagihan > Tambah Diskon / Promo memotong totalnya; sisanya ongkir.
- Pembeli umum: Konfirmasi Retur menulis "Masuk Dana Perlu Dikembalikan" (`/admin/invoices/dana-kembali`).
- Dialog `confirm` bawaan ditutup otomatis oleh peramban perekam: timpa `window.confirm` sebelum klik "Tandai Diterima".

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus A22 (sudah dibuat, id di memory `tutorial-a22.md`): Gamis Sabrina (Naura Daily, ready stock, M dan L, harga 150.000, HPP 90.000), Khimar Sabrina (PO sudah datang), pelanggan Winda dan Vina.
- Winda: 4 pcs Gamis Sabrina M dan 1 pcs Khimar Sabrina, lunas, sudah Terkirim, alamat tersimpan. Vina: 1 pcs, dikirim sebelum lunas.
- Urutan sisa pcs M milik Winda: 4, tukar jadi 3, noda jadi 2, jahitan lepas jadi 1.
- Tiap retur hanya bisa direkam sekali. Data "UJI" lain disamarkan. Jangan memakai data episode lain.

## Teks WA pengantar
Halo Kak, ini video cara mencatat retur: barang balik dari pelanggan, tukar ukuran, sampai mengembalikan barang cacat ke supplier. Kalau ada paket balik hari ini, langsung dicoba ya.
