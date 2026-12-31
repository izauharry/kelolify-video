# R30 · Reseller setia, dapat apa?

- **Status:** naskah disetujui pemilik 31 Des 2026 23.09 WIB (https://claude.ai/artifact/X4mgqGVX5LHrevqzTvF8Kq)
- **Seri:** Sehari Jadi Admin PO, episode 30 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ResellerSetiaDapatApa`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Tiap tagihan lunas menjatuhkan koin ke toples Butik Aisyah. Toplesnya penuh, tutupnya terpental, dan khimar berpita melompat keluar.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Akun › **Program Poin** (`AdminLoyalty.tsx`, `src/lib/loyalty.ts`). Toko sendiri yang membuat aturannya, jadi naskah memakai kata “misalnya”.
- Contoh di video: tiap belanja Rp100.000 dapat 10 poin. Tagihan Rp1.500.000 = 150 poin, tagihan Rp1.000.000 = 100 poin, jumlahnya 250. Poin dihitung per tagihan dan ongkir tidak ikut dihitung.
- Poin masuk saat tagihannya lunas. Pembeli tanpa akun dan belanja di kasir tidak dapat poin.
- Reseller melihat jumlahnya di **Poin Saya** (`PoinClient.tsx`).
- Hadiah dari produk Ready Stock tayang 30 Des 2026 (#2557): begitu ditukar, barangnya langsung masuk Keep, sudah lunas. Ongkirnya tetap dibayar reseller saat Request Kirim, jadi naskah tidak menyebut “gratis ongkir” atau “langsung dikirim”.
- Harga hadiah 250 poin dan nama reseller fiktif. Beda dengan episode tutorial A38 yang menjelaskan semua setelannya.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Reseller setia, dapat apa? | sama |
| 2 | Butik Aisyah belanja tiap bulan di toko Sari. Sari mau kasih hadiah, tapi buat siapa saja? | sama |
| 3 | Sari buka tagihan lama satu-satu, lalu dijumlahkan di buku. Baru dua reseller, sudah salah hitung. | sama |
| 4 | Di Kelolify, aturan poinnya cukup dibuat sekali. Misalnya, tiap belanja seratus ribu, dapat sepuluh poin. | Di Kelolifai, aturan poinnya cukup dibuat sekali. Misalnya, tiap belanja seratus ribu, dapat sepuluh poin. |
| 5 | Tagihannya lunas, poinnya masuk sendiri. Butik Aisyah bisa lihat jumlahnya di Poin Saya. | sama |
| 6 | Poinnya sudah cukup? Tukar jadi khimar. Hadiahnya langsung masuk Keep, dan sudah lunas. | Poinnya sudah cukup? Tukar jadi khimar. Hadiahnya langsung masuk kip, dan sudah lunas. |
| 7 | Reseller Anda yang paling setia, sudah dapat apa? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Butik Aisyah berdiri di depan meja Sari dengan tumpukan tas belanja. Sari menyodorkan tangan kosong. | Reseller setia, dapat apa? |
| 2 | 3–9 dtk | **Awalnya.** Kalender sobek tiga lembar, tas belanjanya bertambah. Sari memegang satu kotak kado. | Butik Aisyah · belanja tiap bulan |
| 3 | 9–16 dtk | **Masalah.** Tagihan lama menumpuk, angka di buku dicoret berkali-kali. | Totalnya berapa ya? |
| 4 | 16–23 dtk | **Caranya.** Bukunya menutup. Papan aturan turun, toples kosong berlabel Butik Aisyah mendarat di meja. | Program Poin · Rp100.000 = 10 poin |
| 5 | 23–29 dtk | **Poin masuk.** Stempel Lunas mendarat dua kali, koin jatuh ke toples. Angka di HP Butik Aisyah naik sampai 250. | Lunas · +150 · +100 · Poin Saya 250 |
| 6 | 29–36 dtk | **Kejutan.** Toples penuh, tutupnya terpental, khimar berpita melompat ke rak Keep Butik Aisyah. | Tukar 250 poin · Hadiah · Lunas |
| 7 | 36–41 dtk | **Ajakan.** Kamera menjauh. Butik Aisyah memeluk khimarnya, reseller lain melirik toplesnya sendiri. | Reseller Anda sudah dapat apa? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
