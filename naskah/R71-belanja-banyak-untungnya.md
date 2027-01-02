# R71 · Belanja paling banyak, untungnya paling besar?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 71 (konten Reels dan TikTok, maksimal 1 menit)
- **Fitur:** Laba per Pelanggan
- **Komposisi:** `BelanjaBanyakUntungnya`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Podium pelanggan tertukar: Butik Aisyah turun dari tempat pertama, Gamis Nia naik menggantikannya.

## Fakta yang dipegang naskah

Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Laporan Laba per Pelanggan ada di menu Laporan, untuk yang punya izin laporan keuangan (`/admin/laporan/laba-per-pelanggan`).
- Yang dihitung tagihan barang yang lunas di periode itu: omzet barang tanpa ongkir dikurangi modal barang (HPP). Hasilnya Laba Kotor, belum dikurangi biaya operasional dan komisi.
- Urutannya dari laba terbesar. Pelanggan yang labanya minus tampil di tabel Pelanggan Rugi.
- Angka contoh: 12.000.000 − 11.400.000 = 600.000; 5.000.000 − 3.900.000 = 1.100.000; Rumah Sekar 3.000.000 − 3.150.000 = rugi 150.000.
- Beda dengan R18, yang membahas laba per produk.
- **Batas:** HPP harus terisi. Barang tanpa HPP dihitung bermodal Rp0, jadi labanya tampak terlalu besar. Ditulis di caption.

## Narasi

Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Belanja paling banyak, untungnya paling besar? | sama |
| 2 | Bulan ini Butik Aisyah belanja dua belas juta. Gamis Nia cuma lima juta. | sama |
| 3 | Sari langsung siapkan hadiah buat Butik Aisyah. Padahal harga khususnya dari dulu belum pernah dihitung lagi. | sama |
| 4 | Di Kelolify, pemilik toko tinggal buka laporan Laba per Pelanggan. Belanja tiap pelanggan sudah dikurangi modal barangnya. | Di Kelolifai, pemilik toko tinggal buka laporan Laba per Pelanggan. Belanja tiap pelanggan sudah dikurangi modal barangnya. |
| 5 | Ternyata dari Butik Aisyah untungnya enam ratus ribu. Dari Gamis Nia, satu juta seratus ribu. | sama |
| 6 | Pelanggan yang bikin rugi juga kelihatan, ada daftarnya sendiri. Harganya bisa dicek ulang sebelum order berikutnya. | sama |
| 7 | Pelanggan terbesar Anda, untungnya berapa? Chat kami, demonya gratis. | sama |

## Adegan

Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 Hook | Podium tiga tingkat, Butik Aisyah di puncak memegang tumpukan uang | Belanja paling banyak, untungnya paling besar? |
| 2 | 3–10 Awalnya | Dua tumpukan tagihan, tinggi dan pendek | Butik Aisyah Rp12.000.000 · Gamis Nia Rp5.000.000 |
| 3 | 10–18 Masalah | Kotak hadiah di meja Sari, kartu harga khusus berdebu di sampingnya | Harga khusus, kapan terakhir dihitung? |
| 4 | 18–25 Caranya | Laporan terbuka, modal barang terangkat dari tiap tumpukan | Laba per Pelanggan |
| 5 | 25–32 Kejutan | Podium tertukar, Gamis Nia naik ke tempat pertama | Rp600.000 · Rp1.100.000 |
| 6 | 32–38 Hasil | Kertas Pelanggan Rugi, baris Rumah Sekar disorot | Pelanggan Rugi |
| 7 | 38–43 Ajakan | Tombol ajakan | Untungnya berapa? |
| 8 | 6,4 dtk Outro | Outro merek | Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut

Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
