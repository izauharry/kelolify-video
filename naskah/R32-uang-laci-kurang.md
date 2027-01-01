# R32 · Uang laci kurang, ke mana?

- **Status:** naskah disetujui pemilik 1 Jan 2027 00.01 WIB (https://claude.ai/artifact/YGutQk7Nu8jmravj4j6EnR)
- **Seri:** Sehari Jadi Admin PO, episode 32 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `UangLaciKurang`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Uang di laci berbaris sendiri menurut pecahannya. Tinggal satu tempat kosong seukuran lima puluh ribu, lalu struk bensin yang kusut merayap keluar dan pas mengisi tempat itu.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (31 Des 2026).

- Akun › **Saldo Bank / Kas** › Tunai (`AdminBankBalance.tsx`). Penjualan tunai di Kasir dan pembayaran tunai menambah catatannya otomatis.
- **Catat Biaya** di buku Tunai untuk biaya yang dibayar dari laci, contohnya bensin, parkir, atau ATK. Saldo Tunai langsung berkurang dan biayanya masuk Laba Rugi. Foto notanya boleh tidak dilampirkan.
- **Hitung Kas Laci**: isi jumlah lembar tiap pecahan, lalu tampil Tercatat, Dihitung, dan Selisih. Labelnya **Cocok**, **Kurang Rp…**, atau **Lebih Rp…** (`cashCount.ts`). Kalau ada selisih, catatannya wajib diisi.
- Kelolify menunjukkan selisihnya, bukan penyebabnya. Karena itu naskah hanya menjanjikan selisihnya kelihatan.
- Saldo awal laci perlu dicatat dulu lewat Kas Masuk. Admin butuh izin Kas Tunai dan Catat Biaya dari pemilik toko.
- Angka fiktif: tercatat Rp1.285.000, bensin Rp50.000, sisanya Rp1.235.000. Isi laci: 10 × 100.000, 4 × 50.000, 1 × 20.000, 1 × 10.000, 1 × 5.000.
- Beda dengan R12 (laba rugi sebulan) dan R17 (menghitung barang di rak).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Uang laci kurang, ke mana? | sama |
| 2 | Toko baru tutup. Sari hitung uang di laci, kurang lima puluh ribu. | sama |
| 3 | Dihitung lagi, tetap kurang. Tanya Rani, Rani juga lupa. Baru ingat, siang tadi dipakai beli bensin. | sama |
| 4 | Di Kelolify, tiap penjualan tunai di kasir langsung masuk ke catatan uang laci. | Di Kelolifai, tiap penjualan tunai di kasir langsung masuk ke catatan uang laci. |
| 5 | Uangnya dipakai beli bensin? Klik Catat Biaya, isi jumlahnya. Catatannya langsung ikut berkurang. | sama |
| 6 | Waktu tutup toko, buka Hitung Kas Laci, lalu isi jumlah tiap lembarnya. Cocok atau kurang, langsung kelihatan. | sama |
| 7 | Uang laci di toko Anda, terakhir dihitung kapan? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Laci kasir terbuka. Sari membaliknya, yang jatuh cuma satu kancing. | Uang laci kurang, ke mana? |
| 2 | 3–8 dtk | **Awalnya.** Papan toko dibalik jadi Tutup. Uang ditumpuk di meja, hitungannya berhenti sebelum angka catatan. | Kurang Rp50.000 |
| 3 | 8–16 dtk | **Masalah.** Sari menghitung lagi makin cepat. Rani mengangkat bahu, lalu menepuk dahi. | Tadi siang beli bensin! |
| 4 | 16–21 dtk | **Caranya.** Scan di kasir, uang masuk laci, angka di HP Sari ikut naik. | Tunai · tercatat otomatis |
| 5 | 21–27 dtk | **Uang keluar.** Tombol Catat Biaya ditekan, angka catatannya turun. | Catat Biaya · Bensin Rp50.000 · Rp1.235.000 |
| 6 | 27–35 dtk | **Kejutan.** Uang berbaris menurut pecahannya. Struk bensin merayap ke satu tempat yang kosong, lalu stempel mendarat. | Hitung Kas Laci · Tercatat Rp1.235.000 · Dihitung Rp1.235.000 · Cocok |
| 7 | 35–40 dtk | **Ajakan.** Kamera menjauh. Laci menutup sendiri, lampu toko padam, Sari dan Rani pulang. | Uang laci terakhir dihitung kapan? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
