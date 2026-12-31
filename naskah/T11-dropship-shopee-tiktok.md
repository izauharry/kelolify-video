# T11 · Jual di Shopee dan TikTok Shop (serial tutorial pembeli)

- **Revisi 29 Des 2026:** sebagian kalimat diganti untuk alur kirim baru, lihat `naskah/revisi-alur-kirim-baru.md`. JSON-nya yang berlaku.
- **Status:** naskah, 6 kalimat alamat pickup, dan suara 50 kalimat disetujui pemilik 23 Des 2026 (terakhir 20.52 WIB). Suara lengkap 56 kalimat (flow ElevenLabs `Tq0zeiPJF70YZzxRaFzs`, jangan dibuat ulang). Kalimat 27 ditambah "pilih Tanpa brand" saat rekam karena TikTok Shop mewajibkannya. Rekaman selesai (243 dtk). Pratinjau 1 di-OK pemilik 23 Des 22.31 WIB. Render penuh selesai di PC (4:14, 59,6 MB, qa-visual lolos). Data episode: `naskah/tutorial/11-dropship-shopee-tiktok.json`.
- **Topik diminta pemilik 23 Des 2026.** Penerima video: mitra toko yang punya toko Shopee atau TikTok Shop.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat; 5x khusus akun seller).

## Fakta yang dipegang naskah
Kode Kelolify (`src/components/dropship/*`, `ShopeeStockOpnameSection.tsx`, `TikTokStockOpnameSection.tsx`), dibaca 23 Des 2026:
- Menu tampil di Akun Saya hanya bila toko menyalakannya dan (bawaan) pembelinya sudah mitra. Hanya produk ready stock.
- Template wajib dari toko Shopee/TikTok Shop milik mitra sendiri, diingat di perangkat itu. TikTok: 1 file per kategori induk, maks 6.
- Harga = harga normal + Markup (bawaan 20%), dibulatkan ke atas ke Rp1.000. Tunik Alnaira Rp65.000 + 20% = Rp78.000.
- Tombol: Pilih template Shopee saya, Download N produk, lembar "Siap diunduh", Unduh File Shopee / Unduh File TikTok Shop.
- TikTok: lembar pratinjau punya daftar kategori; yang belum dipilih dilewati sampai diklik Pilih.
- Update Stok: file dicocokkan lewat SKU; produk yang tidak dijual lagi ditulis 0; stok website tidak berubah.

Seller Center dilihat langsung 23 Des 2026 (hanya membuka halaman dan menu):
- Shopee: Produk Saya › Pengaturan Massal › Mass Upload (tab Download Template: Template Dasar / Template Kategori; tab Upload File:
  Pilih File). Mass Update (Template: Informasi Penjualan, tombol Buat). Belum Ditampilkan › Draf: Ubah, Tampilkan.
- TikTok Shop: Kelola produk › Tindakan sekaligus › Unggah sekaligus (Langkah 1 Unduh templat: platform, kategori, brand; Langkah 2
  Unggah spreadsheet). Kelola stok › Tambah stok sekaligus › Unduh semua SKU, lalu Langkah 2 unggah daftar yang sudah diedit.
- Alamat pickup Shopee: Pengaturan Pengiriman › Pengaturan Alamat › Tambah Alamat Baru, centang "Jadikan Sebagai Alamat Toko" (ada juga
  "Pilih sebagai Alamat Pengembalian"). TikTok Shop: Logistik › Gudang › Semua gudang pick-up › Ubah. Alamat dan nomor asli wajib ditutup.
- Petunjuk di aplikasi Kelolify menulis "Batch Upload" dan tab "Upload"; di layar aslinya "Unggah sekaligus" dan "Upload File".

## Terbukti saat rekam
- Brand wajib dipilih sebelum Unduh templat TikTok Shop bisa diklik; pilihannya "Tanpa brand".
- Dua kategori induk TikTok menghasilkan .zip, sedangkan TikTok Shop hanya menerima .xlsx. Video memilih produk satu kategori induk (Muslim Fashion).
- Dua sakelar Dropship toko contoh dinyalakan untuk rekam, lalu dimatikan lagi (dicek 23 Des 2026).

## Cara rekam
- `scripts/rekam/11-siapkan.cjs` (sakelar, sesi Rima), `11-tutup-data.py` (potret Seller Center disensor), `11-buat-file-stok.py` (file contoh), `11-dropship-shopee-tiktok.cjs --bagian=1..5`, `11-tutup-nomor.py`, `--gabung`, lalu `11-koreksi-bingkai.py`.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Toko contoh: nyalakan Dropship Shopee dan Dropship TikTok Shop sementara, matikan lagi sesudah rekam. Akun Rima.
- Seller Center: potret layar di Chrome pemilik, klik dan unggah dibuat sebagai animasi (5x).
- Template asli dibutuhkan supaya layar Kelolify bisa memprosesnya: diunduh dari akun seller bila pemilik mengizinkan.
- File stok: file contoh buatan sendiri berisi SKU toko contoh, bukan data toko pemilik.
- Bagian pesanan berhenti sebelum Request Kirim terkirim.

## Teks WA pengantar
Halo Kak, ini cara jual produk kami di Shopee dan TikTok Shop. Kalau menu Dropship belum ada di Akun Saya, kabari admin ya. Penting: alamat pickup di Shopee dan TikTok Shop harus alamat toko kami, supaya kurir tidak salah jemput. Belum punya alamatnya? Tanya admin.
