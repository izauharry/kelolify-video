# R46 · Harga belum ada, PO ditunda?

- **Status:** naskah disetujui pemilik 1 Jan 2027 16.29 WIB (https://claude.ai/artifact/6o6Qkz4coxBzU3ugXA1RdU)
- **Seri:** Sehari Jadi Admin PO, episode 46 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `HargaBelumAdaPoDitunda`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** PO digambarkan sebagai kereta. Keretanya berangkat dulu membawa pesanan, lalu label harganya menyusul naik motor dan melompat ke gerbong.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Buat Produk Cepat** membuat produk PO tanpa isian harga jual. Di halaman produk tertulis **Harga menyusul**, dan reseller tetap bisa pesan (`QuickProductForm.tsx`, A33).
- Sesudah PO ditutup dan masuk Produksi, harga diisi lewat **Atur Harga**. Pesanan yang sudah masuk ikut terisi, sesuai diskon tiap level.
- Isinya per varian yang dipesan. Di video semua varian satu harga, jadi "isi harganya" tidak berarti satu angka untuk semua produk.
- Reseller memesan tanpa tahu harga pastinya, jadi Sari mengabari dulu sebelum menagih. Kalimat ini sengaja ada di narasi.
- Kalau memakai DP, pilih nominal. DP persen tidak bisa dihitung selama harganya kosong. Ditulis di caption, tidak di narasi.
- Harga yang menyusul tidak ikut dipotong promo.
- Angka fiktif: harga Rp200.000, Reseller diskon 10% jadi Rp180.000, Agen diskon 15% jadi Rp170.000.
- Beda dengan R13 (harga level saat admin sakit) dan R28 (PO yang belum dibuka).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Harga belum ada, PO ditunda? | Harga belum ada, p.o. ditunda? |
| 2 | Model barunya sudah difoto, reseller sudah tanya. Tapi konveksi belum kasih harga. | sama |
| 3 | Sari tunggu sehari, dua hari. Hari ketiga, Rumah Sekar sudah pesan di tempat lain. | sama |
| 4 | Di Kelolify, pakai Buat Produk Cepat. PO dibuka dulu, harganya menyusul. Reseller sudah bisa pesan. | Di Kelolifai, pakai Buat Produk Cepat. p.o. dibuka dulu, harganya menyusul. Reseller sudah bisa pesan. |
| 5 | PO ditutup, harga dari konveksi datang. Di Produksi, klik Atur Harga, lalu isi harganya. | p.o. ditutup, harga dari konveksi datang. Di Produksi, klik Atur Harga, lalu isi harganya. |
| 6 | Pesanan yang sudah masuk ikut terisi, sesuai level masing-masing. Sari kabari harganya dulu, baru ditagih. | sama |
| 7 | Pernah tunda PO karena menunggu harga? Chat kami, demonya gratis. | Pernah tunda p.o. karena menunggu harga? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Kereta PO berhenti di stasiun, palang merahnya turun. Di papan peron, kolom harganya kosong. | Harga belum ada, PO ditunda? |
| 2 | 3–10 dtk | **Awalnya.** Reseller berdatangan ke peron membawa kertas pesanan. Sari menengok jam dan rel yang masih sepi. | Harga dari konveksi: belum ada |
| 3 | 10–18 dtk | **Masalah.** Hari di papan peron berganti tiga kali. Rumah Sekar melambaikan tangan, lalu naik kereta di jalur sebelah. | Hari 1 · Hari 2 · Hari 3 |
| 4 | 18–26 dtk | **Kejutan.** Palangnya terangkat, kereta berangkat membawa pesanan. Dari belakang, label harga mengejar naik motor. | Buat Produk Cepat · Harga menyusul |
| 5 | 26–33 dtk | **Caranya.** Kereta masuk stasiun Produksi. Label harga melompat ke gerbong waktu Sari menekan Atur Harga. | PO ditutup · Atur Harga · Rp200.000 |
| 6 | 33–38 dtk | **Hasil.** Label kecil menempel di tiap gerbong, angkanya beda per level. HP reseller berbunyi lebih dulu, tagihannya menyusul. | Reseller Rp180.000 · Agen Rp170.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Kereta PO berikutnya berangkat tepat jam, motor label harga menunggu di peron. | Pernah tunda PO? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
