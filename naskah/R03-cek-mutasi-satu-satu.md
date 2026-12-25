# R03 · Cek mutasi terus

- **Status:** naskah disetujui pemilik 25 Des 2026; suara disetujui pemilik 25 Des 2026 14.04 WIB; pratinjau 1 disetujui pemilik 25 Des 2026 14.58 WIB; render penuh selesai 25 Des 2026, menunggu penilaian akhir
- **Seri:** Sehari Jadi Admin PO, episode 3 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `CekMutasiSatuSatu` (`src/video/CekMutasiSatuSatu.tsx`)
- **Durasi:** 46,9 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `5cc647e` (25 Des 2026).

- Dengan Kode Unik Transfer menyala, nominal transfer tiap pembayaran dibuat berbeda (kode Rp1 sampai Rp999), jadi dua pesanan berharga sama tidak bernominal sama (`docs/kode-unik/DESAIN.md`).
- Aplikasi **Kelolify Admin** di HP Android membaca notifikasi dana masuk dari aplikasi bank: BRI, Mandiri, BCA. BSI dan BNI belum (`docs/LAPORAN-FITUR.md` bagian Cek Transfer Otomatis).
- Pembayaran diterima otomatis kalau **bukti transfer sudah dikirim pelanggan**, nominal berkodenya pas, bank dan rekeningnya cocok, dan setelan **Terima otomatis** menyala. Dana yang masuk sebelum buktinya ada menunggu bukti dulu.
- Transfer bulat, bank berbeda, atau ganda masuk **Perlu dicek**, tidak diterima otomatis.
- Fiturnya bawaan mati dan dinyalakan toko.
- Sari, nama toko, nama pelanggan, jumlah, dan nominal di video fiktif.
- Batas: jangan bilang semua bank, tanpa HP, atau tanpa bukti transfer. Tanpa logo bank.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Masih cek mutasi satu-satu? | sama |
| 2 | Kak, sudah transfer ya! Sari buka m-banking, cari uangnya, balik lagi ke chat. | sama |
| 3 | Belum selesai, sudah masuk tiga chat yang sama. | sama |
| 4 | Lalu ada dua transfer yang jumlahnya persis sama. Ini punya siapa? | sama |
| 5 | Di Kelolify, nominal tiap transfer dibuat beda. Tiga angka terakhirnya jadi kode unik. | Di Kelolifai, nominal tiap transfer dibuat beda. Tiga angka terakhirnya jadi kode unik. |
| 6 | Pelanggan transfer, lalu kirim buktinya di toko online Sari. | sama |
| 7 | Waktu uangnya masuk, aplikasi Kelolify Admin di HP Android mencocokkan nominalnya. Cocok, langsung lunas. | Waktu uangnya masuk, aplikasi Kelolifai Admin di hapé Android mencocokkan nominalnya. Cocok, langsung lunas. |
| 8 | Sari cuma mengecek yang tidak cocok. Sekarang bisa untuk BRI, Mandiri, dan BCA. | sama |
| 9 | Capek cek mutasi? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari berlari di antara dua HP raksasa, satu berisi chat, satu berisi m-Banking. | Masih cek mutasi satu-satu? | Langkah kaki cepat |
| 2 | 3–13 dtk | **Masalah.** Chat "Kak, sudah transfer ya" mendarat. Sari lari ke m-Banking, menggulir daftar mutasi, lalu lari balik. Tiga chat serupa menyusul. | "Kak, sudah transfer ya" · Chat, mutasi, chat lagi | Notifikasi chat, langkah kaki |
| 3 | 13–18 dtk | **Puncak masalah.** Dua baris mutasi Rp250.000 bersebelahan. Tanda tanya besar jatuh dan Sari mengerem mendadak di antara keduanya. | Rp250.000 dan Rp250.000 · Ini punya siapa? | Rem, jeda hening |
| 4 | 18–24 dtk | **Balik arah (kejutan).** Kedua angka berputar seperti mesin angka dan berhenti di Rp250.137 dan Rp250.208. Tiga angka terakhirnya disapu stabilo. | Rp250.137 · Rp250.208 · 3 angka terakhir = kode unik | Roda angka, lalu klik berhenti |
| 5 | 24–36 dtk | **Caranya.** HP kiri: Gamis Nia mengirim bukti transfer. HP kanan: notifikasi dana masuk Rp250.137. Garis menyambung kedua nominal, lalu stempel LUNAS mendarat. | Pelanggan kirim bukti transfer · Nominal cocok, langsung lunas · Lewat Kelolify Admin di HP Android | Notifikasi, stempel |
| 6 | 36–42 dtk | **Hasil.** Kedua HP mengecil ke ukuran biasa. Tumpukan tagihan berstempel LUNAS, hanya satu lembar tersisa di baki "Perlu dicek". Sari duduk. | Perlu dicek: 1 · Untuk BRI, Mandiri, dan BCA | Kertas ditumpuk |
| 7 | 42–46 dtk | **Ajakan.** Kamera menjauh dari meja, band navy naik. | Capek cek mutasi? | - |
| 8 | 46–52 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
