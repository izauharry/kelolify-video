# T13 · Satu belanja, empat alamat (serial tutorial pembeli)

- **Status:** naskah disetujui pemilik 23 Des 2026 22.25 WIB; suara Laras dibuat (flow ElevenLabs `5ieygi8jnVrZ70EklEBh`, jangan dibuat ulang), disetujui 22.32 WIB. Skrip rekam: `scripts/rekam/13-satu-belanja-empat-alamat.cjs`. DIREKAM 23 Des 2026 (5 bagian), lalu dirapatkan 280,7 → 257 dtk dengan `scripts/rekam/13-rapatkan.py`; kalimat 7 dan 62 dibuat ulang dengan "p.o." (SOP 5aa). Data episode: `naskah/tutorial/13-satu-belanja-empat-alamat.json`.
- **Diminta pemilik 23 Des 2026** ("simulasi order rumit"). Versi dua alamat (42 kalimat) disetujui 22.13 WIB, sekaligus diminta
  ditambah skenario PO, paket ketiga dengan resi sendiri, dan tagihan barang saja yang pengirimannya diatur belakangan.
- SOP: `.claude/skills/buat-episode/SKILL.md` (§7b mengikat).

## Cerita
| Paket | Tujuan | Isi | Jalur |
| --- | --- | --- | --- |
| 1 | Rumah | 2 homedress, 2 legging PO (DP lunas, 2 dari 4 sudah datang), 5 scarf lunas | Buat Tagihan + Kirim |
| 2 | Bu Sinta, dropship | 1 homedress, 2 tunik army | Buat Tagihan + Kirim |
| 3 | Bu Wati, dropship | 5 tunik biru lunas | Request Kirim, Punya Resi Sendiri, tanpa tagihan |
| 4 | Mbak Dewi, dropship | 1 tas Olla | Tagihan Saja yang sudah ada, lalu Atur Kirim Langsung |

Tiga tagihan (paket 1, 2, 4) dibayar sekali lewat Bayar Semua.

## Fakta yang dipegang naskah
Dicek 23 Des 2026. **[layar]** = dilihat di contoh.kelolify.com (akun Rima, berhenti sebelum tombol akhir). **[kode]** = semula dari kode
Kelolify; semuanya sudah dilihat di layar saat rekam 23 Des 2026.
- [layar] Barang belum lunas + barang lunas bisa dicentang bersama; barang lunas bertulisan "Sudah lunas · ikut dikirim tanpa ditagih lagi".
- [layar] Pilih Item punya pengatur jumlah; Alamat Utama terpilih otomatis; layar Konfirmasi TIDAK menampilkan alamat tujuan, jadi
  naskah menyuruh mengecek alamat sebelum klik Lanjut.
- [layar] Request Kirim untuk Tunik Baby Blue (5 pcs lunas); panel Punya Resi Sendiri berisi Nama kurir, No. resi, dan "Sudah saya bayar"
  ("Tidak ada tagihan ongkir dari kami"). Tombol akhir "Kirim Request" [kode].
- [kode] Sisa pcs varian yang sama bisa ditagih lagi saat tagihan pertama belum lunas: "bisa ditagihkan 1 pcs · 2 pcs di tagihan lain"
  (`itemFreePcs`, `tagihanKirimRole`, `CustomerShipActionClient.tsx`).
- [kode] Kredit DP otomatis di layar Konfirmasi (`ReviewPreview.tsx`; pernah tampil di ep3). Tampilan PO yang datang sebagian di Keep
  dan di Pilih Item (kalimat 8 dan 15) wajib dilihat saat gladi.
- [kode] "+ Atur Kirim Langsung" hanya di tagihan barang Menunggu ACC / belum dibayar tanpa kiriman (`buyerCanAttachShipIntent`,
  `TagihanClient.tsx`); ongkir tarif terpilih ditambahkan ke tagihan itu, paket diajukan begitu lunas. Tidak tampil bila Mode Tagihan
  toko = Hanya Tagihan Saja (toko contoh: `both`). Modalnya tidak punya pilihan resi sendiri.
- [kode] Tagihan dicek admin dulu (Menunggu ACC), lalu "Bayar Semua (3)" membuka satu halaman bayar (`TagihanClient.tsx`, `PayClient.tsx`).
- [kode] Kode unik di halaman bayar beberapa tagihan sekaligus: pastikan benar tampil saat gladi (kalimat "Di nominal itu ...").
- [kode] Tiap tagihan membuat paket dan ongkirnya sendiri; ganti alamat sesudahnya lewat admin, sebelum paket dikirim.

## Temuan saat rekam (23 Des 2026)
- **Bug tampilan Kelolify:** layar Konfirmasi memanggil `fetchMyInvoicePreview` tanpa jumlah yang dipilih (`CustomerShipActionClient.tsx`), jadi
  bila barang ditagih sebagian, "Hitungan akhir" menghitung semua pcs dan muncul peringatan "Keep berubah" yang keliru. Tagihan yang terbit benar.
  Di rekaman, permintaan `preview_my_invoice` paket rumah dilengkapi jumlahnya supaya angkanya benar. Sebaiknya diperbaiki sebelum video tayang.
- Barang yang ditagih sebagian: ongkir pilihan pembeli tidak otomatis masuk tagihan (berat kutipan dihitung ulang dari seluruh pcs), admin
  menambahkannya saat ACC (tombol tarif J&T EZ). Total: #30507 Rp244.300, #30508 Rp216.000, #30509 Rp92.750, digabung Rp553.050 + kode unik.
- Data toko contoh sesudah rekam: tiga tagihan itu lunas; empat paket Dikirim (resi contoh JX1300246801, ...802, ...803, ...810). Rekam ulang
  butuh order baru.

## Persiapan toko contoh (sesudah naskah dan suara disetujui, dan ep12 selesai direkam)
- Order di luar kamera untuk Rima: 3 pcs Syahreena satu varian; 1 tas Olla (Ready), lalu Buat Tagihan Saja untuk tas itu.
- Admin: tandai 2 dari 4 Rossa Legging (PO-6DEC09510E, DP lunas) sudah datang.
- Tunik Army/XL 2 pcs, Tunik Baby Blue 5 pcs, dan Scarf 5 pcs sudah ada di Keep; batas keep Tunik Army ±30 Des 2026, order ulang bila hangus.
- Tambah alamat dropship fiktif Bu Wati dan Mbak Dewi (kini hanya ada Rumah dan Bu Sinta). Nomor resi contoh dari Bu Wati juga fiktif.
- Isi berat Scarf, dan Syahreena, legging, serta tas bila kosong, supaya peringatan "belum ada beratnya" tidak tampil.
- Paket lama #EEF128F8 dipindah ke Dikirim/Selesai, supaya kolom Dikemas hanya berisi empat paket baru.
- Admin: ACC tiga tagihan, konfirmasi transfer, isi resi fiktif. Bukti transfer = gambar contoh, digeser agar tidak ditolak.
- Jangan merekam bersamaan dengan ep11/ep12 (toko dan akun yang sama).

## Tidak dibahas
- Cara order (ep1), Kombinasi dan Saldo (ep4), menambah alamat (ep7), menggabungkan tagihan dengan barang susulan.

## Teks WA pengantar
Halo Kak, ini cara kirim satu belanjaan ke beberapa alamat. Barang buat sendiri ke rumah, sisanya langsung ke pelanggan atas nama toko Kakak, dan bayarnya tetap sekali. Kalau masih bingung, tinggal chat admin ya.

## Versi tersamar (26 Des 2026)
TikTok menghapus episode ini karena informasi pribadi (datanya fiktif). Rekaman disamarkan dengan `scripts/rekam/samarkan-rekaman.py` (nomor HP, jalan,
kecamatan, kode pos, resi, rekening jadi titik), suara dan durasi tidak berubah. Sekalian mengikuti cek SOP terbaru: dua bingkai "Mengirim..." diganti layar
berhasil, dan kotak sorot Tagihan 2, Paket Rima, Paket Bu Sinta, Paket Bu Wati tampil sedikit lebih lama.
