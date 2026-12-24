# A03 · Fundamental alur order (serial tutorial admin)

- **Status:** naskah disetujui pemilik 24 Des 2026 10.44 WIB. Suara Laras 119 kalimat (8:04) disetujui 11.03 WIB. Rekaman layar 12 bagian selesai; pratinjau sedang disusun, render penuh menunggu pratinjau di-OK.
- **Data:** `naskah/tutorial/A03-fundamental-alur-order.json`. Tiap kalimat bertanda `tampilan` (`analogi` atau `layar`) dan `adegan` (id di `src/video/tutorial/analogi/daftar.ts`).
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda. Layar HP tegak 9:16.
- **Permintaan pemilik 24 Des 2026:** (08.09) analogi toko fashion tanpa website: buku PO, kresek pesanan, kresek kirim. (08.10) analoginya dianimasikan.
  (09.42) susunannya bergantian tiap langkah: analogi dulu, lalu layar Kelolify. (09.57) layar Kelolify menunjukkan caranya sampai selesai:
  pesanan manual untuk order lewat WhatsApp, Buat Tagihan, Tandai Ready, dan cetak barcode.
- **Urutan episode** (pilihan pemilik 24 Des 2026 10.48 WIB): A04 buat produk ready stock, A05 buat produk PreOrder, A06 pengaturan toko. Karena itu kalimat 2
  diganti sesudah naskah disetujui: "Sebelum membuat produk dan mengatur toko, kita pahami dulu alurnya." (kalimat barunya ditunjukkan ke pemilik bersama suaranya).
- **Suara:** flow ElevenLabs `onWyseWeRvG33qUz3Xdu` ("A03 fundamental alur order - Laras"). Mp3 per kalimat dan gabungannya di
  `/mnt/project-files/video/tutorial-admin/A03-fundamental-alur-order/` (tidak di-commit). Ejaan ucapannya di SOP §7c.
- SOP: `.claude/skills/buat-episode/SKILL.md` §7b dan §7c, plus §9 (serial admin).

## Padanan analogi
| Toko tanpa website | Kelolify |
| --- | --- |
| Buku PO masih dibuka / sudah ditutup | Open PO / Closed PO |
| Pemilik toko menulis pesanan dari WhatsApp | Tambah Pesanan Manual (PO), tombol Pesanan di Keep (ready stock) |
| Nota uang muka | Tagihan DP |
| Memesan ke supplier | Submit ke Produksi |
| Barang datang, stiker nama pemesan | Tandai Ready, Barcode |
| Kresek pesanan (sudah masuk / masih di buku) | Keep (Sudah Ready / Belum Ready) |
| Nota, label Lunas di barang | Tagihan, label Lunas di Keep |
| Barang dikeluarkan dari kresek, amplop uang | Cancel Produk, Saldo Pelanggan |
| Kresek kirim, dilakban, dibawa kurir | Dikemas, Siap Kirim, Sedang Dikirim |

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tidak ada yang disimpan) dan kode Kelolify (`PODetailClient.tsx`,
`ProductionDetailClient.tsx`, `TambahProdukModal.tsx`, `AdminKirimPageClient.tsx`, `TutupPOSheet.tsx`, `siteSettings.ts`).
- PO tertutup otomatis sehari sesudah tanggal Tutup PO (pukul 08.17). Sesudah ditutup, hanya admin yang bisa mengedit atau menambah pesanan.
- Pesanan manual: Tambah Pesanan Manual › pilih pelanggan › Tambah / Pilih Varian › Tambah ke Pesanan › Buat Pesanan. Pelanggan baru ditambahkan di Akun › Pelanggan.
- Produk ber-Wajib DP: Tagihan DP dibuat otomatis untuk semua pemesan saat PO ditutup, dan DP yang dibayar dipotong dari tagihan barang.
- Tandai Ready: angka yang datang bisa dikurangi; pcs dibagi ke pemesan terdepan. Barangnya pindah dari Belum Ready ke Sudah Ready di Keep.
- Barcode: Cetak Semua, Hanya yang Sudah Ready, atau Hanya yang Belum Ready. Satu label per pcs dengan nama pemesannya; tombolnya berbunyi "Cetak n Label".
- Ready stock: stok berkurang saat di-keep. Batas keep dan tempo bayar bawaannya menyala, 7 hari dan 3 hari (Pengaturan Website › Keep & Tagihan).
- Tagihan dibatalkan admin: barangnya kembali ke Keep. Tagihan lewat tempo tanpa bayar batal otomatis: ready stock balik ke stok (bila batas keep menyala),
  barang PO tetap di Keep. Yang sudah dibayar sebagian tidak ikut batal.
- Cancel Produk: ready stock balik ke stok; barang PO yang sudah datang dialihkan ke pemesan lain yang menunggu varian itu, kalau tidak ada masuk Sisa PO.
  Uang yang sudah dibayar masuk Saldo Pelanggan.
- Request Kirim: Item & Qty › Alamat & Kurir › Konfirmasi › Buat Request Kirim. Tagihan Ongkir dibuat bila tarif kurirnya dipilih; paketnya masuk Dikemas.
- Urutan paket: Dikemas › Tandai Siap Kirim › Input Resi & Kirim › Kirim Sekarang (Sedang Dikirim) › Tandai Diterima (Terkirim).

## Rencana rekam (sesudah naskah dan suara disetujui)
- Langkahnya didemokan sampai selesai di toko contoh, dengan data baru yang dibuat khusus untuk video ini. **Data lama toko contoh tidak disentuh.**
- Data baru: PO "Gamis Aisyah" Rp185.000 wajib DP Rp50.000 per pcs, ready stock "Hijab Voal" Rp65.000, dan tiga akun pelanggan contoh baru Rina, Sari, Dewi.
- Urutan pesan harus Rina (2 Olive M), Sari (1 Mocca M, pesanan manual, direkam), lalu Dewi (2 Mocca M), supaya pembagian barang sama dengan analoginya:
  datang 4 dari 5 pcs, Dewi masih menunggu 1.
- Tagihan Rina Rp335.000 (2 gamis + 1 hijab − DP Rp100.000), tagihan Dewi Rp200.000 yang dibatalkan, cancel Sari Rp250.000 ke saldo, paket Rina yang dikirim.
- Batalkan Tagihan memakai dialog bawaan browser yang tidak ikut terekam: buat tiruannya di layar.
- Lewat tempo tidak bisa didemokan (menunggu 3 hari): tampilkan kartu Batas Keep Ready Stock dan Tempo Bayar Tagihan, jangan disimpan.
- Nomor HP, alamat, dan foto bukti memakai data fiktif. Jangan membuka Langganan Toko, Backup & Restore Toko, dan Reset Data.

## Tidak dibahas
Membuat produk (A04, A05), pengaturan toko (A06), dropship dan alamat banyak, voucher dan bundling, retur, kasir, Cek Transfer Otomatis, Sisa PO, gagal produksi.

## Teks WA pengantar
Halo Kak, ini video admin berikutnya: alur order dari PO dibuka sampai paket diterima. Dijelaskan pakai contoh buku PO dan kresek, lalu ditunjukkan caranya di Kelolify. Kalau ada yang belum jelas, langsung chat ya.
