# R51 · Belanjanya sudah banyak, levelnya belum naik?

- **Status:** naskah disetujui pemilik 1 Jan 2027 18.21 WIB; suara Laras disetujui 1 Jan 2027 18.53 WIB; pratinjau disetujui 20.33 WIB; versi akhir disetujui 21.23 WIB (https://claude.ai/artifact/79CJJpgQNGyE1yT3DRHdSi)
- **Seri:** Sehari Jadi Admin PO, episode 51 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `LevelBelumNaik`
- **Durasi:** ±48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Butik Aisyah berdiri di dalam lift yang macet. Tiap tagihan lunas menyalakan satu lampu lantai, lampu terakhir menyala, dan liftnya naik sampai pintu Agen terbuka.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Grup Pelanggan** punya saklar **Auto Naik ke Grup Ini** dengan syarat minimal belanja, jumlah order, atau keduanya (`AdminResellerGroups.tsx`).
- Yang dihitung uang tagihan yang sudah dibayar. Periodenya dipilih toko.
- Naik level memberi notifikasi ke reseller (`level_up`), dan harga levelnya langsung berlaku untuk pesanan baru.
- Di Akun reseller ada **Level Saya** dengan kemajuan menuju level berikutnya dan kekurangannya (`AccountClient.tsx`).
- Nama level ditentukan toko. Di video: Reseller dan Agen.
- Angka fiktif: syarat Agen Rp10.000.000.
- Beda dengan R30 (poin dan hadiah) dan R13 (harga tiap level).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Belanjanya sudah banyak, levelnya belum naik? | sama |
| 2 | Butik Aisyah tanya, kapan naik jadi Agen. Sari buka tagihannya dari bulan ke bulan. | sama |
| 3 | Baru dijumlahkan setengah, Gamis Nia tanya hal yang sama. Dua-duanya belum terjawab. | sama |
| 4 | Di Kelolify, buka Grup Pelanggan. Di grup Agen, nyalakan Auto Naik, lalu isi minimal belanjanya. | Di Kelolifai, buka Grup Pelanggan. Di grup Agen, nyalakan Auto Naik, lalu isi minimal belanjanya. |
| 5 | Tiap tagihan yang dibayar ikut dihitung. Begitu cukup, Butik Aisyah naik jadi Agen dan dapat kabarnya. | sama |
| 6 | Gamis Nia juga bisa lihat di akunnya, kurang berapa lagi. Tidak perlu tunggu Sari. | sama |
| 7 | Reseller Anda ada yang harusnya sudah naik level? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Butik Aisyah di dalam lift, menekan tombol berkali-kali. Liftnya diam. | Belanjanya sudah banyak, levelnya belum naik? |
| 2 | 3–10 dtk | **Awalnya.** Sari di ruang mesin lift, membongkar tumpukan tagihan. | Januari · Februari · Maret |
| 3 | 10–18 dtk | **Masalah.** Kalkulatornya belum selesai, lift kedua berisi Gamis Nia ikut berhenti. | Kak, aku kapan naik? |
| 4 | 18–26 dtk | **Caranya.** HP berdiri jadi panel lift. Saklar dinyalakan, minimal belanja diisi. | Auto Naik ke Grup Ini · Minimal Rp10.000.000 |
| 5 | 26–33 dtk | **Kejutan.** Tagihan lunas masuk beruntun, lampu lantai menyala satu per satu. Lift naik, pintu Agen terbuka. | Reseller · Agen |
| 6 | 33–38 dtk | **Hasil.** Di HP Gamis Nia, bilah kemajuannya terisi sebagian, kekurangannya tertulis. | Menuju Agen · kurang Rp2.000.000 |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Gedungnya penuh lift yang bergerak naik. | Ada yang harusnya sudah naik? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
