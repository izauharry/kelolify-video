# T08 · Order tanpa akun (serial tutorial pembeli)

- **Status:** narasi disetujui pemilik 23 Des 2026 18.40 WIB, pembuka B 18.47 WIB; direkam 19.05–19.12 WIB; pratinjau disetujui 19.57 WIB; render penuh selesai di PC (2:33, 1080×1920, 60 fps). Data episode: `naskah/tutorial/08-order-tanpa-akun.json`.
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

## Rekaman (23 Des 2026)
- `scripts/rekam/08-order-tanpa-akun.cjs` bagian 1–3, `--gabung`, lalu `08-koreksi-bingkai.sh`. Hanya `contoh.kelolify.com`, tanpa login.
- Saklar "Izinkan pesan tanpa akun" dinyalakan sebelum rekam dan sudah dimatikan lagi sesudahnya. Rekam ulang = nyalakan dulu.
- Pesanan PU-26MFMN (tagihan #30488): Syahreena Homedress Motif 7 / XL 2 pcs + J&T EZ = Rp252.000. Pembeli fiktif Rina
  Marlina 089900001288. Dikonfirmasi admin dan diberi resi contoh JX1234567890 di luar kamera.
- Layar WhatsApp, m-Banking, dan galeri digambar sendiri tanpa logo; bukti bertulisan "CONTOH bukti transfer".
