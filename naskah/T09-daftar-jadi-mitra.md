# T09 · Daftar jadi mitra (serial tutorial pembeli)

- **Status:** naskah disetujui pemilik 23 Des 2026 20.24 WIB; suara disetujui 20.34 WIB; direkam (`scripts/rekam/09-daftar-jadi-mitra.cjs`, lalu `09-koreksi-bingkai.sh`), level toko contoh sudah dikembalikan. Pratinjau disetujui 21.16 WIB; render penuh selesai di PC pemilik (2:33). Data episode: `naskah/tutorial/09-daftar-jadi-mitra.json`.
- **Topik dipilih pemilik 23 Des 2026** (kartu pilihan). Lanjutan episode 8: pembeli umum yang mau harga khusus.
- **Sebutan "mitra", bukan "reseller"** (pemilik 23 Des 2026): nama level (Reseller, Agen, Marketer, …) tergantung kebijakan toko.
  Di layar toko contoh nama level tetap Reseller dan Agen, karena itu narasi menyebut "yang ini", bukan nama levelnya.
- **Penerima video:** pembeli toko, dikirim langsung oleh tokonya. Hanya cocok untuk toko yang membuka pendaftaran sendiri.
- **Satu video umum untuk semua toko** (pemilik setuju 23 Des 2026): video mengajarkan langkah, syarat toko ditulis di teks WA pengantar.
  Tidak cocok untuk toko yang tidak membuka pendaftaran level atau menyetujui akun baru secara manual (pilihan level tidak muncul).
- **Teks WA pengantar (diisi toko):** "Kak, ini cara daftar mitra di [nama toko]. Syaratnya: [gratis / top-up minimal Rp…]. Diskonnya [..]%."
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Fakta yang dipegang naskah
Dari Kelolify `src/components/auth/RegisterForm.tsx`, `src/components/MitraClient.tsx`, `src/components/MitraInvite.tsx`,
`src/components/AddressForm.tsx`, `src/lib/mitra.ts`, data level toko, dan halaman Daftar toko contoh, dicek 23 Des 2026.
- Akun Saya tanpa login membuka halaman Masuk; di atasnya ada tab **Daftar**.
- **Daftar sebagai** hanya tampil bila toko membuka pendaftaran level dan akun baru langsung aktif. Pilihan pertama selalu
  Customer Umum (harga normal), lalu level yang dibuka.
- Level bersyarat Rp0 berlabel **GRATIS** dan aktif begitu alamat diisi dan tombol **Daftar Sekarang (Gratis)** diklik, tanpa admin.
  Level bertop-up aktif sesudah admin mengonfirmasi; uangnya masuk ke saldo belanja.
- Wajib: nama lengkap, nama toko, nomor WhatsApp, password (min. 8 karakter), konfirmasi. Email opsional.
- Nomor yang tercatat sebagai pembeli tanpa akun ditolak saat daftar, lalu tampil tombol Chat Admin.
- Tombol langkah 1: "Lanjut: Isi Alamat" (gratis) / "Lanjut: Alamat & Top-up". Sesudahnya otomatis masuk, level tetap terpilih.
- Alamat: label, nama penerima, nomor HP, alamat, kecamatan, kode pos wajib. Tombol simpan "Tambah Alamat".
- Akun lama: kartu **Daftar Mitra / Reseller** di Akun Saya membuka halaman yang sama; narasi menyebutnya "Daftar Mitra".
- Tunik Alnaira Rp65.000 tanpa login; diskon 10% = Rp58.500 (hitungan, dicocokkan lagi saat gladi rekam).
- Toko yang levelnya terbuka per 23 Des 2026: Galea (Reseller gratis, Agen top-up), Natasya Shop (sama), Lealova (Marketer
  gratis), zzhomey (Distributor, top-up saja), toko contoh (Reseller top-up Rp100.000).

## Rencana rekam (toko contoh, sesudah naskah dan suara disetujui)
- Setelan level toko contoh diubah sementara lewat admin: Reseller jadi gratis, Agen dibuka dengan top-up Rp500.000.
  Sesudah rekam dikembalikan: Reseller top-up Rp100.000, Agen tertutup.
- Akun fiktif 1 (langkah 1–5): Nina Kartika, toko Nina Hijab, nomor 089900001299. Akun fiktif 2 (langkah 6): Customer Umum,
  dibuat di luar kamera. Kedua akun tetap ada di toko contoh sesudahnya.
- Nomor WhatsApp tidak diburamkan, password tampil titik-titik.
- Istilah baru masuk `kamus-istilah.json` sesudah semua tombolnya dilihat saat gladi.

## Tidak dibahas
- Cara top-up (episode 4), cara order sesudah punya akun (episode 1), naik level lewat total belanja, lupa password.
