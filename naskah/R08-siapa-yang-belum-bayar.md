# R08 · Siapa yang belum bayar?

- **Status:** naskah disetujui pemilik 25 Des 2026 20.31 WIB; suara di-ACC 25 Des 2026 20.40 WIB; selesai, versi akhir di-OK 26 Des 2026 00.39 WIB
- **Seri:** Sehari Jadi Admin PO, episode 8 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SiapaYangBelumBayar`
- **Durasi:** perkiraan 53 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Kamera turun menyusuri tumpukan buku catatan yang tinggi sekali. Tumpukannya runtuh, lalu lembarnya jatuh rapi jadi dua kolom: belum dikirim dan sudah terkirim.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `ca965c0` (25 Des 2026).

- **Laporan Piutang per Pelanggan** ada di `/admin/laporan/piutang`, kelompok Keuangan, izin `keuangan.laporan` (`receivableReport.ts`).
- Kartu atasnya: Total Piutang, Belum Bayar · Belum Dikirim, Belum Bayar · Sudah Terkirim, Pelanggan Berpiutang.
- Bagian **Rincian Tagihan · Belum Dibayar, Sudah Terkirim** memuat kolom **Sejak Kirim** (hari), pengiriman paling lama di atas.
- Barang bisa dikirim sebelum lunas lewat **Kirim Tanpa Lunas**; tagihannya tetap terbuka.
- Batas: laporannya posisi saat dibuka, bukan riwayat per tanggal. Belum ada tombol tagih WhatsApp di laporan ini, jadi tidak disebut. Admin selain super admin hanya melihat pelanggan yang dipegangnya.
- Angka di layar konsisten: total Rp18.450.000 = belum dikirim Rp6.200.000 + sudah terkirim Rp12.250.000. Terkirim: Rumah Sekar Rp5.400.000 (32 hari), Butik Aisyah Rp4.100.000 (21 hari), Gamis Nia Rp2.750.000 (9 hari).
- Sari, nama toko, nama pelanggan, dan jumlah di video fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Total piutang toko Anda berapa? | sama |
| 2 | Reseller langganan minta barangnya dikirim dulu, bayarnya menyusul. Sari iyakan, karena sudah kenal. | sama |
| 3 | Sebulan kemudian, pemilik toko bertanya: siapa saja yang belum bayar? Sari harus cari satu-satu di chat. | sama |
| 4 | Di Kelolify, buka Laporan Piutang. Totalnya langsung kelihatan, lengkap dengan nama pelanggannya. | Di Kelolifai, buka Laporan Piutang. Totalnya langsung kelihatan, lengkap dengan nama pelanggannya. |
| 5 | Piutangnya dipisah dua: yang barangnya belum dikirim, dan yang sudah terkirim. | sama |
| 6 | Yang sudah terkirim ada hitungan harinya. Paling lama ada di paling atas. | sama |
| 7 | Jadi Sari tahu siapa yang perlu ditagih lebih dulu. | sama |
| 8 | Mau tahu total piutang toko Anda? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar | Efek suara |
|---|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari di depan tumpukan buku setinggi badan. Angka di kalkulator terus berganti. | Total piutang toko Anda berapa? | Kalkulator |
| 2 | 3–11 dtk | **Masalah.** Gelembung chat masuk dari samping, dus berangkat tanpa stempel Lunas. | "Kirim dulu ya, Kak" · Bayar menyusul | Pop chat, dus meluncur |
| 3 | 11–19 dtk | **Puncak masalah.** Kamera turun cepat menyusuri tumpukan buku dan chat yang tak habis-habis. | Siapa saja yang belum bayar? | Kertas dibalik makin cepat |
| 4 | 19–26 dtk | **Balik arah.** HP berdiri di meja, total piutang berhitung naik lalu berhenti di angka akhir. | Total Piutang Rp18.450.000 | Hening, angka berhenti |
| 5 | 26–32 dtk | **Kejutan.** Tumpukan buku runtuh, lembarnya jatuh rapi jadi dua kolom. | Belum dikirim Rp6.200.000 · Sudah terkirim Rp12.250.000 | Runtuh, kertas mendarat |
| 6 | 32–38 dtk | **Caranya.** Kolom kanan membesar. Tiga nama tersusun dari yang paling lama. | Rumah Sekar 32 hari · Butik Aisyah 21 hari · Gamis Nia 9 hari | Klik per baris |
| 7 | 38–42 dtk | **Hasil.** Sari menarik lembar paling atas. Mejanya sudah bersih. | Tahu siapa yang ditagih dulu | Kertas ditarik |
| 8 | 42–47 dtk | **Ajakan.** Kamera menjauh dari meja. | Mau tahu total piutang Anda? | - |
| 9 | 47–53 dtk | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com | - |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
