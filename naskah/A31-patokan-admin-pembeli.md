# A31 · Patokan kerja admin pembeli (serial tutorial admin)

- **Status:** naskah versi 3 (125 kalimat, 16 langkah) DISETUJUI pemilik 25 Des 2026 22.27 WIB. Diminta pemilik 25 Des 2026.
- **Data:** `naskah/tutorial/A31-patokan-admin-pembeli.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Permintaan pemilik:** patokan kerja admin yang melayani pembeli (pasangan A30, admin supplier), termasuk serah terima ke admin gudang
  lewat rekap barang di Pengiriman supaya barang diambil dari rak sekali jalan. Admin gudang opsional, kadang dirangkap.
- **Revisi pemilik 25 Des 2026 22.16 WIB:** resi biasanya keluar H+1, jadi diisi besok paginya. Pagi sibuk balas chat, siang menyiapkan pesanan, sore kurir datang.
- **Tambahan pemilik 25 Des 2026 22.24 WIB (ditulis di utas A30):** barang datang sudah berlabel nama pembeli dan nama admin; disortir per nama admin,
  lalu admin pembeli membaginya per nama pembeli, tanpa absen siapa yang pesan.

## Fakta yang dipegang naskah
Dari kode Kelolify `04e85f1` (`src/lib/actionCenter*.ts`, `src/components/admin/pusat-tindakan/*`, `docs/pusat-tindakan/DESAIN.md`) dan layar contoh.kelolify.com 25 Des 2026.
- Label umur kuning 7–13 hari, merah mulai 14 hari. Kerjakan Dulu = nominal × bobot umur; yang ditunda tidak ikut. Tugas beres hilang sendiri.
- Pelanggan tanpa akun dan top-up saldo hanya terlihat di Semua, tidak di Orderan Saya.
- Perlu ACC dan Pembayaran Perlu Dikonfirmasi membuka halaman Tagihan yang sudah disaring.
- Keep Sudah Ready: Belum ditagih → Buat Tagihan, Belum lunas → Lihat Tagihan, Lunas belum dikirim → Buat Pengiriman. Ada saringan "Hangus ≤ 2 hari".
- Buat Tagihan Sekaligus: maksimal 20 pelanggan, Tagihan Saja atau Tagihan + Kirim (memakai Alamat Utama). "Belum bisa ditagih" memuat alasannya.
- Chat WA → Buka WhatsApp; kembali dalam 30 menit → "Sudah menghubungi …?" dengan pilihan Besok, 3 hari, 7 hari, Pilih tanggal. Catatan terlihat semua admin.
- Klik nama pelanggan → satu halaman semua urusannya + "Pesan WA yang disiapkan".
- Paket Belum Diterima (dikirim ≥ 14 hari) belum menyala di semua toko, karena itu ada kalimat "kalau kartu ini belum ada di toko Anda, lewati saja".
- Label dari Cetak Barcode di Produksi memuat nama pemesan dan nama admin handler-nya (`ProductionBarcodeModal`); label manual tidak memuat keduanya (`manualBarcode.ts`).
- Nama layar di Pengiriman = "Rekap Produk". "Rekap Barang" adalah tombol lain, di Keep pelanggan.

## Serah terima (disepakati dengan A32)
Siap Kirim = permintaan ke gudang. Gudang: Rekap Produk, kemas, cetak alamat, Tandai Sedang Dikirim (siang), kurir datang sore. Barang kurang: gudang mengabari admin pembeli,
admin pembeli yang bicara ke pelanggan. Resi dan Kabari: admin pembeli, besok paginya (resi keluar H+1). Jam batas contoh: jam 1 siang. Merangkap: urutannya sama.
Barang PO datang: gudang menyortir per nama admin, admin pembeli membagi per nama pelanggan.

## Tidak dibahas
Cara lengkap Keep (A08), Tagihan (A09), Pengiriman (A16), Rekap Produk dan mengemas (A32), urusan supplier (A30). Kartu Pusat Tindakan lain: Pelanggan Tidak
Aktif, dana masuk, gagal sinkron.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data tiruan di salinan aplikasi (pola A23/A28), semua tulisan dicegat. Data demo episode lain tidak dipakai.
- Pelanggan fiktif: Rara (transfer Rp240.000, lalu lunas belum dikirim), Lita (2 khimar Rp170.000, belum ditagih), Indah (sisa Rp350.000, janji 3 hari).
- WhatsApp = mockup, tidak ada pesan yang benar-benar dikirim. Sebelum suara dibuat, coba dulu: pertanyaan "Sudah menghubungi Indah?" dan tombol Buat Tagihan Sekaligus.

## Teks WA pengantar
Halo Kak, ini video patokan kerja harian untuk admin yang melayani pembeli: mulai dari Pusat Tindakan, cek pembayaran, menagih, sampai menyerahkan paket ke gudang dan mengabari resi.

## Penyamaran data pribadi (26 Des 2026)
YouTube menghapus A12 karena data contohnya dianggap data pribadi, jadi nomor HP, email, alamat, resi, dan rekening di layar A31 diganti titik (SOP 5ah). Suara, waktu, dan
kotak sorot tidak berubah. Diulang dari potret rekaman asli dengan `samarkan-data.py --rahasia 1234567890,40132,40512,44151` dan dua kotak `--tambah` di layar resi
tersimpan (`13/017.png`, `16/p-13-017.png`: 183,1997 sampai 433,2029), lalu `susun-reel.py`; berkas `.json` rekaman tetap yang lama.
