# T10 · Cari dan simpan produk (serial tutorial pembeli)

- **Status:** naskah disetujui pemilik 23 Des 2026 20.25 WIB. Data episode: `naskah/tutorial/10-cari-dan-simpan-produk.json`.
- **Topik dipilih pemilik 23 Des 2026.** Penerima video: pembeli dan mitra toko yang sudah punya akun.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Fakta yang dipegang naskah
Dicek 23 Des 2026 di contoh.kelolify.com (akun demo Rima) dan kode Kelolify (`SearchClient.tsx`, `SaveProductButton.tsx`,
`SavedProductsClient.tsx`, `JelajahItem.tsx`, `lib/tutorial.ts`).
- Kolom pencarian Beranda pindah ke halaman pencarian sesudah ikon kaca pembesar (atau tombol cari di keyboard) diklik.
- Pencarian mengenali nama produk, merek, kategori, dan varian. "army" menampilkan 2 produk dengan tulisan "Varian: Army / L".
- "anak" menampilkan 3 produk (2 Ready, 1 Pre-Order). Saringan: Kategori, Segmen, Ukuran, Merek; tab Semua, Pre-Order, Ready.
- Urutan: Paling Relevan, Terpopuler, Terbaru, Segera Ditutup, Nama A-Z.
- Tombol **Simpan** di halaman produk berubah jadi **Disimpan**. Menyimpan tidak memesan dan tidak menahan stok.
- Di Jelajah: geser ke atas = produk berikutnya; tanda hati atau dua kali klik di foto = simpan.
- Akun Saya › **Produk Disimpan**; klik tanda hati lagi = hapus. Simpanan ikut akun, bukan HP (bila sudah masuk).

## Rencana rekam (sesudah naskah dan suara disetujui)
- Akun Rima, tanpa order dan tanpa mengubah setelan toko. Simpanan Rima dikosongkan lagi sesudah rekam.
- Ukuran contoh 10, bukan 8: foto Jordan bertulisan "10-16 tahun".
- Nomor WA dan slug akun demo ditulis ulang di rekaman, pola ep5/ep7.

## Tidak dibahas
- PO Segera Ditutup: di toko contoh hanya ada satu PO, tutupnya 78 hari lagi. Riwayat pencarian. Cara order (episode 1).
