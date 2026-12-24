# A01 · Kenalan dengan halaman admin (serial tutorial admin)

- **Status:** naskah 169 kalimat DISETUJUI pemilik 24 Des 2026 00.34 WIB, satu video 11 bab. Suara Laras selesai dibuat (10:41, flow ElevenLabs `Fzr91BuHWqHW95GS8kdS`), DI-ACC pemilik 24 Des 2026 00.49 WIB. Layar direkam 24 Des per bab (`scripts/rekam/A01-kenalan-halaman-admin.cjs`), pratinjau 1 di-OK pemilik 24 Des 2026 07.55 WIB, dirender penuh di PC 24 Des 08.35 WIB (11:00, 172 MB, qa-visual lolos). Data: `naskah/tutorial/A01-kenalan-halaman-admin.json`.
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
- Pusat Tindakan: Paket Belum Diterima = dikirim 14 hari atau lebih; kartu dibuka → Chat WA, Sudah Dihubungi, pilihan tunda.
- Arsip: Publikasi menayangkan lagi; PO yang sudah tutup memakai Buka PO Lagi.
- Detail PO: Rekap Per Varian / Per Pelanggan, Tambah Pesanan Manual; Closed PO: Salin & Kirim WA, Submit ke Produksi, Buka Kembali. Tagihan DP dibuat otomatis saat PO ber-DP ditutup.
- Produksi: Lunas/Belum Lunas = biaya produksi ke supplier, bukan pembayaran pelanggan.
- Detail Keep: tombol bawah muncul sesudah barang dicentang (Buat Tagihan + Kirim, Buat Tagihan Saja, Request Kirim, Cancel Produk). Request Kirim atas barang belum lunas otomatis membuat tagihan, jadi jangan disebut "tanpa tagihan".
- Aktivitas di Tagihan = tagihan yang dibuat pelanggan.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Akun admin toko contoh, hanya melihat; tidak ada ACC, Setujui, Hapus, atau Simpan.
- Nama data uji "UJI …" dan nomor HP diganti nama fiktif di layar rekaman.
- Tab PreOrder pakai Semua Merek: di Merek Saya daftarnya kosong.

## Tidak dibahas
- Isi menu Akun (±35 menu) = episode A02. Tombol Tambah Produk v2 dan Tambah Produk dari Link = episode tambah produk.

## Teks WA pengantar
Halo Kak, ini video kenalan dengan halaman admin tokonya. Semua menu dijelaskan satu per satu, dari Produk sampai Akun. Tonton pelan-pelan saja, dan kalau ada yang belum jelas langsung chat ya.
