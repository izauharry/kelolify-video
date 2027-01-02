# A40 · Tutup buku tiap bulan (serial tutorial admin)

- **Status:** naskah versi 1 disetujui pemilik 2 Jan 2027 11.23 WIB, termasuk dua saran di bawah. Nama tombol dan angka sudah dilihat di layar (salinan aplikasi, 2 Jan); satu kalimat disesuaikan: peringatan "Penutupan otomatis tertahan" langsung muncul begitu Desember dibuka kembali. Diminta pemilik 2 Jan 2027: khusus tutup buku, sebelum dan sesudah ditutup otomatis, termasuk biaya yang belum diinput.
- **Tambahan FAQ:** suara 138 kalimat disetujui 11.59 WIB; 12.01 WIB pemilik meminta bagian tanya jawab. 28 kalimatnya disetujui 12.07 WIB dan suaranya sudah dibuat (menit 9:28 sampai 11:24), belum didengar pemilik. **Dijeda 12.14 WIB:** aplikasi bagian tutup buku sedang direvisi pemilik; cocokkan ulang dengan kode terbaru sebelum lanjut.
- **Data:** `naskah/tutorial/A40-tutup-buku.json` (25 langkah, 166 kalimat, 11:51). SOP: skill `buat-episode` §7b dan §9. Sapaan Anda.
- **Batas isi:** cara mencatat biaya dan membaca Laba Rugi secara umum di A23 (di sana Tutup Buku hanya 30 detik).

## Fakta yang dipegang naskah
Semua **[kode]** dari repo Kelolify `a609ce4`; nama tombol sudah dicocokkan di layar.
- Tutup otomatis tanggal 1 pukul 00.05 WIB, berurutan dari bulan sesudah bulan tertutup terakhir, berhenti di bulan yang pernah dibuka kembali (`accounting_auto_close`, migrasi 7630).
- Bulan berjalan tidak bisa ditutup; tombolnya tidak tampil (`accounting_period_close_core`, `bisa_ditutup`).
- Hanya bulan tertutup terakhir yang bisa dibuka, alasan minimal 5 huruf, tercatat di Log Aktivitas, khusus Super Admin (`admin_reopen_accounting_period`, 7600).
- Selisih bulan tertutup dihitung di bulan terbuka pertama (`pl_book_compose`). Bulan dibuka kembali: koreksinya hilang dari bulan berikutnya karena dihitung ulang dari data hidup.
- Catat Biaya di tanggal bulan tertutup memunculkan catatan kuning; Daftar Biaya memberi label "Koreksi → Jan 2027" hanya bila dicatat sesudah waktu tutup (`closedMonths.ts`). Sesudah ditutup ulang labelnya hilang.
- Mutasi bank dicatat saat biaya disimpan, bukan menurut tanggal biayanya; mengganti tanggal saja tidak menyentuh saldo (`bank_on_operating_expense`, 1822).
- Jadwal Biaya Rutin tanggal 1–3 juga mengisi bulan lalu yang terlewat, jadi bisa menjadi koreksi: itu alasan langkah 7.

## Angka contoh
| Kejadian | Biaya Desember | Modal | Laba Desember |
|---|---|---|---|
| 30 Des, belum dilengkapi (penjualan 26.000.000) | 4.700.000 | 15.000.000 | 6.300.000 |
| Listrik 450.000, packing 200.000, modal Rok Raisa 10 × 60.000 | 5.350.000 | 15.600.000 | 5.050.000 (terkunci 1 Jan) |
| Plastik 50.000 dicatat 4 Jan, jadi koreksi Januari | tetap | tetap | tetap 5.050.000 |
| Desember dibuka kembali | 5.400.000 | 15.600.000 | 5.000.000 |
| Iklan 300.000 pindah tanggal dari 2 Jan ke 31 Des | 5.700.000 | 15.600.000 | 4.700.000 |
| Lembur 250.000 | 5.950.000 | 15.600.000 | **4.450.000** (ditutup manual) |

Biaya awal: gaji 2.500.000, sewa 1.000.000, iklan 500.000, internet 350.000, ongkir kurir 350.000.

## Rencana rekam
- Semua data tiruan dari satu daftar kejadian (pola `A23-tiruan.cjs`), direkam dari salinan aplikasi, semua tulisan dicegat. Buku toko contoh tidak dibuka atau ditutup sungguhan.
- Jam halaman digeser: 30 Des 2026, 4 Jan 2027, lalu Februari 2027.
- Membuka Biaya Rutin memanggil `admin_generate_recurring_expenses`: wajib dicegat.

## Saran di naskah yang bukan aturan aplikasi
Biaya kecil dibiarkan jadi koreksi, biaya besar dibuka kembali; biaya diberi tanggal di bulan pemakaiannya. Disetujui pemilik 2 Jan 2027.

## Tidak dibahas
Menutup bulan lama mundur sebelum buku pertama, dan Neraca akhir bulan.

## Revisi sesudah aplikasi berubah (DISETUJUI pemilik 2 Jan 2027 14.06 WIB)
Kartu Tutup Buku dirombak (Kelolify PR 2590, 2591; `db8032a`): deretan bulan berstatus, satu tombol per bulan, setelan "Tutup buku otomatis" (bawaan menyala, khusus Super Admin), lembar tutup buku tanpa centang, catatan lewat "Tambah catatan", kotak "Periksa dulu" hanya bila ada yang kurang. Sudah dilihat di layar (salinan aplikasi, 2 Jan). Nomor di bawah = nomor kalimat versi 166.

| Kalimat | Jadi |
|---|---|
| 11 | Tiap bulan punya kotak sendiri. Yang bergembok berarti sudah ditutup. / Yang kuning belum ditutup. Klik bulannya untuk melihat angkanya. / Di bawahnya ada saklar Tutup buku otomatis, bawaannya sudah menyala. |
| 112 | Kalau muncul kotak Periksa dulu, bereskan dulu isinya. |
| 113 | Klik Tambah catatan, lalu tulis iklan dan lembur sudah lengkap. |
| 114 | Kalau angkanya sudah pas, klik Tutup Buku. |
| 120 | Di Tutup buku otomatis tertulis, menunggu Desember 2026 ditutup dulu. |
| 153 | Bisa. Geser saklar Tutup buku otomatis, lalu klik Matikan. |
| 154 | Setelah itu, Anda sendiri yang menutup bukunya tiap bulan. / Selama belum ditutup, laba dan komisi bulan itu masih bisa berubah. |
| baru, sesudah 154 | Kenapa masih ada bulan lama yang kuning? / Bulan itu belum pernah ditutup, jadi angkanya masih bisa berubah. / Klik bulannya, cek angkanya, lalu klik Tutup Buku. / Kalau belum gilirannya, tertulis bulan mana yang ditutup dulu. |

Kalimat 59, 85, 110, 125: tulisan nama bulan kini lengkap di tombol ("Desember 2026"), suaranya sudah begitu. Total jadi 173 kalimat, 14 suara baru.

## Bagian tanya jawab (disetujui 2 Jan 2027 12.07 WIB)
Disisipkan sesudah langkah 21; rangkuman jadi langkah 25. Total jadi 166 kalimat, ±12 menit. Suara lama dipakai ulang, hanya 28 kalimat ini yang dibuat suaranya.

### 22. Tanya jawab: penjualan

- Sekarang kita jawab beberapa pertanyaan soal tutup buku.
- Setelah ditutup, pesanan Desember masih bisa diproses?
- Bisa. Tagihan, pengiriman, dan stok tetap jalan seperti biasa.
- Tagihan Desember baru dibayar Januari. Masuk laba bulan apa?
- Masuk Januari, asalkan barangnya juga sudah tersedia.
- Patokannya tanggal pembayaran itu Anda konfirmasi. Jadi ini bukan koreksi.
- Kalau pesanan Shopee bulan Desember, dananya baru cair Januari?
- Sama, masuk Januari. Patokannya tanggal dananya cair.

### 23. Tanya jawab: biaya dan saldo

- Biaya Desember salah catat, tapi bukunya sudah ditutup. Harus bagaimana?
- Betulkan di Daftar Biaya, atau hapus kalau memang tidak ada.
- Laba Desember tidak berubah. Selisihnya jadi koreksi di Januari.
- Apakah tutup buku mengubah Saldo Bank?
- Tidak. Menutup atau membuka buku tidak menyentuh saldo sama sekali.
- Saldo hanya berubah kalau ada uang masuk atau keluar yang dicatat.
- PDF sudah dikirim ke rekan usaha, lalu bukunya dibuka lagi?
- PDF yang lama tidak ikut berubah.
- Setelah bukunya ditutup lagi, klik Export PDF dan kirim yang baru.

### 24. Tanya jawab: akses dan komisi

- Kenapa Laporan Laba Rugi tidak ada di akun admin saya?
- Laporan itu khusus Super Admin, termasuk tombol Tutup Buku.
- Tutup buku otomatisnya bisa dimatikan?
- Belum ada tombol untuk mematikannya.
- Kalau ada yang ketinggalan, pilih koreksi atau Buka Kembali.
- Berapa kali bukunya boleh dibuka kembali?
- Tidak dibatasi. Tapi tiap kali dibuka, alasannya wajib diisi.
- Namanya juga tercatat, jadi ketahuan siapa yang membuka.
- Komisi Admin bulan itu ikut dikunci juga?
- Ikut. Perubahan sesudahnya masuk Koreksi Komisi Bulan Tertutup.
- Kalau bukunya dibuka kembali, komisinya ikut dihitung ulang.

Fakta **[kode]**: penjualan diakui saat pembayaran dikonfirmasi dan barang ada (`revenue_recognition_events`, 7640); marketplace menurut `settled_at` (10323); hapus/ubah biaya tidak ditolak di bulan tertutup, selisihnya koreksi (`pl_book_compose`); tutup/buka kembali tidak menulis saldo bank, biaya yang dihapus mengembalikan saldonya (`bank_on_operating_expense`); Laba Rugi dan tutup buku khusus Super Admin (7600); tutup otomatis kini bisa dimatikan Super Admin (`stores.auto_close_books`, 10510 dan 10512); buka kembali tanpa batas jumlah, alasan ≥ 5 huruf, pelakunya masuk Log Aktivitas (7600); Komisi Admin beku dan lepas bersama bulannya (8120).

## Teks WA pengantar
Halo Kak, ini video cara tutup buku tiap bulan: apa saja yang dicek sebelum tanggal 1, dan cara membereskan biaya bulan lalu yang ketinggalan. Ditonton pelan-pelan ya, bisa sambil dipraktikkan.
