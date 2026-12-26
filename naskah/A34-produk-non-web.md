# A34 · Pesanan lama? Produk Non Web (serial tutorial admin)

- **Status:** naskah versi 2 (pemilik 26 Des 2026: pesanan lama biasanya tercatat di Excel atau di buku, bukan di chat), DISETUJUI pemilik 26 Des 2026 00.14 WIB. Suara dan rekaman belum dibuat.
- **Data:** `naskah/tutorial/A34-produk-non-web.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan (pemilik 25 Des 2026):** Produk Non Web untuk pesanan yang sudah ada sebelum toko memakai Kelolify, atau untuk produk simpel, beserta konsekuensinya.
- **Batas dengan episode lain:** A08 dan A14 hanya menyinggungnya satu kalimat, A09 sengaja tidak membahasnya. Upload produk biasa ada di A04/A05, menambah pelanggan di A12.

## Fakta yang dipegang naskah
Dicoba di layar contoh.kelolify.com 26 Des 2026 dini hari, kecuali yang ditandai (kode).
- Keep & Kirim, cari pelanggan (Keep kosong tetap muncul), Tambah Produk Non Web. Harga dan HPP boleh kosong, SKU opsional.
- Harga Jual = harga normal; diskon level dipotong otomatis. Pengaturan Diskon kosong = ikut level.
- Ready masuk Sudah Ready. Belum Ready berlabel Menunggu Barang, dengan tombol Tandai Ready dan Tetapkan DP.
- Tetapkan DP langsung lunas, wajib memilih Diterima ke, dan menambah Saldo Bank hari itu.
- Harga kosong tampil Harga menyusul, diisi lewat Atur Harga.
- Tandai Ready meminta konfirmasi peramban (OK), lalu pelanggan mendapat notifikasi.
- Tidak ada di menu Produk, PreOrder/Produksi, dan pencarian toko pelanggan. Tetap muncul di menu Stok.
- Berat kosong: Berat kiriman diisi sendiri sebelum ekspedisi bisa dipilih.
- Pesanan batal: stok kembali di halaman Stok, tetapi tidak ditemukan lewat tombol + Produk.
- Impor Excel: Akun, Import & Export Data, kartu Produk Non Web → Keep. Tidak ada kolom DP; nomor harus milik pelanggan terdaftar (kode).
- Laporan produk menulisnya Tanpa Merek (kode, `ProductReportView.tsx`).
- HPP kosong = modal tidak terhitung di laporan (kode).

## Angka contoh (Rahma, Reseller 10%)
| Barang | Hitungan | Hasil |
|---|---|---|
| Gamis Aleena Navy L, 3 pcs, Ready | 250.000 → 225.000 × 3 | 675.000 |
| Diskon khusus 20% / Rp30.000 | dari 250.000 | 200.000 / 220.000 |
| Abaya Alma Hitam M, 2 pcs, Belum Ready | 200.000 → 180.000 × 2 | 360.000 |
| Tagihan gamis + abaya | 1.035.000 − DP 100.000 | 935.000 |
| Koko Fathan, 4 pcs, harga menyusul | 150.000 → 135.000 per pcs | 540.000 |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Pelanggan baru Rahma (Reseller, 08990000123401). Produk: Gamis Aleena Navy L, Abaya Alma Hitam M, Koko Fathan, Bros Mutiara 5 pcs (dibatalkan untuk konsekuensi keempat).
- Koko dibuat Belum Ready, supaya "centang Semua" di Sudah Ready hanya berisi gamis dan abaya (total 1.035.000).
- Urutan rekam mengikuti naskah. Kembalikan diskon ke kosong sebelum menyimpan gamis.
- Data percobaan "UJI A34 …" disamarkan. Data demo episode lain dan setelan toko tidak disentuh.

## Tidak dibahas
Kasir, pesanan tamu, SKU bersama di Excel, Hadiah, pengiriman sampai resi (A16).

## Teks WA pengantar
Halo Kak, ini video cara memasukkan pesanan lama dari Excel atau buku catatan ke Kelolify, tanpa upload produknya dulu. Ada juga konsekuensinya, jadi Kakak tahu kapan sebaiknya produk tetap di-upload.

## Versi tersamar (26 Des 2026)
Nomor WhatsApp Rahma, email admin, dan nomor rekening di 144 potret layar diganti titik (SOP 5ah). Waktu, kotak sorot, dan suara tidak berubah.
