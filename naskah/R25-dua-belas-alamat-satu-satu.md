# R25 · Dua belas alamat, disalin satu-satu?

- **Status:** naskah disetujui pemilik 31 Des 2026 07.15 WIB, suara 07.40, pratinjau 07.52, versi akhir 19.57 WIB (https://claude.ai/artifact/3kHUFiVnfZzFC4feeSBmu7)
- **Seri:** Sehari Jadi Admin PO, episode 25 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `DuaBelasAlamatSatuSatu`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Gulungan alamat yang panjang jatuh ke satu kotak, lalu sobek beruntun jadi dua belas label. Labelnya terbang dan mendarat di dua belas dus yang sudah berbaris.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d9fc057` (31 Des 2026).

- Fitur tayang 28–29 Des 2026 (#2550, #2551). Admin (Request Kirim, Buat Tagihan + Kirim) dan reseller memakai layar yang sama (`InvoiceShipmentSection.tsx`, `ShipmentStep.tsx`).
- Alamat baru = satu kotak tempel (`AlamatTempelInput.tsx`). Beberapa alamat dipisah dengan satu baris kosong. Layarnya menulis “12 alamat, jadi 12 paket”.
- Nama dan nomor HP dipisah sendiri, kecamatannya ditebak dari direktori kecamatan dan bisa dikoreksi per alamat. Karena itu Sari diperlihatkan mengecek.
- Barang dibagi di langkah **Isi Paket**, lalu langkah **Kurir**: satu kurir untuk semua paket, bisa diganti per paket.
- Satu alamat = satu tagihan = satu paket, dibuat sekaligus (maksimal 20) dan dibayar sekali (`/orders/pay?inv=a,b,c`).
- Beda dengan R15 (nama pengirim dropship). Nomor HP, alamat, dan kecamatan di layar berupa titik (SOP 5ah). Nama dan jumlah fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Dua belas alamat, disalin satu-satu? | sama |
| 2 | Butik Aisyah kirim daftarnya lewat chat. Dua belas pembeli, dua belas alamat. | sama |
| 3 | Sari salin namanya, nomor HP-nya, lalu alamatnya. Baru sampai yang kelima, sudah ada yang tertukar. | Sari salin namanya, nomor hapénya, lalu alamatnya. Baru sampai yang kelima, sudah ada yang tertukar. |
| 4 | Di Kelolify, semua alamat itu ditempel sekaligus di satu kotak. Nama, nomor HP, dan kecamatannya langsung terbaca. | Di Kelolifai, semua alamat itu ditempel sekaligus di satu kotak. Nama, nomor hapé, dan kecamatannya langsung terbaca. |
| 5 | Sari cek sebentar, lalu bagi barangnya ke tiap paket. Kurirnya cukup dipilih sekali. | sama |
| 6 | Dua belas paket, dua belas tagihan, jadinya sekaligus. Butik Aisyah cukup bayar sekali. | sama |
| 7 | Sekali kirim, biasanya Anda dapat berapa alamat? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Gulungan kertas alamat menjuntai dari HP sampai ke lantai. Sari memegang pulpen. | 12 alamat, disalin satu-satu? |
| 2 | 3–8 dtk | **Awalnya.** Chat Butik Aisyah masuk. Dua belas dus kosong berjajar di belakang Sari. | Butik Aisyah · 12 pembeli |
| 3 | 8–15 dtk | **Masalah.** Sari menulis label makin cepat. Label Bu Wati menempel di dus Bu Sinta. | Baru 5, sudah tertukar |
| 4 | 15–22 dtk | **Kejutan.** Gulungannya masuk ke kotak di HP Sari, lalu sobek jadi dua belas label. | 12 alamat, jadi 12 paket |
| 5 | 22–28 dtk | **Caranya.** Label mendarat di dus masing-masing. Gamis dan khimar masuk ke dusnya, satu truk menunggu. | Isi Paket · Kurir |
| 6 | 28–34 dtk | **Hasil.** Dua belas tagihan keluar beruntun dan menumpuk rapi. Satu stempel Lunas mendarat. | 12 tagihan · bayar sekali · Lunas |
| 7 | 34–39 dtk | **Ajakan.** Kamera menjauh. Dua belas dus berangkat, Sari meletakkan pulpennya. | Sekali kirim, berapa alamat? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
