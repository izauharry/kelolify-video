# R67 · Belanja stok, struknya ke mana?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 67 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `BelanjaStokStruk`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dompet Sari menggendut, lalu meletus dan menyemburkan struk seperti confetti. Waktu Kelolify masuk, satu struk membelah jadi tiga: dus ke rak, koin ke buku kas, label ke harga modal.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Akun › **Pembelian Stok** › **Beli Stok**: jumlah, harga beli per pcs, dan **Sumber Dana** (`PurchaseForm.tsx`; dicoba di toko contoh waktu A27).
- Sumber dana bisa lebih dari satu, totalnya harus pas.
- Sesudah **Simpan Pembelian**: stok bertambah, uang keluar tercatat di Saldo Bank / Kas, dan HPP ikut harga beli terakhir bila **Perbarui HPP** dicentang (bawaannya tercentang).
- **Bukti Belanja (opsional)** untuk foto struk. Fitur ini untuk barang ready stock, bukan produksi PO.
- Angka fiktif: 20 × Rp52.000 = Rp1.040.000, tunai Rp520.000 dan transfer Rp520.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Belanja stok, struknya ke mana? | sama |
| 2 | Sari belanja dua puluh khimar, satu juta empat puluh ribu. Separuh tunai, separuh transfer. | sama |
| 3 | Struknya masih di dompet. Waktu ditanya modalnya berapa, Sari cuma ingat kira-kira. | sama |
| 4 | Di Kelolify, buka Pembelian Stok. Isi jumlahnya, harga belinya, dan uangnya dari mana. | Di Kelolifai, buka Pembelian Stok. Isi jumlahnya, harga belinya, dan uangnya dari mana. |
| 5 | Sekali simpan, stoknya bertambah, uang keluarnya tercatat, modalnya ikut harga beli yang baru. | sama |
| 6 | Foto struknya bisa disimpan di situ juga. Bulan depan dicari, masih ada. | sama |
| 7 | Struk belanja terakhir Anda, sekarang di mana? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dompet gendut di meja, ujung struk menyembul dari segala sisi. | Belanja stok, struknya ke mana? |
| 2 | 3–10 dtk | **Awalnya.** Dua puluh khimar masuk, uang tunai dan HP transfer berdampingan. | 20 pcs · Rp1.040.000 |
| 3 | 10–18 dtk | **Masalah.** Sari merogoh dompet, lalu dompetnya meletus. | Modalnya berapa, ya? |
| 4 | 18–25 dtk | **Kejutan.** Satu struk membelah jadi tiga dan terbang ke tempatnya. | Beli Stok · Sumber Dana |
| 5 | 25–32 dtk | **Caranya.** Tiga tempat menyala bergantian: rak, buku kas, label modal. | Stok +20 · Kas −Rp1.040.000 · Modal Rp52.000 |
| 6 | 32–38 dtk | **Hasil.** Struknya difoto lalu masuk ke lembar pembelian. | Bukti Belanja |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, dompet Sari sudah tipis. | Struk terakhir Anda di mana? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
