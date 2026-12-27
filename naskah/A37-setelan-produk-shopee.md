# A37 · Stok website dan Shopee selalu sama (serial tutorial admin)

- **Status:** naskah disetujui pemilik 27 Des 2026 15.40 WIB. Suara Laras disetujui 27 Des 17.20 WIB, pratinjau 19.30 WIB, versi akhir (13:47) 21.12 WIB. Saat merekam ketahuan tombol "Nyalakan Potong Stok" hanya ada di TikTok Shop, jadi dua kalimatnya (dulu 39 dan 40) dibuang tanpa suara baru; sisanya 183 kalimat. Nomor kalimat di skrip rekam mengikuti 183 itu.
- **Data:** `naskah/tutorial/A37-setelan-produk-shopee.json` (23 langkah, 183 kalimat, perkiraan 15 menit). SOP: skill `buat-episode` §7b dan §9.
- **Asal:** pemilik 27 Des 2026: bagian owner untuk Shopee dibuat dua video, A36 uang dan A37 setelan serta produk. Rencana disetujui 27 Des 2026.
- **Batas isi:** memproses pesanan di A20 baru; biaya, retur, saldo, iklan, dan laporan di A36.

## Fakta yang dipegang naskah
Dari kode Kelolify `e9e2986` (27 Des 2026): `components/admin/marketplace/{setelan,produk,tautan,buat,impor}/*`, `lib/marketplace/{switchSheet,settingsForm,productTabText,linkPageText,createPageText,importPageText,createChecklist,linkHealth}.ts`. Belum dilihat di toko tersambung; nama tombol dicocokkan ke teks di kode sebelum suara dibuat, belum dilihat di layar. Saat merekam dicek lagi; kalimat yang beda dibuat ulang satu per satu dan dilaporkan ke pemilik.
- Pesanan Shopee memotong stok website saat pesanan siap dikirim, hanya untuk pesanan yang dibuat sejak dinyalakan. Mematikannya ikut mematikan Sinkron stok.
- Sinkron stok hanya mengirim stok, bukan harga. Kenaikan harga dipakai saat produk dibuat.
- Kenaikan harga wajib diisi (0–300, bulat). Produk berstok 0 selalu tersembunyi.
- Hanya ready stock yang bisa ditautkan. Lepas tautan tidak menghapus produk di Shopee.
- Buat massal terbuka sesudah satu produk berhasil dibuat di toko itu. Impor butuh Pesanan dan potong stok menyala serta tarik produk kurang dari sehari.
- Usulan di luar aplikasi (jadwal cek owner, memotret paket sebelum ditutup) = saran, bukan fitur.

## Angka contoh
| Bagian | Angka |
|---|---|
| Kenaikan harga 10% | Gamis Aruna 200.000 → 220.000 |
| Stok berbeda (Sekarang → Jadi) | Black M 12 → 8; Navy L 3 → 5; Khimar Naura 4 → 0 |
| HPP impor 45% | baju 200.000 → modal 110.000 (sama dengan A36) |

## Rencana rekam (sesudah naskah dan suara disetujui)
- Layar asli Kelolify dengan data tiruan; semua tulisan ke server diblok. Toko Contoh Utama (menyala) dan Toko Contoh Cabang (dinyalakan di langkah 4–6).
- Tunik Kirana = contoh Sebagian. Nomor pesanan, ID toko, dan kunci aplikasi disamarkan (SOP 5ah).
- Saklar bertulisan "Tampil untuk reseller dan agen" diucapkan "pembeli yang punya harga khusus" (SOP 5r).

## Tidak dibahas
Pendaftaran Shopee Partner Center dan kunci aplikasi, file Excel untuk toko yang belum terhubung, Kirim lewat Shopee Chat (belum terbuka untuk semua toko), dan setelan khusus TikTok Shop.

## Teks WA pengantar
Halo Kak, ini video cara menyamakan stok website dan Shopee di Kelolify, sekaligus memasukkan produk ke Shopee. Setelah nonton, coba buka Akun, lalu Shopee, dan lihat ada yang merah atau tidak.
