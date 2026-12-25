# R04 · "Kak, barangku sampai mana?"

- **Status:** naskah disetujui pemilik 25 Des 2026; suara di-ACC 25 Des 19.06 WIB; selesai, versi penuh di-OK pemilik 25 Des 20.12 WIB
- **Seri:** Sehari Jadi Admin PO, episode 4 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BarangkuSampaiMana`
- **Durasi:** perkiraan 52 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Sari menekan satu tombol, lalu semua gelembung pertanyaan yang mengepungnya meletus bergantian.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ae09a8f` (25 Des 2026).

- **Submit ke Produksi** ada di PreOrder, Closed PO, bisa untuk beberapa produk sekaligus (`ClosedPOPanel.tsx`).
- Sesudah disubmit, **setiap** pelanggan yang punya pesanan di produk itu dapat notifikasi **Produksi Dimulai** (mig 7120, `select distinct customer_id`).
- Di halaman **Keep** pelanggan, kartu pesanannya berlabel Open PO, PO Ditutup, Persiapan Produksi, **Sedang Produksi**, Datang Bertahap, atau Barang Datang (`poStageLabel`).
- Sesudah admin klik **Tandai Ready**, pelanggan yang barangnya kebagian dapat notifikasi **Barang Siap!** (`notificationPrefs.ts`).
- Batas: notifikasinya di toko online (lonceng), bukan WhatsApp. Berlaku untuk pelanggan yang punya akun. Jangan menjanjikan chat hilang sama sekali.
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Ditanya "barangku sampai mana?" lagi? | Ditanya, barangku sampai mana, lagi? |
| 2 | Satu orang tanya, Sari buka catatan produksi. Belum sempat dijawab, lima orang lagi menanyakan hal yang sama. | sama |
| 3 | Jawabannya sama, tapi harus diketik satu-satu. | sama |
| 4 | Di Kelolify, waktu barangnya mulai dibuat, Sari cukup klik Submit ke Produksi. | Di Kelolifai, waktu barangnya mulai dibuat, Sari cukup klik Submit ke Produksi. |
| 5 | Semua pemesan langsung dapat notifikasi, dan pesanannya berlabel Sedang Produksi. | sama |
| 6 | Barangnya datang? Sari klik Tandai Ready, pelanggan dapat kabar lagi. Barang siap! | Barangnya datang? Sari klik Tandai Redi, pelanggan dapat kabar lagi. Barang siap! |
| 7 | Mau cek kapan saja juga bisa. Pelanggan tinggal buka menu Keep di toko online Sari. | Mau cek kapan saja juga bisa. Pelanggan tinggal buka menu Kip di toko online Sari. |
| 8 | Capek jawab pertanyaan yang sama? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari di tengah meja, tiga gelembung chat berisi pertanyaan yang sama sudah mengapit kepalanya. | Ditanya "barangku sampai mana?" lagi? | Pop chat beruntun |
| 2 | 3–13 dtk | **Masalah.** Sari membolak-balik buku catatan produksi. Gelembung baru terus muncul dari kiri dan kanan. | "Kak, barangku sampai mana?" · 6 orang, pertanyaannya sama | Kertas dibalik, pop chat |
| 3 | 13–17 dtk | **Puncak masalah.** Gelembung mengepung Sari sampai tinggal matanya yang kelihatan. Ia mengetik jawaban yang sama berkali-kali. | Jawabannya sama, diketik satu-satu | Ketikan makin cepat |
| 4 | 17–23 dtk | **Balik arah (kejutan).** HP admin berdiri di meja. Jari menekan Submit ke Produksi, lalu semua gelembung meletus bergantian. | Klik Submit ke Produksi | Klik, letusan beruntun |
| 5 | 23–29 dtk | **Enam HP kecil pelanggan berjajar, loncengnya menyala bersamaan.** Label di kartu pesanan berganti dari PO Ditutup jadi Sedang Produksi. | Produksi Dimulai · Sedang Produksi | Notifikasi lembut |
| 6 | 29–36 dtk | **Karung datang di meja.** Sari klik Tandai Ready, notifikasi kedua masuk ke HP pelanggan. | Tandai Ready · Barang Siap! | Karung mendarat, notifikasi |
| 7 | 36–42 dtk | **Hasil.** Gamis Nia membuka menu Keep di HP-nya. Di belakangnya, Sari menutup buku catatan dan melipat gamis dengan tenang. | Cek sendiri di menu Keep | Buku ditutup |
| 8 | 42–46 dtk | **Ajakan.** Kamera menjauh dari meja. | Capek jawab pertanyaan yang sama? | - |
| 9 | 46–52 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
