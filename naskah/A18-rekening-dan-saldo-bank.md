# A18 · Atur rekening dan saldo bank (serial tutorial admin)

- **Status:** naskah versi 1 disetujui pemilik 25 Des 2026 00.18 WIB. Suara Laras 175 kalimat dibuat (12:15), di-ACC pemilik 25 Des 00.34 WIB. Rekaman 20 langkah, pratinjau (disetujui 06.36 WIB), dan render penuh di PC (12:26) selesai; versi akhir disetujui pemilik 25 Des 11.43 WIB.
- **Data:** `naskah/tutorial/A18-rekening-dan-saldo-bank.json` (20 langkah, 175 kalimat, ±12 menit). SOP: skill `buat-episode` §7b dan §9.
- **Permintaan pemilik 25 Des 2026 00.08 WIB:** Ekspedisi jadi episode sendiri (A17); Rekening digabung dengan Saldo Bank di episode ini.
- **Cakupan:** Akun › Pengaturan Rekening (`/admin/payment-accounts`) dan Akun › Saldo Bank / Kas (`/admin/saldo-bank`).
- **Batas isi:** ACC bukti transfer di A09, top-up dan saldo pelanggan di A10, izin admin lengkap di A15.

## Fakta yang dipegang naskah
Dari kode Kelolify `850043b57` (`AdminPaymentAccounts.tsx`, `UniqueCodeSettingsCard.tsx`, `CekTransferSettingsCard.tsx`, `AdminBankBalance.tsx`,
`paymentAccounts.ts`, `bankBalance.ts`, `cashCount.ts`, `adminPermissions.ts`) dan dari layar contoh.kelolify.com yang dibuka tanpa mengubah data (25 Des 2026).
- Jenis rekening: Rekening Bank, QRIS Statis, E-Wallet. Tampilkan ke pembeli mati = admin masih bisa memakainya; Nonaktifkan = hilang di dua sisi.
- Hapus = permanen, tetapi riwayat dan buku banknya tetap ada dengan tulisan "Rekening dihapus".
- Biaya QRIS: tier terkecil yang menampung nominal. 0,1% sampai Rp500.000 dan 0,3% di atasnya: Rp300.000 jadi Rp300.300, Rp750.000 jadi Rp752.250 (dibaca dari Pratinjau di layar).
- Kode unik Rp1 sampai Rp999, hanya transfer bank termasuk top-up. Contoh Rp150.123 dan Rp149.877 dari layar. Selisihnya di Laba Rugi sebagai Selisih Kode Unik.
- Cek Transfer Otomatis: lewat HP Android, bank BRI, Mandiri, BCA; maksimal 5 HP; setelannya khusus Super Admin; Terima otomatis butuh Kode Unik menyala.
- Saldo Bank otomatis: pembayaran tagihan dikonfirmasi, top-up, kasir, dan biaya. Bayar pakai saldo pelanggan tidak dicatat lagi.
- Kas Masuk/Keluar: catatan wajib, permanen. Rekonsiliasi hanya untuk rekening; Tunai memakai Hitung Kas Laci, catatan wajib bila ada selisih.
- Catat Biaya Tunai masuk Laba Rugi. Biaya Operasional masuk Laba Rugi.
- Riwayat dibuka di Hari Ini. Cek Konsistensi: 7, 30, 90 hari.
- Batalkan Konfirmasi mengembalikan pembayaran ke Pembayaran Perlu Dikonfirmasi; catatan admin memakai Batalkan Pencatatan. Ditolak bila barangnya sudah dikirim atau
  tagihannya punya pembayaran atau refund lain.

## Angka contoh (berurutan, sudah dihitung)
| Kejadian | BRI | Tunai |
|---|---|---|
| Awal | 0 | 1.250.000 |
| Kas Masuk saldo awal 2.500.000 | 2.500.000 | 1.250.000 |
| Kas Keluar biaya admin bank 6.500 | 2.493.500 | 1.250.000 |
| Mutasi Tunai ke BRI 500.000 | 2.993.500 | 750.000 |
| Rekonsiliasi, saldo aktual 2.998.500 (+5.000 bunga bank) | 2.998.500 | 750.000 |
| Catat Biaya bensin 50.000 | 2.998.500 | 700.000 |
| Hitung Kas Laci: 5 × 100.000, 3 × 50.000, 2 × 20.000 = 690.000 (−10.000) | 2.998.500 | 690.000 |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Rekening dan saldo toko contoh TIDAK diubah: dipakai utas lain (A16, A17) dan aturan uji-skenario §2 melarang menyimpan di Pengaturan Rekening.
  Semua tulisan diblok di perekam dan dijawab tiruan (pola `A15-tiruan.cjs`); daftar rekening dan riwayat juga tiruan, karena toko contoh berisi 21 rekening "UJI …".
- `window.confirm` (Cocokkan Saldo, Simpan Biaya, Simpan Hitungan) tidak ikut terpotret: pakai dialog tiruan `reel-halaman.js`.
- Gambar QRIS contoh harus jelas palsu (bertulisan contoh), bukan QRIS yang bisa dibayar. HP pendengar toko contoh disamarkan.

## Tidak dibahas
Pemasangan aplikasi Cek Transfer Otomatis di HP dan Terminal-nya, Setoran Modal dan Prive, Saldo Merek, Saldo Ekspedisi, Tarik Dana Marketplace,
Laporan Saldo Bank dan Arus Kas, Batalkan kelebihan.

## Teks WA pengantar
Halo Kak, ini video cara mengatur rekening toko dan mencatat saldo bank: menambah rekening dan QRIS, kode unik, saldo awal, setor tunai, sampai menghitung uang di laci. Setelah nonton, coba isi saldo awal satu rekening dulu ya.
