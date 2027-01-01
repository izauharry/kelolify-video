# R56 · Tiga tagihan, ongkirnya tiga kali?

- **Status:** naskah disetujui pemilik 1 Jan 2027 18.21 WIB; suara Laras disetujui 1 Jan 2027 18.53 WIB; pratinjau disetujui 20.33 WIB; versi akhir disetujui 21.23 WIB (https://claude.ai/artifact/79CJJpgQNGyE1yT3DRHdSi)
- **Seri:** Sehari Jadi Admin PO, episode 56 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `TigaTagihanTigaOngkir`
- **Durasi:** ±46 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Tiga lembar tagihan masuk ke mesin jahit Sari. Jarumnya berjalan, ketiganya keluar sebagai satu lembar panjang, dan dua label ongkirnya rontok.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Di halaman tagihan milik satu reseller, tab Terbuka, admin mencentang dua tagihan atau lebih lalu klik **Gabung**, dan **Gabungkan** di halaman berikutnya (`AdminResellerInvoices.tsx`, `GabungTagihanClient.tsx`).
- Hanya untuk tagihan barang yang belum lunas. Untuk tagihan yang sekalian kirim, barangnya harus sudah ready. Syarat belum lunas disebut di narasi.
- Ongkir lama diganti satu ongkir baru menurut berat paket gabungan. Naskah tidak menyebut hemat berapa.
- Pembayaran yang sudah masuk dipindahkan ke tagihan baru, dan riwayatnya tetap terlihat. Tagihan lama bertanda Digabung.
- Penggabungan tidak bisa dibatalkan, dan tempo bayarnya baru. Ditulis di caption.
- Beda dengan R16 (reseller meminta beberapa barang dikirim sekali) dan R31 (beberapa tagihan dibayar sekali, tagihannya tetap terpisah).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Tiga tagihan, ongkirnya tiga kali? | sama |
| 2 | Minggu ini Butik Aisyah belanja tiga kali. Tagihannya jadi tiga, alamatnya sama semua. | sama |
| 3 | Dia tanya, ongkirnya bisa sekali saja? Sari harus batalkan tagihannya, buat lagi dari awal. | sama |
| 4 | Di Kelolify, buka tagihan Butik Aisyah. Selama belum lunas, centang ketiganya, lalu klik Gabung. | Di Kelolifai, buka tagihan Butik Aisyah. Selama belum lunas, centang ketiganya, lalu klik Gabung. |
| 5 | Beratnya dihitung jadi satu paket, ongkirnya juga tinggal satu. | sama |
| 6 | Butik Aisyah terima satu tagihan baru. Kalau tadi ada yang sudah dibayar sebagian, tetap terhitung. | sama |
| 7 | Reseller Anda sering minta ongkirnya digabung? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Tiga tagihan berjajar di meja jahit, masing-masing dijepit label ongkir. | Tiga tagihan, ongkirnya tiga kali? |
| 2 | 3–10 dtk | **Awalnya.** Tiga tagihan datang di hari yang berbeda. Ketiganya menunjuk ke rumah yang sama. | Senin · Rabu · Jumat · satu alamat |
| 3 | 10–18 dtk | **Masalah.** Sari mencoret satu tagihan, lalu menulis ulang. Kertas coretannya menumpuk di lantai. | Ongkirnya bisa sekali saja, Kak? |
| 4 | 18–26 dtk | **Caranya.** HP berdiri di samping mesin jahit. Tiga tagihan dicentang, tombolnya ditekan. | Centang 3 · Gabung (3) |
| 5 | 26–33 dtk | **Kejutan.** Mesin jahit menjahit ketiganya jadi satu lembar. Dua label ongkir rontok, satu label baru terpasang. | Ongkir baru · 1 paket |
| 6 | 33–38 dtk | **Hasil.** Satu tagihan dan satu dus meluncur ke rumah Butik Aisyah. | Gabungan dari 3 tagihan |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. Mesin jahitnya berhenti, Sari memotong benang terakhir. | Sering minta digabung? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
