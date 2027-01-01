# R34 · Masih jawab ongkir satu-satu?

- **Status:** naskah disetujui pemilik 1 Jan 2027 00.54 WIB (https://claude.ai/artifact/Ucv58H26YudxkW9LMPcMLo); suara Laras disetujui 1 Jan 2027 01.19 WIB
- **Seri:** Sehari Jadi Admin PO, episode 34 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `JawabOngkirSatuSatu`
- **Durasi:** ±44 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Chat ongkir menumpuk di atas timbangan sampai pegasnya melontarkan semuanya. Tiap chat mendarat di HP pengirimnya, sudah jadi daftar ongkir.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `d31ff6a` (1 Jan 2027).

- Pembeli membuka **Akun Saya** › **Cek Ongkir** (`AccountClient.tsx`, `CekOngkirClient.tsx`): pilih kecamatan tujuan, isi berat paket dalam gram, klik **Cek Ongkir**. Tidak perlu order dulu.
- Hasilnya daftar pilihan ongkir dari ekspedisi yang aktif di toko itu. Yang paling murah berlabel **Termurah** (`cekOngkir.ts`).
- Angkanya perkiraan. Layar aslinya menulis “ongkir final dikonfirmasi admin saat pengiriman dibuat”, jadi narasi memakai kata “perkiraan”.
- Syarat: toko sudah mengisi lokasi gudang dan menyalakan cek ongkir otomatis, atau mengisi tarif ekspedisinya sendiri. Ongkir COD dan Ambil di Tempat tidak ikut tampil.
- Kelolify tidak menghentikan chat masuk. Naskah hanya bilang reseller bisa cek sendiri.
- Beda dengan R16 (gabung paket supaya ongkirnya sekali) dan R25 (menyalin banyak alamat). Nama, kota, dan ongkir fiktif; ekspedisi ditulis Hemat, Reguler, Cepat, tanpa merek.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Masih jawab ongkir satu-satu? | sama |
| 2 | Rumah Sekar tanya ongkir ke Sidoarjo. Sari timbang paketnya, lalu buka web ekspedisi. | sama |
| 3 | Belum sempat dijawab, sudah ada lagi. Kalau ke Jember? Kalau dua kilo? Kalau yang paling murah? | sama |
| 4 | Di Kelolify, reseller bisa cek sendiri. Buka Akun Saya, lalu klik Cek Ongkir. | Di Kelolifai, reseller bisa cek sendiri. Buka Akun Saya, lalu klik Cek Ongkir. |
| 5 | Pilih kecamatannya, isi beratnya. Perkiraan ongkir tiap ekspedisi langsung keluar, yang termurah ada tandanya. | sama |
| 6 | Belum order, ongkirnya sudah ketahuan. Sari lanjut kemas paket. | sama |
| 7 | Hari ini Anda sudah jawab ongkir berapa kali? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari menaruh dus di timbangan. Tiga chat ongkir sudah menempel di dusnya. | Masih jawab ongkir satu-satu? |
| 2 | 3–9 dtk | **Awalnya.** Jarum timbangan bergerak, Sari bolak-balik melihat timbangan dan HP. | Kak, ongkir ke Sidoarjo berapa? |
| 3 | 9–16 dtk | **Masalah.** Chat jatuh beruntun ke atas timbangan, jarumnya mentok, Sari menahan tumpukannya. | Ke Jember? · 2 kg? · Yang termurah? |
| 4 | 16–22 dtk | **Kejutan.** Pegas timbangan melontarkan semua chat. Tiap chat mendarat di HP pengirimnya, tombolnya menyala. | Akun Saya · Cek Ongkir |
| 5 | 22–30 dtk | **Caranya.** HP Rumah Sekar membesar. Kecamatan dan berat terisi, tiga baris ongkir keluar satu per satu. | 2 kg · Hemat Rp28.000 Termurah · Reguler Rp34.000 · Cepat Rp52.000 |
| 6 | 30–35 dtk | **Hasil.** Timbangannya kosong lagi. Sari menutup dus dan menaruhnya di tumpukan siap kirim. | Cek dulu, order kemudian |
| 7 | 35–41 dtk | **Ajakan.** Kamera menjauh. Meja Sari rapi, timbangannya jadi tempat cangkir teh. | Hari ini, jawab berapa kali? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
