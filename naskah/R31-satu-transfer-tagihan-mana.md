# R31 · Satu transfer, buat tagihan mana?

- **Status:** naskah disetujui pemilik 1 Jan 2027 00.01 WIB (https://claude.ai/artifact/YGutQk7Nu8jmravj4j6EnR)
- **Seri:** Sehari Jadi Admin PO, episode 31 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SatuTransferTagihanMana`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Lima tagihan terkunci lima gembok. Butik Aisyah memutar satu kunci, gemboknya terbuka beruntun, dan stempel Lunas mendarat di kelimanya.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Pembeli membuka **Tagihan**, lalu klik **Bayar Semua** (`TagihanClient.tsx`). Semua tagihan yang siap dibayar masuk ke satu halaman bayar, totalnya sudah dijumlahkan. Maksimal 20 tagihan per pembayaran (`payPage.ts`).
- Mau sebagian saja: centang tagihannya, lalu **Bayar Sekaligus**. Tidak disebut di narasi.
- Satu transfer cukup satu bukti (`submit_invoice_payment_batch`).
- Admin melihatnya sebagai satu pembayaran **Bayar Sekaligus** dan cukup klik **Konfirmasi** sekali (`PendingPaymentPanel.tsx`). Kelimanya lunas karena yang ditransfer sama dengan totalnya; kalau kurang, uangnya mengisi tagihan terlama dulu.
- Toko yang menyalakan kode unik menambah atau mengurangi beberapa rupiah di nominal transfer, jadi naskah tidak menyebut angka transfer yang persis.
- Beda dengan R03 (mencari uang masuk di mutasi) dan R19 (satu tagihan dibayar beberapa kali). Gabung Tagihan tidak dipakai karena tagihannya jadi satu dan tidak bisa dipisah lagi.
- Nama fiktif. Isi lima tagihan: Rp450.000, Rp275.000, Rp325.000, Rp180.000, Rp270.000, jumlahnya Rp1.500.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Satu transfer, buat tagihan mana? | sama |
| 2 | Butik Aisyah punya lima tagihan di toko Sari. Hari ini transfer sekali, katanya buat semuanya. | sama |
| 3 | Sari buka tagihannya satu-satu, lalu dijumlahkan. Baru sampai yang ketiga, sudah ada chat lain yang masuk. | sama |
| 4 | Di Kelolify, Butik Aisyah tinggal klik Bayar Semua. Lima tagihannya langsung dijumlahkan. | Di Kelolifai, Butik Aisyah tinggal klik Bayar Semua. Lima tagihannya langsung dijumlahkan. |
| 5 | Transfernya sekali, kirim buktinya juga sekali. | sama |
| 6 | Sari cek uangnya, lalu klik Konfirmasi. Lima tagihan lunas bersamaan. | sama |
| 7 | Reseller Anda sering transfer sekali buat banyak tagihan? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari memegang satu lembar bukti transfer di depan lima tagihan yang terkunci gembok. | Satu transfer, buat tagihan mana? |
| 2 | 3–9 dtk | **Awalnya.** Lima tagihan Butik Aisyah berjajar di meja. Chat-nya masuk dari samping. | Kak, aku transfer buat semuanya ya |
| 3 | 9–16 dtk | **Masalah.** Sari mencoba kunci yang berbeda di tiap gembok. Angka di kalkulator dihapus lagi, chat baru menumpuk. | 450.000 + 275.000 + … berapa tadi? |
| 4 | 16–22 dtk | **Caranya.** HP Butik Aisyah: tombol Bayar Semua ditekan. Lima tagihan merapat, totalnya terhitung. | Bayar Semua (5) · Rp1.500.000 |
| 5 | 22–26 dtk | **Sekali kirim.** Satu bukti transfer meluncur dari HP Butik Aisyah ke HP Sari dan berubah jadi satu kunci. | 1 transfer · 1 bukti |
| 6 | 26–32 dtk | **Kejutan.** Sari menekan Konfirmasi. Kuncinya berputar, lima gembok terbuka beruntun, stempel mendarat di tiap tagihan. | Konfirmasi · Lunas |
| 7 | 32–38 dtk | **Ajakan.** Kamera menjauh. Lima tagihan lunas tersusun rapi, Sari minum teh. | Satu transfer, banyak tagihan? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
