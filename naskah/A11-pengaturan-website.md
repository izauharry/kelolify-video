# A11 · Isi Pengaturan Website (serial tutorial admin)

- **Status:** naskah versi 1 (160 kalimat, 14 langkah) disetujui pemilik 24 Des 2026. Suara Laras 10:25 disetujui pemilik 24 Des 17.52 WIB. Rekaman: `scripts/rekam/A11-langkah.cjs` (setelan toko contoh tidak disimpan). Pratinjau 1 (10:36) disetujui pemilik 24 Des 2026 20.11 WIB; render penuh di PC dari commit 0915ad3. Versi akhir disetujui pemilik 24 Des 2026 22.11 WIB: SELESAI.
- **Data:** `naskah/tutorial/A11-pengaturan-website.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** hanya halaman Akun › Pengaturan Website, 17 kartu dalam lima bagian. Rekening, Ekspedisi, dan Tampilan Website jadi episode sendiri.

## Fakta yang dipegang naskah
Dari kode Kelolify `771d861` (`AdminWebsiteSettings.tsx`, `GuestCheckoutCard.tsx`, `siteSettings.ts`, `seo.ts`, `guestCheckoutSettings.ts`)
dan halaman contoh.kelolify.com/admin/settings/website (layar HP, 24 Des 2026).
- Logo langsung tersimpan saat diunggah; setelan lain baru berlaku sesudah Simpan Setelan (satu tombol di paling bawah).
- Order via WhatsApp hanya untuk pengunjung yang belum login; tidak tercatat di papan pesanan.
- Judul Google 60 huruf, deskripsi 160 huruf. Kosong = nama toko.
- Pembeli Tanpa Akun terkunci bila cek ongkir otomatis belum aktif, dan tidak bisa dipakai bersama Multigudang. Produk PO dibayar penuh di awal.
- Lama keep: 1, 3, 7, 14, 30, 60 hari (bawaan 7). Lama tempo: 1, 2, 3, 5, 7, 14 hari (bawaan 3). Hapus foto: 30, 60, 90, 180, 365 hari (bawaan 30).
- Tagihan yang sudah dibayar sebagian dan tagihan PO yang barangnya belum ready tidak ikut batal otomatis.
- Tagihan Tanpa ACC: harga menyusul dan Tagihan + Kirim yang ongkirnya belum terhitung tetap masuk Perlu ACC.
- Dropship Shopee dan TikTok Shop: setelan terpisah, isinya sama, bawaan mati, khusus produk ready stock.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Setelan toko contoh TIDAK disimpan (aturan skill uji-skenario §2). Saklar dan isian boleh diubah di layar saja; tulisan ke `site_settings` diblok di perekam.
  "Setelan tersimpan" ditampilkan dari jawaban tiruan di perekam, dan disebut di laporan.
- Saklar Pembeli Tanpa Akun, Biaya Dropship, dan dua Dropship bawaannya mati: nyalakan di layar supaya isiannya terlihat.
- Logo toko contoh = logo Kelolify, tombolnya Ganti Logo. Jangan klik unggah atau hapus: logo langsung tersimpan.
- Nomor WhatsApp toko contoh diganti nomor fiktif, termasuk tulisan "Coba buka wa.me/…". Hapus Sekarang hanya disorot.

## Teks WA pengantar
Halo Kak, ini video cara mengatur Pengaturan Website: nama toko, logo, nomor WhatsApp, batas keep, tempo tagihan, sampai fitur untuk mitra. Kalau baru mulai, isi nama, logo, dan nomor WhatsApp dulu ya.
