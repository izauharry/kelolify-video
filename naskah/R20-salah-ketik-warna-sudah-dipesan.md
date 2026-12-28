# R20 · Salah ketik warna, sudah dipesan?

- **Status:** naskah disetujui pemilik 28 Des 2026 18.37 WIB; suara disetujui 28 Des 2026 18.54 WIB; pratinjau disetujui 28 Des 2026 20.29 WIB; versi akhir disetujui 29 Des 2026 06.23 WIB, selesai
- **Seri:** Sehari Jadi Admin PO, episode 20 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `SalahKetikWarnaSudahDipesan`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Huruf “a” yang hilang jatuh dari atas dan menyelip di antara “N” dan “v” di HP Sari. Dua puluh kertas pesanan di dinding lalu berbalik beruntun seperti domino, semuanya sudah bertulisan Navy.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `c0ef949` (28 Des 2026).

- Mengganti nama opsi varian mengubah varian yang sama di tempatnya, bukan menghapus lalu membuat baru. Nama di pesanan yang sudah masuk ikut berganti, SKU dan jumlahnya tetap (`src/lib/variantSave.ts`, RPC `admin_migrate_product_variants`).
- Pemesan yang pesanannya masih aktif mendapat satu notifikasi “Varian Pesanan Disesuaikan”. Isinya meminta mereka mengecek pesanan, tidak menyebut nama warna lama dan barunya. Naskah hanya bilang “dapat notifikasi”.
- Varian yang sudah dipakai pesanan tidak bisa dihapus: “tidak bisa dihapus karena sudah dipakai pesanan” (`src/lib/supabase/variantSave.ts`).
- Label barang yang sudah telanjur dicetak tentu tidak ikut berubah. Tidak dibahas di video.
- Contohnya salah ketik ejaan (Nvy menjadi Navy), bukan mengganti ke warna lain, karena pemesannya memang memesan Navy.
- Nama produk dan jumlah pemesan fiktif.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Salah ketik warna, sudah dipesan? | sama |
| 2 | Sari baru sadar, tulisan Navy di produknya kurang satu huruf. Padahal sudah dua puluh orang yang pesan. | Sari baru sadar, tulisan "Navy" di produknya kurang satu huruf. Padahal sudah dua puluh orang yang pesan. |
| 3 | Mau dihapus, takut pesanannya ikut hilang. Kalau dibiarkan, tulisan di label barangnya ikut salah. | sama |
| 4 | Di Kelolify, buka produknya, betulkan nama warnanya, lalu klik Simpan. | Di Kelolifai, buka produknya, betulkan nama warnanya, lalu klik Simpan. |
| 5 | Dua puluh pesanan yang sudah masuk ikut berubah. Pemesannya tetap, jumlahnya juga tetap. | sama |
| 6 | Pemesannya dapat notifikasi. Dan kalau ada warna yang sudah dipesan mau dihapus, Kelolify menahannya. | Pemesannya dapat notifikasi. Dan kalau ada warna yang sudah dipesan mau dihapus, Kelolifai menahannya. |
| 7 | Masih takut mengubah produk yang sudah dipesan? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan (±14 huruf per detik); waktu final mengikuti suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Label warna besar bertulisan “Nvy” tergantung di gamis navy. Sari menepuk dahi. | Salah ketik warna, sudah dipesan? |
| 2 | 3–11 dtk | **Masalah.** Kaca pembesar berhenti di “Nvy”. Dua puluh kertas pesanan menempel di dinding, semuanya ikut salah. | Nvy · 20 pesanan |
| 3 | 11–18 dtk | **Puncak masalah.** Tangan Sari maju mundur di atas tombol hapus. Di sebelahnya, label barang tercetak dengan tulisan Nvy. | Dihapus? · Dibiarkan? |
| 4 | 18–24 dtk | **Caranya.** HP Sari membuka bagian Variasi. “Nvy” dibetulkan jadi “Navy”, tombol Simpan ditekan. | Nvy → Navy · Simpan |
| 5 | 24–30 dtk | **Kejutan.** Dua puluh kertas pesanan berbalik beruntun seperti domino, semuanya jadi Navy. | 20 pesanan ikut berubah |
| 6 | 30–38 dtk | **Hasil.** Notifikasi muncul di HP pemesan. Tangan yang menarik kertas Navy dari dinding tertahan, kertasnya tidak lepas. | Sudah dipesan, tidak bisa dihapus |
| 7 | 38–44 dtk | **Ajakan.** Kamera menjauh. Dinding pesanan rapi, semua bertulisan Navy. | Betulkan sekali, semua ikut |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
