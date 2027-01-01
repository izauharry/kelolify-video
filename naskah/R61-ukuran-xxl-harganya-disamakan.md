# R61 · Ukuran XXL, harganya disamakan?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 61 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `UkuranXxlDisamakan`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Gamis XXL mengembang seperti parasut sampai menutupi meja dan Sari. Waktu Kelolify masuk, kain lebihnya tergulung rapi, lalu jadi label +Rp20.000 di ukuran XXL saja.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Harga tambahan** diisi di form produk, bisa berbeda tiap varian (`ProductForm.tsx`, `productSheet/VariasiChecklist.tsx`).
- Di pilihan ukuran, pembeli melihat “XXL (+Rp 20.000)” (`VariantGroupSelector.tsx`).
- Diskon level, promo, dan voucher memotong harga dasar saja; tambahannya ditempel sesudah diskon (mig 7900, `docs/PUTUSAN-HARGA-TAMBAHAN.md`).
- Di layar pembeli tidak ada tulisan “tidak kena diskon”, jadi video juga tidak menampilkannya sebagai teks aplikasi.
- Angka fiktif: dasar Rp180.000, tambahan Rp20.000, diskon 10% = Rp162.000 + Rp20.000 = Rp182.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Ukuran XXL, harganya disamakan? | Ukuran eks eks el, harganya disamakan? |
| 2 | Gamis ukuran XXL kainnya lebih banyak. Konveksi minta tambahan dua puluh ribu per pcs. | Gamis ukuran eks eks el kainnya lebih banyak. Konveksi minta tambahan dua puluh ribu per pis. |
| 3 | Di toko Sari harganya masih sama semua. Yang XXL laku dua belas, untungnya malah paling tipis. | Di toko Sari harganya masih sama semua. Yang eks eks el laku dua belas, untungnya malah paling tipis. |
| 4 | Di Kelolify, centang Harga tambahan di produknya. Isi dua puluh ribu, khusus untuk XXL. | Di Kelolifai, centang Harga tambahan di produknya. Isi dua puluh ribu, khusus untuk eks eks el. |
| 5 | Pembeli langsung lihat, XXL tambah dua puluh ribu. Tidak perlu dijelaskan lagi di chat. | Pembeli langsung lihat, eks eks el tambah dua puluh ribu. Tidak perlu dijelaskan lagi di chat. |
| 6 | Waktu reseller dapat diskon, yang dipotong harga dasarnya saja. Tambahan dua puluh ribunya tetap utuh. | sama |
| 7 | Ukuran besar di toko Anda, harganya sudah beda? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Gamis S dan XXL digantung berdampingan, label harganya sama. Yang XXL jauh lebih lebar. | Ukuran XXL, harganya disamakan? |
| 2 | 3–10 dtk | **Awalnya.** Meteran ditarik di kedua gamis. Tagihan konveksi jatuh ke meja. | XXL · konveksi +Rp20.000 |
| 3 | 10–18 dtk | **Masalah.** Gamis XXL mengembang seperti parasut dan menutupi Sari. Koin untungnya tinggal selapis. | Laku 12 · untung paling tipis |
| 4 | 18–25 dtk | **Kejutan.** Kain lebihnya tergulung, lalu jadi label tambahan di XXL. | Harga tambahan · XXL +Rp20.000 |
| 5 | 25–32 dtk | **Caranya.** HP besar: pembeli memilih ukuran, harga di atas ikut berubah. | XXL (+Rp 20.000) |
| 6 | 32–38 dtk | **Hasil.** Gunting diskon memotong label harga dasar. Label tambahannya tidak tersentuh. | Diskon 10% · Rp182.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, empat ukuran berjajar dengan label masing-masing. | Ukuran besar Anda sudah beda harganya? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
