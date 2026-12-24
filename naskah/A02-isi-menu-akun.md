# A02 · Isi menu Akun (serial tutorial admin)

- **Status:** naskah DISETUJUI pemilik 24 Des 2026 (178 kalimat, 11 bab, 11:20). Suara Laras selesai, DI-ACC 24 Des 01.30 WIB; rekaman selesai 24 Des 03.15 WIB, pratinjau 1 disetujui pemilik 24 Des 08.32 WIB, render penuh selesai di PC 24 Des 09.06 WIB (1080x1920, 60 fps, 11:02).
- **Data:** `naskah/tutorial/A02-isi-menu-akun.json`. Lanjutan A01; SOP: skill `buat-episode` §9 dan §7b.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP) dan kode Kelolify (`src/lib/adminNav.ts`, `adminPermissions.ts`,
`AdminAccount.tsx`, `StoreBackupCard.tsx`, `AdminSubscription.tsx`, `resetData.ts`).
- Akun = 7 kelompok: Utama, Penjualan & Pembelian, Katalog, Pelanggan & Admin, Pengaturan, Komunikasi, Langganan & Data.
- Kotak cari mencocokkan nama menu dan bagian halamannya ("kode unik" → Pengaturan Rekening › Kode Unik Transfer).
- Nilai stok = barang milik toko × HPP. Diskon Grosir dihitung per model dalam satu tagihan, bukan untuk pelanggan umum.
- Terminal Cek Transfer Otomatis hanya tampil bila fiturnya aktif; HP Android, BRI/Mandiri/BCA.
- Kasir (POS) khusus layar lebar; di HP hanya Riwayat Kasir.
- Retur Pelanggan mengisi saldo pelanggan; Retur Produksi mengisi Saldo Merek.
- Keep ready stock dan tagihan yang lewat batas batal otomatis hanya bila saklarnya menyala.
- Restore MENGGANTI data toko dengan isi berkas.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Hanya melihat. Isian boleh disorot, jangan ditekan Simpan.
- **Jangan membuka** Langganan Toko, Backup & Restore Toko, dan Reset Data (dilarang skill uji-skenario): cukup sorot barisnya di Akun.
- Langganan memuat harga paket, jadi memang tidak boleh tampil.
- Nama "UJI …", nomor HP, dan rekening uji diganti data fiktif di layar rekaman. Saldo Bank dan Rekening paling banyak isinya.
- Membuka Riwayat Update Website menghapus angka penanda barunya; rekam sesudah A01 selesai.
- Halaman Edit Pelanggan butuh ±15 dtk sampai terisi.

## Tidak dibahas
Pengisian langkah demi langkah: menyiapkan toko (A03), pelanggan dan tim (A10), stok (A11), promo (A12), kasir (A13), laporan (A14).

## Teks WA pengantar
Halo Kak, ini lanjutan video admin: isi menu Akun. Dari data pelanggan, stok, promo, laporan, sampai pengaturan toko, dijelaskan satu per satu. Tonton pelan-pelan saja, dan kalau ada yang belum jelas langsung chat ya.
