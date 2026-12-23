# A01 · Kenalan dengan halaman admin (serial tutorial admin)

- **Status:** naskah draf 98 kalimat, ±7 menit, menunggu persetujuan pemilik. Data: `naskah/tutorial/A01-kenalan-halaman-admin.json`.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda. Layar HP tegak 9:16 (pilihan pemilik 24 Des 2026).
- SOP: `.claude/skills/buat-episode/SKILL.md` §9 dan §7b.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP) dan kode Kelolify (`src/lib/adminNav.ts`, `OrderBoard.tsx`,
`PaidPcsWithoutPackagePanel.tsx`, `AdminProducts.tsx`, `AdminResellerInvoices.tsx`, `AdminSaldo.tsx`).
- Menu bawah HP: Produk, PreOrder, Keep & Kirim, Tagihan, Saldo, Akun. Dashboard dan Pusat Tindakan di HP dibuka dari Akun; di laptop ada di sisi kiri.
- Dashboard: Omset = penjualan kotor dikurangi retur; Uang Masuk = tagihan, DP, top-up, kelebihan bayar yang diterima. Kartu uang butuh izin Laporan.
- Pusat Tindakan: Orderan Saya / Semua; Kerjakan Dulu urut nominal terbesar dan tugas terlama; tugas beres hilang sendiri.
- Produk: tab Pre-order, Ready Stock, Arsip (saringan Closed PO, Produksi, Ready, Selesai). Tombol Edit, Duplikat, Order (pesanan produk itu), Arsipkan, Hapus.
- Produksi: Dalam Produksi, Belum Ready, Ready, Selesai (otomatis sesudah semua terkirim, mig 7180).
- Pengiriman: Dikemas (Ready Lengkap / Belum Ready), Siap Kirim, Sedang Dikirim, Terkirim, Tertinggal (sudah dibayar, belum masuk paket).
- Tagihan per pelanggan: Perlu Tindakan, Terbuka, Riwayat. Saldo: Perlu Dicek, Saldo Pelanggan, Riwayat Top-up, Penyesuaian.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Akun admin toko contoh, hanya melihat; tidak ada ACC, Setujui, Hapus, atau Simpan.
- Nama data uji "UJI …" dan nomor HP diganti nama fiktif di layar rekaman.
- Tab PreOrder pakai Semua Merek: di Merek Saya daftarnya kosong.

## Tidak dibahas
- Isi menu Akun (±35 menu) = episode A02. Tombol Tambah Produk v2 dan Tambah Produk dari Link = episode tambah produk.
