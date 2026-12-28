# R13 · Admin sakit, siapa yang paham?

- **Status:** naskah disetujui pemilik 28 Des 2026 03.33 WIB; suara disetujui 28 Des 2026 03.44 WIB; pratinjau disetujui 28 Des 2026 08.17 WIB; versi akhir disetujui 28 Des 2026 10.04 WIB
- **Seri:** Sehari Jadi Admin PO, episode 13 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `AdminSakitSiapaYangPaham`
- **Durasi:** perkiraan 48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Gelembung pikiran di atas kepala Sari penuh sesak catatan harga, lalu pecah. Kertas harganya berhamburan dan mendarat rapi jadi satu papan harga per level.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Harga ikut level pelanggan: diskon khusus per varian menang atas diskon grup, tanpa level = harga normal (`src/lib/pricing.ts`). Diskon level diatur di Grup Pelanggan.
- Admin mencatat pesanan chat lewat tombol + Pesanan, Pilih Pelanggan, Tambah Produk, isi jumlah, Tambahkan ke Pesanan (`NewOrderCustomerSheet.tsx`, `TambahProdukModal.tsx`, A08). Harga levelnya terisi sendiri di situ.
- Pesanan yang belum dikirim tersimpan di Keep pelanggannya. Pelanggan pegangan admin lain terlihat lewat Semua Orderan (A08).
- Syarat: Rani punya akun admin sendiri dengan izin yang sesuai (A15), harga dan level pelanggan sudah diatur, pesanan sebelumnya dicatat di Kelolify.
- Promo bisa menggantikan harga level; tidak disebut di video.
- Contoh fiktif: Gamis Nayra harga normal Rp150.000, Agen diskon 20 persen Rp120.000, Distributor diskon 30 persen Rp105.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Admin sakit, siapa yang paham? | sama |
| 2 | Hari ini Sari demam, jadi Rani yang menggantikan. Baru buka chat, sudah ada yang mau pesan. | sama |
| 3 | Harga agen berapa? Distributor beda lagi. Diskonnya cuma diingat Sari. | sama |
| 4 | Di Kelolify, harga tiap level cukup diatur sekali. Tiap pelanggan juga sudah ada levelnya. | Di Kelolifai, harga tiap level cukup diatur sekali. Tiap pelanggan juga sudah ada levelnya. |
| 5 | Rani tinggal pilih pelanggannya, pilih produknya, isi jumlahnya. Harganya langsung ikut level pelanggan itu. | sama |
| 6 | Pesanan kemarin juga masih tersimpan di Keep. Sari bisa istirahat, tidak perlu ditelepon. | Pesanan kemarin juga masih tersimpan di kip. Sari bisa istirahat, tidak perlu ditelepon. |
| 7 | Kalau besok admin Anda libur, penggantinya langsung paham? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Kursi Sari kosong. HP di mejanya bergetar terus, chat menumpuk. | Admin sakit, siapa yang paham? |
| 2 | 3–9 dtk | **Masalah.** Rani duduk di kursi Sari. Chat pertama masuk: “Kak, gamisnya 3 ya. Harga agen kan?” | Rani, admin pengganti |
| 3 | 9–17 dtk | **Puncak masalah.** Rani membolak-balik buku catatan. Muncul gelembung pikiran Sari yang penuh sesak kertas harga. | Diskonnya cuma diingat Sari |
| 4 | 17–24 dtk | **Kejutan.** Gelembungnya pecah. Kertas harga berhamburan, lalu mendarat rapi jadi satu papan harga. | Normal Rp150.000 · Agen Rp120.000 · Distributor Rp105.000 |
| 5 | 24–31 dtk | **Caranya.** HP Rani: Pilih Pelanggan, Tambah Produk, jumlah 3. Harga agen terisi sendiri. | Butik Aisyah, Agen · 3 pcs · Rp360.000 |
| 6 | 31–36 dtk | **Hasil.** Kartu pesanan berbaris di HP. Jendela kecil: Sari tidur berselimut, HP-nya diam. | Pesanan kemarin, masih ada di Keep |
| 7 | 36–42 dtk | **Ajakan.** Kamera menjauh. Meja rapi, Rani membalas chat dengan tenang. | Penggantinya langsung paham? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
