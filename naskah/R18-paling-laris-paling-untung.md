# R18 · Paling laris, paling untung?

- **Status:** naskah disetujui pemilik 28 Des 2026 10.55 WIB; suara disetujui 11.11 WIB; pratinjau disetujui 12.27 WIB; render penuh selesai, versi akhir menunggu persetujuan
- **Seri:** Sehari Jadi Admin PO, episode 18 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `PalingLarisPalingUntung`
- **Durasi:** 45,9 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Di timbangan besar, gunung khimar di kiri jauh lebih berat daripada sedikit gamis di kanan. Begitu kainnya berubah jadi koin untung, timbangannya terbalik.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Laporan **Laba per Produk** menampilkan Terjual, Omzet, Modal, Laba Kotor, dan Margin tiap produk, diurutkan dari laba kotor terbesar (`productMargin.ts`).
- Labanya laba kotor: penjualan dikurangi modal barang (HPP), belum dikurangi biaya operasional. Di layar ditulis “Laba Kotor”.
- HPP yang kosong dianggap Rp0 sehingga labanya tampak terlalu besar. Karena itu naskah mengucapkan “asal modalnya sudah diisi”.
- Dihitung dari pesanan reseller, belum termasuk penjualan kasir.
- Perlu izin laporan keuangan, dan admin biasa hanya melihat pelanggan pegangannya. Jadi yang membuka laporannya di cerita adalah pemilik toko.
- Angka contoh, semuanya fiktif: Khimar Adiba 200 pcs × (Rp45.000 − Rp41.000) = Rp800.000. Gamis Nayra 40 pcs × (Rp150.000 − Rp105.000) = Rp1.800.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Paling laris, paling untung? | sama |
| 2 | Bulan ini, khimar laku dua ratus pcs. Gamis cuma empat puluh. | Bulan ini, khimar laku dua ratus pis. Gamis cuma empat puluh. |
| 3 | Sari sudah mau pesan khimar lagi ke konveksi. Tapi untungnya berapa? Belum ada yang hitung. | sama |
| 4 | Di Kelolify, pemilik toko tinggal buka laporan Laba per Produk. Penjualan tiap produk sudah dikurangi modalnya. | Di Kelolifai, pemilik toko tinggal buka laporan Laba per Produk. Penjualan tiap produk sudah dikurangi modalnya. |
| 5 | Ternyata khimar cuma untung delapan ratus ribu. Gamis yang lakunya sedikit, untungnya satu juta delapan ratus ribu. | sama |
| 6 | Produk yang untungnya paling besar ada di paling atas. Asal modalnya sudah diisi, hitungannya sudah jadi. | sama |
| 7 | Di toko Anda, produk mana yang paling untung? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Khimar berdiri di podium juara satu dengan pita Terlaris. Tanda tanya besar jatuh di sebelahnya. | Paling laris, paling untung? |
| 2 | 3–8 dtk | **Masalah.** Khimar menumpuk jadi gunung, gamis hanya beberapa helai. | Khimar 200 pcs · Gamis 40 pcs |
| 3 | 8–15 dtk | **Puncak masalah.** Tangan Sari berhenti di tombol kirim. Kertas modal dan harga jual tercecer di meja. | Untungnya berapa? |
| 4 | 15–23 dtk | **Caranya.** HP pemilik toko membuka laporan. Modal terlipat dari harga jual, sisanya jadi koin. | Laba per Produk · Omzet − Modal = Laba Kotor |
| 5 | 23–32 dtk | **Kejutan.** Kain di timbangan berubah jadi koin. Timbangannya terbalik, sisi gamis yang turun. | Khimar Rp800.000 · Gamis Rp1.800.000 |
| 6 | 32–40 dtk | **Hasil.** Baris Gamis Nayra naik ke urutan pertama di laporan. Pitanya pindah ke gamis. | Laba terbesar di paling atas |
| 7 | 40–45 dtk | **Ajakan.** Kamera menjauh. Sari dan pemilik toko menyiapkan PO gamis. | Produk mana yang paling untung? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
