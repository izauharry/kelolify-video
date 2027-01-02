# A40 · Tutup buku tiap bulan (serial tutorial admin)

- **Status:** naskah versi 1 disetujui pemilik 2 Jan 2027 11.23 WIB, termasuk dua saran di bawah. Nama tombol dan angka sudah dilihat di layar (salinan aplikasi, 2 Jan); satu kalimat disesuaikan: peringatan "Penutupan otomatis tertahan" langsung muncul begitu Desember dibuka kembali. Diminta pemilik 2 Jan 2027: khusus tutup buku, sebelum dan sesudah ditutup otomatis, termasuk biaya yang belum diinput.
- **Data:** `naskah/tutorial/A40-tutup-buku.json` (22 langkah, 138 kalimat, ±10 menit). SOP: skill `buat-episode` §7b dan §9. Sapaan Anda.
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
Menutup bulan lama mundur sebelum buku pertama, Neraca akhir bulan, dan Komisi Admin yang ikut beku.

## Teks WA pengantar
Halo Kak, ini video cara tutup buku tiap bulan: apa saja yang dicek sebelum tanggal 1, dan cara membereskan biaya bulan lalu yang ketinggalan. Ditonton pelan-pelan ya, bisa sambil dipraktikkan.
