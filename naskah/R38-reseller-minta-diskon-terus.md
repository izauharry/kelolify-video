# R38 · Reseller minta diskon terus?

- **Status:** naskah disetujui pemilik 1 Jan 2027 14.34 WIB (https://claude.ai/artifact/8XjLMUwfZW1wodXvPSwHET)
- **Seri:** Sehari Jadi Admin PO, episode 38 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ResellerMintaDiskon`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Tumpukan gamis pesanan menyusun diri jadi tangga. Butik Aisyah naik, dan label harganya turun di tiap anak tangga.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (1 Jan 2027).

- Admin: Akun › **Diskon Grosir** (`/admin/diskon-grosir`, `WholesaleRuleEditor.tsx`). Tiap tingkat berisi **Minimal beli** (pcs) dan **Potongan per pcs** (Rp), sampai 10 tingkat.
- Jumlahnya dihitung per produk dalam satu tagihan. Semua warna dan ukuran satu model dijumlah, model berbeda tidak digabung (`wholesaleDiscount.ts`). Naskah menyebut “gamis yang sama”.
- Potongannya masuk otomatis waktu tagihan dibuat, sebagai baris **Diskon Grosir**, lengkap dengan hitungannya per model (`WholesaleCalcBlock.tsx`).
- Hanya untuk pelanggan yang punya level. Levelnya bisa dipilih, atau semua level. Pembeli umum tidak dapat. Barang promo, bundling, dan hadiah tidak dihitung.
- Angka fiktif: 12 pcs potong Rp5.000, 25 pcs potong Rp10.000. 25 × Rp10.000 = Rp250.000.
- Beda dengan R13 (harga tiap level) dan R35 (paket bundling).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Reseller minta diskon terus? | sama |
| 2 | Butik Aisyah mau ambil dua puluh lima gamis. Ambil banyak, bisa kurang berapa, Kak? | sama |
| 3 | Sari tanya dulu ke pemilik toko. Belum dijawab, Gamis Nia ikut menawar. Kemarin Rumah Sekar dikasih berapa, ya? | sama |
| 4 | Di Kelolify, buka Diskon Grosir, lalu atur sekali. Beli dua belas, potong lima ribu per pcs. Beli dua puluh lima, potong sepuluh ribu. | Di Kelolifai, buka Diskon Grosir, lalu atur sekali. Beli dua belas, potong lima ribu per pis. Beli dua puluh lima, potong sepuluh ribu. |
| 5 | Butik Aisyah buat tagihan dua puluh lima gamis yang sama. Potongannya langsung masuk, dua ratus lima puluh ribu. | sama |
| 6 | Gamis Nia dan Rumah Sekar juga sama aturannya. Sari tidak perlu ingat-ingat lagi. | sama |
| 7 | Reseller Anda biasanya minta potongan berapa? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Tiga reseller berdiri di depan meja, masing-masing mengangkat papan angka tawaran ke arah Sari. | Reseller minta diskon terus? |
| 2 | 3–10 dtk | **Awalnya.** Tumpukan gamis dipesan, chat Butik Aisyah masuk dari samping. | Ambil 25, bisa kurang berapa? |
| 3 | 10–18 dtk | **Masalah.** Label harga di gamis dicoret dan ditempel ulang terus, sampai setebal buku. | Nia: kurang berapa? · Sekar: ??? |
| 4 | 18–26 dtk | **Kejutan.** Gamisnya menyusun diri jadi tangga. Dua anak tangganya menyala, papan tawarannya jatuh. | Diskon Grosir · 12 pcs: −Rp5.000 · 25 pcs: −Rp10.000 |
| 5 | 26–33 dtk | **Caranya.** Butik Aisyah naik sampai anak tangga 25. Baris Diskon Grosir tercetak di tagihannya. | 25 pcs × Rp10.000 · Diskon Grosir −Rp250.000 |
| 6 | 33–38 dtk | **Hasil.** Gamis Nia dan Rumah Sekar naik tangga yang sama. Sari membuang label coretannya. | Aturannya sama, tidak perlu diingat |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Tangga gamisnya berdiri rapi di samping meja Sari. | Biasanya minta potongan berapa? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
