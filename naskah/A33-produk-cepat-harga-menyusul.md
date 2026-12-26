# A33 · Buka PO dulu, harga menyusul (serial tutorial admin)

- **Status:** naskah, suara (versi 2, 6:12), dan pratinjau DISETUJUI pemilik; render penuh selesai 26 Des 2026 08.17 WIB (6:23, 1080×1920, 60 fps). Tiga kata dipotong dari suara agar sesuai SOP: `scripts/rekam/A33-potong-kata.py`.
- **Data:** `naskah/tutorial/A33-produk-cepat-harga-menyusul.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan (pemilik 25 Des 2026):** Buat Produk Cepat, simulasi saat Atur Harga, apa yang terjadi selama harga menyusul, dampak dan keuntungannya. Penontonnya online shop yang tiap hari buka ±20 PO baru; harga sarimbit banyak dan rumit; tidak semua produk ada yang pesan.
- **Batas dengan episode lain:** A05 tidak diubah (sudah 13 menit). A05 = form lengkap + cara Atur Harga (menit 10:13–12:38); A33 = simulasi, dampak, untung, risiko.

## Fakta yang dipegang naskah
Dicoba di layar contoh.kelolify.com 25 Des 2026 malam, kecuali yang ditandai (kode).
- Form tanpa isian harga jual; Tanggal tutup PO wajib; diskon dan HPP berlaku untuk semua varian. Diskon dikosongkan = diskon level toko (Reseller 10%, Agen 15%).
- HPP mode Diskon % 40 = modal 60% dari harga jual.
- Selama kosong: pelanggan tetap bisa pesan, Total Transaksi Rp 0, Estimasi Profit belum bisa dihitung, Buat Tagihan mewajibkan harga diketik (0 = gratis).
- DP nominal: tagihan DP dibuat waktu Tutup PO. DP persen: DP terhitung Rp 0, tidak ada tagihan DP; sesudah harga diisi harus klik Terbitkan Tagihan DP per pelanggan.
- Atur Harga di Produksi hanya menampilkan varian yang dipesan (3 dari 16). Varian lain tetap Harga menyusul.
- Harga yang jauh dari varian lain (lebih dari 3 kali atau kurang dari sepertiga) memunculkan "Harganya sudah benar?" dengan Perbaiki / Tetap Simpan.
- Pusat Tindakan › Harga Belum Diisi hanya memuat barang PO yang sudah ready tapi harganya kosong.
- Harga Perkiraan ada di Edit › Katalog Instagram, tampil "Perkiraan Rp 285.000" di halaman produk (dicoba di layar 25 Des 23.00 WIB). Baru muncul ±5–7 menit sesudah disimpan: isi lebih dulu sebelum merekam. Pesanan tetap harga menyusul (kode).
- Harga yang diisi belakangan tidak dipotong promo. Dicoba di layar 25 Des 23.06 WIB: promo 50% berjalan di produk harga menyusul ("kampanye tidak berlaku di produk ini"), harga diisi 200.000, pesanan Reseller tetap 180.000 (`backfillUnitPrice.ts`).

## Angka contoh
| Pelanggan | Hitungan | Hasil |
|---|---|---|
| Hesti (Reseller 10%) | Gamis Ibu M 285.000 → 256.500; Koko Ayah XL 195.000 − 10% + 15.000 → 190.500 | 447.000 |
| Yuni (Agen 15%) | Gamis Ibu M 285.000 → 242.250; Gamis Anak S 175.000 → 148.750 | 391.000 |
| Total Transaksi | 447.000 + 391.000 | 838.000 |
| Modal 60% | 171.000 × 2 + (117.000 + 15.000) + 105.000 = 579.000 | Estimasi Profit 259.000 |
| DP nominal Hesti | 2 pcs × 50.000 | 100.000 |
| Gamis Kinanti M (DP 30%), Hesti | 200.000 − 10% = 180.000 | DP 54.000 |

Nominal di kolom Tambahan tidak ikut dipotong diskon level.
"320 harga" = 20 produk × 16 varian, contoh hitungan, bukan data toko.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Produk baru Sarimbit Kinanti (Gamis Ibu, Koko Ayah, Gamis Anak, Koko Anak × S, M, L, XL) dan Gamis Kinanti, brand Naura Daily. Pelanggan baru Hesti (Reseller, 08990000123301) dan Yuni (Agen, 08990000123302).
- Urutan rekam mengikuti naskah: keadaan sebelum harga diisi tidak bisa diulang sesudah Atur Harga disimpan.
- Data percobaan "UJI A33 …" disamarkan. Data demo episode lain dan setelan toko tidak disentuh.

## Tidak dibahas
Harga dari Edit Produk sebelum PO ditutup, aturan harga per merek, Pesanan tamu, tagihan yang sudah dibuat dengan harga 0.

## Teks WA pengantar
Halo Kak, ini video cara buka PO tanpa menunggu semua harga. Cocok kalau tiap hari buka banyak PO, apalagi sarimbit. Ada simulasinya juga: apa yang terjadi selama harga kosong, dan kapan harganya harus diisi.
