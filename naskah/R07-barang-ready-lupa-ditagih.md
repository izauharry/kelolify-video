# R07 · Barang ready, lupa ditagih

- **Status:** naskah disetujui pemilik 25 Des 2026 20.31 WIB; suara di-ACC 25 Des 2026 20.40 WIB; selesai, versi akhir di-OK 26 Des 2026 00.39 WIB
- **Seri:** Sehari Jadi Admin PO, episode 7 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BarangReadyLupaDitagih`
- **Durasi:** perkiraan 52 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Rak makin penuh sampai papannya melengkung. Begitu 12 lembar tagihan keluar beruntun, barangnya berangkat satu per satu dan papan raknya membal lurus lagi.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ca965c0` (25 Des 2026).

- **Pusat Tindakan › Keep Sudah Ready** punya tombol **Buat Tagihan Sekaligus** (`ActionCenterList.tsx`, `TagihanSekaligusScreen.tsx`). Halamannya hanya memuat pelanggan dengan keep ready yang belum ditagih, ready terlama dulu.
- Satu tagihan untuk tiap pelanggan, isinya semua keep ready yang belum ditagih. Paling banyak **20 pelanggan** sekali buat; video memakai 12.
- Sebelum dibuat, layarnya menampilkan total tiap pelanggan dan **Total semua** (`TagihanSekaligusSheet.tsx`).
- Tagihannya lewat jalur Buat Tagihan biasa, termasuk notifikasi **Tagihan Baru** ke akun pelanggan (`admin_create_invoice_idem`, migrasi 10346).
- Berbeda dari rencana: pesan WA yang sudah terisi adalah tombol Chat WA di daftar Keep Sudah Ready, dipakai sebelum tagihan dibuat dan dikirim satu per satu. Layar hasil tagihan sekaligus tidak punya tombol WA, jadi tidak diucapkan.
- Batas: pelanggan dilewati bila harga barangnya masih menyusul atau bukti transfer DP belum dicek. Admin perlu izin kelola pesanan dan tagihan.
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Barang ready, sudah ditagih belum? | Barang redi, sudah ditagih belum? |
| 2 | Rak Sari penuh barang jadi. Sebagian pemiliknya belum pernah ditagih, jadi belum ada yang bayar. | sama |
| 3 | Tiap hari ada barang datang lagi. Raknya makin sesak, uangnya tertahan di situ. | sama |
| 4 | Di Kelolify, buka Pusat Tindakan, lalu Keep Sudah Ready. Di situ kelihatan barang siapa yang belum ditagih. | Di Kelolifai, buka Pusat Tindakan, lalu Kip Sudah Redi. Di situ kelihatan barang siapa yang belum ditagih. |
| 5 | Klik Buat Tagihan Sekaligus, pilih pelanggannya, cek totalnya. Dua belas tagihan jadi sekali jalan. | sama |
| 6 | Pelanggannya dapat notifikasi. Begitu lunas, barangnya siap dikirim. | sama |
| 7 | Raknya lega lagi, dan uangnya masuk. | sama |
| 8 | Masih ada barang ready yang belum ditagih? Chat kami, demonya gratis. | Masih ada barang redi yang belum ditagih? Chat kami, demonya gratis. |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Rak kayu penuh gamis terlipat, papannya mulai turun. Sari menoleh ke rak. | Barang ready, sudah ditagih belum? | Papan berderit |
| 2 | 3–10 dtk | **Masalah.** Label nama di tumpukan: Butik Aisyah, Gamis Nia, Rumah Sekar. Tanda tanya muncul di sebelah tiap nama. | Sudah ready · Belum ditagih | Pop label |
| 3 | 10–16 dtk | **Puncak masalah.** Karung berdatangan dari samping, tumpukan naik cepat, papan rak melengkung sampai hampir patah. | Rak penuh, uangnya tertahan | Barang jatuh beruntun, derit |
| 4 | 16–25 dtk | **Balik arah.** Semua berhenti. HP berdiri di meja, daftar pelanggan tersusun rapi di layarnya. | Keep Sudah Ready | Hening, klik |
| 5 | 25–32 dtk | **Caranya.** Centang turun berurutan. Dari HP keluar 12 lembar tagihan, masing-masing dengan nama pemiliknya. | Buat Tagihan Sekaligus · 12 pelanggan | Centang beruntun, kertas |
| 6 | 32–38 dtk | **Kejutan.** Stempel Lunas mendarat, lalu tumpukan demi tumpukan masuk dus dan berangkat. Papan rak membal lurus lagi. | Tagihan Baru · Lunas | Notifikasi, stempel, papan membal |
| 7 | 38–41 dtk | **Hasil.** Rak rapi dengan sela kosong. Sari berdiri santai di sebelahnya. | Rak lega, uangnya masuk | Napas lega |
| 8 | 41–46 dtk | **Ajakan.** Kamera menjauh dari rak. | Masih ada yang belum ditagih? | - |
| 9 | 46–52 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
