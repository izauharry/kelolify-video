# A35 · Penomoran Dokumen (serial tutorial admin)

Status: naskah, gerak analogi, suara Laras, dan pratinjau (27 Des 10.50 WIB) sudah di-OK pemilik. Empat kalimat (k34, k35, k45, k46) diganti sesudah suara di-ACC karena pencarian aplikasi berubah 26 Des (PR Kelolify #2545).
- **Data:** `naskah/tutorial/A35-penomoran-dokumen.json`. SOP: skill `buat-episode` §7b, §7c (analogi lalu layar), §9. Layar HP 9:16, sapaan Anda.
- **Permintaan pemilik 26 Des 2026:** letak halamannya, analoginya (nomor kirim = nomor kresek packing, nomor tagihan = nomor nota, dan lainnya), contohnya,
  dan cara mencarinya. Susulan 20.30 WIB: simulasi admin menerima chat screenshot nomor kirim, lalu mencarinya.
- **Topik kembar:** A02 satu kalimat; A09 dan A16 menyebut kotak cari sekilas.

## Padanan
| Nomor | Analogi | Huruf depan di video | Dicari di |
| --- | --- | --- | --- |
| Pesanan | baris di buku pesanan | PO | Keep, lewat nama pelanggan |
| Tagihan | nomor nota | INV | Tagihan |
| Pengiriman | nomor kresek kirim | KRM (bawaan SJ) | Keep & Kirim › Pengiriman |
| Resi | stiker dari kurir | dari kurir | Pengiriman, kotak cari yang sama |
| Kasir | nomor struk | TRX | Riwayat Kasir, lewat waktunya |

## Fakta yang dipegang naskah
Dilihat di contoh.kelolify.com 26 Des 2026 (tidak ada yang disimpan), kecuali yang ditandai (kode).
- Akun › Pengaturan › Penomoran Dokumen. Kotak cari menu Akun menemukannya dengan kata "penomoran".
- Empat kartu, semuanya mati bawaannya. Bawaan: PO + kode acak, tagihan #12, pengiriman 8 karakter, struk #12.
- Prefix maks 8 huruf/angka/strip, urut 1–8 digit, tanggal opsional. Contoh nomor berikutnya berubah langsung. Hanya berlaku untuk dokumen baru.
- Huruf depan bawaan: PO, INV, SJ, TRX (kode). Pesanan ready stock juga memakai nomor PO.
- Reset otomatis mengikuti tanggalnya: harian, bulanan, tahunan; centangnya dilepas = jalan terus (kode, `documentNumbering.ts`).
- Reset Nomor Urut hanya super admin. Diisi 500 = berikutnya 501, kosong = mulai dari 1. Server memakai setelan yang SUDAH disimpan, jadi Simpan dulu (kode, `admin_reset_document_counter`).
- Format Romawi: 0001/INV/XII/2026. Menang atas susunan standar selama kolomnya terisi.
- Tagihan: kotak cari memunculkan kartu pelanggan pemilik nomor itu. Yang dicakup: semua yang belum lunas + 200 tagihan terbaru (kode); yang lama lewat Riwayat di halaman pelanggan, yang mencari di semua bulan.
- Pengiriman: kotak cari menerima nama, nomor HP, nomor kirim, dan resi. Sejak PR Kelolify #2545 (26 Des 2026) paket di bagian lain ikut muncul di bawah ("Ditemukan di kolom lain"), dan halaman depan Tagihan mencari nomor sampai tagihan lama yang lunas (dicek di toko contoh 27 Des); kalimat 34, 35, 45, 46 diganti menurut itu. Nomornya tercetak di label pengiriman dan surat jalan (kode).
- Keep: kotak cari hanya nama, nomor HP, admin, atau produk. Riwayat Kasir tidak punya kotak cari.
- Halaman paket di akun pelanggan menampilkan Nomor Pengiriman dan status di sebelahnya; status "Dikirim" di sana = Sedang Dikirim di admin (kode, `ShipmentDetailClient.tsx`).
- Kabari Resi ke WhatsApp ada di Detail paket yang berstatus Sedang Dikirim dan sudah beresi (kode).

## Rencana rekam (sesudah naskah dan suara disetujui)
- Setelan toko contoh TIDAK disimpan. Simpan dan Reset dijawab tiruan yang ingat isinya (pola `A17-tiruan.cjs`), dan tiruan dipasang di setiap proses rekam.
- Nomor baru (PO/INV/KRM/TRX) dipasang tiruan pada jawaban server, supaya layarnya asli tanpa mengubah penomoran toko contoh.
- Pelanggan contoh Nabila, data khusus A35. Tanggal contoh 27 Des 2026: jam halaman digeser.
- Nomor HP, alamat, dan resi disamarkan (SOP penyamaran 26 Des 2026). Chat WhatsApp dan screenshot = tiruan.
- Adegan analogi memakai benda A03 (`src/komponen/analogi/`) ditambah nomor; contoh geraknya dikirim ke pemilik dulu.

## Tidak dibahas
SKU dan barcode (A21), nomor pesanan Shopee/TikTok Shop (A20), kode pesanan pembeli tanpa akun, placeholder format kustom satu per satu.

## Teks WA pengantar
Halo Kak, ini video tentang nomor pesanan, tagihan, kirim, resi, dan struk di Kelolify. Dijelaskan pakai contoh buku, nota, dan kresek, plus cara mencarinya kalau pelanggan kirim screenshot.
