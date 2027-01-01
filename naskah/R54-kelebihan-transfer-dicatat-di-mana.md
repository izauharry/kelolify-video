# R54 · Kelebihan transfer, dicatat di mana?

- **Status:** naskah disetujui pemilik 1 Jan 2027 18.21 WIB; suara Laras disetujui 1 Jan 2027 18.53 WIB; pratinjau disetujui 20.33 WIB; versi akhir disetujui 21.23 WIB (https://claude.ai/artifact/79CJJpgQNGyE1yT3DRHdSi)
- **Seri:** Sehari Jadi Admin PO, episode 54 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `KelebihanTransfer`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Lembar lima puluh ribu yang lebih melipat dirinya jadi pesawat kertas, terbang dari meja Sari, lalu mendarat di HP Rumah Sekar sebagai saldo.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Kalau nominal pembayaran lebih besar dari sisa tagihan, kelebihannya masuk ke saldo pembeli sesudah pembayarannya dikonfirmasi admin (`overpay.ts`, `CatatPembayaranSheet.tsx`, `PayClient.tsx`).
- Pembeli melihat **Saldo Saya** di Akun, lengkap dengan riwayat masuk dan keluarnya.
- Di halaman bayar ada **Bayar pakai Saldo**, boleh sebagian. Sisanya ditransfer.
- Hanya untuk pembeli yang punya akun. Pembeli umum tidak punya saldo.
- Angka fiktif: tagihan Rp450.000, transfer Rp500.000, saldo Rp50.000. Tagihan berikutnya Rp300.000, sisa transfernya Rp250.000.
- Beda dengan R19 (tagihan dicicil), R21 (refund produksi gagal), dan R31 (satu transfer untuk banyak tagihan).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Kelebihan transfer, dicatat di mana? | sama |
| 2 | Tagihan Rumah Sekar empat ratus lima puluh ribu. Transfernya lima ratus ribu. Katanya, sisanya buat belanja nanti. | sama |
| 3 | Sari tulis di kertas kecil, ditempel di meja. Dua minggu kemudian, kertasnya sudah tidak ada. | sama |
| 4 | Di Kelolify, Sari konfirmasi pembayarannya. Yang lebih lima puluh ribu masuk ke saldo Rumah Sekar. | Di Kelolifai, Sari konfirmasi pembayarannya. Yang lebih lima puluh ribu masuk ke saldo Rumah Sekar. |
| 5 | Saldonya kelihatan di akun Rumah Sekar, lengkap dengan riwayatnya. | sama |
| 6 | Belanja lagi tiga ratus ribu, saldonya dipakai dulu. Transfernya tinggal dua ratus lima puluh ribu. | sama |
| 7 | Uang lebih dari reseller, Anda catat di mana? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari memegang selembar uang lebih, mencari tempat menaruhnya di meja yang penuh. | Kelebihan transfer, dicatat di mana? |
| 2 | 3–10 dtk | **Awalnya.** Tagihan dan bukti transfer Rumah Sekar bersebelahan, selisihnya terlihat. | Tagihan Rp450.000 · Transfer Rp500.000 |
| 3 | 10–18 dtk | **Masalah.** Kertas kecil ditempel di meja. Kipas angin menyala, kertasnya terbang keluar jendela. | Rumah Sekar lebih 50 ribu |
| 4 | 18–26 dtk | **Kejutan.** Sari menekan Konfirmasi. Uang lebihnya melipat jadi pesawat kertas dan mendarat di HP Rumah Sekar. | Kelebihan masuk saldo · Rp50.000 |
| 5 | 26–33 dtk | **Caranya.** HP Rumah Sekar membesar, saldo dan riwayatnya terlihat. | Saldo Saya Rp50.000 |
| 6 | 33–38 dtk | **Hasil.** Tagihan baru datang, saldo menutup sebagian. Sisanya ditransfer, stempel Lunas mendarat. | Rp300.000 · Saldo Rp50.000 · Transfer Rp250.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Kertas kecil tadi lewat di luar jendela. | Anda catat di mana? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
