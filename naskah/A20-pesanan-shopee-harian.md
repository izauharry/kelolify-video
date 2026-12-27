# A20 · Urus pesanan Shopee tiap hari (serial tutorial admin)

- **Status:** naskah disetujui pemilik 27 Des 2026 06.35 WIB; suara dibuat 27 Des 06.45 WIB (16:29), di-ACC pemilik 27 Des 07.24 WIB. Rencananya disetujui 27 Des 2026 02.20 WIB (satu video).
- **Data:** `naskah/tutorial/A20-pesanan-shopee-harian.json` (19 langkah, 266 kalimat, perkiraan 17 menit). SOP: skill `buat-episode` §7b dan §9.
- **Menggantikan** `A20-shopee-dan-tiktok-shop` (25 Des 2026), karena tampilan aplikasinya berubah. Berkas lama tetap disimpan sampai video penggantinya tayang.
- **Penonton:** admin yang memegang pesanan Shopee setiap hari, sapaan Anda. Orang yang belanja disebut "pembeli", sama dengan tulisan di layar.
- **Pasangannya:** A36 (untuk owner): sisi uang retur, Input Biaya, Iklan, Saldo, Laporan, setelan, tab Marketplace di Edit Produk.

## Fakta yang dipegang naskah
Dibaca dari kode aplikasi (commit 5fd7ed8), belum dicoba di akun Shopee yang tersambung. Cek ulang kodenya sebelum merekam.
- Halaman, tab, label, dan tombol daftar: `src/lib/marketplace/orderListUi.ts`, `MarketplaceOrdersClient.tsx`.
- Atur Pengiriman: `shippingUi.ts`, `ArrangeShipmentSheet.tsx`. Pengiriman Massal dan dokumen: `shipQueueUi.ts`, `massal/` (maksimal 50 pesanan sekali jalan).
- Rekap Produk: `pickRecapUi.ts`, `pickRecap.ts`. Hanya pesanan yang sudah diatur dan belum dikemas; yang belum diatur lewat Sertakan. Tidak mengubah stok.
- Scan kemas: `shopeePackUi.ts`, `MarketplacePackScanClient.tsx`. Foto Paket: `packPhotosUi.ts`.
- Jawab Pembatalan: `cancelAnswerUi.ts` (24 jam, jawaban tidak bisa diubah, stok kembali otomatis bila belum dikemas).
- Batal sesudah dikemas: Cari di Catat Manual, Batal, Batalkan Pesanan (`MarketplaceVoidSheet.tsx`).
- Retur: `returnCards.ts`, `shopeeReturnsUi.ts`. Layak kembali ke stok, Rusak tidak.

## Angka contoh
| Pesanan | Gamis Aruna Black M | Gamis Aruna Navy L | Khimar Naura Cream |
|---|---|---|---|
| Rina | 1 | 1 | |
| Sari | 2 | | |
| Dewi | | 1 | |
| Wati | | | 1 |
| Lina | 1 | | 2 |
| Maya (minta batal, belum diatur) | | 1 | |

Rekap lima pesanan pertama: 4 + 2 + 3 = 9 pcs. Khimar di rak hanya 2: batas kirim Wati lebih dekat dari Lina, jadi Wati kebagian dan Lina dapat 1 dari 2. Retur: 2 Gamis Aruna Black M, satu Layak dan satu Rusak. Toko tiruan: Toko Contoh Utama, Toko Contoh Cabang.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Toko contoh tidak tersambung ke Shopee (dicek 25 Des 2026), jadi layar asli diisi jawaban tiruan dan semua tulisan ke server dicegat. Rekam dari salinan aplikasi di container.
- Tiruan lama (`A20-tiruan*.cjs`) dibangun ulang untuk RPC baru `admin_mp_order_*`, `admin_mp_ship_*`, `admin_mp_pick_*`, dan rute `/api/admin/marketplace/shipping/*`.
- Resi, nomor HP, dan alamat disamarkan sejak direkam (SOP 5ah).

## Tidak dibahas
Cara mengemas pesanan TikTok Shop (hanya disebut ikut dihitung di Rekap Produk), menghubungkan akun, arti logo di daftar Produk, Tandai Selesai retur tanpa barang, dan Kirim lewat Shopee Chat.
