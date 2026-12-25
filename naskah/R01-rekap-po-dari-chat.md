# R01 · Rekap PO sampai tengah malam

- **Status:** naskah disetujui pemilik 25 Des 2026; suara disetujui pemilik 25 Des 2026 14.04 WIB; gaya animasi disetujui pemilik 25 Des 2026 14.19 WIB; render penuh selesai 25 Des 2026, menunggu penilaian akhir
- **Seri:** Sehari Jadi Admin PO, episode 1 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `RekapPoDariChat` (`src/video/RekapPoDariChat.tsx`)
- **Durasi:** 50,4 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `5cc647e` (25 Des 2026).

- Pelanggan memesan sendiri di toko online: memilih warna, ukuran, dan jumlah (`docs/ALUR-ORDER.md`).
- Selama PO masih dibuka, pelanggan bisa mengedit pesanannya sendiri (`docs/ALUR-ORDER.md` "Edit pesanan PO").
- Halaman detail PO punya tab **Rekap Per Varian** (jumlah per varian) dan **Rekap Per Pelanggan** (varian, jumlah, catatan tiap pelanggan) (`src/components/admin/PODetailClient.tsx`).
- Rekap Per Varian bisa diunduh lewat tombol **Download PDF** (berkas yang sama).
- Sari, nama toko, nama pelanggan, jumlah, dan nominal di video fiktif.
- Batas: jangan bilang pesanan dari chat WhatsApp terbaca otomatis. Pelanggan memesan lewat toko online.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Masih rekap PO dari chat? | Masih rekap p.o. dari chat? |
| 2 | Jam sepuluh malam, Sari masih menyalin pesanan sarimbit dari chat ke Excel. | sama |
| 3 | Ayah ukuran L, ibu M, anak nomor enam. | sama |
| 4 | Sudah hampir selesai, eh, ada yang ganti ukuran. Hitung lagi dari awal. | sama |
| 5 | Coba kalau pelanggan pesannya lewat toko online Sari. | sama |
| 6 | Mereka pilih warna, ukuran, dan jumlahnya sendiri. | sama |
| 7 | Di Rekap Per Varian, jumlah tiap warna dan ukuran sudah dihitung. | sama |
| 8 | Mau tahu siapa pesan apa? Buka Rekap Per Pelanggan. | sama |
| 9 | Selama PO masih buka, pelanggan bisa ganti ukuran sendiri. Angkanya ikut berubah. | Selama p.o. masih buka, pelanggan bisa ganti ukuran sendiri. Angkanya ikut berubah. |
| 10 | Waktu PO ditutup, rekapnya tinggal diunduh. Jam sepuluh malam, Sari sudah tidur. | Waktu p.o. ditutup, rekapnya tinggal diunduh. Jam sepuluh malam, Sari sudah tidur. |
| 11 | Mau rekap PO seperti ini? Chat kami, demonya gratis. | Mau rekap p.o. seperti ini? Chat kami, demonya gratis. |

## Adegan
Waktu di tabel ini perkiraan naskah. Waktu jadi mengikuti kata di suara: konstanta `A` di komposisi (0 · 2 · 10,3 · 15,1 · 21,7 · 29 · 34,3 · 39,9 · 44,4 dtk).
Teks layar tambahan dari kalimat narasi: "Sudah hampir selesai...", "Tiap warna dan ukuran sudah dihitung", "Mau tahu siapa pesan apa?", "Jam 22.00, Sari sudah tidur", "Chat kami, demonya gratis."

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Ratusan gelembung chat jatuh dari atas dan menumpuk di meja Sari. Teks hook sudah ada di bingkai pertama. | Masih rekap PO dari chat? | Pop chat beruntun, makin rapat |
| 2 | 3–12 dtk | **Masalah.** Jam dinding menunjuk 22.00. Sari menarik satu gelembung, isinya pindah ke tabel kertas panjang, lalu gelembung berikutnya datang lagi. | Jam 22.00, masih menyalin pesanan · Ayah L · Ibu M · Anak 6 | Detik jam, ketikan |
| 3 | 12–17 dtk | **Puncak masalah.** Tabel hampir penuh. Satu chat mendarat: "Kak, yang M ganti L ya". Angka di tabel rontok ke meja dan Sari menepuk dahi. | "Kak, yang M ganti L ya" · Hitung lagi dari awal | Kertas robek, angka berjatuhan |
| 4 | 17–25 dtk | **Balik arah (kejutan).** HP Sari berdiri di tengah meja. Semua gelembung chat tersedot masuk ke layarnya. | Pelanggan pesan sendiri di toko online | Sedotan angin, lalu hening sekejap |
| 5 | 25–34 dtk | **Caranya.** Dari HP keluar satu lembar rekap kertas. Tab Rekap Per Varian terbuka, angka tiap warna dan ukuran naik, lalu lembarnya dibalik ke Rekap Per Pelanggan. | Rekap Per Varian · Rekap Per Pelanggan | Kertas digeser, angka naik |
| 6 | 34–40 dtk | **Bukti.** Chat "ganti L ya" datang lagi, kali ini pelanggan mengubahnya sendiri di HP. Baris M turun satu, baris L naik satu. | Ganti ukuran? Angkanya ikut berubah | Dua ketukan lembut |
| 7 | 40–46 dtk | **Hasil.** Stempel "PO ditutup" mendarat di lembar rekap. Lampu meja padam, Sari tidur, jam masih 22.00. | PO ditutup, rekapnya sudah ada | Stempel, saklar lampu |
| 8 | 46–50 dtk | **Ajakan.** Kamera menjauh dari meja, band navy naik. | Mau rekap PO seperti ini? | - |
| 9 | 50–56 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
