# R64 · Reseller kecewa, tapi diam saja?

- **Status:** draf, menunggu persetujuan pemilik
- **Seri:** Sehari Jadi Admin PO, episode 64 (konten Reels dan TikTok, maksimal 1 menit)
- **Komposisi:** `ResellerKecewaDiam`
- **Durasi:** ±45 detik termasuk outro 6,4 dtk · 1080 × 1920 · 30 fps
- **Penonton:** pemilik dan admin toko fashion PO, sapaan Anda
- **Suara:** Laras (`eleven_v4`), satu suara utuh per episode, berkas di `video/konten-reels/suara/` (folder project)
- **Ajakan:** Chat WA untuk demo gratis
- **Kejutan:** Senyum Rumah Sekar ternyata topeng kertas. Waktu Kelolify masuk, topengnya dilipat jadi amplop dan masuk ke kotak saran, lalu balasan Sari keluar dari kotak yang sama.

## Fakta yang dipegang naskah
Dicek ke repo Kelolify `a609ce4` (1 Jan 2027).

- Kotak **Kritik & Saran** ada di akun pembeli; jenisnya Kritik, Saran, Kendala Teknis, dan Pujian (`KritikSaranClient.tsx`, `feedback.ts`, mig 4540).
- Ada pilihan **Kirim sebagai Anonim** (bawaannya mati), bintang, dan lampiran foto.
- Kiriman anonim: admin tidak melihat namanya, balasannya tetap sampai ke akun pengirim.
- Admin dapat notifikasi, lalu membalas dari halaman Kritik & Saran (`AdminFeedback.tsx`).
- Di video, kirimannya anonim. Sari tidak pernah diperlihatkan tahu bahwa itu Rumah Sekar.

## Narasi
Kolom ucapan dipakai untuk teks suara (`naskah/tutorial/ejaan-bunyi.json`); teks layar tetap ejaan asli.

| # | Kalimat | Ucapan |
|---|---|---|
| 1 | Reseller kecewa, tapi diam saja? | sama |
| 2 | Bulan ini Rumah Sekar tidak pesan lagi. Ditanya kenapa, jawabnya, tidak apa-apa, Kak. | sama |
| 3 | Padahal paketnya dua kali telat. Mau bilang ke Sari, tapi tidak enak. | sama |
| 4 | Di Kelolify, ada kotak Kritik dan Saran di akun reseller. Dia bisa pilih kirim sebagai Anonim. | Di Kelolifai, ada kotak Kritik dan Saran di akun reseller. Dia bisa pilih kirim sebagai Anonim. |
| 5 | Bisa kasih bintang, bisa lampirkan foto. Sari langsung dapat notifikasinya. | sama |
| 6 | Sari balas dari situ. Yang anonim juga terima balasannya, tanpa Sari tahu itu siapa. | sama |
| 7 | Reseller yang berhenti pesan ke Anda, pernah bilang alasannya? Chat kami, demonya gratis. | sama |

## Adegan
Waktu masih perkiraan; waktu final mengikuti kata di suara jadi.

| # | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 1 | 0–3 dtk | **Hook.** Rumah Sekar tersenyum lebar. Topengnya miring sedikit, di baliknya cemberut. | Reseller kecewa, tapi diam saja? |
| 2 | 3–10 dtk | **Awalnya.** Chat Sari dan jawaban pendek Rumah Sekar. | “Tidak apa-apa, Kak” |
| 3 | 10–18 dtk | **Masalah.** Dus telat datang dua kali, kalender tersobek. Topengnya dipasang lagi. | Telat 2 kali |
| 4 | 18–25 dtk | **Kejutan.** Topengnya terlipat jadi amplop dan masuk ke kotak saran. | Kirim sebagai Anonim |
| 5 | 25–32 dtk | **Caranya.** HP besar: bintang dipilih, foto dilampirkan, lalu dikirim. | Kritik & Saran · 2 bintang |
| 6 | 32–38 dtk | **Hasil.** Kartu balasan Sari keluar dari kotak, diterima tangan tanpa nama. | Balasan Admin |
| 7 | 38–43 dtk | **Ajakan.** Kamera menjauh, kotak saran berdiri di samping lampu meja. | Reseller Anda pernah bilang alasannya? |
| 8 | 6,4 dtk terakhir | **Outro merek** (`naskah/00-outro.md`, sonic logo) | Kelola Pre-Order dan Ready Stock Lebih Mudah. Tim Kerja Lebih Ringan. · Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
Musik tren ditambah pelan di bawah narasi. Outro membawa sonic logo, jadi turunkan musik di 6 detik terakhir.
