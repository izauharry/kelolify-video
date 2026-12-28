# R14 · Sudah keep, kok belum dibayar?

- **Status:** naskah disetujui pemilik 28 Des 2026 03.33 WIB; suara disetujui 28 Des 2026 03.44 WIB; pratinjau disetujui 28 Des 2026 08.17 WIB; versi akhir disetujui 28 Des 2026 10.04 WIB
- **Seri:** Sehari Jadi Admin PO, episode 14 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SudahKeepBelumDibayar`
- **Durasi:** perkiraan 48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Jam pasir raksasa berdiri di samping gamis yang terikat pita Keep. Butir terakhir jatuh, pitanya putus, dan gamisnya melompat kembali ke rak.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Batas Keep Ready Stock di Pengaturan Website: sakelar Hangus otomatis dan pilihan 1, 3, 7, 14, 30, 60 hari (`siteSettings.ts`, `AdminWebsiteSettings.tsx`). Berlaku untuk keep baru.
- Keep yang lewat batas dan belum dibayar dibatalkan otomatis, stoknya kembali (migrasi 5170, 10424). Sapuannya tiap 15 menit, pukul 07.05 sampai 22.50 WIB, jadi naskah tidak menjanjikan “detik itu juga”.
- Pelanggan dapat notifikasi Keep Akan Hangus di toko online dalam 24 jam terakhir (jadwal harian 08.17 WIB). Bukan pesan WhatsApp.
- Batas: hanya barang ready stock. Barang PO tidak pernah hangus. Yang sudah masuk tagihan aktif atau sudah dibayar sebagian tidak ikut hangus.
- Nama hari, pembeli, dan jumlah fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Sudah keep, kok belum dibayar? | Sudah kip, kok belum dibayar? |
| 2 | Gamis terakhir di-keep hari Senin. Katanya, nanti aku transfer ya, Kak. Sampai Jumat belum ada kabar. | Gamis terakhir di-kip hari Senin. Katanya, nanti aku transfer ya, Kak. Sampai Jumat belum ada kabar. |
| 3 | Padahal ada tiga orang lain yang mau beli. Barangnya ada di rak, tapi tidak bisa dijual. | sama |
| 4 | Di Kelolify, keep barang ready stock bisa dikasih batas waktu. Misalnya, tiga hari. | Di Kelolifai, kip barang redi stok bisa dikasih batas waktu. Misalnya, tiga hari. |
| 5 | Waktunya hampir habis, pelanggannya dapat notifikasi. | sama |
| 6 | Lewat batas dan belum dibayar, keep-nya hangus otomatis. Stoknya kembali, dan bisa dibeli orang lain. | Lewat batas dan belum dibayar, kip-nya hangus otomatis. Stoknya kembali, dan bisa dibeli orang lain. |
| 7 | Berapa barang di rak Anda yang cuma di-keep? Chat kami, demonya gratis. | Berapa barang di rak Anda yang cuma di-kip? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Satu gamis terikat pita besar bertulisan Keep. Kalender di sebelahnya sobek terus. | Sudah keep, kok belum dibayar? |
| 2 | 3–10 dtk | **Masalah.** Chat “Nanti aku transfer ya, Kak” masuk. Lembar kalender jatuh dari Senin sampai Jumat. | Senin · Selasa · Rabu · Kamis · Jumat |
| 3 | 10–17 dtk | **Puncak masalah.** Tiga pembeli mengantre di depan meja. Sari menunjuk gamis yang masih terikat pita. | Ada barangnya, tidak bisa dijual |
| 4 | 17–23 dtk | **Caranya.** Sari menaruh jam pasir raksasa di samping gamis. HP memperlihatkan pilihan lama keep. | Hangus otomatis · Lama keep 3 hari |
| 5 | 23–28 dtk | **Caranya.** Pasirnya tinggal sedikit. Notifikasi muncul di HP pelanggan. | Keep Akan Hangus |
| 6 | 28–35 dtk | **Kejutan.** Butir terakhir jatuh, pita putus, gamis melompat ke rak. Pembeli pertama di antrean mengambilnya. | Stok 0 jadi 1 · Bisa dibeli lagi |
| 7 | 35–41 dtk | **Ajakan.** Kamera menjauh dari rak yang rapi. | Berapa yang cuma di-keep? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
