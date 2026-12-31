# F01 · Program affiliate: ajak teman, dapat fee tiap bulan

- **Status:** naskah disetujui pemilik 31 Des 2026 21.49 WIB, ditambah versi promosi pendek di bawah 1 menit (kalimat langkah 1 dan ajakan penutup).
- **Data:** `naskah/tutorial/F01-affiliate-ajak-teman.json` (semua kalimat). Berkas ini memuat fakta dan rencana.
- **Panjang:** 93 kalimat, 13 langkah, perkiraan 6,5 menit, HP tegak 9:16, suara Laras.
- **Penonton:** calon affiliator, sapaan Anda. Satu video: promosi, daftar, cara mengajak, dua cara tercatat, toko jadi, fee, tarik saldo.

## Fakta yang dipegang naskah

Dicek ke kode Kelolify `main` d31ff6a dan halaman hidup `kelolify.com/affiliate` pada 31 Des 2026.

- Setelan yang tayang: fee awal Rp200.000, 2% dari pembayaran berikutnya, minimal tarik Rp100.000, berlaku 90 hari, uji coba 30 hari. Semuanya bisa diubah di panel.
- Fee lahir saat pembayaran langganan diterima, bukan saat mendaftar atau uji coba (`src/lib/affiliateLanding.ts`, uji nyata S79).
- Fee bulanan tanpa batas bulan selama tokonya berlangganan.
- Dua jalur tercatat: formulir lewat link `/r/<KODE>` atau Kenalkan teman di tab Bagikan (`IntroduceForm.tsx`, wajib centang setuju dihubungi).
- Kode diingat 30 hari di browser yang membuka link, kode pertama menang (`app/platform/r/[kode]/route.ts`). Formulir menampilkan "Kode rekomendasi … ikut terkirim."
- Tidak dihitung: toko sendiri dan teman yang sudah pernah menghubungi Kelolify. Dua pengajak: yang tercatat lebih dulu.
- Pesan ajakan tidak bisa disunting di halaman; Kirim ke WhatsApp membuka pesan yang masih bisa diubah sebelum dikirim.
- Tombol Isi Rekening hanya muncul saat saldo cukup dan rekening kosong (`SaldoCard.tsx`).

## Data contoh (fiktif)

- Affiliator Maya, kode `MAYA01`. Angka di bawah 10 tidak pernah dibuat sistem (migrasi 10497), jadi link di video tidak menunjuk affiliator sungguhan.
- Ratih (Gamis Ratih, online shop) lewat formulir; Bu Sari (brand Sari Hijab) lewat Kenalkan teman.
- Saldo: Rp200.000, lalu Rp400.000, lalu ditambah 2% dari dua pembayaran.

## Rencana rekam

- Salinan aplikasi di mesin sendiri dengan semua jawaban server tiruan; tidak ada pendaftaran, calon mitra, atau toko yang masuk ke data asli.
- Chat WhatsApp memakai mockup; website toko Ratih dari tampilan toko contoh dengan nama dan logo fiktif.
- Nomor, email, password, dan rekening disamarkan titik (SOP 5ah).
- Harga langganan tidak disebut dan tidak disorot: simulasi, rincian "2% dari Rp…", dan jawaban "Berapa biayanya?" tidak dibuka.

## Tidak dibahas

- Lupa password, Cek progres tanpa masuk, bayar beberapa bulan sekaligus, penarikan yang ditolak.
