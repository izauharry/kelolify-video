# R73 · Deposit ongkir habis, buat paket mana?

- **Status:** naskah disetujui pemilik 2 Jan 2027
- **Seri:** Sehari Jadi Admin PO, episode 73 (konten Reels dan TikTok, maksimal 1 menit)
- **Fitur:** Saldo Ekspedisi
- **Komposisi:** `DepositOngkirHabis`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Kardus berangkat satu per satu, dan tiap kardus mencabut ongkirnya sendiri dari tumpukan deposit.

## Fakta yang dipegang naskah

Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Saldo Ekspedisi ada di menu Biaya dan dihubungkan ke ekspedisi yang dipilih toko.
- Top up memindahkan uang rekening ke saldo kurir, bukan biaya. Paket yang ditandai Dikirim memotong saldo sebesar biaya kurir, dan riwayatnya menunjuk ke paketnya.
- Cocokkan Saldo mencatat selisih dengan angka di aplikasi kurir. Angka itu diketik admin, tidak ditarik otomatis.
- Angka contoh: 31 paket × Rp20.000 = Rp620.000; 1.000.000 − 620.000 = 380.000.
- **Batas:** Paket yang sudah dikirim sebelum kurirnya dihubungkan tidak ikut terpotong. Ditulis di caption.

## Narasi

Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Deposit ongkir habis, buat paket mana? | sama |
| 2 | Senin Sari isi deposit kurir satu juta. Jumat dicek, tinggal tiga ratus delapan puluh ribu. | sama |
| 3 | Pemilik toko tanya, buat paket mana saja? Sari buka resi satu-satu, hitung pakai kalkulator. | sama |
| 4 | Di Kelolify, buat Saldo Ekspedisi untuk kurirnya. Tiap isi deposit, catat sebagai Top Up. | Di Kelolifai, buat Saldo Ekspedisi untuk kurirnya. Tiap isi deposit, catat sebagai Top Up. |
| 5 | Begitu paket dikirim, saldonya terpotong sesuai biaya kurirnya. Tiap potongan ada paketnya. | sama |
| 6 | Sari tinggal cocokkan dengan saldo di aplikasi kurir. Kalau ada selisih, langsung ketahuan. | sama |
| 7 | Deposit ongkir Anda sekarang sisa berapa? Chat kami, demonya gratis. | sama |

## Adegan

Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 Hook | Celengan kurir menipis, tanda tanya | Deposit ongkir habis, buat paket mana? |
| 2 | 3–10 Awalnya | Saldo turun dari 1.000.000 ke 380.000 | Rp1.000.000 → Rp380.000 |
| 3 | 10–18 Masalah | Tumpukan resi dan kalkulator, isi resi disamarkan | 620 ribu buat paket mana? |
| 4 | 18–25 Caranya | HP: Saldo Ekspedisi, tombol Top Up | Saldo Ekspedisi · Top Up |
| 5 | 25–32 Kejutan | Kardus berangkat, tiap kardus mencabut lembar ongkirnya | 31 paket · Rp620.000 |
| 6 | 32–38 Hasil | Dua angka saldo disandingkan, stempel Cocok | Cocokkan Saldo |
| 7 | 38–43 Ajakan | Tombol ajakan | Sisa berapa? |
| 8 | 6,4 dtk Outro | Outro merek | Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut

Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
