# A15 · Atur admin dan izinnya (serial tutorial admin)

- **Status:** naskah versi 1 (168 kalimat, 15 langkah) DISETUJUI pemilik 24 Des 2026 17.51 WIB. Suara Laras 168 kalimat (10:57) selesai 24 Des 19.20 WIB, di-ACC pemilik 19.23 WIB. Pratinjau di-OK 24 Des 20.55 WIB; render penuh selesai di PC 23.21 WIB (11:08), versi akhir disetujui 23.32 WIB.
- **Data:** `naskah/tutorial/A15-manajemen-admin.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Manajemen Admin (`/admin/settings/admin-management`), empat tab, plus halaman Edit Akun.
- **Batas dengan episode lain:** A12 menjelaskan fungsi admin handler dan mengubah handler satu pelanggan; A14 mengatur handler otomatis di Grup Pelanggan. Di sini langkah 11 membagi mitra dari halaman Pelanggan (Edit dan Aksi Masal), tanpa memakai tab Assignment.

## Fakta yang dipegang naskah
Dari kode Kelolify `771d861` (`AdminManagement.tsx`, `AdminEdit.tsx`, `AdminActivityLog.tsx`, `adminPermissions.ts`, `adminDelete.ts`,
`adminAccountGate.ts`, `adminPasswordReset.ts`, `api/admin/manage/route.ts`) dan layar contoh.kelolify.com (24 Des 2026).
- Tiga role: Super Admin, Admin Biaya, Admin Umum. Total 56 izin dalam 12 kelompok. Bawaan Admin Umum 21, Admin Biaya 16.
- Tambah admin, ubah role/izin, edit akun orang lain, Nonaktifkan, dan Hapus: hanya Super Admin. Role dan akses akun sendiri tidak bisa diubah sendiri.
- Password minimal 8 karakter. Kontak yang sudah punya akun di toko itu diangkat jadi admin tanpa password baru.
- Izin Kelola menyalakan izin Lihat (saldo bank, kas tunai). Izin laporan membuka kartu uang Dashboard seluruh toko.
- Ganti role mengembalikan izin ke bawaan role. Saklar baru berlaku sesudah Simpan Perizinan.
- Nomor WhatsApp di Edit Akun dipakai tombol chat admin pelanggan yang dia layani; kosong = nomor toko (`resolveAdminWaTarget`).
- Reset password orang lain: keluar dari semua perangkat, wajib buat password baru waktu masuk, password sementara tampil sekali.
- Nonaktifkan bisa dikembalikan lewat Tambah Admin Baru; Hapus permanen, ditolak bila akunnya juga pelanggan.
- Log Aktivitas khusus Super Admin, disimpan 365 hari; tidak semua aksi tercatat. Unduh CSV berisi baris yang sudah dimuat.

## Bug aplikasi yang memengaruhi episode ini
Tab Assignment hanya menampilkan pelanggan ber-`customer_level` Reseller/Agen (`isReseller` di `admin-management.ts`), padahal level sekarang disimpan
di grup dan kolom itu berisi "Customer". Di toko contoh ada 5 pelanggan grup Reseller/Agen tanpa handler, tetapi tabnya menulis "Semua reseller
sudah punya admin handler". Putusan pemilik 24 Des 2026 18.37 WIB: tab ini dilewati, langkah 11 diarahkan ke
halaman Pelanggan. Tabnya hanya disebut namanya di langkah 1.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Akun admin toko contoh TIDAK diubah (skill uji-skenario §2). Semua tulisan (`/api/admin/manage` POST/PATCH/DELETE, `admin_set_role_permissions`,
  `admin_assign_handler`) diblok di perekam; hasilnya jawaban tiruan, dan disebut di laporan.
- "Rani" fiktif, disisipkan di jawaban daftar admin. Nama, email, dan nomor admin lain diganti data fiktif, lalu dicek OCR.
- Nonaktifkan, Hapus Permanen, dan Kirim via WhatsApp hanya disorot. Layar Akses dibatasi direkam dengan izin tiruan.
- Tab Log Aktivitas diisi catatan tiruan.
- Direkam 24 Des 2026: semua langkah (`scripts/rekam/A15-langkah.cjs`, data tiruan `A15-tiruan.cjs`; ulang penuh ±7 menit). Potretnya hanya di container utas ini.

## Teks WA pengantar
Halo Kak, ini video cara membuat akun admin untuk karyawan: menambah admin, mengatur izinnya, membagi mitra ke admin, sampai melihat siapa mengerjakan apa. Setelah nonton, coba buat satu akun dulu ya.
