# R41 · PO kebanyakan, konveksi tidak sanggup?

- **Status:** naskah disetujui pemilik 1 Jan 2027 16.04 WIB, suara dibuat (https://claude.ai/artifact/AtYqg24qN6mM8Eg9fSHmb6)
- **Seri:** Sehari Jadi Admin PO, episode 41 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `PoKebanyakanPesanan`
- **Durasi:** ±54 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Kertas pesanan mengalir seperti mobil ke enam jalur, satu jalur satu varian. Begitu hitungan jalurnya sampai 25, palangnya turun, sampai keenamnya tertutup beruntun.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Di form produk PO ada centang **PO terbatas (pakai kuota)**. Kuotanya diisi per varian, boleh sama semua atau beda-beda (`VariasiChecklist.tsx`).
- Sisa dihitung otomatis dari pesanan yang masuk. Angka kuotanya sendiri tidak berubah.
- Halaman produk menampilkan “Kuota PO tersedia: N pcs”, lalu “Kuota PO menipis — sisa N pcs” (`poQuota.ts`).
- Kalau habis, tombol untuk pembeli jadi **Kuota Habis**. Varian lain yang masih ada kuotanya tetap bisa dipesan.
- Admin masih bisa menambah pesanan lewat kuota sesudah konfirmasi, jadi naskah hanya menyebut reseller yang tidak bisa pesan lagi.
- Kelolify tidak tahu kapasitas konveksi. Sari sendiri yang mengisi kuotanya.
- Angka fiktif: 200 pesanan masuk, konveksi sanggup 150. Enam varian × 25 pcs = 150.
- Beda dengan R39 (takut stok tidak habis) dan R23 (tanggal, DP, dan rekap PO).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | PO kebanyakan, konveksi tidak sanggup? | p.o. kebanyakan, konveksi tidak sanggup? |
| 2 | PO Gamis Raya baru tiga hari dibuka. Pesanannya sudah dua ratus pcs, Sari senang sekali. | p.o. Gamis Raya baru tiga hari dibuka. Pesanannya sudah dua ratus pis, Sari senang sekali. |
| 3 | Lalu konveksinya telepon. Bulan ini cuma sanggup seratus lima puluh. Yang lima puluh harus dibatalkan, dikabari satu-satu. | sama |
| 4 | Di Kelolify, centang PO terbatas waktu membuat produknya. Lalu isi kuotanya. Enam varian, masing-masing dua puluh lima pcs. | Di Kelolifai, centang p.o. terbatas waktu membuat produknya. Lalu isi kuotanya. Enam varian, masing-masing dua puluh lima pis. |
| 5 | Tiap ada yang pesan, sisanya langsung dihitung. Reseller juga bisa lihat, tinggal berapa pcs lagi. | Tiap ada yang pesan, sisanya langsung dihitung. Reseller juga bisa lihat, tinggal berapa pis lagi. |
| 6 | Kuotanya habis, reseller tidak bisa pesan varian itu lagi. Jumlahnya pas dengan yang disanggupi konveksi. | sama |
| 7 | Konveksi Anda sanggup berapa pcs sekali PO? Chat kami, demonya gratis. | Konveksi Anda sanggup berapa pis sekali p.o.? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Mesin jahit kecil tertimbun kertas pesanan. Tumpukannya masih terus bertambah dari samping. | PO kebanyakan, konveksi tidak sanggup? |
| 2 | 3–10 dtk | **Awalnya.** Papan angka pesanan naik cepat. Sari menari kecil di mejanya. | PO Gamis Raya · 200 pcs |
| 3 | 10–18 dtk | **Masalah.** Telepon berdering, mesin jahitnya macet. Lima puluh kertas terlempar balik ke meja Sari. | Sanggup: 150 · Batal: 50 |
| 4 | 18–26 dtk | **Kejutan.** Kertas pesanan berbaris ke enam jalur. Tiap jalur punya palang dan papan hitungan. | PO terbatas · Kuota 25 pcs per varian |
| 5 | 26–33 dtk | **Caranya.** Dekat ke satu jalur: sisanya turun tiap ada kertas lewat, angka yang sama tampil di HP reseller. | Kuota PO tersedia: 12 pcs · sisa 3 pcs |
| 6 | 33–38 dtk | **Hasil.** Palangnya turun beruntun di enam jalur. Mesin jahit berjalan tenang. | Kuota Habis · 150 pcs, pas |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Gamis jadi berderet di gantungan, Sari mengangkat jempol ke arah mesin jahit. | Sanggup berapa pcs sekali PO? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
