# A30 · Patokan admin urus supplier (serial tutorial admin)

- **Status:** naskah versi 1 (110 kalimat, 15 langkah, perkiraan ±8 menit), menunggu persetujuan pemilik. Suara dan layar belum dibuat.
- **Data:** `naskah/tutorial/A30-urus-supplier.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Penonton:** admin yang mengurus supplier. Permintaan pemilik 25 Des 2026: patokan belum disetor, belum ready, datang sebagian, catat DP dan riwayatnya, ditambah Pusat Tindakan untuk barang yang lewat estimasi.
- **Batas dengan episode lain:** A07 = cara kerja halaman PreOrder; A29 = Biaya Produksi lengkap (Saldo Merek, tagihan supplier, ongkir, HPP). Di sini hanya di mana mengeceknya dan apa yang langsung dicatat.

## Patokan
| Keadaan | Lihat di | Lalu |
|---|---|---|
| Sudah tutup, belum disetor | PreOrder › Closed PO | Salin & Kirim WA, lalu Submit ke Produksi |
| Kelupaan submit | Pusat Tindakan › PO Menunggu Produksi | Submit ke Produksi di Detail PO |
| Sudah disetor, belum lengkap | Produksi › Dalam Produksi | Isi Estimasi Ready |
| Datang sebagian | Produksi › Belum Ready, Pusat Tindakan › Ready Sebagian | Tagih sisanya |
| Lewat estimasi | Pusat Tindakan › PO Lewat Estimasi Ready | Tanya supplier, Ubah Estimasi Ready |
| DP dan riwayatnya | Detail Produksi › Biaya Produksi, Laporan Biaya Produksi | Catat di DP 1, DP 2, Pelunasan |
| Kapan barang datang | Detail Produksi › Riwayat › Produksi & barang | Cocokkan dengan surat jalan |
| Lengkap, belum lunas | Produksi › Ready, saringan Belum Lunas | Catat Pelunasan |

## Fakta yang dipegang naskah
Dari kode Kelolify `04e85f1` dan dilihat (tanpa mengubah data) di toko contoh 25 Des 2026.
- Admin Handler diatur di detail merek dan harus disimpan; merek yang sudah dipegang hanya bisa dipindahkan Super Admin (`AdminBrandDetail.tsx`).
- Merek Saya muncul bila admin memegang minimal satu merek (`BrandScope.tsx`). Saklar Orderan Saya ada di dalam kartu Pusat Tindakan.
- Closed PO: urutan bawaan Tutup PO terlama; kartu menulis "N pcs belum disubmit" bila baru sebagian (`ClosedPOPanel.tsx`).
- PO Menunggu Produksi memuat dua keadaan: Lewat jadwal tutup (masih Open PO) dan sudah tutup tapi belum submit.
- Barang yang datang sebagian tampil di Dalam Produksi DAN Belum Ready. Jangan ditulis "pindah".
- Batas estimasi: Awal = tanggal 10, Tengah = 20, Akhir = hari terakhir bulan itu. Produk tanpa estimasi tidak muncul di PO Lewat Estimasi Ready.
- PO Lewat Estimasi Ready juga memuat produk yang sudah datang sebagian. Ubah Estimasi Ready butuh izin kelola produk.
- Salin & Kirim WA di Detail Produksi mencantumkan "Tiba x/y pcs". WhatsApp terbuka tanpa nomor, kontaknya dipilih sendiri.
- Riwayat mencatat pcs per varian, jam, dan nama admin. Catatan kedatangan TIDAK tampil di Riwayat, jadi tidak dijanjikan.
- Biaya Produksi dan laporannya butuh izin Biaya produksi & HPP. Laporan tidak menampilkan produk yang sudah ready dan lunas.

## Angka contoh
| Produk (merek Aluna Daily) | Keadaan | Angka |
|---|---|---|
| Gamis Aluna | Closed PO, lalu disubmit | 20 pcs |
| Outer Aluna | tutup 5 hari, belum disubmit | 8 pcs |
| Tunik Aluna | Dalam Produksi, catat DP 1 | 12 × 70.000 = 840.000, DP 300.000, kurang 540.000 |
| Rok Aluna | datang sebagian | 6 dari 10 pcs, kurang 4 |
| Khimar Aluna | estimasi Awal Desember 2026, belum datang | 15 pcs |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Merek, lima produk, dan pelanggan contoh dibuat baru. Data A07 (Safira, Nabila) dan A29 (seri Raisa, Naura Daily) tidak dipakai.
- Tanggal tutup Outer Aluna diatur supaya umurnya lima hari saat direkam. Data lain di Pusat Tindakan disamarkan.
- WhatsApp hanya diperlihatkan sampai isi pesan, tidak dikirim. Alur dicoba dulu di layar sebelum suara dibuat, termasuk Admin Handler, submit, dan Ubah Estimasi Ready.

## Tidak dibahas
- Tambahan stok, barang gagal produksi, batal submit, dan membagi barang datang ke pelanggan (A07).
- Pelunasan massal, Saldo Merek, ongkir, HPP, setelan biaya (A29). Retur ke supplier (A22).

## Teks WA pengantar
Halo Kak, ini video untuk admin yang mengurus supplier: cek PO yang belum disetor, barang yang telat atau baru datang sebagian, sampai catatan DP-nya. Setelah nonton, coba buka Closed PO dan lihat ada yang tertinggal atau tidak ya.
