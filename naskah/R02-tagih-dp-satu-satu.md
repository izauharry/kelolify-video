# R02 · Nagih DP satu-satu

- **Status:** naskah disetujui pemilik 25 Des 2026; suara disetujui pemilik 25 Des 2026 14.04 WIB; pratinjau 1 disetujui pemilik 25 Des 2026 14.58 WIB; render penuh selesai 25 Des 2026, menunggu penilaian akhir
- **Seri:** Sehari Jadi Admin PO, episode 2 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TagihDpSekaligus` (`src/video/TagihDpSekaligus.tsx`)
- **Durasi:** 51,5 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `5cc647e` (25 Des 2026).

- DP diatur di produk (wajib DP, per pcs atau persen); jumlah DP tiap pesanan dihitung Kelolify (`docs/ALUR-ORDER.md`, `products.dp_required`, `dp_mode`).
- Saat PO ditutup, tiap pesanan aktif produk wajib DP langsung mendapat Tagihan DP. Layar konfirmasinya memuat "Tagihan DP terbit untuk 40 pembeli" dan tombol **Ya, Tutup PO** (`TutupPOSheet.tsx`, `src/lib/dp.ts`).
- Selama PO masih dibuka, DP belum bisa dibayar.
- Pelanggan membayar dari menu Tagihan. Saat pelunasan, DP yang sudah dibayar otomatis dipotong (`dp_credit`).
- Sari, nama toko, nama pelanggan, jumlah, dan nominal di video fiktif.
- Batas: hanya produk yang diatur wajib DP. Jangan bilang DP ditagih otomatis lewat WhatsApp.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | PO tutup, DP belum ditagih? | p.o. tutup, d.p. belum ditagih? |
| 2 | Ada empat puluh pemesan, dan semuanya harus ditagih DP. | Ada empat puluh pemesan, dan semuanya harus ditagih d.p. |
| 3 | Sari hitung satu-satu pakai kalkulator, lalu ketik tagihannya di chat. | sama |
| 4 | Baru sampai orang kesembilan, sudah ada yang tanya. DP aku berapa, Kak? | Baru sampai orang kesembilan, sudah ada yang tanya. d.p. aku berapa, Kak? |
| 5 | Di Kelolify, DP cukup diatur sekali, waktu Sari membuat produknya. | Di Kelolifai, d.p. cukup diatur sekali, waktu Sari membuat produknya. |
| 6 | Waktu PO selesai, klik Tutup PO, lalu Ya, Tutup PO. | Waktu p.o. selesai, klik Tutup p.o., lalu Ya, Tutup p.o. |
| 7 | Tiap pemesan langsung dapat Tagihan DP. Jumlahnya sudah dihitung dari pesanannya. | Tiap pemesan langsung dapat Tagihan d.p. Jumlahnya sudah dihitung dari pesanannya. |
| 8 | Pelanggan bayar dari tagihannya sendiri. Nanti waktu pelunasan, DP itu otomatis dipotong. | Pelanggan bayar dari tagihannya sendiri. Nanti waktu pelunasan, d.p. itu otomatis dipotong. |
| 9 | Empat puluh tagihan, cukup sekali tutup PO. | Empat puluh tagihan, cukup sekali tutup p.o. |
| 10 | Mau lihat caranya di toko Anda? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Stempel "PO ditutup" mendarat di kalender, lalu 40 amplop kosong berjatuhan di sekitarnya. | PO tutup, DP belum ditagih? | Stempel, amplop jatuh |
| 2 | 3–13 dtk | **Masalah.** Sari menekan kalkulator. Struknya keluar terus, melewati meja sampai ke lantai. | 40 pemesan, 40 hitungan DP | Kalkulator, printer struk makin cepat |
| 3 | 13–18 dtk | **Puncak masalah (kejutan).** Struk melilit Sari sampai tinggal matanya yang kelihatan. Chat pelanggan ke-10 mendarat di dahinya. | Baru 9 dari 40 · "DP aku berapa, Kak?" | Struk menggulung, chat masuk |
| 4 | 18–23 dtk | **Balik arah.** Gunting memotong struk. Potongannya jatuh rapi jadi satu kartu produk di layar HP. | DP diatur sekali di produk | Gunting |
| 5 | 23–33 dtk | **Caranya.** Layar konfirmasi Tutup PO tampil di HP dan baris "Tagihan DP terbit untuk 40 pembeli" disapu stabilo. Jari menekan Ya, Tutup PO, lalu 40 lembar tagihan terbang ke tiap pemesan. | Klik Tutup PO · Tagihan DP untuk 40 pembeli | Ketuk, lalu kertas terbang beruntun |
| 6 | 33–40 dtk | **Bukti.** Satu lembar tagihan diperbesar: Butik Aisyah, 5 pcs, DP Rp150.000. Stempel "DP lunas" mendarat, lalu lembar pelunasan muncul dengan baris DP dipotong. | Butik Aisyah · 5 pcs · DP Rp150.000 · DP dipotong saat pelunasan | Stempel |
| 7 | 40–43 dtk | **Hasil.** Sari minum teh, kalkulatornya tertutup kain. Penghitung menunjukkan 40 tagihan. | 40 tagihan, sekali tutup PO | Denting cangkir |
| 8 | 43–47 dtk | **Ajakan.** Kamera menjauh dari meja, band navy naik. | Mau lihat caranya? | - |
| 9 | 47–53 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
