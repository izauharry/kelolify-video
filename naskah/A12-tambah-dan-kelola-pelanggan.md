# A12 · Tambah dan kelola pelanggan (serial tutorial admin)

- **Diperbarui 26 Des 2026:** YouTube menghapus versi pertama (menit 1:41, nomor WA + password di chat contoh; kebijakan informasi pribadi). Nomor WA, password, email, dan alamat diganti titik di semua layar (`samarkan-data.py`), suara tetap.
- **Status:** naskah versi 1 (121 kalimat, 13 langkah) DISETUJUI pemilik 24 Des 2026, 17.52 WIB. Suara Laras selesai (7:00, flow ElevenLabs R8yxWOvomlwSrSgr1jwC dan T9HRFOK07TAaSjmudD5L), DISETUJUI 19.22 WIB. Rekaman selesai 24 Des 2026. Pratinjau 1 (7:11) DISETUJUI 20.39 WIB; render penuh selesai di PC 22.26 WIB (7:11), versi akhir DISETUJUI 22.31 WIB.
- **Bagian yang tiruan di rekaman** (sebutkan ke pemilik): chat WA, halaman bayar dengan tombol WhatsApp, label barcode, daftar pilihan level dan handler. Daftar pelanggan selain Maya Safitri, tab Pending/Nonaktif, dan jawaban Aksi Masal memakai data contoh di perekam (`scripts/rekam/A12-data.cjs`), tidak menyentuh data toko. Email dan nomor WA admin Siska hanya diganti di tampilan.
- **Data:** `naskah/tutorial/A12-tambah-dan-kelola-pelanggan.json`. SOP: skill `buat-episode` §7b dan §9.
- **Penonton:** pemilik dan admin toko penyewa, sapaan Anda, layar HP tegak 9:16.
- **Permintaan pemilik 24 Des 2026:** cara menambahkan pelanggan baru, edit pelanggan, ubah level, ubah handler, dan apa fungsi admin handler.
- **Batas dengan episode lain:** A02 sudah mengenalkan halaman Pelanggan sekilas. A14 (Grup Pelanggan) memegang diskon grup, Auto Naik, dan handler otomatis.

## Fakta yang dipegang naskah
Dilihat 24 Des 2026 di contoh.kelolify.com/admin (layar HP, tidak ada yang disimpan) dan kode Kelolify 771d861.
- Nama, nomor WhatsApp, dan password sementara (min. 8 karakter) wajib; nama toko dan email opsional. Nomor yang sudah terdaftar ditolak.
- Akun buatan admin langsung aktif. Password tidak ditampilkan lagi dan tidak dikirim otomatis sesudah Simpan.
- Level bawaan "Customer Biasa (tanpa diskon)". Handler bawaan = admin yang login, kecuali grupnya punya aturan handler.
- Edit: Info Akun butuh tombol Simpan di atas layar; Alamat Utama punya tombol sendiri; Admin Handler langsung tersimpan saat dipilih.
- Mengganti nomor HP juga mengganti nomor untuk login (`api/admin/customers/[id]/route.ts`).
- Level baru berlaku untuk pesanan berikutnya, tagihan yang sudah dibuat tetap. Pengecualian yang tidak diucapkan: barang Keep yang belum
  ditagih bisa turun ke harga level baru saat tagihannya dibuat (tidak pernah naik).
- Handler: saringan Orderan Saya (Pusat Tindakan, Keep & Kirim, Tagihan), tujuan tombol WhatsApp pembeli, lencana di kartu dan label barcode,
  dasar Komisi Admin (handler saat tagihan lunas). Bukan pembatas akses. Handler tanpa nomor WA = nomor WA toko.
- Ganti handler: Super Admin bebas; admin biasa hanya bila pelanggan belum punya handler atau handlernya dirinya. Selain itu layar menulis
  "Gagal mengubah admin handler." (dropdown tidak dikunci).
- Aksi Masal: Tetapkan Grup Pelanggan (mengubah level), Tetapkan Admin Handler, lalu "Terapkan ke N akun" + konfirmasi.
- Pembeli umum tanpa akun: Edit › Akun Login › Buatkan Akun. Tambah Pelanggan dengan nomornya ditolak.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Data baru khusus video: Maya Safitri, Maya Collection, 08990000122601, Customer Biasa, lalu level pertama dan handler Siska. Hanya untuk data ini
  Simpan boleh diklik. Data lama dan data A03–A05 tidak disentuh.
- Kode password dibuat otomatis; ganti password akun contoh ini sesudah merekam karena passwordnya terlihat di video.
- Aksi Masal, Pending, Buatkan Akun, dan Nonaktifkan hanya diperlihatkan, konfirmasinya dibatalkan. Tab Pending di toko contoh kosong
  ("Akun baru langsung aktif" menyala): pakai data ganti di layar rekaman, jangan ubah setelannya.
- Nama admin uji dan pelanggan lama disamarkan. Admin yang tampil: Dewi dan Siska.
- Admin di toko contoh belum punya nomor WA, jadi tujuan chat handler dijelaskan dengan gambar, tidak didemokan.
- Nama level Reseller dan Agen tampil di layar; narasi menyebutnya "level pertama" (SOP 5r).

## Tidak dibahas
Handler otomatis dan isi Grup Pelanggan (A14), Hapus Akun, Login sebagai Pelanggan, impor pelanggan, Komisi Admin secara rinci, dan tab Assignment
di Manajemen Admin (di toko contoh tampil 0 pelanggan).

## Teks WA pengantar
Halo Kak, ini video cara mendaftarkan pelanggan baru dari chat, mengubah data dan levelnya, lalu membagi pelanggan ke tiap admin. Bisa diikuti sambil praktik langsung. Kalau ada yang belum jelas, langsung chat ya.
