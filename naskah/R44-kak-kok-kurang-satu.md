# R44 · "Kak, kok kurang satu?"

- **Status:** naskah disetujui pemilik 1 Jan 2027 16.29 WIB (https://claude.ai/artifact/6o6Qkz4coxBzU3ugXA1RdU)
- **Seri:** Sehari Jadi Admin PO, episode 44 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `KakKokKurangSatu`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Meja Sari berubah jadi ruang sidang, dengan dus kosong di kursi saksi. Lampu kilat menyala, dan foto isi paket turun dari atas sebagai bukti.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Di Scan Packing, sesudah semua barang terscan, ada tombol **Foto Isi Paket**. Kartu yang sama ada di Detail Pengiriman (`PackingScanClient.tsx`, `PackingPhotoCard.tsx`).
- Fotonya opsional, paling banyak 5 per paket. Jam foto dan nama admin ikut tercatat.
- Sesudah paket berangkat, fotonya terkunci dan tidak bisa dihapus admin.
- Reseller yang punya akun melihatnya di halaman pengiriman mereka (`BuyerPackingPhotosCard.tsx`). Pembeli tanpa akun tidak punya halaman itu, jadi naskah menyebut "dari akunnya".
- Foto terhapus otomatis 1 bulan sesudah paket diterima. Disebut di caption, tidak di narasi.
- Naskah tidak menyalahkan reseller dan tidak menjanjikan semua komplain selesai dengan foto.
- Beda dengan R06 (scan supaya tidak salah warna) dan R26 (pengajuan retur).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Kak, kok kurang satu? | sama |
| 2 | Butik Aisyah baru buka paketnya. Pesan tiga barang, yang ketemu cuma dua. | sama |
| 3 | Seingat Sari, isinya sudah lengkap. Tapi buktinya tidak ada. Mau diganti, rugi. Mau dibantah, tidak enak. | sama |
| 4 | Di Kelolify, sebelum dusnya ditutup, klik Foto Isi Paket. Tiga barangnya kelihatan, jam fotonya ikut tercatat. | Di Kelolifai, sebelum dusnya ditutup, klik Foto Isi Paket. Tiga barangnya kelihatan, jam fotonya ikut tercatat. |
| 5 | Fotonya tersimpan di paket itu. Butik Aisyah juga bisa lihat dari akunnya. | sama |
| 6 | Dicek lagi sama-sama. Khimarnya terselip di lipatan gamis. Tidak ada yang perlu diganti. | sama |
| 7 | Paket dari toko Anda, difoto dulu sebelum ditutup? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dus terbuka di tengah layar. Dua barang keluar, tempat ketiganya kosong dan berkedip. | Kak, kok kurang satu? |
| 2 | 3–10 dtk | **Awalnya.** Butik Aisyah membalik dusnya dan mengguncangnya. Yang jatuh cuma secarik kertas. | Pesan 3 · Ketemu 2 |
| 3 | 10–18 dtk | **Masalah.** Meja naik jadi meja sidang. Sari berdiri di satu sisi, Butik Aisyah di sisi lain, dus kosong di kursi saksi. | Diganti? · Dibantah? |
| 4 | 18–26 dtk | **Kejutan.** Lampu kilat menyala. Foto yang diambil sebelum dusnya ditutup turun dari atas ke meja sidang, tiga barangnya terlihat jelas. | Foto Isi Paket · 09.14 |
| 5 | 26–33 dtk | **Caranya.** Foto yang sama muncul di HP Sari dan HP Butik Aisyah. Tiga barang dilingkari bergantian. | Gamis · Tunik · Khimar |
| 6 | 33–38 dtk | **Hasil.** Gamisnya dibentangkan, khimar jatuh dari lipatannya. Meja sidang turun lagi jadi meja biasa, keduanya tertawa. | Khimarnya ketemu |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Dus berikutnya difoto dulu, baru dilakban. | Difoto dulu sebelum ditutup? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
