# R17 · Stok opname masih dicatat manual?

- **Status:** naskah disetujui pemilik 28 Des 2026 10.55 WIB; suara disetujui 11.11 WIB; pratinjau disetujui 12.27 WIB; render penuh selesai, versi akhir menunggu persetujuan
- **Seri:** Sehari Jadi Admin PO, episode 17 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `StokOpnameMasihManual`
- **Durasi:** 47,1 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Label di seluruh rak menyala satu per satu. Dari tiap label melompat angka 1, angkanya terbang dari dua HP dan menyatu jadi satu hitungan besar.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Scan Stok Opname ada di menu Stok Opname (`/admin/stok/opname/scan`, `AdminStockScan.tsx`). Satu pindaian dihitung satu pcs.
- Bisa memakai kamera HP atau alat scan. Label yang dipindai memuat SKU dan dicetak dari Cetak Barcode, jadi barangnya harus sudah berlabel.
- Beberapa HP bisa menghitung di sesi yang sama dan hasilnya dijumlahkan (migrasi 5790).
- Laporannya menampilkan “Sistem 12 · Scan 11 · −1” per varian. Stok baru berubah sesudah admin klik Terapkan (`StockScanReport.tsx`). Penerapannya bisa dibatalkan dari riwayat.
- Varian yang belum discan tidak ikut diubah kecuali dicentang.
- Hanya barang ready stock. Nama produk dan jumlah fiktif: HP Sari 7, HP Rani 4, total 11.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Stok opname masih dicatat manual? | sama |
| 2 | Akhir bulan, Sari hitung isi rak. Baru sampai tujuh, HP-nya bunyi. Tadi sampai berapa ya? | Akhir bulan, Sari hitung isi rak. Baru sampai tujuh, hapé-nya bunyi. Tadi sampai berapa ya? |
| 3 | Selesai hitung, angkanya masih harus diketik satu per satu. Salah ketik sekali, stoknya ikut salah. | sama |
| 4 | Di Kelolify, buka Scan Stok Opname, lalu scan label barangnya. Satu kali scan, satu pcs. | Di Kelolifai, buka Scan Stok Opname, lalu scan label barangnya. Satu kali scan, satu pis. |
| 5 | Raknya banyak? Rani bisa bantu scan dari HP lain. Hasilnya langsung dijumlahkan. | Raknya banyak? Rani bisa bantu scan dari hapé lain. Hasilnya langsung dijumlahkan. |
| 6 | Selisihnya langsung kelihatan. Di sistem dua belas, di rak sebelas. Sudah dicek? Klik Terapkan, stoknya ikut disesuaikan. | sama |
| 7 | Stok opname di toko Anda biasanya berapa hari? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari di depan rak penuh, memegang papan catatan yang penuh coretan. | Stok opname masih dicatat manual? |
| 2 | 3–10 dtk | **Masalah.** Angka 1 sampai 7 muncul di atas baju. HP bergetar, semua angkanya jatuh berserakan. | 1 · 2 · 3 … 7 · Tadi sampai berapa? |
| 3 | 10–17 dtk | **Puncak masalah.** Catatan di kiri bertulisan 11, yang terketik di laptop 111. Angkanya disorot merah. | Dicatat 11 · Terketik 111 |
| 4 | 17–24 dtk | **Caranya.** HP Sari mengarah ke label. Tiap bunyi bip, hitungannya naik satu. | 1 scan = 1 pcs |
| 5 | 24–30 dtk | **Kejutan.** Label di seluruh rak menyala. Angka dari HP Sari dan HP Rani terbang dan menyatu. | HP Sari 7 + HP Rani 4 = 11 |
| 6 | 30–39 dtk | **Hasil.** Laporan di HP. Tombol Terapkan ditekan, angka stok 12 berganti 11. | Sistem 12 · Scan 11 · Selisih −1 |
| 7 | 39–45 dtk | **Ajakan.** Kamera menjauh dari rak yang rapi. Papan catatan disimpan di laci. | Opname Anda berapa hari? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
