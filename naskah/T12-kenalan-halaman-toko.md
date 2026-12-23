# T12 · Kenalan dengan halaman toko (serial tutorial pembeli)

- **Status:** naskah 53 kalimat dan satu order contoh untuk Rima disetujui pemilik 23 Des 2026 22.15 WIB. Suara Laras lengkap (flow ElevenLabs `pLquzLuORgH35KbHv2A2`, jangan dibuat ulang), disetujui pemilik 22.24 WIB. Direkam 23 Des malam (`scripts/rekam/12-kenalan-halaman-toko.cjs`), pratinjau 1 direvisi pemilik 23.34 WIB (ucapan PO, jeda, animasi terlambat): 7 kalimat PO dibuat ulang dengan "p.o.", waktu dirapatkan `12-rapatkan.py`; pratinjau 2 menunggu ACC. Data episode: `naskah/tutorial/12-kenalan-halaman-toko.json`.
- **Topik dipilih pemilik 23 Des 2026.** Penerima video: pembeli dan mitra toko yang sudah punya akun.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Fakta yang dipegang naskah
Dilihat 23 Des 2026 di contoh.kelolify.com (akun demo Rima) dan dibaca di Kelolify `src/lib/tutorial.ts`.
- Menu bawah: Beranda, Jelajah, Keep, Tagihan, Akun Saya. Lonceng dan ikon keranjang (tas) di kanan atas Beranda.
- Keranjang belum memesan dan tidak menahan stok; pesanan tercatat sesudah Keep Produk.
- Keep terbuka di Sudah Ready. Belum Ready = barang PO; Sudah Ready = PO yang sudah datang + ready stock.
- Batas keep hanya untuk ready stock belum dibayar. Lewat batas tanpa tagihan/pembayaran = stok kembali ke toko.
- Label tahap PO (`poStageLabel`): Open PO, PO Ditutup, Persiapan Produksi, Sedang Produksi, Datang Bertahap, Barang Datang,
  Gagal Produksi. Label bayar (`deriveCartBadge`): Belum Lunas, X/Y Lunas, Lunas, DP Belum Ditagih, DP Belum Lunas, DP Lunas.
- Label ungu "Tagihan #…" = tagihan sudah dibuat; diklik membuka Detail Tagihan. "DP Lunas" juga bisa diklik. Diuji 23 Des 2026.
- Tagihan terbuka di Belum Lunas dengan saringan Tagihan Barang; Semua ada di paling kanan. Ongkir bisa tergabung
  ("Tagihan Barang + Ongkir").
- Pengiriman: Dikemas, Dikirim (resi + tombol Pesanan Diterima), Selesai.

## Catatan rekam (23 Des 2026)
- Akun Rima, paling lambat 29 Des 2026: keep Tunik Army/XL (Belum Lunas + Batas keep) hangus 30 Des.
- Yang dibuat untuk rekaman: PO-E7560A158D, Tagihan Barang #30502 Rp42.415 (belum lunas, jatuh tempo 26 Des). Produk uji berawalan "UJI" disembunyikan dari Beranda di rekaman.
- Di luar kamera: order Scarf Samastha 1 pcs, Buat Tagihan Saja, ACC admin, biarkan belum lunas (isi tab Belum Lunas dan
  angka merah menu Tagihan). Jangan menagihkan Tunik Army: batas keep-nya dipakai kalimat 19. Lalu isi Keranjang 1 produk.
- Hanya disorot, tidak diklik: Keep Produk, Pesanan Diterima, Hubungi Admin.
- Label yang tidak dimiliki Rima (Open PO, Persiapan Produksi, Sedang Produksi, Datang Bertahap, DP Belum Ditagih, DP Belum Lunas,
  2/5 Lunas) ditampilkan dengan mengganti teks dan warna label di rekaman saja, sesuai kode (`getStatusTone`, `cartBadgeColor`).
- Klik nomor tagihan memakai tagihan Scarf yang belum lunas. Bayar Sekarang hanya disorot.
- Nomor WA dan slug akun demo ditulis ulang di rekaman (pola ep5/ep7). Rossa Legging tidak punya foto.
- Belum Ready: "PO Ditutup".

## Tidak dibahas
- Label Gagal Produksi dan Barang Datang (jarang), label promo, voucher, bundling, hadiah.
- Cara mencari produk (ep10), order (ep1), bayar (ep2, ep4), kirim (ep3), alamat (ep7).

## Teks WA pengantar
Halo Kak, ini video singkat buat kenalan sama halaman toko kami. Isinya cara lihat Keranjang, arti label di menu Keep, dan cara cek tagihan yang belum lunas. Kalau masih bingung, tinggal chat admin ya.
