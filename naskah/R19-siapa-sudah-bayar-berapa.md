# R19 · Siapa sudah bayar berapa?

- **Status:** naskah disetujui pemilik 28 Des 2026 18.37 WIB; suara disetujui 28 Des 2026 18.54 WIB; pratinjau disetujui 28 Des 2026 20.29 WIB; versi akhir disetujui 29 Des 2026 06.23 WIB, selesai
- **Seri:** Sehari Jadi Admin PO, episode 19 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SiapaSudahBayarBerapa`
- **Durasi:** ±47 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Tagihan Rumah Sekar turun sebagai kertas yang panjang sekali. Tiap pembayaran melipat kertasnya satu bagian, sampai yang tersisa cuma secuil: sisa tagihannya.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `c0ef949` (28 Des 2026).

- Kartu **Pembayaran** di detail tagihan mendaftar DP, saldo, dan transfer, tiap baris dengan tanggal dan caranya (`AdminInvoiceDetail.tsx`, `PaymentHistoryCard`).
- Ringkasan tagihan menampilkan Total tagihan, DP dibayar, Saldo terpakai, Sudah dibayar, Total dibayar, dan Sisa tagihan. Statusnya “Dibayar sebagian” selama masih ada sisa (`invoices.ts`).
- Transfer baru mengurangi sisa sesudah pembayarannya diterima (dikonfirmasi admin atau cocok lewat cek otomatis). Karena itu naskah menyebut “begitu pembayarannya diterima”.
- Pembeli melihat Sisa tagihan dan daftar pembayaran yang sama di detail tagihannya (`InvoiceDetailClient.tsx`).
- Beda dengan episode 8 (Laporan Piutang, semua pelanggan): episode ini satu tagihan yang dibayar beberapa kali.
- Angka contoh, semuanya fiktif: tagihan Rp1.200.000, DP Rp300.000, saldo Rp200.000, transfer Rp400.000. Total dibayar Rp900.000, sisa Rp300.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Siapa sudah bayar berapa? | sama |
| 2 | Rumah Sekar bayar DP dulu. Minggu depannya potong saldo. Lalu transfer lagi, tapi belum semuanya. | Rumah Sekar bayar dé-pé dulu. Minggu depannya potong saldo. Lalu transfer lagi, tapi belum semuanya. |
| 3 | Waktu Rumah Sekar tanya sisanya, Sari harus buka catatannya satu per satu, lalu hitung lagi dari awal. | sama |
| 4 | Di Kelolify, semuanya tercatat di tagihannya sendiri. DP, saldo, dan transfer, lengkap dengan tanggalnya. | Di Kelolifai, semuanya tercatat di tagihannya sendiri. Dé-pé, saldo, dan transfer, lengkap dengan tanggalnya. |
| 5 | Begitu pembayarannya diterima, sisanya langsung berkurang. Dari satu juta dua ratus, tinggal tiga ratus ribu. | sama |
| 6 | Rumah Sekar juga bisa lihat sisanya sendiri di toko online Sari. Tidak perlu tanya lagi. | sama |
| 7 | Sisa tagihan reseller Anda masih dihitung manual? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Meja Sari penuh struk, chat, dan buku catatan. Sari menggaruk kepala sambil memegang kalkulator. | Siapa sudah bayar berapa? |
| 2 | 3–10 dtk | **Masalah.** Tiga catatan mendarat di tempat berbeda: DP di buku, saldo di kertas tempel, transfer di chat. | DP Rp300.000 · Saldo Rp200.000 · Transfer Rp400.000 |
| 3 | 10–18 dtk | **Puncak masalah.** Chat “Sisaku berapa, Kak?” masuk. Sari membolak-balik ketiga catatan, angka kalkulatornya terhapus terus. | Sisaku berapa, Kak? |
| 4 | 18–26 dtk | **Caranya.** HP Sari membuka tagihan Rumah Sekar. Ketiga catatan terbang masuk dan jadi baris di kartu Pembayaran. | Pembayaran · DP · Saldo · Transfer |
| 5 | 26–34 dtk | **Kejutan.** Kertas tagihan yang panjang terlipat tiga kali, satu lipatan tiap pembayaran. Yang tersisa secuil. | Total tagihan Rp1.200.000 · Sisa tagihan Rp300.000 |
| 6 | 34–41 dtk | **Hasil.** HP Rumah Sekar menampilkan sisa yang sama. Gelembung pertanyaannya mengempis dan hilang. | Sisa tagihan Rp300.000 |
| 7 | 41–47 dtk | **Ajakan.** Kamera menjauh. Meja Sari bersih, kalkulatornya masuk laci. | Sisanya sudah dihitung |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
