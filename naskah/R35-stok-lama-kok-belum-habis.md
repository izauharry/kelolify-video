# R35 · Stok lama, kok belum habis?

- **Status:** naskah disetujui pemilik 1 Jan 2027 00.54 WIB (https://claude.ai/artifact/Ucv58H26YudxkW9LMPcMLo); suara Laras disetujui 1 Jan 2027 01.19 WIB
- **Seri:** Sehari Jadi Admin PO, episode 35 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `StokLamaBelumHabis`
- **Durasi:** ±44 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Khimar yang sudah berdebu dan bersarang laba-laba ditarik gamis yang laris. Debunya rontok, pita melilit keduanya, dan label harga baru menggantung.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (1 Jan 2027).

- Admin: Akun › **Bundling** (`AdminBundles.tsx`, `BundleEditor.tsx`). Isinya 2 sampai 10 barang, dengan tiga cara harga: Harga Tetap, Potongan %, Potongan Rp. Video memakai Harga Tetap.
- Satu bundling hanya berisi satu tipe: semua Ready Stock, atau semua Pre-Order. Di video dua-duanya Ready Stock.
- Bundling tampil di halaman produk yang jadi isinya, di blok **Lebih hemat dalam bundling** (`ProductDetail.tsx`), juga di halaman Promo dan beranda.
- Pratinjau Dampak memberi peringatan kalau harga paketnya membuat satu barang di bawah modal (`bundleDraft.ts`).
- Bundling belum bisa dipakai di Kasir dan keranjang admin. Naskah hanya memperlihatkan pembelian di toko online.
- Harga pembeli berlevel bisa lebih murah lagi; contoh di video harga umum. Tidak ada janji barangnya pasti habis.
- Beda dengan R18 (barang laris belum tentu untung) dan R17 (menghitung stok). Angka fiktif: gamis Rp150.000, khimar Rp50.000, jumlahnya Rp200.000, bundling Rp180.000, hemat Rp20.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Stok lama, kok belum habis? | sama |
| 2 | Gamis Raya baru datang, langsung laris. Khimar Salma di sebelahnya, tiga bulan masih di situ. | sama |
| 3 | Sudah difoto ulang, sudah ditawarkan lagi di grup. Yang ditanya tetap gamisnya. | sama |
| 4 | Di Kelolify, dua-duanya bisa dijual satu paket. Buka Bundling, pilih barangnya, isi harga paketnya. | Di Kelolifai, dua-duanya bisa dijual satu paket. Buka Bundling, pilih barangnya, isi harga paketnya. |
| 5 | Kalau beli terpisah, dua ratus ribu. Satu paket, seratus delapan puluh ribu. | sama |
| 6 | Paketnya muncul di halaman gamis yang laris itu. Yang mau beli gamis, ikut lihat khimarnya. | sama |
| 7 | Di rak Anda, barang apa yang paling lama diam? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari meniup debu dari tumpukan khimar di rak. Seekor laba-laba turun di depan mukanya. | Stok lama, kok belum habis? |
| 2 | 3–9 dtk | **Awalnya.** Gamis diambil satu per satu dari rak. Kalender di dinding sobek tiga lembar, khimarnya tetap. | Gamis Raya: laris · Khimar Salma: 3 bulan |
| 3 | 9–15 dtk | **Masalah.** Sari memotret khimar dari segala arah. Chat yang masuk semuanya menanyakan gamis. | Kak, gamisnya masih ada? |
| 4 | 15–22 dtk | **Kejutan.** Gamis menarik khimar dari rak. Debu dan sarang laba-laba rontok, pita melilit keduanya. | Bundling · Gamis Raya + Khimar Salma |
| 5 | 22–27 dtk | **Harganya.** Dua label harga bergabung, angkanya turun, lalu label baru menggantung di pita. | Rp200.000 jadi Rp180.000 · Hemat Rp20.000 |
| 6 | 27–33 dtk | **Hasil.** HP pembeli membuka halaman Gamis Raya, kartu paketnya naik dari bawah. | Lebih hemat dalam bundling |
| 7 | 33–39 dtk | **Ajakan.** Kamera menjauh. Raknya bersih, laba-labanya pindah sambil membawa koper kecil. | Barang apa yang paling lama diam? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
