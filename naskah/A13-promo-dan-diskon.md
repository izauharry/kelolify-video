# A13 · Lima cara promo dan diskon (serial tutorial admin)

- **Status:** naskah disetujui 24 Des 2026 17.51 WIB (142 kalimat, 14 langkah). Suara Laras 10:20 di-ACC 19.09 WIB. Rekaman 14 langkah selesai 20.00 WIB. Pratinjau di-OK 22.10 WIB. Render penuh di PC 25 Des 02.07 WIB (10:32), versi akhir disetujui 06.36 WIB.
- **Data:** `naskah/tutorial/A13-promo-dan-diskon.json`. SOP: skill `buat-episode` §7b, §7c (demo cara), §9.
- **Permintaan pemilik 24 Des 2026, 17.27 WIB:** "promo-diskon ada 5 mode jelaskan semuanya berikan contohnya". Lima mode = isi halaman
  `/admin/promo-diskon`: Promo / Cuci Gudang, Voucher, Bundling, Hadiah Pembelian, Diskon Grosir.
- **Beda dengan A04:** A04 mengisi diskon level tetap di form satu produk. Di sini diskonnya berperiode, bersyarat, atau tergantung jumlah.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com (layar HP, formulir diisi tanpa disimpan) dan kode Kelolify 771d861 (`PromoEditor`, `VoucherEditor`,
`BundleEditor`, `GiftEditor`, `WholesaleRuleEditor`, `promo.ts`, `voucher.ts`, `giftDraft.ts`, `docs/ALUR-ORDER.md`).
- **Promo:** bawaannya Harga promo final, dan centang "tidak boleh lebih mahal dari harga level" sudah aktif. Harga coret = promo dulu, lalu diskon level.
  Kasir hanya ikut bila dicentang. Kuota dihitung per pcs. Harga pesanan terkunci saat dipesan.
- **Voucher:** status awal Draft. Harus login. Voucher memotong harga umum dulu, baru diskon level. Satu voucher produk per belanja, satu voucher ongkir per
  paket. "Boleh digabung dengan harga promo kampanye" bawaannya tercentang.
- **Bundling:** 2–10 komponen, satu tipe produk. Bundling yang tidak lebih murah dari harga satuan tidak berlaku.
- **Hadiah:** bawaannya kelipatan untuk syarat pcs, sekali per belanja untuk nilai belanja. Nilai belanja = sesudah promo dan level, sebelum voucher, tanpa
  ongkir. Hadiah Rp 0 dan stoknya berkurang.
- **Diskon Grosir:** hanya pelanggan yang punya level. Dihitung per model per tagihan, dipotong dari harga level. Promo, bundling, dan hadiah tidak dihitung.

## Hitungan contoh
Tunik Kirana 150.000 (XL 160.000, modal 100.000), Kerudung Kirana 50.000. Level pertama 10%, level kedua 15%.

| Contoh | Umum | Level pertama | Level kedua |
| --- | --- | --- | --- |
| Harga biasa tunik | 150.000 | 135.000 | 127.500 |
| Promo 20%, harga final | 120.000 | 120.000 | 120.000 |
| Promo 20%, harga coret | 120.000 | 108.000 | 102.000 |
| Promo 10%, harga final | 135.000 | 135.000 | 127.500 |
| Voucher 10% maks 20.000, dua tunik | 280.000 | 252.000 | 238.000 |
| Bundling Harga Tetap 180.000 | 180.000 | 162.000 | 153.000 |
| Bundling Potongan 10% | 180.000 | 162.000 | 153.000 |
| Bundling Potongan Rp 20.000 | 180.000 | 160.000 | 150.000 |
| Grosir 12 pcs (−5.000) | tidak dapat | 130.000 | 122.500 |
| Grosir 25 pcs (−10.000) | tidak dapat | 125.000 | 117.500 |

Baris promo dibaca dari Pratinjau Dampak (Tunik Alesha, harganya sama). Baris bundling memakai rumus yang dicocokkan dengan pratinjau Tunik Alesha + Scarf
Samastha (harga kerudungnya beda). Baris voucher (252.000), bundling, dan grosir 12 pcs
(12 × 135.000 − 60.000 = 1.560.000) sudah cocok dengan layar toko contoh waktu merekam.

## Catatan rekam
- Data baru khusus video: Tunik Kirana dan Kerudung Kirana, supaya Tunik Alesha (A04) dan Gamis Zahira (A06) tidak ikut berubah harga.
- Urutan: buat, simpan, perlihatkan di toko, lalu matikan sebelum jenis berikutnya. Promo yang masih aktif membuat tunik tidak dihitung di Diskon Grosir.
- Toko contoh dipakai utas lain: semua aturan hanya menyasar dua produk Kirana (voucher juga dibatasi ke produk itu), dan dimatikan sesudah direkam.
- Aturan "Diskon Grosir" lama (semua produk, Hanya Tagihan + Kirim) jangan diubah. Potongannya sama dengan contoh, jadi tidak mengubah angkanya.
- Diskon grosir di tagihan butuh satu mitra contoh dengan 12 pcs Tunik Kirana. Daftar lama berawalan "UJI" disamarkan.
- Judul "Cara Berlaku untuk Reseller" tampil di layar; narasi menyebut "mitra" (SOP 5r).

- Data di toko contoh: Tunik Kirana, Kerudung Kirana, mitra Ratna. Lima aturan contoh sudah dimatikan. Ratna punya keep 12 tunik yang tidak ditagih
  (layar Konfirmasi Buat Tagihan direkam tanpa diajukan), batasnya 31 Des 2026.
- Halaman toko untuk tamu memakai salinan ±5 menit: harga promo baru terlihat sesudah itu dan satu kunjungan ulang.

## Tidak dibahas
Popup, Program Poin, diskon per merek di Grup Pelanggan, Laporan Promo/Voucher/Hadiah secara rinci, promo di Kasir.

## Teks WA pengantar
Halo Kak, ini video cara memakai Promo, Voucher, Bundling, Hadiah Pembelian, dan Diskon Grosir di toko, lengkap dengan contoh hitungannya. Kalau bingung mau pakai yang mana, langsung chat ya.
