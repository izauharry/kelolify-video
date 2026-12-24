# A09 · Halaman Tagihan (serial tutorial admin)

- **Status:** naskah versi 1 disetujui pemilik 24 Des 2026 17.52 WIB; suara belum dibuat (batas harian ElevenLabs).
- **Data:** `naskah/tutorial/A09-halaman-tagihan.json`, 145 kalimat, 17 langkah, perkiraan ±11 menit.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16. SOP: skill `buat-episode` §7b dan §9.
- **Urutan (pemilik 24 Des 2026):** mengikuti menu di A01. A07 PreOrder, A08 Keep, A09 Tagihan, A10 Saldo; pengaturan website belakangan.
- **Batas isi:** membuat tagihan dari Keep ada di A08. A09 mulai sesudah tagihannya ada; tombol Buat Tagihan di menu Tagihan dibahas singkat.
  Catat Pembayaran (termasuk Potong Saldo) dijelaskan di sini, top-up dan riwayat saldo di A10.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tidak ada yang disimpan) dan kode Kelolify (`AdminInvoices.tsx`,
`AdminResellerInvoices.tsx`, `AdminInvoiceDetail.tsx`, `CatatPembayaranSheet.tsx`, `PendingPaymentPanel.tsx`, `GabungTagihanClient.tsx`,
`GuestOrderCard.tsx`, `lib/adminInvoiceGroups.ts`, `lib/invoices.ts`, `docs/ALUR-ORDER.md`).
- Kartu = satu pelanggan. Angka di Tagihan Barang/DP/Ongkir = jumlah tagihan belum lunas. Belum ditagihkan = pcs yang belum masuk tagihan.
- Urutan kartu: Perlu ACC, lalu Pembayaran Perlu Dikonfirmasi, lalu Lewat tempo, lalu sisanya.
- Kotak cari menerima nama, nomor HP, dan nomor tagihan.
- Tab Terbuka: DP lunas yang barangnya belum ready tampil sebagai "DP lunas · menunggu barang ready", bukan utang.
- Konfirmasi dua langkah: tombol Konfirmasi, cek nominal, lalu tombol Konfirmasi berisi nominalnya. Kurang = Dibayar sebagian; lebih = masuk saldo pelanggan.
- Gabung: minimal 2 Tagihan Barang satu pelanggan yang belum lunas, tanpa bukti yang menunggu. Tidak bisa dipisah lagi, tempo dihitung baru.
- Edit Tagihan tetap bisa sesudah dibayar sebagian; Batalkan Tagihan baru bisa bila tidak ada pembayaran masuk.
- Batalkan Pembayaran mengembalikan uangnya ke saldo pelanggan (keterangan di layar).
- Tempo Bayar Tagihan (Pengaturan Website): bawaan 3 hari, bisa dimatikan. Yang dibayar sebagian tidak ikut batal. Ready stock lepas mengikuti
  Batas Keep Ready Stock; barang PO tetap di Keep.
- Pembeli umum hanya tampil bila order tanpa akun menyala atau ada pesanan yang menunggu. Dikonfirmasi = tagihannya lunas.
- Aktivitas: bawaannya Dari pelanggan; Semua pembuat menambah buatan admin, DP otomatis, dan Asisten WhatsApp.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus video di toko contoh (pola SOP §7c), data lama tidak disentuh. Barang contoh: Gamis Zahra Rp150.000 dan Hijab Paris Rp50.000.
  - Maya: mengajukan 2 gamis, Rp300.000 → ACC → diskon Rp20.000 → dibatalkan.
  - Wulan: 1 gamis + 1 hijab, Rp200.000, bukti transfer tiruan → Konfirmasi.
  - Ratna: tagihan lama 2 hijab Rp100.000, tagihan baru 1 gamis Rp150.000 → digabung Rp250.000 → tunai Rp100.000 → dilunasi.
- Yang mengubah data hanya bisa dipotret sekali: ACC, Konfirmasi, Masukkan ke Tagihan, Gabungkan, Catat Pembayaran, Simpan Perubahan, Batalkan.
- Hanya disorot, tidak ditekan: Tolak, Batalkan Pembayaran, Kirim Barang, Tandai Sudah Dikembalikan.
- Kode unik menyala di toko contoh, jadi nominal transfer di layar bisa beda beberapa rupiah dari yang diucapkan.
- Tidak bisa didemokan: tagihan yang batal otomatis (harus menunggu 3 hari). Diperlihatkan setelannya saja, tanpa disimpan.
- Data "UJI …" dan nomor HP lama disamarkan dengan daftar putih. Merekam sesudah tampilan Keep yang sedang diperbaiki tayang.

## Tidak dibahas
Kirim Barang sampai pilih kurir, Tagihan Ongkir dari Pengiriman, Tambah Produk Non Web, Koreksi Nominal, Diskon Grosir, Cek Transfer Otomatis, izin admin.

## Teks WA pengantar
Halo Kak, ini video halaman Tagihan: cara ACC, cek bukti transfer, menagih lewat WhatsApp, gabung tagihan, sampai catat pembayaran tunai. Kalau ada yang belum jelas, langsung chat ya.
