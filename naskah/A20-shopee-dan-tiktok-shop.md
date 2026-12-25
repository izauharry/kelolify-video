# A20 · Kelola pesanan Shopee dan TikTok Shop (serial tutorial admin)

- **Status:** naskah (28 langkah, 254 kalimat) disetujui pemilik 25 Des 00.35 WIB, satu video. Suara Laras 18:15 disetujui 01.11 WIB. Layar 28 langkah selesai direkam; pratinjau (18:26) disetujui 06.32 WIB, render penuh selesai di PC pemilik 08.12 WIB, semua cek lolos. Judul langkah di bar dipendekkan (lihat JSON naskah).
- **Data:** `naskah/tutorial/A20-shopee-dan-tiktok-shop.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Permintaan pemilik (25 Des 2026 00.12 WIB):** cara pakai dan setelan di Kasir Marketplace serta tab di Edit Produk, beberapa skenario sedetail mungkin, akun dianggap sudah terhubung.
- **Cakupan:** tab Shopee dan TikTok Shop di Edit Produk; logo dan saringan di daftar Produk; delapan tab Kasir Marketplace (`/admin/marketplace`).
- **Tidak dibahas:** menghubungkan akun, tarik produk dan tautan massal, impor produk, setelan di Pengaturan › Shopee / TikTok Shop, tombol Order Via, cara kerja di aplikasi seller.
- **Alamat pickup (SOP 5u):** tidak berlaku, karena penontonnya pemilik barang sendiri, bukan pembeli yang dropship. Naskah sengaja memakai "di Shopee" / "aplikasi marketplace".

## Fakta yang dipegang naskah
Dari kode Kelolify (`components/admin/marketplace/`, `lib/marketplace/`, `lib/tiktok/`, `docs/LAPORAN-FITUR.md`), dibaca 25 Des 2026.
- Tab di Edit Produk tampil bila ada koneksi aktif, izin `marketplace.integrasi`, dan produk sudah tersimpan. Hanya ready stock.
- Simpan tautan menampilkan pratinjau perubahan stok dulu. Beberapa produk marketplace bisa memakai satu stok varian.
- Jeda Shopee: stok tidak dikirim. Jeda TikTok Shop: stok tidak dikirim dan pesanannya tidak memotong stok otomatis.
- Buat di Shopee: dibuat tersembunyi lalu tertaut; bisa langsung ditampilkan. Buat di TikTok Shop: ditinjau dulu.
- Harga tidak ikut berubah sesudah produk dibuat. Varian tertaut yang dihapus atau dinonaktifkan: stok marketplace dikirim 0.
- Stok dipotong waktu pesanan siap dikirim. Scan kemas hanya mencocokkan isi, tidak mengubah stok.
- Batas kirim kuning bila kurang dari 6 jam, merah bila lewat.
- Batal sebelum Selesai Dikemas: stok kembali sendiri. Sesudahnya: batalkan di Kasir. Sesudah diambil kurir: lewat Retur.
- Dana: laporan resmi > otomatis > manual. Mode biaya otomatis Shopee dan TikTok Shop di PROD = aktif (dicek baca-saja 25 Des 2026).
- Logo di daftar Produk (tab Ready Stock, `linkHealth.ts`): Tertaut semua, Sebagian, Dijeda (kuning), Bermasalah (merah); belum tertaut = tanpa logo.
  Logonya membuka tab marketplace produk itu. Saringan: Semua, Belum tertaut, Tertaut, Bermasalah.
- Retur muncul otomatis, stok baru bertambah saat barang diterima. Layak kembali ke stok, Rusak tidak. Refund Saja: stok tetap.
- Tarik Dana menambah Saldo Bank. Laba di Laporan = penjualan bersih dikurangi biaya, PPh 22, HPP, dan potongan saldo.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Toko contoh tidak punya koneksi Shopee atau TikTok Shop (dicek 25 Des 2026). Layarnya asli, isinya jawaban tiruan di peramban perekam, seperti
  `scripts/rekam/A15-tiruan.cjs`. Semua tulisan diblok, jadi data toko contoh tidak berubah. Cara ini
  sudah dicoba 25 Des 2026 di semua layar yang dipakai dan tampil benar (`A20-tiruan.cjs`, `A20-tiruan-kasir.cjs`).
- Data fiktif: Gamis Aruna (Black, Navy), nomor pesanan karangan, contoh Rp370.000 / Rp318.000 / Rp52.000 dan Tarik Dana Rp2.000.000.
  Angka stok 5 jadi 12 harus sama dengan yang tampil di layar.
- Laporan ke pemilik menyebut bahwa isi layar marketplace adalah data tiruan.

## Teks WA pengantar
Halo Kak, ini video cara mengurus Shopee dan TikTok Shop dari Kelolify: menautkan produk, mengemas pesanan, mencatat retur, sampai melihat untungnya. Setelah nonton, coba tautkan satu produk dulu ya.
