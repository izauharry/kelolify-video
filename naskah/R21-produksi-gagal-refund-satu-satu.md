# R21 · Produksi gagal, refund satu-satu?

- **Status:** naskah disetujui pemilik 28 Des 2026 18.37 WIB; suara disetujui 28 Des 2026 18.54 WIB; pratinjau disetujui 28 Des 2026 20.29 WIB; versi akhir disetujui 29 Des 2026 06.23 WIB, selesai
- **Seri:** Sehari Jadi Admin PO, episode 21 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ProduksiGagalRefundSatuSatu`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Sekantong uang besar jatuh ke meja dan pecah. Koinnya melompat berkelompok ke dua belas dompet reseller, tiap dompet menutup dengan bunyi klik yang beruntun.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `c0ef949` (28 Des 2026).

- Di Detail Produksi, tab Rekap Varian, admin mencentang varian, klik **Gagal**, mengisi alasan (wajib), lalu klik **Tandai Gagal Produksi** (`ProductionDetailClient.tsx`).
- Pcs yang belum datang dibatalkan, dan uang yang sudah dibayar untuk pcs itu otomatis kembali ke **saldo** pembeli, bukan ke rekening banknya. Naskah selalu menyebut “saldo”.
- Pembeli mendapat notifikasi “Item Gagal Produksi” yang memuat jumlah dana yang kembali.
- Pembeli umum (tanpa akun) tidak punya saldo. Dananya masuk daftar Dana Perlu Dikembalikan dan dikembalikan admin. Karena itu ceritanya memakai reseller.
- Barang yang sudah datang tidak ikut dibatalkan. Merek produknya harus terdaftar dan aktif di Daftar Merek.
- Salah tandai bisa dibatalkan lewat Batalkan Gagal Produksi. Tidak dibahas di video.
- Angka contoh, semuanya fiktif: 12 reseller, masing-masing 1 pcs Gamis Nayra Maroon yang sudah dibayar Rp150.000, total Rp1.800.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Produksi gagal, refund satu-satu? | sama |
| 2 | Konveksi mengabari, kain warna Maroon habis. Padahal dua belas reseller sudah bayar. | sama |
| 3 | Sari harus minta nomor rekeningnya, hitung uangnya, lalu transfer satu-satu. Sampai dua belas kali. | sama |
| 4 | Di Kelolify, centang warnanya, klik Gagal, dan tulis alasannya. Lalu klik Tandai Gagal Produksi. | Di Kelolifai, centang warnanya, klik Gagal, dan tulis alasannya. Lalu klik Tandai Gagal Produksi. |
| 5 | Uang yang sudah dibayar otomatis kembali ke saldo mereka masing-masing. Dua belas reseller, sekali jalan. | sama |
| 6 | Tiap reseller dapat notifikasi, lengkap dengan jumlahnya. Saldonya bisa langsung dipakai belanja lagi. | sama |
| 7 | Kalau ada produksi yang gagal, refund di toko Anda masih satu-satu? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Rol kain Maroon habis di mesin jahit. Tumpukan kertas bertulisan Refund jatuh ke meja Sari. | Produksi gagal, refund satu-satu? |
| 2 | 3–9 dtk | **Masalah.** Chat dari konveksi masuk. Dua belas kertas pesanan bertempel stempel Lunas berjajar. | Maroon habis · 12 reseller sudah bayar |
| 3 | 9–17 dtk | **Puncak masalah.** Tiga langkah yang sama berputar di atas meja: rekening, hitung, transfer. Hitungannya baru 3 dari 12. | Rekening · Hitung · Transfer · 3 dari 12 |
| 4 | 17–24 dtk | **Caranya.** HP Sari membuka Rekap Varian. Maroon dicentang, alasan “Kain habis” terisi, tombolnya ditekan. | Gagal · Tandai Gagal Produksi |
| 5 | 24–32 dtk | **Kejutan.** Kantong uang pecah. Koinnya melompat ke dua belas dompet, dompetnya menutup beruntun. | 12 saldo · masing-masing Rp150.000 |
| 6 | 32–40 dtk | **Hasil.** Notifikasi di HP Butik Aisyah. Saldonya lalu dipakai memesan Gamis Nayra warna lain. | Kembali ke saldo Rp150.000 |
| 7 | 40–47 dtk | **Ajakan.** Kamera menjauh. Meja Sari kosong dari kertas refund, mesin jahit jalan lagi. | Refund ke saldo, sekali jalan |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
