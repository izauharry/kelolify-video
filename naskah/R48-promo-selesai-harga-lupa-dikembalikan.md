# R48 · Promo selesai, harganya lupa dikembalikan?

- **Status:** naskah disetujui pemilik 1 Jan 2027 18.21 WIB; suara Laras disetujui 1 Jan 2027 18.53 WIB; pratinjau disetujui 20.33 WIB; versi akhir disetujui 21.23 WIB (https://claude.ai/artifact/79CJJpgQNGyE1yT3DRHdSi)
- **Seri:** Sehari Jadi Admin PO, episode 48 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `PromoSelesaiHargaLupa`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dua belas label harga berdandan untuk pesta promo seperti Cinderella. Jam berdentang dua belas kali, dan tiap dentang mengembalikan satu label ke harga biasa.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Promo / Cuci Gudang** memotong harga banyak produk dalam satu kampanye (`AdminPromo.tsx`, `PromoEditor.tsx`).
- Ada isian **Mulai** dan **Berakhir**. Teks di aplikasinya: promo berhenti sendiri saat tanggal berakhir lewat, tidak perlu dimatikan manual. Tanggalnya kosong = promo tanpa batas, jadi naskah menyuruh mengisinya.
- Harga pesanan terkunci saat dipesan (A13), jadi pesanan di masa promo tetap memakai harga promo.
- Halaman toko untuk tamu memakai salinan ±5 menit, jadi naskah tidak bilang harganya berubah tepat di detik itu.
- Angka fiktif: 12 model, promo tiga hari, Rp200.000 jadi Rp170.000.
- Beda dengan R38 (diskon karena jumlah) dan R35 (bundling stok lama).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Promo selesai, harganya lupa dikembalikan? | sama |
| 2 | Sari bikin promo tiga hari untuk dua belas model. Harganya diganti satu-satu. | sama |
| 3 | Hari keempat, harga promonya masih terpasang. Butik Aisyah sudah pesan banyak pakai harga itu. | sama |
| 4 | Di Kelolify, buka Promo. Pilih modelnya sekaligus, lalu isi potongannya. | Di Kelolifai, buka Promo. Pilih modelnya sekaligus, lalu isi potongannya. |
| 5 | Isi juga tanggal Mulai dan Berakhir. Lewat tanggal itu, promonya berhenti sendiri. | sama |
| 6 | Harganya kembali seperti biasa. Yang pesan waktu promo tetap dapat harga promo. | sama |
| 7 | Promo terakhir Anda, sudah dikembalikan semua harganya? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Label harga gamis masih memakai pita pesta, padahal kalender di dinding sudah lewat. | Promo selesai, harganya lupa dikembalikan? |
| 2 | 3–10 dtk | **Awalnya.** Sari memasang pita promo ke dua belas label, satu per satu. Jam di dinding berputar. | 12 model · diganti satu-satu |
| 3 | 10–18 dtk | **Masalah.** Kalender sobek ke hari keempat. Pitanya masih terpasang, pesanan Butik Aisyah menumpuk. | Hari ke-4 · masih harga promo |
| 4 | 18–26 dtk | **Caranya.** HP berdiri di meja. Dua belas label berbaris dan pita promonya terpasang dalam satu tekanan. | Promo / Cuci Gudang · 12 produk |
| 5 | 26–33 dtk | **Kejutan.** Tanggal Berakhir terisi, jam besar berdentang. Tiap dentang melepas satu pita, label kembali ke harga biasa. | Mulai · Berakhir · Rp170.000 jadi Rp200.000 |
| 6 | 33–38 dtk | **Hasil.** Etalase rapi lagi. Kertas pesanan dari masa promo tetap bertulisan harga promo. | Pesanan waktu promo: Rp170.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Sari pulang, satu pita tertinggal di anak tangga. | Sudah dikembalikan semua? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
