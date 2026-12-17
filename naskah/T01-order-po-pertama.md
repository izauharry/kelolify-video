# T01 · Order PO pertama sampai tagihan DP (serial tutorial pembeli)

- **Status:** naskah disetujui pemilik 17 Des 2026; diproduksi sebagai episode data `naskah/tutorial/01-order-po-pertama.json`
- **Komposisi:** `Tutorial-01-order-po-pertama` (template `EpisodeTutorial`), rekaman `scripts/rekam/01-order-po-pertama.cjs`
- **Durasi:** ±3 menit 15 detik · 1080 × 1920 · 60 fps
- **Penonton:** pembeli/reseller toko penyewa Kelolify, sapaan **kamu**. Dibagikan penjual ke pembelinya.
- **Penutup:** outro merek Kelolify (`OutroKelolify`), tanpa ajakan WA demo (serial ini bukan promosi).
- **Suara:** narasi AI ElevenLabs suara Laras (pilihan pemilik 17 Des) + subtitle per kalimat; musik latar Happy Home.
- **Toko dan data:** `contoh.kelolify.com`, akun pembeli demo "rima" (nomor WA diburamkan), produk
  Sarimbit Ayu Lestari Batch 2 (disalin dari Gallery Hasanah, putusan pemilik 17 Des).

## Putusan pemilik 17 Des
1. Catatan per variasi: "Tika (tetangga)" (kolom catatan maksimal 20 huruf).
2. Admin boleh menutup PO Sarimbit Ayu Lestari Batch 2 untuk memunculkan tagihan DP.
3. Episode berhenti saat tagihan DP muncul; cara bayar ada di episode 3.
4. Narasi suara AI ditambah subtitle.
5. Kartu judul tulisan saja, gaya Kelolify (tanpa ilustrasi).
6. Tiga adegan tambahan dipakai: harga khusus, Keranjang vs Keep, unduh PDF tagihan DP.
7. Langkah masuk (login) ada di awal episode ini.

## Fakta yang dipegang naskah
Dari repo Kelolify (`src/lib/tutorial.ts`, `docs/ALUR-ORDER.md`, `src/components/CartCheckout.tsx`) dan
layar asli toko contoh (dicek 17 Des 2026).
- Halaman Masuk: kolom "Nomor WhatsApp atau email" dan "Password", tombol **Masuk**.
- Harga level pembeli tampil setelah masuk; di sebelahnya harga coret (harga normal) dan badge diskon.
- Halaman produk PO menampilkan chip OPEN PO, "DP Rp 30.000/pcs", Tutup PO 31 Jan 2027, Estimasi
  Tengah Februari 2027.
- Variasi Sarimbit Ayu Lestari Batch 2: Warna (Royal Black, Cream Latte) · Style · Size. Kombinasi yang
  dipakai: Royal Black / Dress Mom Glamour / M (Rp419.000) dan Royal Black / Koko Kids Pendek / M (Rp259.000).
- Tombol **Tambah ke Keranjang** lalu **Keep Produk**. Barang di keranjang belum terpesan sampai Keep Produk.
- Catatan per variasi: placeholder "Catatan (Opsional, maks 20)".
- Sesudah Keep Produk, pembeli dibawa ke halaman Keep, sub Belum Ready, chip "Open PO · bisa diedit".
- Selama Open PO pesanan bisa diubah lewat **Edit**; setelah PO ditutup chip jadi "PO Ditutup" dan terkunci.
- Tagihan DP terbit otomatis saat PO ditutup, per pcs: 3 pcs × Rp30.000 = **Rp90.000**. Muncul di menu
  Tagihan; detail tagihan punya **Download Detail Tagihan (PDF)**.
- Klaim yang **tidak** dibuat: pembayaran (episode 3), notifikasi WhatsApp otomatis.

## Adegan
Bar langkah bernomor di atas layar HP; subtitle per kalimat di bawah, satu kata kunci disorot.

| # | Waktu | Layar dan aksi | Bar langkah | Narasi = subtitle |
|---|---|---|---|---|
| 1 | 0:00–0:05 | Kartu judul tulisan: "Tutorial · Order PO pertama sampai tagihan DP" | – | Baru pertama ikut PO? Yuk ikuti langkahnya, dari masuk akun sampai tagihan DP. |
| 2 | 0:05–0:20 | Beranda belum masuk → klik Akun Saya → halaman Masuk. Isi nomor WhatsApp (diburamkan) dan password, klik **Masuk** | 1 Masuk ke akunmu | Buka website toko, klik Akun Saya. Isi nomor WhatsApp dan password, lalu klik Masuk. |
| 3 | 0:20–0:32 | Beranda sudah masuk, tab **Pre-Order**, rail PO Segera Ditutup, klik Sarimbit Ayu Lestari Batch 2 | 2 Pilih produk PO | Buka tab Pre-Order, lalu klik produk yang mau kamu order. |
| 4 | 0:32–0:47 | Halaman produk: sorot chip OPEN PO, Tutup PO 31 Jan 2027, Estimasi Tengah Februari 2027, DP Rp30.000/pcs | 3 Cek tanggal tutup PO dan DP | Cek dulu tanggal tutup PO dan perkiraan barang ready. DP Rp30.000 per pcs baru ditagih setelah PO ditutup. |
| 5 | 0:47–1:00 | Sorot harga yang tertera, harga coret, badge diskon | 4 Kenali harga khususmu | Harga yang tertera ini harga khusus untukmu. Harga coret adalah harga normal sebelum diskon. |
| 6 | 1:00–1:20 | Pilih Royal Black · Dress Mom Glamour · M, Tambah ke Keranjang. Lalu Koko Kids Pendek · M, Tambah ke Keranjang | 5 Pilih warna, style, ukuran | Pilih warna, style, dan ukuran, lalu klik Tambah ke Keranjang. Boleh beberapa variasi sekaligus. |
| 7 | 1:20–1:32 | Di baris Koko Kids, isi catatan "Tika (tetangga)" | 6 Tulis catatan per variasi | Ada titipan? Tulis catatan di variasinya, misalnya nama pemesannya. |
| 8 | 1:32–1:45 | Ikon tas → halaman Keranjang; sorot "belum jadi pesanan" | 7 Keranjang belum pesanan | Ingat, barang di keranjang belum terpesan. Kalau berhenti di sini, PO bisa keburu tutup dan orderan kamu belum masuk. |
| 9 | 1:45–2:00 | Kembali ke produk, klik **Keep Produk** → halaman Keep, sub Belum Ready, chip "Open PO · bisa diedit" | 8 Klik Keep Produk | Klik Keep Produk. Pesananmu tercatat dan tersimpan di halaman Keep. |
| 10 | 2:00–2:15 | Klik **Edit**, ubah Koko Kids jadi 2, simpan | 9 Ubah selama PO masih buka | Selama PO masih buka, kamu bisa menambah atau mengurangi pesanan sendiri. |
| 11 | 2:15–2:23 | Transisi "Saat PO ditutup…": chip kartu jadi PO Ditutup, angka merah di menu Tagihan | 10 PO ditutup | Begitu PO ditutup, pesanan terkunci dan tagihan DP terbit otomatis. |
| 12 | 2:23–2:40 | Menu Tagihan: kartu Tagihan DP Rp90.000 (3 pcs × Rp30.000), tombol Bayar Sekarang disorot | 11 Cek tagihan DP | Buka menu Tagihan. Ini tagihan DP-mu: tiga pcs, Rp90.000. |
| 13 | 2:40–2:52 | Buka detail tagihan, gulir rincian, klik **Download Detail Tagihan (PDF)** | 12 Simpan rincian tagihan | Klik tagihannya untuk melihat rincian, dan unduh PDF-nya kalau perlu. |
| 14 | 2:52–3:00 | Ringkasan 3 poin di kartu | – | Ingat tiga hal: cek tanggal tutup PO, klik Keep Produk, dan pantau DP di menu Tagihan. Cara bayarnya ada di video berikutnya. |
| 15 | 3:00–3:05 | Outro merek Kelolify | – | – |

Narasi ±1.100 karakter.

## Persiapan sebelum merekam
- Arsipkan produk uji baru di etalase toko contoh (mis. "UJI DUP1217B ARKA (Kopi)").
- Akun "rima" bersih dari pesanan Sarimbit Ayu Lestari Batch 2.
- Adegan 11–13: admin toko contoh menutup PO Sarimbit Ayu Lestari Batch 2 setelah adegan 10 direkam.
  Rekam ulang memakai Rossa Legging (DP Rp25.000/pcs) karena produk ini tak bisa dipesan lagi.
- Nomor WhatsApp, password, dan nomor HP di layar diburamkan.

## Catatan produksi
- Layar direkam dari browser ukuran HP (390 px) di toko contoh, dirangkai di Remotion dalam bingkai HP,
  dengan lingkaran ketukan dan kotak sorot.
- Narasi ElevenLabs per adegan; subtitle mengikuti narasi. Musik Happy Home otomatis mengecil saat narasi dibacakan (volume 8%, di luar narasi 35%), supaya suara narasi tetap jelas. Dicek dengar sebelum kirim; kalau masih terasa besar, diturunkan lagi.
