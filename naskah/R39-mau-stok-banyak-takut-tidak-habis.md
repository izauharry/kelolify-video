# R39 · Mau stok banyak, takut tidak habis?

- **Status:** naskah disetujui pemilik 1 Jan 2027 14.34 WIB (https://claude.ai/artifact/8XjLMUwfZW1wodXvPSwHET)
- **Seri:** Sehari Jadi Admin PO, episode 39 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `StokTakutTidakHabis`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Waktu diputar balik. Gamis di rak terbang mundur jadi gulungan kain, lalu dijahit ulang mengikuti kertas pesanan.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (1 Jan 2027).

- Pesanan PO dihitung per warna dan ukuran di Rekap Per Varian, dan tetap bisa berubah selama PO masih buka (fakta yang sama dengan R01).
- Waktu PO ditutup, tagihan DP dibuat untuk pemesan, asal DP sudah diatur di produknya (R02).
- Di Detail PO dan Detail Produksi ada kartu **Tambahan Stok** dengan tombol **Atur Tambahan** (`PoStockExtraSection.tsx`). Isinya jumlah lebih per varian di luar pesanan pembeli. Waktu barangnya datang, kelebihannya bisa masuk Ready Stok.
- Kelolify tidak mengirim pesanan ke konveksi sendiri. Di video Sari yang memesannya.
- Tidak ada janji barang pasti habis. PO hanya membuat jumlah jahitnya mengikuti pesanan; pembeli masih bisa batal.
- Angka fiktif: jahit 300, terjual 180, sisa 120. PO berikutnya: 96 pesanan ditambah 10 stok, jadi 106 pcs.
- Beda dengan R35 (menjual stok lama) dan R23 (kesalahan buka PO).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Mau stok banyak, takut tidak habis? | sama |
| 2 | Bulan lalu, Sari langsung jahit tiga ratus gamis. Jumlahnya dikira-kira saja. | sama |
| 3 | Ternyata pembelinya lagi sepi. Seratus dua puluh gamis masih di rak, modalnya ikut diam di situ. | sama |
| 4 | Coba dibalik. PO dibuka dulu. Di Kelolify, pesanan tiap warna dan ukuran langsung dihitung. | Coba dibalik. p.o. dibuka dulu. Di Kelolifai, pesanan tiap warna dan ukuran langsung dihitung. |
| 5 | PO ditutup, DP-nya ditagih. Baru Sari pesan ke konveksi, sesuai jumlah pesanannya. | p.o. ditutup, dé-pé-nya ditagih. Baru Sari pesan ke konveksi, sesuai jumlah pesanannya. |
| 6 | Mau dilebihkan buat stok? Isi di Tambahan Stok, misalnya sepuluh pcs. | Mau dilebihkan buat stok? Isi di Tambahan Stok, misalnya sepuluh pis. |
| 7 | Di rak Anda, ada berapa pcs yang belum laku? Chat kami, demonya gratis. | Di rak Anda, ada berapa pis yang belum laku? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari memegang satu gamis di depan rak kosong yang sangat tinggi. Raknya bergoyang. | Mau stok banyak, takut tidak habis? |
| 2 | 3–10 dtk | **Awalnya.** Gamis mengalir deras ke rak. Papan angkanya naik sampai 300. | Jahit 300 pcs · kira-kira |
| 3 | 10–18 dtk | **Masalah.** Raknya melengkung keberatan. Uang kertas terselip di antara lipatan gamis, tidak bisa ditarik. | Sisa 120 pcs · modalnya diam |
| 4 | 18–26 dtk | **Kejutan.** Jam dinding berputar mundur. Gamis terbang balik jadi gulungan kain, lalu kertas pesanan datang lebih dulu. | Rekap Per Varian · 96 pcs |
| 5 | 26–33 dtk | **Caranya.** Stempel PO ditutup mendarat. Mesin jahit mengeluarkan gamis, tiap gamis sudah ada namanya. | PO ditutup · pesan 96 pcs |
| 6 | 33–38 dtk | **Hasil.** Sari menaruh sepuluh gamis di satu rak kecil. Sisanya berangkat ke pemesannya. | Tambahan Stok · 10 pcs |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Rak tingginya sudah jadi rak kecil, Sari minum teh di sebelahnya. | Berapa pcs yang belum laku? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
