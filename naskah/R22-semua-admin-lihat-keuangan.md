# R22 · Semua admin bisa lihat keuangan?

- **Status:** naskah disetujui pemilik 28 Des 2026 20.35 WIB; suara Laras sudah dibuat (jangan dibuat ulang), suara disetujui 28 Des 2026 22.18 WIB; pratinjau disetujui 29 Des 2026 05.53 WIB; versi akhir disetujui 29 Des 2026 06.16 WIB
- **Seri:** Sehari Jadi Admin PO, episode 22 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SemuaAdminLihatKeuangan`
- **Durasi:** ±46 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dewi berdiri di lorong yang semua pintunya terbuka. Begitu izinnya disimpan, pintunya menutup beruntun, dan pintu Laporan menutup tepat di depan hidungnya. Tinggal Stok dan Pengiriman yang terbuka.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `c0ef949` (28 Des 2026).

- Tiap admin punya akun sendiri. Izinnya dicentang satu per satu di Akun › Manajemen Admin › **Perizinan Admin**, lalu **Simpan Perizinan** (`AdminManagement.tsx`). Yang boleh mengubahnya hanya Super Admin, jadi di cerita pemilik toko yang melakukannya.
- Halaman Laporan digerbang izin **Laporan penjualan & operasional** (`keuangan.laporan`). Tanpa izin itu tampil kartu **Akses dibatasi** (`AdminPermissionGate.tsx`). Menunya sendiri tetap terlihat.
- Izin bawaan Admin Umum masih memuat laporan itu, jadi centangnya harus dilepas. Naskah menyebut “izin laporannya dikosongkan”.
- Laba Rugi, Neraca, dan Arus Kas selalu khusus Super Admin.
- Dashboard tetap terbuka dengan angka pelanggan yang ditangani admin itu. Karena itu naskah hanya menyebut halaman Laporan yang tertutup, bukan semua angka uang.
- Beda dengan R13: di sana admin pengganti dan harga level, di sini izin tiap admin. Nama Dewi fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Semua admin bisa lihat keuangan? | sama |
| 2 | Toko Sari punya admin gudang baru, namanya Dewi. Tugasnya hitung stok dan siapkan paket. | sama |
| 3 | Supaya cepat, Dewi dipinjami akun pemilik toko. Omzet dan untungnya jadi ikut kelihatan. | sama |
| 4 | Di Kelolify, tiap admin punya akun sendiri. Pemilik toko yang mencentang siapa boleh buka apa. | Di Kelolifai, tiap admin punya akun sendiri. Pemilik toko yang mencentang siapa boleh buka apa. |
| 5 | Dewi cukup diberi izin stok dan pengiriman. Izin laporannya dikosongkan, lalu klik Simpan Perizinan. | sama |
| 6 | Waktu Dewi buka Laporan, tulisannya Akses dibatasi. Stok dan paketnya tetap bisa dia kerjakan. | sama |
| 7 | Di toko Anda, siapa saja yang bisa lihat omzet? Chat kami, demonya gratis. | sama |

## Adegan
Waktu mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–2,5 dtk | **Hook.** Buku keuangan besar terbuka di meja. Tiga kepala admin mengintip dari baliknya. | Semua admin bisa lihat keuangan? |
| 2 | 2,5–9 dtk | **Masalah.** Dewi datang membawa papan catatan. Rak stok dan tumpukan paket di kiri kanannya. | Dewi, admin gudang baru · Hitung stok, siapkan paket |
| 3 | 9–15 dtk | **Puncak masalah.** Satu kunci besar berpindah ke tangan Dewi. Semua pintu di lorong terbuka, kertas omzet dan untung beterbangan keluar. | Dipinjami akun pemilik toko · Omzet dan untung ikut kelihatan |
| 4 | 15–21 dtk | **Balik arah.** Kunci besar pecah jadi beberapa kunci kecil bernama. HP pemilik toko membuka Perizinan Admin. | Tiap admin, akunnya sendiri · Pemilik mencentang siapa buka apa |
| 5 | 21–27 dtk | **Caranya.** Centang stok dan pengiriman menyala, centang laporan dilepas. Tombol ditekan, pintu menutup beruntun. | Dewi: stok dan pengiriman saja · Simpan Perizinan |
| 6 | 27–34 dtk | **Kejutan.** Pintu Laporan menutup tepat di depan Dewi. Ia berbalik ke pintu Stok dan lanjut bekerja. | Pintu Laporan tertutup untuk Dewi · Akses dibatasi · Kerjaannya tetap jalan |
| 7 | 34–40 dtk | **Ajakan.** Kamera menjauh. Tiap admin memegang kuncinya sendiri, buku keuangan kembali ke laci pemilik toko. | Di toko Anda, siapa bisa lihat omzet? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
