# R33 · Komisi admin bulan ini berapa?

- **Status:** naskah disetujui pemilik 1 Jan 2027 00.01 WIB (https://claude.ai/artifact/YGutQk7Nu8jmravj4j6EnR)
- **Seri:** Sehari Jadi Admin PO, episode 33 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `KomisiAdminBerapa`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Kertas kalkulator keluar terus sampai membungkus pemilik toko seperti mumi. Kertasnya putus, gulungannya lepas, dan yang tersisa dua amplop rapi: satu untuk Sari, satu untuk Rani.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Laporan **Komisi Admin** dan halaman **Setelan Komisi** (`AdminCommissionReportView.tsx`, `AdminCommissionSettings.tsx`). Yang bisa mengubah setelannya hanya super admin, di naskah disebut pemilik toko.
- Setelannya satu persen untuk satu toko, dihitung dari **Total Tagihan** atau **Laba Tagihan**. Contoh di video: 2% dari Total Tagihan.
- Komisinya milik admin handler, admin yang dipasang di data pelanggan. Pelanggan tanpa admin handler tidak menghasilkan komisi. Transaksi kasir masuk ke akun kasir yang melayani.
- Dihitung sesudah tagihannya lunas dan barangnya sudah ada. Barang PO yang belum datang baru tampil sebagai perkiraan, jadi naskah menyebut dua syarat itu.
- Ongkir tidak ikut dihitung, dan barang yang diretur mengurangi komisi.
- Ini catatan saja: uangnya tidak dibayarkan otomatis dan tidak masuk Laba Rugi. Naskah memakai kata “tercatat”.
- Admin melihat komisinya sendiri di **Komisi Saya** kalau diberi izin **Lihat komisi sendiri**.
- Angka fiktif: penjualan Sari Rp24.000.000, komisinya Rp480.000; penjualan Rani Rp18.000.000, komisinya Rp360.000. Beda dengan R22 (membatasi siapa yang melihat keuangan).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Komisi admin bulan ini berapa? | sama |
| 2 | Akhir bulan, Sari dan Rani menunggu komisinya. Pemilik toko buka tagihan satu-satu, lalu dijumlahkan di kalkulator. | sama |
| 3 | Ini pelanggannya Sari atau Rani? Yang ini sudah lunas belum? Akhirnya hitung lagi dari awal. | sama |
| 4 | Di Kelolify, persen komisinya cukup diatur sekali. Lalu tiap pelanggan dipilihkan adminnya. | Di Kelolifai, persen komisinya cukup diatur sekali. Lalu tiap pelanggan dipilihkan adminnya. |
| 5 | Tagihannya lunas dan barangnya sudah ada, komisinya tercatat atas nama admin itu. | sama |
| 6 | Akhir bulan, tinggal buka laporan Komisi Admin. Bagian Sari dan bagian Rani sudah dihitung. | sama |
| 7 | Di toko Anda, komisi admin masih dihitung pakai kalkulator? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari dan Rani berdiri menunggu di depan meja. Pemilik toko menekan kalkulator, kertasnya mulai keluar. | Komisi admin bulan ini berapa? |
| 2 | 3–10 dtk | **Awalnya.** Kalender di dinding menunjuk tanggal 31. Tagihan menumpuk, kertas kalkulator makin panjang. | Akhir bulan |
| 3 | 10–17 dtk | **Masalah.** Kertasnya melilit pemilik toko sampai tinggal matanya yang kelihatan. Tagihan ditarik Sari dan Rani dari dua sisi. | Pelanggan siapa? · Sudah lunas? |
| 4 | 17–23 dtk | **Kejutan.** Kertasnya putus dan lilitannya lepas. Angka 2% terpasang di papan, label nama admin menempel di tiap kartu pelanggan. | Komisi 2% · Butik Aisyah: Sari · Rumah Sekar: Rani |
| 5 | 23–28 dtk | **Tercatat.** Stempel mendarat di tagihan, barangnya sampai di rak, lalu satu koin meluncur ke amplop admin yang benar. | Lunas · Barang sudah ada |
| 6 | 28–34 dtk | **Hasil.** Laporan di HP pemilik toko, dua amplop di meja. | Komisi Admin · Sari Rp480.000 · Rani Rp360.000 |
| 7 | 34–40 dtk | **Ajakan.** Kamera menjauh. Kalkulatornya masuk laci, Sari dan Rani memegang amplop masing-masing. | Masih pakai kalkulator? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
