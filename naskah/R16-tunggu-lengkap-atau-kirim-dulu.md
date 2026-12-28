# R16 · Tunggu lengkap atau kirim dulu?

- **Status:** naskah disetujui pemilik 28 Des 2026 10.55 WIB; suara disetujui 11.11 WIB; pratinjau disetujui 12.27 WIB; render penuh selesai, versi akhir menunggu persetujuan
- **Seri:** Sehari Jadi Admin PO, episode 16 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TungguLengkapAtauKirimDulu`
- **Durasi:** 46,0 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dua dus kecil dengan ongkirnya masing-masing meluncur ke tengah meja, bertabrakan, dan jadi satu dus. Dua label ongkirnya ikut melebur jadi satu.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Barang di keranjang pembeli terbagi dua: Belum Ready dan Sudah Ready (`OrdersClient.tsx`).
- Di halaman Request Kirim, pembeli mencentang barang yang mau dikirim dan mengatur jumlahnya, lalu mengisi alamat dan kurir (`CustomerShipActionClient.tsx`). Barang dari beberapa PO bisa masuk satu permintaan kirim.
- Yang bisa diminta kirim hanya pcs yang sudah lunas. Karena itu naskah menyebut “sudah ready dan lunas”.
- Satu paket punya satu ongkir. Ongkirnya tetap mengikuti berat, jadi naskah hanya bilang ongkirnya sekali, bukan lebih murah sekian rupiah.
- Barang belum ready yang sudah lunas sebenarnya juga bisa dicentang, tetapi paketnya menunggu barang. Tidak dibahas di video.
- Nama reseller, produk, dan ongkir fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Tunggu lengkap atau kirim dulu? | sama |
| 2 | Butik Aisyah ikut tiga PO. Gamisnya sudah datang, khimarnya juga. Tuniknya masih dijahit. | Butik Aisyah ikut tiga pé-o Gamisnya sudah datang, khimarnya juga. Tuniknya masih dijahit. |
| 3 | Kalau ditunggu lengkap, pembelinya tanya terus. Kalau dikirim satu-satu, ongkirnya bayar berkali-kali. | sama |
| 4 | Di Kelolify, Butik Aisyah bisa lihat sendiri mana yang sudah ready, mana yang belum. | Di Kelolifai, Butik Aisyah bisa lihat sendiri mana yang sudah redi, mana yang belum. |
| 5 | Yang sudah ready dan lunas tinggal dicentang, walaupun beda PO. Lalu klik Request Kirim. | Yang sudah redi dan lunas tinggal dicentang, walaupun beda pé-o Lalu klik Request Kirim. |
| 6 | Gamis dan khimarnya masuk satu paket, ongkirnya cukup sekali. Tuniknya menyusul kalau sudah jadi. | sama |
| 7 | Reseller Anda sering bingung, kirim sekarang atau nanti? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dus terbuka di meja, isinya baru dua dari tiga barang. Sari memegang lakban, ragu mau menutup atau menunggu. | Tunggu lengkap atau kirim dulu? |
| 2 | 3–10 dtk | **Masalah.** Tiga jalur ke meja Sari. Gamis dan khimar mendarat, tunik masih di mesin jahit. | Gamis datang · Khimar datang · Tunik masih dijahit |
| 3 | 10–18 dtk | **Puncak masalah.** Layar terbagi dua. Kiri: chat “Paketku kapan dikirim, Kak?” menumpuk. Kanan: tiga dus kecil, tiap dus ditempeli label ongkir. | Ditunggu, ditanya terus · Dikirim satu-satu, ongkir tiga kali |
| 4 | 18–24 dtk | **Caranya.** HP Butik Aisyah: barangnya terbagi ke Sudah Ready dan Belum Ready. | Sudah Ready · Belum Ready |
| 5 | 24–31 dtk | **Caranya.** Gamis dan khimar dicentang, tombol Request Kirim ditekan. | Beda PO, satu paket |
| 6 | 31–38 dtk | **Kejutan.** Dua dus kecil bertabrakan dan jadi satu dus, label ongkirnya ikut jadi satu. Tunik menunggu di gantungan. | 1 paket · 1 ongkir · Tunik menyusul |
| 7 | 38–44 dtk | **Ajakan.** Kamera menjauh. Dus berangkat, meja Sari rapi. | Reseller yang atur kirimnya |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
