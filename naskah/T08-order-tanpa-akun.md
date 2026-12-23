# T08 · Order tanpa akun (serial tutorial pembeli)

- **Status:** narasi disetujui pemilik 23 Des 2026 18.40 WIB; suara menunggu ACC. Data episode: `naskah/tutorial/08-order-tanpa-akun.json`.
- **Diminta pemilik 23 Des 2026:** order tanpa akun / tanpa login untuk pembeli umum. Nomor 8 karena 7 dipakai
  episode alamat utama dan dropship.
- **Sudut pandang (pemilik 23 Des 2026):** video dikirim toko langsung ke pembeli umum, jadi langsung cara order. Tidak
  membahas punya/belum punya akun, tombol Masuk, atau toko yang belum menyalakan Beli tanpa akun.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Fakta yang dipegang naskah
Dari Kelolify `src/components/guest-checkout/*`, `src/components/CartCheckout.tsx`, `src/lib/guestOrderStatus.ts`,
dan tampilan toko contoh tanpa login, dicek 23 Des 2026.
- Tombol **Beli tanpa akun** + **Masuk** muncul di keranjang hanya bila admin menyalakan **Izinkan pesan tanpa akun**
  (Pengaturan Website › Pembeli Tanpa Akun). Saklar mati: hanya **Masuk untuk Pesan**.
- Tiga langkah: **Data Kirim** (nama penerima, nomor WhatsApp, kecamatan, alamat, kurir) › **Ringkasan** › **Bayar**.
- Harga dan ongkir dikunci 1 jam; jamnya tampil di Ringkasan dan Bayar. Total sudah termasuk ongkir.
- Bukti transfer wajib dilampirkan sebelum **Kirim Pesanan** bisa diklik.
- Hasilnya kode `PU-…` dan link status. Status: Menunggu konfirmasi toko › Pesanan dikonfirmasi / Dikemas › Dikirim (resi).
- Tidak ada menu Cek Pesanan di toko, jadi menyimpan link itu penting.
- Tidak dibahas: **Order via WhatsApp** (saklar sendiri, `guest_wa_order_enabled`), produk PO tanpa akun (saklar terpisah, bayar penuh tanpa DP), nomor yang sudah punya akun (diminta
  Masuk), catatan per varian (tidak ikut terkirim), bundling (wajib masuk).

## Rencana rekam
- Hanya `contoh.kelolify.com`, tanpa login. Saklar tanpa akun di toko contoh sedang mati: dinyalakan lewat layar admin
  sesudah pemilik setuju, dikembalikan mati sesudah rekaman selesai.
- Syahreena Homedress, Motif 2, ukuran L, 1 pcs (Rp110.000, stok 5 pcs saat dicek). Pembeli fiktif Rina Marlina.
- Admin toko contoh mengonfirmasi pesanan dan mengisi resi fiktif di luar kamera, lalu link status direkam ulang.
- Layar WhatsApp dan m-Banking digambar sendiri tanpa logo. Bukti = gambar "CONTOH bukti transfer".
- Istilah baru masuk `kamus-istilah.json` sesudah terlihat di layar toko contoh.
