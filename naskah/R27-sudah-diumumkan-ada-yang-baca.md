# R27 · Sudah diumumkan, ada yang baca?

- **Status:** naskah disetujui pemilik 31 Des 2026 07.15 WIB, suara 07.40, pratinjau 07.52, versi akhir 19.57 WIB (https://claude.ai/artifact/3kHUFiVnfZzFC4feeSBmu7)
- **Seri:** Sehari Jadi Admin PO, episode 27 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SudahDiumumkanAdaYangBaca`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Papan pengumuman Sari tertutup kertas chat sampai tidak terbaca. Satu lonceng besar berdentang, semua kertasnya rontok, dan pengumumannya terlihat lagi.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d9fc057` (31 Des 2026).

- Akun › Komunikasi › **Broadcast Notifikasi** (`AdminBroadcast.tsx`). Penerima: Semua pengguna, Per grup reseller, Per admin handler, Per level, Orang tertentu.
- Penerimanya reseller aktif yang punya akun; notifikasinya masuk ke lonceng di toko online.
- **Link tujuan (opsional)** ke halaman di toko sendiri; notifikasi yang diklik langsung membuka halaman itu (`notifRoute.ts`).
- Riwayat Broadcast menulis jumlah pembaca, contohnya “dibaca 64/80 (80%)”. Yang tampil jumlahnya, bukan nama orangnya, jadi hook memakai “ada yang baca?”, bukan “siapa yang baca?”.
- Jadwal kirim tidak disebut: jadwalnya diproses harian, bukan tepat jamnya.
- Nama produk dan jumlah reseller fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Sudah diumumkan, ada yang baca? | sama |
| 2 | PO Gamis Zahra tutup besok. Sari umumkan di grup WhatsApp reseller. | p.o. Gamis Zahra tutup besok. Sari umumkan di grup WhatsApp reseller. |
| 3 | Baru lima menit, pesannya sudah tenggelam. Besoknya masih ada yang tanya, PO-nya tutup kapan? | Baru lima menit, pesannya sudah tenggelam. Besoknya masih ada yang tanya, p.o.-nya tutup kapan? |
| 4 | Di Kelolify, pengumumannya masuk ke notifikasi tiap reseller. Bisa untuk semua, per level, atau orang tertentu saja. | Di Kelolifai, pengumumannya masuk ke notifikasi tiap reseller. Bisa untuk semua, per level, atau orang tertentu saja. |
| 5 | Tambahkan link produknya sekalian. Begitu notifikasinya diklik, reseller langsung sampai di halaman produknya. | sama |
| 6 | Sesudah terkirim, Sari bisa lihat berapa yang sudah baca. Dari delapan puluh reseller, enam puluh empat sudah. | sama |
| 7 | Pengumuman Anda biasanya dibaca berapa orang? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari berdiri di samping papan pengumuman. Beberapa kertas chat sudah menutupi pinggirnya. | Sudah diumumkan, ada yang baca? |
| 2 | 3–8 dtk | **Awalnya.** Sari menempel kertas besar di tengah papan. | PO Gamis Zahra tutup besok |
| 3 | 8–15 dtk | **Masalah.** Kertas chat menempel beruntun sampai pengumumannya hilang. Kalender tersobek selembar. | Kak, PO-nya tutup kapan? |
| 4 | 15–22 dtk | **Kejutan.** Lonceng berdentang, kertas chat rontok. Tiga kelompok reseller menyala bergantian. | Broadcast Notifikasi · Semua · Per level · Orang tertentu |
| 5 | 22–28 dtk | **Caranya.** HP reseller menerima notifikasi. Notifikasinya diklik, halaman Gamis Zahra tampil. | Gamis Zahra · Tutup besok |
| 6 | 28–35 dtk | **Hasil.** Delapan puluh orang kecil berbaris, enam puluh empat bercentang. Angkanya naik sampai 64. | Dibaca 64/80 (80%) |
| 7 | 35–41 dtk | **Ajakan.** Kamera menjauh. Papan Sari bersih, tinggal satu pengumuman yang terbaca jelas. | Pengumuman Anda dibaca berapa orang? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
