# R09 · Reseller minta foto terus

- **Status:** naskah disetujui pemilik 25 Des 2026 20.31 WIB; suara di-ACC 25 Des 2026 20.40 WIB; selesai, versi akhir di-OK 26 Des 2026 00.39 WIB
- **Seri:** Sehari Jadi Admin PO, episode 9 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ResellerMintaFoto`
- **Durasi:** perkiraan 52 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Satu foto gamis dilempar ke atas, pecah jadi banyak, lalu mendarat di 12 HP reseller sekaligus. Tiap HP memakai nama toko yang berbeda.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ca965c0` (25 Des 2026).

- Tiap pelanggan aktif otomatis punya link katalog `kelolify.com/toko/<kode>`, dibuka dari kartu **Website Toko Saya** di menu Akun (Salin Link, Bagikan) (`AccountClient.tsx`).
- Katalog memakai **nama toko reseller**; nama dan logo toko utama tidak tampil. Harganya selalu harga normal, harga khusus reseller tidak pernah terlihat (`ProductDetail.tsx`, mode katalog).
- Tombol **Order via WhatsApp** membuka WA reseller itu dengan nama produk, varian, jumlah, dan harga sudah terisi (`resellerCatalog.ts`).
- Produk yang tampil di toko ikut tampil di katalog semua reseller, tanpa dipasang ulang.
- Batas: pesanan dari katalog masuk sebagai chat, resellernya tetap memesan sendiri ke toko utama. Reseller belum bisa mengatur harga jualnya di katalog. Admin bisa mematikan fiturnya di Pengaturan Website.
- Katalog tidak punya tombol unduh foto, jadi video tidak menjanjikan unduh foto; yang dibagikan adalah link-nya.
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Reseller minta foto lagi? | sama |
| 2 | Ada produk baru. Butik Aisyah minta fotonya, Gamis Nia tanya harganya, Rumah Sekar tanya ukurannya. | sama |
| 3 | Sari kirim satu-satu. Besok ada produk baru, mulai lagi dari awal. | sama |
| 4 | Di Kelolify, tiap reseller punya link katalog sendiri, atas nama tokonya. | Di Kelolifai, tiap reseller punya link katalog sendiri, atas nama tokonya. |
| 5 | Sari cukup pasang produknya sekali. Foto, harga, dan ukurannya muncul di katalog semua reseller. | sama |
| 6 | Pembeli mereka order lewat WhatsApp, langsung ke nomor resellernya. | sama |
| 7 | Reseller tinggal bagikan link. Sari tidak perlu kirim foto satu-satu lagi. | sama |
| 8 | Mau reseller Anda punya katalog seperti ini? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari memegang foto gamis. Tiga gelembung chat sudah menunggu di sekelilingnya. | Reseller minta foto lagi? | Pop chat bertubi |
| 2 | 3–11 dtk | **Masalah.** Tiap reseller muncul dari samping dengan chat-nya sendiri. | "Minta fotonya, Kak" · "Harganya berapa?" · "Ukurannya apa saja?" | Pop chat |
| 3 | 11–16 dtk | **Puncak masalah.** Sari bolak-balik mengantar foto. Kalender tersobek dan chat yang sama datang lagi, dua kali lebih cepat. | Kirim satu-satu, besok lagi | Langkah kaki, kertas sobek |
| 4 | 16–22 dtk | **Balik arah.** Chat berhenti. Tiga HP berdiri berjajar, masing-masing dengan nama toko resellernya dan kartu link katalognya. | Butik Aisyah · Gamis Nia · Rumah Sekar | Hening, HP mendarat |
| 5 | 22–29 dtk | **Kejutan.** Satu foto dilempar ke atas, pecah jadi banyak, dan mendarat di 12 HP sekaligus. | Pasang sekali, muncul di semua | Lemparan, mendarat beruntun |
| 6 | 29–34 dtk | **Caranya.** Satu HP membesar. Tombol order diklik, chat terbuka dengan pesanan sudah terisi. | Order via WhatsApp | Klik, pop chat |
| 7 | 34–40 dtk | **Hasil.** Meja Sari tenang, tiga reseller memegang kartu link katalog tokonya. | Tinggal bagikan link | Nada tenang |
| 8 | 40–46 dtk | **Ajakan.** Kamera menjauh dari meja. | Mau reseller Anda punya katalog? | - |
| 9 | 46–52 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
