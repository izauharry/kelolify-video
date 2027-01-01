# R62 · Gudangnya dua, ongkirnya hitung sendiri?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 62 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `DuaGudangOngkir`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Dua gudang berdiri di puncak dua bukit. Dus dari masing-masing gudang meluncur di tali seperti flying fox, lalu mendarat di satu papan dan dua ongkirnya jadi satu angka.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Kartu **Multigudang** ada di Pengaturan Ekspedisi, tersedia untuk semua toko, bawaannya mati (`MultiWarehouseCard.tsx`, mig 7200).
- Tombol **Tambah Gudang**; tiap produk disimpan di satu gudang, diatur lewat form produk atau **Pindahkan ke Gudang** di Daftar Produk.
- Ongkir dihitung per gudang lalu dijumlah. Pembeli melihat “Dikirim dari …” dan totalnya, tanpa rincian per gudang (`RateOptions.tsx`).
- Hanya ekspedisi yang ada di semua gudang terkait yang ditawarkan; kalau tidak ada, ongkirnya ditetapkan admin. Masuk caption.
- Tiap gudang mengirim paketnya sendiri. Naskah tidak bilang barangnya jadi satu paket.
- Angka fiktif: Rp18.000 + Rp14.000 = Rp32.000.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Gudangnya dua, ongkirnya hitung sendiri? | sama |
| 2 | Stok Sari ada di dua tempat. Gamis di Bandung, khimar di Solo. | sama |
| 3 | Butik Aisyah pesan dua-duanya. Sari cek ongkir dari Bandung, cek lagi dari Solo, lalu dijumlah di kalkulator. | sama |
| 4 | Di Kelolify, nyalakan Multigudang. Tambah gudangnya, lalu atur produk mana disimpan di mana. | Di Kelolifai, nyalakan Multigudang. Tambah gudangnya, lalu atur produk mana disimpan di mana. |
| 5 | Waktu Butik Aisyah minta dikirim, ongkir dari dua gudang sudah dijumlah jadi satu total. | sama |
| 6 | Di layarnya tertulis, dikirim dari Gudang Utama dan Gudang Solo. Dia tinggal pilih ekspedisinya. | sama |
| 7 | Stok Anda disimpan di berapa tempat? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Sari di tengah dua gudang, kalkulator di tangan. | Gudangnya dua, ongkirnya hitung sendiri? |
| 2 | 3–10 dtk | **Awalnya.** Papan nama muncul di tiap gudang. | Gamis · Bandung / Khimar · Solo |
| 3 | 10–18 dtk | **Masalah.** Sari bolak-balik dari satu gudang ke gudang lain. Kertas hitungan menumpuk. | 18.000 + 14.000 = ? |
| 4 | 18–25 dtk | **Kejutan.** Dus dari dua bukit meluncur di tali dan mendarat bersamaan. | Multigudang |
| 5 | 25–32 dtk | **Caranya.** HP besar: ongkir muncul sebagai satu total. | Total ongkir Rp32.000 |
| 6 | 32–38 dtk | **Hasil.** Dua dus berangkat dari gudang masing-masing. | Dikirim dari Gudang Utama dan Gudang Solo |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, kalkulator Sari jadi pengganjal pintu. | Stok Anda di berapa tempat? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
