# A21 · Cetak label barang dan Scan Packing (serial tutorial admin)

- **Status:** versi 1 disetujui pemilik 25 Des 2026, 07.21 WIB.
- **Diperbarui 26 Des 2026:** nomor WA, email, alamat, dan resi contoh diganti titik di semua layar (`samarkan-data.py`, SOP 5ah) sebelum diunggah ke YouTube. Suara dan waktu tetap.
- **Data:** `naskah/tutorial/A21-cetak-label-dan-scan-packing.json` (21 langkah, 162 kalimat, perkiraan 12,5 menit). SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda.
- **Topik:** ditafsirkan dari usulan urutan di episode 16 (barcode, Pengaturan Print, Scan Packing); belum dikonfirmasi pemilik.
- **Batas isi:** A16 sudah menyinggung Scan Packing dan Cetak Alamat, A19 membahas scan untuk Stok Opname. Di sini fokusnya kertas, label barang, dan scan isi paket.

## Fakta yang dipegang naskah
Dilihat di layar contoh.kelolify.com 25 Des 2026, tanpa menyimpan apa pun: Cetak Barcode, Daftar Cetak, form template di lima jenis dokumen (surat jalan dilihat
di format thermal), Stasiun Cetak, antrean Scan Packing, layar scan satu paket. Alur scan, foto, label resi, dan Selesai & Kirim dijalankan dengan paket percobaan
25 Des 2026: hasil layarnya sama dengan naskah, tidak ada kalimat yang berubah. Sisanya dibaca dari kode aplikasi.
- Template barcode bawaan form: A4 210 × 297, label 64 × 34, 3 kolom, jarak 0 = 24 label per halaman (terbaca di form). 30 label = 2 lembar.
- Kode tempel mulai dari 1 tiap kali cetak. Label Resi bawaan 100 × 100 mm; berat dan ongkir bawaannya tidak dicetak.
- Ongkir di label dropship ikut terbaca pembeli akhir (keterangan di form). Struk surat jalan thermal dropship menyembunyikan logo, harga, dan tagihan.
- Stasiun Cetak: satu per toko, hanya PC Windows, struk menunggu maksimal 3 menit (`PRINT_JOB_TTL_MINUTES`), pilihan rutenya berlaku per HP.
- Jumlah label bawaan = stok; produk berstok 0 jumlahnya 0. Label dari detail produksi memuat nama pemesan, label manual tidak.
- Scan: satu scan satu pcs. SKU di luar paket "Bukan isi paket ini", SKU yang sudah penuh "Sudah lengkap: …", keduanya tidak dihitung.
- Selesai & Kirim (mig 8250) hanya tampil bila isi lengkap, tidak ada barang yang ditunggu, dan ongkirnya beres (termasuk Kirim Tanpa Lunas).
- Foto maksimal 5, terkunci sesudah dikirim, terhapus otomatis 1 bulan sesudah Terkirim (mig 7310).
- Sesudah dikirim, jejak scan dibuka dari Detail Pengiriman › Buka Scan Packing.
- Izin: "Scan packing pengiriman" (`pesanan.packing`) dan "Cetak dokumen pesanan" (`pesanan.cetak`).

## Rencana rekam (sesudah naskah disetujui)
- Data baru khusus A21: produk **Khimar Aisha** (Dusty, Black, Navy, stok 10) dan pelanggan **Ratih** dengan satu paket Dusty 2 + Black 1, ongkir beres.
- Urutan: Cetak Barcode (langkah 11–12, 10 per warna = 30 label) direkam SEBELUM pesanan Ratih dibuat, karena jumlah label mengikuti stok.
- "Batalkan" membatalkan scan benar yang terakhir, walau scan sesudahnya ditolak. Rekam dengan urutan yang tidak membingungkan.
- Data dibuat lewat `scripts/rekam/A21-langkah.cjs`. Paket percobaan "UJI A21 …" tidak boleh tampil di video.
- Selesai & Kirim hanya bisa direkam sekali per paket.
- Pengaturan Print toko contoh tidak disimpan: tombol Simpan dan Pakai Ini dijawab tiruan (pola `A11-samarkan.js`). Stasiun Cetak juga tiruan.
- Kamera dan jendela cetak tidak ikut terpotret: dibuat tiruannya di halaman, dengan label asli dari pembuat label aplikasi.
- Antrean Scan Packing penuh paket "UJI …": tampilkan hanya paket contoh.

## Tidak dibahas
Isi ongkir, gabung paket, dan resi (A16), Stok Opname (A19), scan pesanan Shopee dan TikTok Shop (A20), Rekap Produk per gudang.

## Teks WA pengantar
Halo Kak, ini video cara mencetak label barang, mengatur ukuran kertasnya, lalu scan isi paket supaya tidak ada yang salah warna atau kurang. Kalau ada yang belum jelas, langsung chat ya.
