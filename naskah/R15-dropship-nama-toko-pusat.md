# R15 · Dropship, nama toko pusat kelihatan?

- **Status:** naskah disetujui pemilik 28 Des 2026 03.33 WIB; suara disetujui 28 Des 2026 03.44 WIB; pratinjau disetujui 28 Des 2026 08.17 WIB; versi akhir disetujui 28 Des 2026 10.04 WIB
- **Seri:** Sehari Jadi Admin PO, episode 15 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `DropshipNamaTokoPusat`
- **Durasi:** perkiraan 48 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Label Toko Sari di dus terkelupas dan terbang, berganti label Butik Aisyah. Dusnya lalu jadi bening, dan harga di surat jalan di dalamnya menghilang baris demi baris.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `e9e2986` (27 Des 2026).

- Waktu minta kirim, reseller menyalakan **Kirim sebagai dropship** lalu mengisi Nama pengirim dan Nomor HP pengirim (`ShipmentStep.tsx`, `TagihanClient.tsx`).
- Label alamat memakai nama dan nomor pengirim itu; nama toko tidak dicetak (`labelSender`).
- Surat jalan kiriman dropship tidak mencetak logo dan nama toko, nama admin, rincian tagihan, dan harga, apa pun setelan cetaknya (`packingListRevealsStore`, `packingListShowsItemPrices`).
- Batas: berlaku untuk label dan surat jalan yang dicetak dari Kelolify. Label atau resi yang dicetak dari aplikasi ekspedisi tidak dibahas dan tidak dijanjikan.
- Toko bisa mengenakan biaya dropship atau packing; tidak disebut di video.
- Nomor HP dan alamat di label ditampilkan sebagai titik (aturan data pribadi 26 Des 2026). Semua nama fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Dropship, nama toko pusat kelihatan? | sama |
| 2 | Butik Aisyah jualan barang dari toko Sari. Paketnya dikirim langsung ke pembelinya. | sama |
| 3 | Waktu dibuka, nama pengirimnya toko Sari. Di dalamnya ada surat jalan, lengkap dengan harga grosirnya. | sama |
| 4 | Di Kelolify, Butik Aisyah tinggal pilih Kirim sebagai dropship, lalu isi nama pengirimnya. | Di Kelolifai, Butik Aisyah tinggal pilih Kirim sebagai dropship, lalu isi nama pengirimnya. |
| 5 | Label alamatnya jadi atas nama Butik Aisyah. Nama toko Sari tidak ikut dicetak. | sama |
| 6 | Surat jalannya juga aman. Harga, tagihan, dan nama adminnya tidak ikut dicetak. | sama |
| 7 | Reseller Anda sering minta kirim atas nama tokonya? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Dus besar di meja. Label pengirimnya disorot: Toko Sari. | Dropship, nama toko pusat kelihatan? |
| 2 | 3–9 dtk | **Masalah.** Dus meluncur dari meja Sari, melewati papan nama Butik Aisyah, ke pintu rumah pembeli. | Toko Sari · Butik Aisyah · Pembeli |
| 3 | 9–17 dtk | **Puncak masalah.** Pembeli membuka dus dan mengangkat surat jalan. Matanya membesar melihat harganya. | Pengirim: Toko Sari · Harga grosir Rp120.000 |
| 4 | 17–24 dtk | **Caranya.** HP Butik Aisyah: sakelar dinyalakan, nama pengirim diketik. | Kirim sebagai dropship · Butik Aisyah |
| 5 | 24–29 dtk | **Kejutan.** Label Toko Sari terkelupas dan terbang. Label Butik Aisyah mendarat di tempatnya. | Pengirim: Butik Aisyah |
| 6 | 29–35 dtk | **Hasil.** Dusnya jadi bening. Harga, tagihan, dan nama admin di surat jalan hilang satu per satu. | Tanpa harga · tanpa tagihan · tanpa nama admin |
| 7 | 35–41 dtk | **Ajakan.** Deretan dus dengan nama reseller yang berbeda-beda. Kamera menjauh. | Kirim atas nama reseller |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
