# T02 · Bayar tagihan DP lewat transfer (serial tutorial pembeli)

- **Status:** draf, menunggu persetujuan pemilik. Data episode: `naskah/tutorial/02-bayar-tagihan-dp.json`.
- **Dipilih pemilik 18 Des 2026** (lanjutan ep1 yang ditutup "Cara bayarnya ada di video berikutnya").
- **Toko dan data:** `contoh.kelolify.com`, akun pembeli demo Rima, Tagihan DP Rp90.000 (3 pcs × Rp30.000)
  dari ep1. Konfirmasi Lunas lewat layar admin toko contoh.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Fakta yang dipegang naskah
Dari Kelolify `src/lib/tutorial.ts` (cara-bayar) dan `src/components/PayClient.tsx`, dicek 18 Des 2026.
- Menu Tagihan → tagihan → tombol **Bayar Sekarang** → halaman pembayaran. Tagihan DP dan pelunasan dibayar sama.
- Pilih metode dari daftar "— Pilih metode pembayaran —"; nomor rekening toko tampil dan bisa disalin.
- **Jumlah Nominal** bawaannya sisa tagihan, boleh diubah untuk bayar sebagian.
- Tombol **Salin Nomor Rekening** dan **Salin Nominal**.
- Tombol unggah "Pilih foto / file bukti transfer", lalu **Saya Sudah Transfer** → status *Menunggu Verifikasi*
  dan chat WhatsApp ke admin terbuka otomatis.
- Admin mengonfirmasi → tagihan *Lunas* (atau *Sebagian*), pembeli mendapat notifikasi.
- Tidak dibahas: Bayar pakai Saldo, Kombinasi, QRIS (episode Saldo).

## Kalimat
Lihat `kalimat` di JSON. Transfer m-Banking = kartu ilustrasi generik tanpa logo bank. Bukti transfer =
gambar contoh berlabel "Contoh bukti transfer", bukan bukti asli.
