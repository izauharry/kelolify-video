# R40 · Masih kirim format order?

- **Status:** naskah disetujui pemilik 1 Jan 2027 16.04 WIB, suara dibuat (https://claude.ai/artifact/AtYqg24qN6mM8Eg9fSHmb6)
- **Seri:** Sehari Jadi Admin PO, episode 40 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `MasihKirimFormatOrder`
- **Durasi:** ±54 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Isian format berdiri jadi deretan pagar di depan pintu toko. Waktu Kelolify masuk, pagarnya rebah beruntun seperti domino dan pembelinya jalan lurus ke dalam.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Pembeli klik **Beli tanpa akun** di keranjang, lalu isi nama penerima, nomor WhatsApp, kecamatan, alamat, dan kurir (`guest-checkout/*`).
- Tombol itu hanya muncul kalau admin menyalakan **Izinkan pesan tanpa akun** di Pengaturan Website. Naskah memakai kata “bisa”.
- Total di Ringkasan sudah termasuk ongkir. Bukti transfer wajib dilampirkan sebelum pesanan dikirim.
- Pesanannya masuk ke Tagihan › **Pembeli umum** dan menunggu admin. Sesudah diklik Konfirmasi, tagihannya lunas (`AdminGuestCheckouts.tsx`). Uangnya tetap dicek admin.
- Produk PO tanpa akun punya saklar sendiri dan dibayar penuh, jadi contohnya gamis ready stock.
- Beda dengan R01 (merekap PO) dan R24 (reseller bertambah): di sini soal pembeli baru yang batal karena repot mengisi format.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Masih kirim format order? | sama |
| 2 | Ada pembeli baru, mau beli gamis. Sari kirim formatnya. Isi nama, alamat, warna, dan ukurannya ya, Kak. | sama |
| 3 | Dibalas besoknya, alamatnya belum lengkap. Sari tanya lagi, pembelinya sudah tidak membalas. | sama |
| 4 | Di Kelolify, pembeli baru bisa klik Beli tanpa akun. Nama, alamat, dan kurirnya diisi sendiri. | Di Kelolifai, pembeli baru bisa klik Beli tanpa akun. Nama, alamat, dan kurirnya diisi sendiri. |
| 5 | Totalnya langsung kelihatan, sudah termasuk ongkir. Tinggal transfer, lalu kirim buktinya di situ juga. | sama |
| 6 | Sari cek uangnya, lalu klik Konfirmasi. Tagihannya lunas, paketnya tinggal disiapkan. | sama |
| 7 | Di toko Anda, pembeli baru masih harus isi format dulu? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Chat format order yang panjang meluncur turun dari HP Sari sampai menyentuh lantai. | Masih kirim format order? |
| 2 | 3–10 dtk | **Awalnya.** Pembeli baru datang ke pintu toko kertas, matanya tertuju ke gamis di etalase. Sari menyodorkan format. | Nama: · Alamat: · Warna: · Ukuran: |
| 3 | 10–18 dtk | **Masalah.** Tiap isian berdiri jadi pagar. Pembelinya melompati dua pagar, kelelahan, lalu balik badan. | Alamatnya belum lengkap · Belum dibalas |
| 4 | 18–26 dtk | **Kejutan.** Pagarnya rebah beruntun sampai rata jadi jalan. Pembelinya jalan lurus sambil memegang HP. | Beli tanpa akun |
| 5 | 26–33 dtk | **Caranya.** HP besar: data kirim terisi, totalnya muncul, lalu foto bukti transfer menempel. | Gamis + ongkir · Total Rp207.000 · Bukti transfer |
| 6 | 33–38 dtk | **Hasil.** Sari menekan Konfirmasi. Stempel Lunas mendarat, gamisnya masuk dus. | Konfirmasi · Lunas |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Format lama terlipat jadi pengganjal pintu toko yang terbuka. | Pembeli baru masih isi format? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
