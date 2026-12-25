# A17 · Atur ekspedisi dan ongkir (serial tutorial admin)

- **Status:** naskah versi 1 (136 kalimat, 15 langkah) disetujui pemilik 25 Des 2026 00.18 WIB. Suara Laras (9:57) disetujui 00.30 WIB. Layar 15 langkah selesai direkam; pratinjau disetujui 06.36 WIB; render penuh selesai 10.10 WIB (10:08, semua cek lolos), versi akhir disetujui 10.47 WIB. SELESAI.
- **Data:** `naskah/tutorial/A17-pengaturan-ekspedisi.json`. SOP: skill `buat-episode` §9 dan §7b. Layar HP 9:16, sapaan Anda.
- **Cakupan:** Akun › Pengaturan Ekspedisi. Putusan pemilik 24 Des 2026: ekspedisi dibuat sendiri; rekening dan Saldo Bank digabung di A18.
- **Batas dengan episode lain:** mengisi ongkir paket (Set Ongkir), mengemas, dan resi ada di A16. Rekening dan Saldo Bank di A18.

## Fakta yang dipegang naskah
Dari kode Kelolify (`AdminExpeditions.tsx`, `ShippingOriginCard.tsx`, `MultiWarehouseCard.tsx`, `AdminExpeditionTariff.tsx`, `expeditionTariff.ts`,
`biteship.ts`, `multiWarehouse.ts`, `api/shipping/rates/route.ts`) dan layar contoh.kelolify.com (24 Des 2026).
- Izin halaman: `pengaturan.pengiriman`. Toko baru dibekali 45 layanan kurir, semuanya aktif (migrasi 3980).
- Cek ongkir bisa aktif bila lokasi toko terisi dan ada satu ekspedisi otomatis yang tampil.
- Simpan Setelan Ongkir hanya menyimpan lokasi, saklar, dan toleransi. Daftar ekspedisi dan Multigudang tersimpan seketika.
- Toleransi 0 sampai 999 gram. Produk tanpa berat dihitung 500 gram per pcs.
- Tes ongkir memakai setelan tersimpan dan paket 1 kg, urut dari termurah.
- Ekspedisi manual tanpa zona tampil di semua wilayah tanpa harga (diisi lewat Set Ongkir). Sudah berzona, tapi tujuan atau beratnya di luar tarif: tidak muncul.
- Zona paling khusus menang. Harga tangga per paket, bukan per kg. Rentang bolong atau dobel hanya diperingatkan.
- Uji zona (dibuktikan di layar, tulisan dicegat): Coblong 12.000 g = Rp70.000; Umbulharjo 5.000 g = Rp90.000; Coblong 25.000 g = peringatan; sesudah tangga ketiga = Rp100.000.
- Gudang: namanya tampil ke pelanggan di "Dikirim dari"; alamatnya tercetak di Surat Jalan (kecuali dropship). Ikut Perhitungan Stok khusus Super Admin.

## Temuan aplikasi
Dari kode, belum dibuktikan di layar: mematikan satu layanan (misalnya JNE YES) tidak menghilangkan tarifnya selama baris JNE lain aktif,
karena `readActiveCourierCodes` menyaring per kurir. Kalimat 55 sampai 57 sudah mengikuti perilaku ini. Repo Kelolify tidak diubah.

## Rencana rekam (sesudah naskah dan suara disetujui)
- Setelan ekspedisi dan gudang toko contoh TIDAK disimpan (skill uji-skenario §2, dan dipakai juga oleh A16). Semua tulisan dicegat perekam, jawabannya tiruan.
- Lokasi toko di layar diganti Coblong, Bandung. Kargo Langganan dan Gudang Surabaya fiktif.
- Sinkron katalog Biteship hanya disorot, karena berlaku untuk semua toko. Tes ongkir paling banyak 5 kali per rekaman.

## Tidak dibahas
Pengiriman internasional, tarif di marketplace, Set Ongkir per paket, rekening.

## Teks WA pengantar
Halo Kak, ini video cara mengatur ekspedisi: mengisi lokasi toko, mengaktifkan cek ongkir otomatis, memilih kurir, sampai memasukkan tarif kargo langganan. Setelah nonton, coba dulu Tes ongkir ke satu kecamatan ya.
