# A32 · Patokan kerja admin gudang (serial tutorial admin)

- **Revisi 29 Des 2026:** sebagian kalimat diganti untuk alur kirim baru, lihat `naskah/revisi-alur-kirim-baru.md`. JSON-nya yang berlaku.
- **Status:** naskah disetujui pemilik 25 Des 2026 22.32 WIB.
- **Data:** `naskah/tutorial/A32-patokan-admin-gudang.json` (13 langkah, 121 kalimat, perkiraan 9,5 menit). SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** admin gudang dan pemilik toko penyewa, sapaan Anda.
- **Permintaan pemilik 25 Des 2026:** admin gudang menyiapkan barang yang diminta admin pembeli, dilihat dari rekap barang di Pengiriman, supaya sekali jalan ke rak.
  Perannya opsional, kadang dirangkap admin pembeli.
- **Tambahan pemilik 25 Des 2026:** masukkan Scan Packing (langkah 9). Opsional, tetapi berguna supaya tidak salah memasukkan barang ke paket.
- **Seri patokan per peran:** A30 supplier, A31 pembeli, A32 gudang.

## Serah terima dengan A31 (disepakati kedua utas)
1. Admin pembeli memilah di Dikemas, membereskan ongkir, lalu menandai Siap Kirim hanya untuk paket yang benar-benar dikirim.
2. Admin gudang bekerja dari Siap Kirim (Semua Orderan): Rekap Produk, kemas, cetak alamat, Tandai Sedang Dikirim.
3. Barang kurang di rak: gudang mengabari admin pembeli, admin pembeli yang menghubungi pelanggan.
4. Resi dan Kabari: admin pembeli, di Sedang Dikirim, besok paginya karena resi biasanya keluar H+1 (pemilik 25 Des 2026).
5. Jam batas menandai Siap Kirim, contohnya jam 1 siang.
6. Barang datang ditempeli label sesuai varian, disortir per nama admin, lalu dibagi admin pembeli per nama pembeli (pemilik 25 Des 2026). Caranya di A30 dan A31;
   A32 menyebut singkat di langkah 4: gudang menyortir per nama admin, lalu barang diambil sesuai nama di paketnya.
7. Ritme harian dari pemilik: pagi balas chat, siang menyiapkan pesanan, sore kurir datang.

## Fakta yang dipegang naskah
Dibaca dari kode aplikasi (commit 04e85f1), lalu dicoba di toko contoh 25 Des 2026 22.50 WIB dengan data contoh di bawah: tombol, tulisan, dan angkanya sama dengan naskah. Tandai Sedang Dikirim dicoba sampai lembar konfirmasinya saja.
- Nama di layar: **Rekap Produk**, tombolnya di Pengiriman › Siap Kirim (`OrderBoard.tsx`). "Rekap Barang" adalah tombol lain di Keep pelanggan (pesan WhatsApp).
- Isi rekap hanya paket Siap Kirim, mengikuti pilihan Orderan Saya / Semua Orderan (`ShipmentProductRecapClient.tsx`).
- Centang di Semua Orderan dibagi antar-admin dengan nama dan jam; di Orderan Saya hanya di perangkat itu. Hapus Centang di Semua Orderan menghapus centang semua admin.
- Barang kurang: klik angka pcs, tombol minus, label "Kurang N pcs", saran paket yang bisa dikemas utuh (yang lebih dulu ditandai siap didahulukan), saringan Kurang barang, Ada semua.
- Jumlah berubah sesudah dicentang: centang lepas, label "Tadi 1 → sekarang 3". Bisa turun karena batal atau sudah di dus.
- Salin untuk WA dan Cetak / PDF; lembarnya punya kotak centang, nomor paket, Diambil oleh, Dicek oleh.
- Kartu Siap Kirim menampilkan "Ditandai siap: tanggal · nama admin". Penandanya lepas sendiri bila isi, alamat, atau ongkir berubah.
- Scan Packing: tombolnya di kartu Siap Kirim dan di Detail paket (izin `pesanan.packing`). SKU asing "Bukan isi paket ini", SKU yang sudah penuh "Sudah lengkap: …", selesai "Paket lengkap ✓"
  (`PackingScanClient.tsx`; layarnya sudah terekam di A21). Selesai & Kirim langsung memindahkan paket ke Sedang Dikirim. Reset atau membatalkan scan melepas Siap Kirim, jadi tidak diperagakan.
- Izin: Rekap Produk terbuka untuk Kelola pesanan, Kelola pengiriman, atau Scan packing, tetapi halaman Pengiriman (tempat tombolnya) dan Tandai Sedang Dikirim butuh
  Kelola pengiriman. Label alamat: Cetak dokumen pesanan. Susunan izin ini sama dengan contoh orang gudang di A15.

## Angka contoh
| Paket | Khimar Adiba Black | Khimar Adiba Mocca | Tunik Adiba Navy |
|---|---|---|---|
| Vera | 2 | | 1 |
| Desi | 3 | 1 | |
| Rosa | 1 | | 2 |
| Tami (susulan) | | 2 | |

Awal: 3 paket, 10 pcs (6 + 1 + 3). Di rak Black hanya 5, cukup untuk Vera (2) dan Desi (3). Sesudah Tami masuk, Mocca dari 1 jadi 3.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus A32: produk Khimar Adiba dan Tunik Adiba, pelanggan Vera, Desi, Rosa, Tami. Data episode lain tidak dipakai.
- Tandai siap berurutan Vera, Desi, Rosa supaya sarannya sama dengan narasi. Tami ditandai sesudah Mocca dicentang.
- Paket episode lain di Siap Kirim disaring dari layar rekaman, supaya angkanya tetap 3 paket dan 10 pcs.
- Pilihan paket tetap tercentang sesudah Cetak Label Alamat (sudah dicek).
- Data sudah dibuat: Khimar Adiba bc97457e (Black KHMRT1, Mocca KHMRT2), Tunik Adiba 13f0bfcc (Navy TNKDB1); paket Vera 2b000ad8, Desi 569d3c24, Rosa 8646722f, Tami b5e1d667, semuanya lunas, ongkir Gratis, menunggu di Dikemas.
- Saring dari layar: paket "UJI S17 1125 Dina" (609a9c39) di Siap Kirim dan Rekap Produk, badge "Label Dicetak" sebelum langkah cetak, nomor HP toko di label alamat.
- Data contoh disamarkan jadi titik (SOP 5ah, 26 Des 2026, permintaan pemilik sebelum tayang di YouTube): nomor HP, alamat, kode pos, kecamatan, dan email, di semua potret lewat `samarkan-data.py`. Suara dan waktu layar tidak berubah.
- Scan paket Vera: Black, lalu Mocca (ditolak), Black, Navy sampai Paket lengkap. Kamera ditiru seperti A21. Pcs yang sudah di-scan hilang dari Rekap Produk, jadi rekam langkah 3 sampai 7 dulu.
- Hanya disorot: Selesai & Kirim, Hapus Centang, Stok Opname, Perizinan Admin. Jendela cetak dan WhatsApp ditiru.

## Tidak dibahas
Memilah paket, ongkir, dan resi (A16, A31), ukuran kertas dan rincian Scan Packing (A21), barang datang dari supplier (A07, A30), cara Stok Opname (A19).

## Teks WA pengantar
Halo Kak, ini video patokan kerja admin gudang: lihat paket Siap Kirim, ambil barang sekali jalan lewat Rekap Produk, cek isinya dengan Scan Packing, sampai paketnya ditandai dikirim. Kalau ada yang belum jelas, langsung chat ya.
