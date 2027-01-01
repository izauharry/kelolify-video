# R60 · Kode diskon bocor ke grup?

- **Status:** naskah disetujui pemilik 1 Jan 2027 21.02 WIB (https://claude.ai/artifact/9azyKtTrfWkvgn5QLfihAw); suara disetujui 1 Jan 2027 21.21 WIB; pratinjau disetujui 21.45 WIB; versi akhir disetujui 21.51 WIB, selesai
- **Seri:** Sehari Jadi Admin PO, episode 60 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `KodeDiskonBocor`
- **Durasi:** ±43 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Satu kupon beranak jadi puluhan, dan Sari mengejarnya pakai jaring kupu-kupu. Waktu Kelolify masuk, semua kupon terlipat jadi satu buku karcis isi sepuluh yang tersobek satu tiap dipakai.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- **Voucher** punya cara pakai **Pakai Kode**: pembeli mengetik kodenya di keranjang (`AdminVoucher.tsx`, `CartVoucherPageClient.tsx`).
- Ada isian **Total kuota** dan **Batas per pelanggan**. Server menolak pemakaian yang melewati keduanya, dan voucher yang kuotanya habis berhenti sendiri (`VoucherEditor.tsx`).
- Tab **Riwayat** memuat nama yang memakai, waktunya, dan potongannya. Nomor HP di layar itu tidak ditampilkan di video.
- Kodenya tetap bisa disebar orang. Yang dibatasi jumlah pemakaiannya, jadi naskah memakai “sepuluh pesanan pertama” dan tidak bilang kodenya tidak bisa bocor.
- Kuota kembali kalau seluruh pesanannya dibatalkan. Tidak disebut di narasi.
- Angka fiktif: kode HEMAT10, kuota 10, terpakai 23 kali waktu masih manual.
- Beda dengan R48 (promo lupa dikembalikan) dan R38 (diskon karena jumlah).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Kode diskon bocor ke grup? | sama |
| 2 | Sari bikin kode diskon buat sepuluh pesanan pertama. Kodenya dikirim lewat chat. | sama |
| 3 | Sorenya kode itu sudah masuk ke grup lain. Yang pakai dua puluh tiga, ada yang sampai tiga kali. | sama |
| 4 | Di Kelolify, buat Voucher, pilih Pakai Kode. Isi total kuotanya sepuluh, batas per pelanggan satu. | Di Kelolifai, buat Voucher, pilih Pakai Kode. Isi total kuotanya sepuluh, batas per pelanggan satu. |
| 5 | Kodenya boleh menyebar ke mana saja. Sudah sepuluh kali dipakai, vouchernya berhenti sendiri. | sama |
| 6 | Di Riwayat, Sari bisa lihat siapa saja yang pakai dan berapa potongannya. | sama |
| 7 | Kode diskon terakhir Anda, siapa saja yang pakai? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Satu kupon di meja Sari membelah jadi dua, lalu empat, lalu delapan. | Kode diskon bocor ke grup? |
| 2 | 3–10 dtk | **Awalnya.** Sari melipat kupon jadi pesawat kertas dan menerbangkannya ke HP reseller. | HEMAT10 · 10 pesanan pertama |
| 3 | 10–18 dtk | **Masalah.** Kuponnya beranak dan beterbangan. Sari mengejarnya dengan jaring kupu-kupu, angkanya terus naik. | Dipakai 23 kali · Lho, ini lagi? |
| 4 | 18–26 dtk | **Kejutan.** Semua kupon terisap dan terlipat jadi satu buku karcis isi sepuluh. | Pakai Kode · Total kuota 10 · Batas per pelanggan 1 |
| 5 | 26–33 dtk | **Caranya.** Karcis tersobek satu-satu sampai tinggal sampulnya. Orang kesebelas datang, stempel Habis mendarat. | 10 dari 10 · Habis |
| 6 | 33–38 dtk | **Hasil.** Sobekan karcisnya berbaris jadi daftar nama dan potongan. | Riwayat · Butik Aisyah · Rumah Sekar · Gamis Nia |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Jaring kupu-kupunya tergantung di dinding, tidak dipakai lagi. | Siapa saja yang pakai kode Anda? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
