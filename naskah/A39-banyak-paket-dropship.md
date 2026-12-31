# A39 · Banyak paket dropship, sekali kerja (serial tutorial admin)

- **Status:** naskah disetujui pemilik 29 Des 2026 06.16 WIB; suara dibuat 31 Des 2026, disetujui pemilik 31 Des 2026 07.41 WIB. Diminta pemilik 29 Des 2026 (alur kirim baru).
- **Data:** `naskah/tutorial/A39-banyak-paket-dropship.json`. SOP: skill `buat-episode` §7b dan §9. Sapaan Anda.
- **Halaman bertombol Tutorial (dari pemilik):** Tagihan, Detail Tagihan, Keep pelanggan, Detail Pengiriman.

## Fakta yang dipegang naskah
**[gambar]** = terlihat di gambar Update Fitur 29 Des 2026. **[layar]** = dilihat di contoh.kelolify.com. **[kode]** = dibaca dari kode Kelolify, cek lagi saat gladi.
- [gambar] Setujui 3 tagihan sekaligus; Cetak Resi dari Pembeli (PDF).
- [layar] Tagihan dengan ongkir kosong tidak memunculkan tombol Setujui sekaligus. [kode] Tombolnya butuh minimal dua tagihan yang lengkap.
- [kode] Resi tanpa PDF: tombolnya Cetak Label Resi 10×10. Cetak Label (jumlah) menggabungkan PDF resi dan label alamat dalam satu cetakan.
- [kode] Ganti Resi, lalu Simpan Resi, hanya sebelum paket dikirim; pelanggan juga bisa. Label lama tidak berlaku.
- [kode] PDF resi dihapus otomatis 30 hari sesudah paket diterima.
- [kode] Admin membuatkan lewat Keep pelanggan: Buat Tagihan + Kirim atau Request Kirim. Layar suksesnya punya Tagih via WhatsApp.

- [layar] 29 Des 2026 06.18–06.27 WIB dicoba sampai tuntas dengan pelanggan UJI S75 1228 Rani: ajukan 3 paket, Setujui 3 tagihan sekaligus, Catat Pembayaran 3 tagihan, Cetak Label (3), Ganti Resi, Simpan Resi. Nama tombol cocok.
- [layar] Sesudah dicetak, tombolnya jadi Cetak Ulang Resi dari Pembeli (PDF): rekam langkah 5 sebelum langkah 6.
- [layar] Resi diganti dengan nomor saja: tombolnya jadi Cetak Label Resi 10×10. PDF yang siap cetak diunduh atau dibuka di tab baru.

## Persiapan toko contoh
- Rekam sesudah T14: tiga tagihan contoh dari akun itu dipakai lagi di sini. Nama pelanggan contoh: Rani.
- Satu tagihan tambahan dengan ongkir Belum dibayar untuk langkah 3.
- Setujui, konfirmasi pembayaran, dan Simpan Resi hanya sekali jalan: gladi dulu dengan data lain.
- PDF resi tiruan yang sama dengan T14, ditambah satu halaman pengganti untuk Ganti Resi.

## Tidak dibahas
Cek bukti transfer (A09), scan packing (A21), menandai paket dikirim (A16).

## Teks WA pengantar
Halo Kak, ini cara mengurus pelanggan dropship yang kirim banyak paket: setujui tagihannya sekaligus, cetak PDF resinya, dan ganti resi yang salah. Kalau ada yang belum jelas, langsung chat ya.
