# R05 · 200 pcs datang, punya siapa?

- **Status:** naskah disetujui pemilik 25 Des 2026; suara di-ACC 25 Des 19.06 WIB; selesai, versi penuh di-OK pemilik 25 Des 20.12 WIB
- **Seri:** Sehari Jadi Admin PO, episode 5 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BarangDatangPunyaSiapa`
- **Durasi:** perkiraan 50 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Karung pecah dan gamis berhamburan, lalu label nama menempel satu per satu dan gamisnya melompat ke rak masing-masing.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ae09a8f` (25 Des 2026).

- **Tandai Ready** memakai jumlah yang datang per varian, lalu barangnya dibagi urut pesanan paling awal (naskah A07, `docs/ALUR-ORDER.md`). Pemesan yang belum kebagian tetap menunggu.
- Tombol **Barcode** di halaman detail produksi membuka Cetak Barcode. Satu label untuk satu pcs, memuat **nama pemesan**, varian, dan merek (`barcodeLabel.ts`).
- Pilihan **Hanya yang Sudah Ready** mencetak label barang yang sudah datang saja (`ProductionBarcodeModal.tsx`).
- Batas: label hanya untuk varian yang punya SKU, dan perlu printer. Nama pemesan ada di label dari detail produksi, bukan di Cetak Barcode manual.
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Barang datang, ini punya siapa? | sama |
| 2 | Dua ratus gamis datang sekaligus, dan semua pemesannya sudah menunggu. | sama |
| 3 | Satu orang membacakan nama, satu orang menulis label pakai pulpen. Baru setengah karung, sudah ada yang tertukar. | sama |
| 4 | Di Kelolify, Sari isi jumlah yang datang, lalu klik Tandai Ready. Barangnya dibagi otomatis, urut dari yang pesan duluan. | Di Kelolifai, Sari isi jumlah yang datang, lalu klik Tandai Redi. Barangnya dibagi otomatis, urut dari yang pesan duluan. |
| 5 | Lalu klik Barcode. Satu label untuk satu barang, dan nama pemesannya sudah tercetak. | sama |
| 6 | Tinggal tempel, lalu taruh di raknya masing-masing. Dua ratus gamis, semuanya sudah ada namanya. | sama |
| 7 | Masih tulis label pakai pulpen? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Karung besar jatuh ke meja dan pecah. Gamis berhamburan, Sari terlonjak. | Barang datang, ini punya siapa? | Karung jatuh, kain berhamburan |
| 2 | 3–8 dtk | **Masalah.** Gamis menggunung di meja. Chat pemesan muncul di pinggirnya. | 200 gamis · "Kak, punyaku sudah datang?" | Pop chat |
| 3 | 8–17 dtk | **Puncak masalah.** Tangan kiri memegang daftar nama, tangan kanan menulis label. Dua label tertukar, Sari menepuk dahi. | Tulis label satu-satu · Tertukar | Pulpen menulis, jeda hening |
| 4 | 17–26 dtk | **Balik arah.** HP admin berdiri di meja. Jumlah datang diisi, Tandai Ready diklik, lalu daftar pemesan tercentang dari atas ke bawah. | Tandai Ready · Urut dari yang pesan duluan | Klik, centang beruntun |
| 5 | 26–33 dtk | **Caranya (kejutan).** Printer mengeluarkan pita label. Tiap label melesat dan menempel ke gamisnya. | Butik Aisyah · Gamis Nia · Rumah Sekar | Printer label, tempelan beruntun |
| 6 | 33–40 dtk | **Hasil.** Gamis berlabel melompat ke rak yang bernama sama. Meja kosong, Sari tersenyum. | 200 gamis, semua ada namanya | Kain mendarat lembut |
| 7 | 40–44 dtk | **Ajakan.** Kamera menjauh dari meja. | Masih tulis label pakai pulpen? | - |
| 8 | 44–50 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
