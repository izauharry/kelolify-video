# T13 · Satu order, dua alamat (serial tutorial pembeli)

- **Status:** draf, menunggu persetujuan pemilik. Data episode: `naskah/tutorial/13-satu-order-dua-alamat.json`.
- **Diminta pemilik 23 Des 2026** ("simulasi order rumit"). Penerima video: mitra yang belanja untuk diri sendiri dan untuk pelanggannya.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Cerita
Order 3 Syahreena Homedress + 2 Tunik Alnaira; di Keep masih ada Scarf Samastha yang sudah lunas.
Paket rumah: 2 homedress + scarf. Paket Bu Sinta (dropship): 1 homedress + 2 tunik. Dua tagihan dibayar sekali.

## Fakta yang dipegang naskah
Dicek 23 Des 2026. **[layar]** = dilihat di contoh.kelolify.com (akun Rima, berhenti sebelum tombol akhir). **[kode]** = baru dari kode
Kelolify, wajib dilihat lagi saat gladi.
- [layar] Barang belum lunas + barang lunas bisa dicentang bersama; barang lunas bertulisan "Sudah lunas · ikut dikirim tanpa ditagih lagi".
- [layar] Pilih Item punya pengatur jumlah; Alamat Utama terpilih otomatis; layar Konfirmasi TIDAK menampilkan alamat tujuan, jadi
  naskah menyuruh mengecek alamat sebelum klik Lanjut.
- [kode] Sisa pcs varian yang sama bisa ditagih lagi saat tagihan pertama belum lunas: "bisa ditagihkan 1 pcs · 2 pcs di tagihan lain"
  (`itemFreePcs`, `tagihanKirimRole`, `CustomerShipActionClient.tsx`).
- [kode] Kedua tagihan dicek admin dulu (Menunggu ACC), lalu "Bayar Semua (2)" membuka satu halaman bayar (`TagihanClient.tsx`, `PayClient.tsx`).
- [kode] Kode unik di halaman bayar dua tagihan sekaligus: pastikan benar tampil saat gladi (kalimat 34).
- [kode] Tiap tagihan membuat paket dan ongkirnya sendiri; ganti alamat sesudahnya lewat WhatsApp admin, sebelum paket dikirim.

## Persiapan toko contoh (sesudah naskah dan suara disetujui)
- Order 3 pcs Syahreena satu varian untuk Rima, di luar kamera. Tunik Army/XL 2 pcs dan Scarf 5 pcs sudah ada di Keep; batas keep
  Tunik ±30 Des 2026, order ulang bila hangus.
- Isi berat Scarf (dan Syahreena bila kosong), supaya peringatan "belum ada beratnya" tidak tampil.
- Paket lama #EEF128F8 dipindah ke Dikirim/Selesai, supaya kolom Dikemas hanya berisi dua paket baru. Tunik Baby Blue tidak disinggung.
- Admin: ACC dua tagihan, konfirmasi transfer, isi dua resi fiktif. Bukti transfer = gambar contoh, digeser agar tidak ditolak.
- Jangan merekam bersamaan dengan ep11/ep12 (toko dan akun yang sama).

## Tidak dibahas
- Cara order (ep1), Kombinasi dan Saldo (ep4), menambah alamat (ep7), Punya Resi Sendiri (ep3).
