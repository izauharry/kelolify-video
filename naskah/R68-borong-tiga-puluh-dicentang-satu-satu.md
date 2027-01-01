# R68 · Borong tiga puluh, dicentang satu-satu?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 68 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BorongTigaPuluh`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Gamis yang terlipat berjajar seperti tuts piano. Tiap label yang di-scan berbunyi satu nada, hitungannya naik mengikuti lagu, sampai angka 30.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Tombol **Scan SKU** ada di halaman Tagihan dan di Buat Tagihan. Satu scan = satu pcs (`AdminInvoices.tsx`, `InvoiceScanPanel.tsx`).
- Bisa pakai alat scan atau kamera HP. Label barangnya harus memuat SKU.
- Yang dihitung hanya barang di pesanan pelanggan itu. SKU lain memunculkan “Belum ada di pesanan” dengan tombol **Tambahkan ke Pesanan**.
- Tombol akhirnya **Masukkan ke Tagihan**. Pcs yang tidak di-scan tetap di keep.
- Beda dengan R06 (Scan Packing waktu mengemas): di sini scan waktu membuat tagihan.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Borong tiga puluh, dicentang satu-satu? | sama |
| 2 | Butik Aisyah datang ke toko, mau ambil sebagian keep-nya. Tiga puluh pcs, campur warna dan ukuran. | Butik Aisyah datang ke toko, mau ambil sebagian kipnya. Tiga puluh pis, campur warna dan ukuran. |
| 3 | Sari pegang barangnya, lalu cari namanya di daftar. Navy L, Navy XL. Yang ini tadi sudah belum, ya? | Sari pegang barangnya, lalu cari namanya di daftar. Navy L, Navy eks el. Yang ini tadi sudah belum, ya? |
| 4 | Di Kelolify, klik Scan SKU waktu buat tagihan. Scan labelnya, jumlahnya terhitung sendiri. | Di Kelolifai, klik Sken s.k.u. waktu buat tagihan. Sken labelnya, jumlahnya terhitung sendiri. |
| 5 | Kalau barangnya belum ada di pesanan dia, langsung muncul pemberitahuannya. Bisa ditambahkan saat itu juga. | sama |
| 6 | Sudah tiga puluh, klik Masukkan ke Tagihan. Yang tidak di-scan tetap ada di keep. | Sudah tiga puluh, klik Masukkan ke Tagihan. Yang tidak di-sken tetap ada di kip. |
| 7 | Waktu reseller borong, Anda hitungnya pakai apa? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Tumpukan gamis tinggi di meja, Sari memegang pulpen dan daftar panjang. | Borong tiga puluh, dicentang satu-satu? |
| 2 | 3–10 dtk | **Awalnya.** Butik Aisyah datang membawa tas belanja besar. | 30 pcs · campur warna dan ukuran |
| 3 | 10–18 dtk | **Masalah.** Daftarnya memanjang sampai lantai, Sari kehilangan baris. | Ini sudah belum, ya? |
| 4 | 18–25 dtk | **Kejutan.** Gamis berjajar jadi tuts, tiap scan satu nada. | Scan SKU · 1, 2, 3 … |
| 5 | 25–32 dtk | **Caranya.** Satu gamis berbunyi beda, kartu pemberitahuan muncul. | Belum ada di pesanan · Tambahkan ke Pesanan |
| 6 | 32–38 dtk | **Hasil.** Hitungan berhenti di 30, tagihan keluar. Sisa gamis tetap di rak keep. | 30 pcs · Masukkan ke Tagihan |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, Butik Aisyah pulang membawa tasnya. | Anda hitungnya pakai apa? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
