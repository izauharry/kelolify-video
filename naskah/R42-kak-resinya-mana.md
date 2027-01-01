# R42 · "Kak, resinya mana?"

- **Status:** naskah disetujui pemilik 1 Jan 2027 16.04 WIB, suara dibuat (https://claude.ai/artifact/AtYqg24qN6mM8Eg9fSHmb6)
- **Seri:** Sehari Jadi Admin PO, episode 42 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `KakResinyaMana`
- **Durasi:** ±54 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Daftar paket berubah jadi papan jadwal seperti di stasiun. Dua puluh barisnya membalik beruntun, dari tanda tanya jadi nomor resi.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Pengiriman › Sedang Dikirim: **Ekspor Excel** mengunduh paket yang belum punya resi. Admin isi kolom Nomor Resi, lalu klik **Impor Resi** dengan file yang sama (`ResiExcelBar.tsx`).
- Impor membuka lembar Isi Resi yang sudah terisi. Baru tersimpan sesudah **Simpan Resi** diklik.
- Nomor resinya tampil di detail paket milik reseller, ada tombol salinnya (`ShipmentDetailClient.tsx`).
- Menyimpan resi tidak mengirim notifikasi. Kabar lewat WhatsApp dikirim admin dengan tombol **Kabari** di tiap paket, jadi naskah tidak bilang reseller dikabari otomatis.
- Nomor resinya tetap dari kurir dan diisi admin. Kelolify tidak disebut membuat resi atau melacak posisi paket.
- Nomor resi di video fiktif, tanpa logo ekspedisi.
- Beda dengan R04 (barangnya sampai mana, waktu produksi) dan R25 (dua belas alamat).

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Kak, resinya mana? | sama |
| 2 | Sore tadi, dua puluh paket sudah diambil kurir. Malamnya, chat Sari ramai. Semuanya tanya nomor resi. | sama |
| 3 | Sari cari namanya di tumpukan struk, lalu ketik nomornya satu-satu. Sekali salah angka, paketnya tidak bisa dilacak. | sama |
| 4 | Di Kelolify, klik Ekspor Excel. Dua puluh paket tadi sudah ada di daftarnya. Isi nomor resinya, lalu klik Impor Resi. | Di Kelolifai, klik Ekspor Excel. Dua puluh paket tadi sudah ada di daftarnya. Isi nomor resinya, lalu klik Impor Resi. |
| 5 | Cek sebentar, klik Simpan Resi. Dua puluh resi masuk sekaligus. | sama |
| 6 | Reseller tinggal buka paketnya di toko online Sari, lalu salin nomornya. Mau kabari lewat WhatsApp juga? Klik Kabari. | sama |
| 7 | Hari ini, berapa orang yang tanya resi ke Anda? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Gelembung chat berisi pertanyaan yang sama bermunculan di sekeliling HP Sari. | Kak, resinya mana? |
| 2 | 3–10 dtk | **Awalnya.** Dua puluh dus diangkut pergi. Jam dinding berputar ke malam, lalu HP Sari bergetar terus. | 20 paket berangkat · Resiku mana, Kak? |
| 3 | 10–18 dtk | **Masalah.** Sari mengaduk tumpukan struk kurir. Satu angka di nomor yang diketik salah dan bergetar. | Cari · Ketik · Salah satu angka |
| 4 | 18–26 dtk | **Kejutan.** Struknya tersusun jadi papan jadwal. Dua puluh baris membalik dari tanda tanya ke nomor resi. | Ekspor Excel · Isi Nomor Resi · Impor Resi |
| 5 | 26–33 dtk | **Caranya.** Tombol Simpan Resi ditekan. Tiap baris papan mendapat centang dari atas ke bawah. | Simpan Resi (20) |
| 6 | 33–38 dtk | **Hasil.** HP Butik Aisyah: nomor resinya ada di detail paket dan disalin. Gelembung chatnya meletus satu per satu. | Nomor resi · Salin · Kabari |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh. HP Sari diam di meja, papan jadwalnya menyala rapi di dinding. | Berapa orang yang tanya resi? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
