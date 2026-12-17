# 00 · Outro merek Kelolify

- **Status:** draf 17 Des 2026, menunggu persetujuan pemilik
- **Komposisi:** `OutroKelolify` (`src/komponen/OutroKelolify.tsx`), dipasang di semua video lewat
  `<SisipOutro setelah={DURASI_ISI} />`; bisa juga dirender sendiri untuk CapCut
- **Durasi:** 6,4 detik (sonic logo 6,1 dtk utuh) · 1080 × 1920 · 30 fps · 12 frame pertama tumpang dengan adegan terakhir video
- **Penonton:** pemilik toko fashion PO/ready stock, sapaan Anda
- **Ajakan:** Chat WA untuk demo gratis

## Kenapa satu outro tetap
Penonton TikTok/Reels mengenali merek dari penutup yang berulang: warna, gerak, dan kalimat yang
sama tiap video. Jadi outro **tidak punya teks per video**. Pesan khusus fitur ditaruh di adegan
sebelum outro.

## Fakta yang dipegang naskah
- Slogan outro dipilih pemilik 17 Des 2026: "Kelola pre-order dan ready stock lebih mudah. Tim kerja
  lebih ringan." (tagline situs "Kelola Toko Lebih Rapi…" dinilai terlalu sempit di "toko").
  Benar menurut repo Kelolify: platform ini untuk pre-order + ready stock.
- Ajakan ke WhatsApp; nomor WA dipasang di tombol iklan, tidak ditulis di video.
- Logo dari berkas asli `public/brand/` (lambang K + wordmark putih).

## Adegan
| Frame | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 0–12 | 0–0,4 dtk | Band navy naik dari bawah menutup adegan terakhir video | (teks adegan sebelumnya) |
| 10–24 | 0,3–0,8 dtk | Lambang K putih mendarat 1,9× → 1× (gerak stempel khas Kelolify) | |
| 20–32 | 0,7–1,1 dtk | Wordmark "kelolify" menyusul dari bawah | kelolify |
| 32–58 | 1,1–1,9 dtk | Slogan kata demi kata, tiga baris, "Ringan." berwarna stabilo, Plus Jakarta Sans Bold, huruf besar di awal kata | Kelola Pre-Order dan · Ready Stock Lebih Mudah. · Tim Kerja Lebih **Ringan.** |
| 54–192 | 1,8–6,4 dtk | Tombol WA hijau (teks gelap) muncul lalu berdenyut, domain di bawahnya | Chat WA untuk demo gratis · kelolify.com |

## Suara
Sonic logo pemilik `public/suara/sonic-logo.mp3` mulai frame 9; pukulan pertamanya jatuh saat lambang K
mendarat (frame ±11). Diselaraskan dari bentuk gelombang (puncak 0,05 · 0,85 · 1,15 · 1,6 · 2,0 · 3,15 dtk), bukan didengar.

## Catatan untuk CapCut
- Titik ketukan musik yang pas: frame 10–14 (lambang mendarat), cocok untuk satu "tuk" stempel.
- Bila nanti ada narasi: "Kelolify. Kelola pre-order dan ready stock lebih mudah. Tim kerja lebih
  ringan. Chat WA untuk demo gratis." (±4 detik).
