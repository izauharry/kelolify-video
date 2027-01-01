# R66 · Harga berubah, siapa yang ubah?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 66 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `HargaBerubahSiapa`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Sari jadi detektif dengan kaca pembesar. Waktu Kelolify masuk, lampu padam dan sidik jari di label harga menyala, lengkap dengan nama dan jamnya.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Tab **Log Aktivitas** ada di Manajemen Admin, khusus super admin, tersimpan satu tahun (`AdminManagement.tsx`, `adminActivityLog.ts`).
- Ubah harga di pesanan tercatat “mengubah harga … pada pesanan … dari … menjadi … per pcs”, lengkap dengan nama admin dan waktunya.
- Harga yang diubah lewat Form Produk tidak tercatat di log ini. Karena itu ceritanya memakai harga di pesanan, bukan harga di halaman produk.
- Di video Sari memegang akun super admin.
- Angka fiktif: Rp180.000 jadi Rp200.000, pukul 14.05.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Harga berubah, siapa yang ubah? | sama |
| 2 | Gamis Nia protes. Kemarin harganya seratus delapan puluh ribu, hari ini di pesanannya jadi dua ratus ribu. | sama |
| 3 | Sari tanya admin pagi, bukan dia. Tanya admin sore, bukan juga. | sama |
| 4 | Di Kelolify, buka Manajemen Admin, lalu Log Aktivitas. Ada nama adminnya, jamnya, dan apa yang diubah. | Di Kelolifai, buka Manajemen Admin, lalu Log Aktivitas. Ada nama adminnya, jamnya, dan apa yang diubah. |
| 5 | Ketemu. Jam dua siang, Dina mengubah harga pesanan itu dari seratus delapan puluh ribu jadi dua ratus ribu. | sama |
| 6 | Dina salah ketik. Harganya dibetulkan, Gamis Nia langsung dikabari. | sama |
| 7 | Kalau ada yang berubah di toko Anda, kelihatan siapa yang ubah? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Label harga di gamis berganti sendiri. Sari menoleh, tidak ada siapa-siapa. | Harga berubah, siapa yang ubah? |
| 2 | 3–10 dtk | **Awalnya.** Chat Gamis Nia, dua harga berdampingan. | Kemarin Rp180.000 · Hari ini Rp200.000 |
| 3 | 10–18 dtk | **Masalah.** Sari dengan kaca pembesar menanyai dua admin, dua-duanya menggeleng. | “Bukan saya” · “Saya juga bukan” |
| 4 | 18–25 dtk | **Kejutan.** Lampu padam, sidik jari di label harga menyala. | Log Aktivitas |
| 5 | 25–32 dtk | **Caranya.** Barisnya membesar jadi kartu catatan. | Dina · 14.05 · Rp180.000 menjadi Rp200.000 |
| 6 | 32–38 dtk | **Hasil.** Label dibetulkan, HP Gamis Nia menyala. | Kembali Rp180.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, kaca pembesar dipakai jadi pemberat kertas. | Kelihatan siapa yang ubah? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
