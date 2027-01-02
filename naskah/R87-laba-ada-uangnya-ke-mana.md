# R87 · Laba ada, uangnya ke mana?

- **Status:** naskah disetujui pemilik 2 Jan 2027
- **Seri:** Sehari Jadi Admin PO, episode 87 (konten Reels dan TikTok, maksimal 1 menit)
- **Fitur:** Laporan Arus Kas
- **Komposisi:** `LabaAdaUangnyaKeMana`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Uang mengalir dari keran ke bak. Di dasar bak ada empat pipa, dan tiap pipa yang menyala menunjukkan ke mana uangnya pergi.

## Fakta yang dipegang naskah

Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Laporan Arus Kas menghitung uang yang benar-benar masuk dan keluar dari semua rekening dan kas tunai: Kas Masuk, Kas Keluar, Arus Kas Bersih.
- Kas dikelompokkan jadi Aktivitas Operasi, Investasi, dan Pendanaan, dengan rincian per jenis.
- Arus Kas Bersih tidak sama dengan laba. DP produksi yang dibayar bulan ini mengurangi kas bulan ini walaupun barangnya baru terjual bulan depan.
- Angka contoh: keluar 15.000.000 produksi + 10.000.000 stok + 5.000.000 operasional + 3.000.000 diambil pemilik = 33.000.000; 30.000.000 − 33.000.000 = −3.000.000.
- **Batas:** Hanya Super Admin yang bisa membukanya. Ditulis di caption bila perlu.

## Narasi

Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Laba ada, uangnya ke mana? | sama |
| 2 | Laporan bulan ini untung sembilan juta. Pemilik toko buka rekening, uangnya malah turun tiga juta. | sama |
| 3 | Sari ditanya, untungnya di mana? Sari juga bingung. | sama |
| 4 | Di Kelolify, buka laporan Arus Kas. Uang masuk dan uang keluar dikelompokkan per jenisnya. | Di Kelolifai, buka laporan Arus Kas. Uang masuk dan uang keluar dikelompokkan per jenisnya. |
| 5 | Masuk tiga puluh juta. Keluar tiga puluh tiga juta, buat produksi, stok baru, operasional, dan yang diambil pemilik. | sama |
| 6 | Untungnya tidak hilang. Uangnya sedang jadi barang yang belum terjual. | sama |
| 7 | Bulan ini uang toko Anda naik atau turun? Chat kami, demonya gratis. | sama |

## Adegan

Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 Hook | Kertas Untung 9 juta, dompet di sebelahnya kosong | Laba ada, uangnya ke mana? |
| 2 | 3–10 Awalnya | Saldo rekening turun | Laba Rp9.000.000 · Rekening −Rp3.000.000 |
| 3 | 10–18 Masalah | Sari dan pemilik memandangi dua kertas | Untungnya di mana? |
| 4 | 18–25 Caranya | HP: laporan Arus Kas | Arus Kas |
| 5 | 25–32 Kejutan | Bak uang dengan empat pipa menyala bergantian | Masuk Rp30.000.000 · Keluar Rp33.000.000 |
| 6 | 32–38 Hasil | Rak penuh stok baru, koin berubah jadi barang | Uangnya jadi barang |
| 7 | 38–43 Ajakan | Tombol ajakan | Naik atau turun? |
| 8 | 6,4 dtk Outro | Outro merek | Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut

Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
