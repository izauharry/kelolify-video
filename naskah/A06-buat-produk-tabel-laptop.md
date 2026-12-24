# A06 · Buat produk seperti Excel, di laptop (serial tutorial admin)

- **Status:** naskah disetujui pemilik 24 Des 2026 16.54 WIB (143 kalimat, 13 langkah). Suara Laras 9:41 selesai, menunggu ACC pemilik. Kalimat 99 disesuaikan karena "Mocca" dan "Moka" terdengar sama. Rekaman belum dibuat.
- **Data:** `naskah/tutorial/A06-buat-produk-tabel-laptop.json`. SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda. Pengaturan toko mundur ke A07.
- **Permintaan pemilik 24 Des 2026 (WIB):** pakai Tambah Produk v2 lewat laptop, pembuka "harga atau diskonnya rumit" dan "seperti Excel", lalu demo sampai
  produknya jadi (15.15); demo tempel Excel (15.19); cara cepat pakai filter (15.20); tarik ke bawah seperti Excel (15.20).
- **Bentuk video:** dua versi, mendatar 16:9 dan tegak 9:16 (pemilik 24 Des 2026). Suara dan rekaman layarnya sama; layar laptop direkam 1120 × 640 supaya tulisannya lebih besar.

## Fakta yang dipegang naskah
Dicoba 24 Des 2026 di contoh.kelolify.com/admin/products/new-v2, layar 1280 × 800, tanpa menyimpan apa pun, dan dicek ke kode Kelolify
(`src/components/admin/productSheet/`, `src/lib/variantSheet.ts`).
- Empat tab: General, Variasi, Harga & Stok, Foto. Tampilan laptop baru muncul di lebar ≥ 1100 px; di 1000 px sudah jadi tampilan HP.
- Centang satu baris = kolomnya muncul di tabel dan terisi angka seragam dari baris itu. Harga tambahan tidak punya Isi otomatis.
- Pilihan % atau Rp untuk diskon hanya tampil selama belum dicentang. Mengganti ke Rp tidak mengubah angkanya (5 persen jadi Rp 5).
- Isi otomatis: 185.000 / XL +10.000 / XXL +20.000 → 195.000 dan 205.000; modal 120.000 / +6.000 / +12.000 → 126.000 dan 132.000; berat 500 / 550 / 600.
- Saring XXL = 4 baris; XL + XXL + Mocca = 2 baris. "Isi yang kosong" tidak menyentuh sel berisi; "Timpa semua" meminta konfirmasi.
- Cari varian harus memakai tanda garis miring ("Navy / L"); "navy l" tidak menemukan apa pun.
- Tarik satu sel menyalin angkanya. Tarik blok lima sel mengulang polanya. Klik dua kali = sampai baris terakhir, dengan konfirmasi bila menimpa ≥ 2 sel.
  Tidak ada deret 1-2-3.
- Salin tabel menyertakan judul kolom. Tempel dari Excel mencocokkan nama warna/ukuran (huruf besar/kecil bebas, urutan bebas), sel kosong tidak
  menghapus angka, baris yang tidak cocok ditulis namanya ("1 baris tidak ditemukan: Moka / S"). Tanpa baris judul ditolak di dialog ini.
- Ctrl V langsung di sel mengisi ke bawah menurut posisi.
- Modal persen: Black XL 195.000, isi 30 → 136.500.
- Harga 18.500 di antara 185.000: sel berwarna, kotak Periksa menyebut Olive / L. Ctrl Z mengembalikannya.
- Diskon kosong = ikut diskon bawaan level. Contoh hitungan harga mitra sudah ada di A04.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus video: Gamis Zahira, merek Naura Daily (dari A04), Black/Navy/Olive/Mocca × S/M/L/XL/XXL. Simpan hanya untuk produk ini.
- `reel.cjs` sekarang memotret layar HP 390 px dengan sentuhan; perlu mode laptop 1280 × 800 dengan tetikus (tarik, Shift klik, Ctrl).
- Excel dibuat sebagai lembar tiruan tanpa logo; disebutkan ke pemilik. Isi yang disalin dan ditempel sama persis dengan data aslinya.
- Klik dua kali kotak kecil didemokan sesudah hasil tarikan diurungkan, supaya tidak muncul konfirmasi.
- "Diskon Reseller/Agen" tampil di layar; narasi menyebut level pertama/kedua (SOP 5r).
- Butuh foto contoh Gamis Zahira empat warna. Daftar Produk memuat barang uji: pakai penyamaran A04.
- Dialog bawaan peramban dan pemilih berkas laptop dibuat tiruannya.

## Tidak dibahas
Tambah Produk dari Link, Buat Produk Cepat, kuota PO, Template Variasi, gudang, Baca ulang dari angka, Kembalikan ke rumus, tab Shopee dan TikTok Shop.

## Teks WA pengantar
Halo Kak, ini video cara mengisi produk yang harga atau diskonnya beda-beda lewat laptop. Tampilannya seperti Excel, bisa ditarik ke bawah, bahkan ditempel langsung dari Excel. Kalau ada yang belum jelas, langsung chat ya.
