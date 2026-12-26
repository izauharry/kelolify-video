# R12 · Omzet besar, untungnya berapa?

- **Status:** naskah disetujui pemilik 26 Des 2026 00.52 WIB; suara di-ACC 26 Des 2026 01.02 WIB; animasi dibuat, pratinjau 1 di-ACC 26 Des 2026 07.05 WIB; selesai, versi akhir di-OK 26 Des 2026 12.02 WIB
- **Seri:** Sehari Jadi Admin PO, episode 12 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `OmzetBesarUntungnyaBerapa`
- **Durasi:** perkiraan 50 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Uang masuk deras ke celengan besar yang bagian bawahnya bocor ke kotak modal dan kotak biaya. Celengannya lalu jadi bening, dan sisa untungnya kelihatan.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `32b6f71` (26 Des 2026).

- **Laporan Laba Rugi**: Penjualan Bersih dikurangi Modal Barang Terjual = Laba Kotor, lalu dikurangi Biaya Operasional = Laba Bersih (`plReport.ts`).
- **Laba per Tagihan Lunas** punya tabel Tagihan Rugi, rugi terbesar dulu (`invoiceProfitReport.ts`).
- Syarat: modal barang dan biaya sudah dicatat. Karena itu naskah mengucapkan "asal modal dan biayanya dicatat".
- Penjualan dihitung saat barangnya lunas dan sudah tersedia. Laba per tagihan belum dikurangi biaya operasional.
- Laba Rugi hanya bisa dibuka Super Admin, jadi yang membukanya di cerita adalah pemilik toko, bukan Sari.
- Angka contoh: penjualan Rp26.000.000 − modal Rp15.600.000 − biaya Rp6.000.000 = untung Rp4.400.000. Semuanya fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Omzet besar, untungnya berapa? | sama |
| 2 | Bulan ini omzetnya dua puluh enam juta. Tapi saldo di rekening segitu-segitu saja. | sama |
| 3 | Pemilik toko tanya ke Sari, uangnya ke mana? Catatan modal ada di buku, biayanya tercecer di struk. | sama |
| 4 | Di Kelolify, buka Laporan Laba Rugi. Penjualan dikurangi modal barang, dikurangi biaya, lalu kelihatan untung bersihnya. | Di Kelolifai, buka Laporan Laba Rugi. Penjualan dikurangi modal barang, dikurangi biaya, lalu kelihatan untung bersihnya. |
| 5 | Asal modal dan biayanya dicatat, hitungannya sudah jadi. | sama |
| 6 | Mau tahu tagihan mana yang rugi? Buka Laba per Tagihan Lunas. Yang ruginya paling besar ada di paling atas. | sama |
| 7 | Bulan ini toko Anda untung berapa? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Celengan besar di tengah meja, uang masuk deras dari atas samping. | Omzet besar, untungnya berapa? | Koin beruntun |
| 2 | 3–9 dtk | **Masalah.** Angka omzet naik cepat sampai Rp26.000.000. Buku tabungan di sebelahnya tidak bergerak. | Omzet Rp26.000.000 · Saldo segitu saja | Angka berputar |
| 3 | 9–16 dtk | **Puncak masalah.** Pemilik toko datang bertanya. Sari membalik celengan, yang jatuh cuma struk dan kertas catatan yang makin menumpuk. | Uangnya ke mana? | Struk berjatuhan |
| 4 | 16–25 dtk | **Kejutan.** Celengannya jadi bening. Kelihatan uangnya mengalir ke kotak Modal, lalu ke kotak Biaya. Sisanya tinggal di dasar. | Modal Rp15.600.000 · Biaya Rp6.000.000 · Untung Rp4.400.000 | Air surut, denting |
| 5 | 25–29 dtk | **Caranya.** HP pemilik toko menampilkan Laporan Laba Rugi dengan angka yang sama. | Laba Bersih Rp4.400.000 | Klik |
| 6 | 29–36 dtk | **Tagihan rugi.** Lembar tagihan berbaris. Yang rugi naik ke paling atas dan ditandai. | Tagihan Rugi · rugi terbesar di atas | Kertas bergeser |
| 7 | 36–41 dtk | **Ajakan.** Mejanya bersih, celengan bening di tengah. Kamera menjauh. | Toko Anda untung berapa? | - |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
