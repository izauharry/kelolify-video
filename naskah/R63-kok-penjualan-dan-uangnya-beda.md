# R63 · Kok penjualan dan uangnya beda?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 63 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `PenjualanUangBeda`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dua gelas besar berisi uang cair, tingginya tidak sama. Waktu Kelolify masuk, isi yang lebih tinggi terpisah jadi lapisan warna, dan dua lapisan teratasnya berlabel DP dan barang belum datang.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Laporan **Penjualan vs Uang Masuk** dibuka dari halaman Laba Rugi dengan periode yang sama, khusus super admin (mig 8972, `PenjualanUangMasukView.tsx`).
- Ada bagian “Kenapa beda Rp …” dengan baris DP dan “Lunas, barang belum tersedia” (`penjualanUangMasuk.ts`).
- DP jadi penjualan bersama tagihan barangnya. Tagihan lunas yang barangnya belum tersedia dicatat sebagai uang muka.
- Penjualan di video memakai penjualan dari tagihan, bukan kasir atau marketplace.
- Angka fiktif: 72 juta − 60 juta = 12 juta = DP 7 juta + lunas belum tersedia 5 juta.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Kok penjualan dan uangnya beda? | sama |
| 2 | Akhir bulan, penjualan Sari enam puluh juta. Uang yang masuk malah tujuh puluh dua juta. | sama |
| 3 | Selisih dua belas juta. Sari buka mutasi, buka tagihan, dicocokkan satu-satu sampai malam. | sama |
| 4 | Di Kelolify, buka laporan Penjualan vs Uang Masuk. Di situ ditulis kenapa bedanya dua belas juta. | Di Kelolifai, buka laporan Penjualan versus Uang Masuk. Di situ ditulis kenapa bedanya dua belas juta. |
| 5 | Tujuh juta itu DP. Lima juta lagi dari tagihan yang sudah lunas, tapi barang PO-nya belum datang. | Tujuh juta itu d.p.. Lima juta lagi dari tagihan yang sudah lunas, tapi barang p.o.-nya belum datang. |
| 6 | Jadi uang lebih itu belum jadi penjualan. Masih ada pesanan yang harus Sari selesaikan. | sama |
| 7 | Uang masuk Anda bulan lalu, sudah jadi penjualan semua? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dua gelas di meja Sari terisi, permukaannya tidak sama tinggi. | Kok penjualan dan uangnya beda? |
| 2 | 3–10 dtk | **Awalnya.** Label angka menempel di tiap gelas. | Penjualan 60 juta · Uang masuk 72 juta |
| 3 | 10–18 dtk | **Masalah.** Mutasi dan tagihan berserakan, jam berputar sampai malam. | Selisih 12 juta |
| 4 | 18–25 dtk | **Kejutan.** Isi gelas yang lebih tinggi terpisah jadi lapisan warna. | Kenapa beda Rp12.000.000? |
| 5 | 25–32 dtk | **Caranya.** Dua lapisan teratas terangkat dan membuka jadi dua kartu. | DP 7 juta · Lunas, barang belum tersedia 5 juta |
| 6 | 32–38 dtk | **Hasil.** Sisa lapisannya sama tinggi dengan gelas penjualan. Dua kartu tadi masuk map pesanan. | Belum jadi penjualan |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, Sari menutup map dan mematikan lampu lebih awal. | Uang masuk Anda sudah jadi penjualan semua? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
