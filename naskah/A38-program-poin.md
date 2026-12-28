# A38 · Program Poin

- **Status:** naskah disetujui pemilik 28 Des 2026 12.27 WIB, suara Laras (11:42) disetujui 12.49 WIB. Layar 22 langkah sudah direkam dan disusun; pratinjau disetujui 14.19 WIB, versi penuh (11:53) disetujui 15.09 WIB.
- **Data:** `naskah/tutorial/A38-program-poin.json`. Semua kalimat di sana; berkas ini memuat fakta dan rencana.
- **Panjang:** 170 kalimat, 22 langkah, perkiraan 12 sampai 13 menit, layar HP 9:16.
- **Batas isi:** hanya Program Poin. Membuat voucher ada di A13, izin admin di A15, Broadcast di A26.

## Fakta yang dipegang naskah

Dicek ke kode Kelolify `main` e9e2986 (27 Des 2026) dan keempat tab di `contoh.kelolify.com` (28 Des 2026, hanya melihat).

- Poin dihitung per tagihan: total dibagi kelipatan, dibulatkan ke bawah, dikali poin. Sisa tidak terbawa (`src/lib/loyalty.ts`).
- Poin masuk saat tagihan lunas. Harga grosir dan promo per pcs sudah ikut; diskon tagihan belum dikurangi; ongkir dan biaya lain tidak dihitung.
- Kasir dan pembeli tanpa akun tidak dapat poin. Barang yang ikut dua program dapat dari dua-duanya.
- Masa Penukaran: terkunci sampai mulai, hangus sesudah berakhir, perubahan tanggal berlaku ke poin lama, yang sudah hangus tidak kembali (migrasi 10011, 10013, 10014).
- Program yang sudah memberi poin: aturannya terkunci dan tidak bisa dihapus; menaikkan lewat "Terapkan juga ke tagihan yang sudah lunas" (migrasi 6810).
- Ketentuan disimpan, tetapi tidak dipakai di halaman pelanggan (`PoinClient.tsx`, `LoyaltyStrip.tsx`).
- Kedaluwarsa Poin hanya untuk poin sesudah setelan disimpan; poin tambahan manual tidak ikut.
- Tier dihitung dari total poin terkumpul dan hanya label.
- Klaim hadiah: Penuhi tidak bisa dibatalkan; Tolak mengembalikan poin dan stok.
- Tagihan batal: poin ditarik, kekurangannya dari saldo; yang sudah jadi hadiah masuk "Perlu koreksi".
- Belum dilihat di layar: Laporan Poin dan sisi pelanggan. Cocokkan tulisannya saat merekam.

## Angka contoh

| Contoh | Hitungan | Hasil |
|---|---|---|
| Poin Belanja, tiap Rp100.000 dapat 10 poin | Salma, tagihan Rp1.250.000: 12 × 10 | 120 poin |
| Reward Lebaran, 1 pcs Naura Daily dapat 20 poin | 4 × 20 | 80 poin, terkunci sampai 1 Maret 2027 |
| Dua program | Wulan, 4 pcs Naura Daily Rp600.000: 60 + 80 | 140 poin |
| Tukar ke saldo, 1 poin = Rp100 | Salma menukar 100 poin | Rp10.000, sisa 20 poin |
| Klaim Khimar Gratis | Wulan 680 poin (80 terkunci), menukar 500 | sisa 180, total tetap 680 |
| Tagihan Salma dibatalkan | 20 poin + 100 poin yang sudah jadi saldo | 20 poin dan Rp10.000 ditarik, Tertutup |

## Rencana rekam

- Hanya melihat di `contoh.kelolify.com`. Semua isian dan data contoh memakai tiruan; semua tulisan ke server dicegat, jadi tidak ada setelan yang tersimpan.
- Reward Lebaran direkam Terjadwal (tanggal 28 Des 2026); bagian Wulan memakai jam halaman bulan Januari 2027.
- Langkah 1, 4, 5, 9, 10, dan 19 memakai kertas hitungan bergaya A36.
- Browser memakai `LANG=id_ID.UTF-8` supaya kolom tanggal tampil hari/bulan/tahun.
- Data lama toko contoh diganti tiruan; nomor HP disamarkan titik (SOP 5ah).

## Tidak dibahas

- Cara membuat voucher di Promo & Diskon (A13).
- Rincian tabel Laporan Poin per jenis.
