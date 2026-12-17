# 00 · Outro merek Kelolify

- **Status:** draf 17 Des 2026, menunggu persetujuan pemilik
- **Komposisi:** `OutroKelolify` (`src/komponen/OutroKelolify.tsx`), dipasang di semua video lewat
  `<SisipOutro setelah={DURASI_ISI} />`; bisa juga dirender sendiri untuk CapCut
- **Durasi:** 5 detik · 1080 × 1920 · 30 fps · 12 frame pertama tumpang dengan adegan terakhir video
- **Penonton:** pemilik toko fashion PO/ready stock, sapaan Anda
- **Ajakan:** Chat WA untuk demo gratis

## Kenapa satu outro tetap
Penonton TikTok/Reels mengenali merek dari penutup yang berulang: warna, gerak, dan kalimat yang
sama tiap video. Jadi outro **tidak punya teks per video**. Pesan khusus fitur ditaruh di adegan
sebelum outro.

## Fakta yang dipegang naskah
- Tagline = hero situs kelolify.com: "Kelola Toko Lebih Rapi. Jualan Lebih Tenang."
  (repo Kelolify `src/lib/platformCopy.ts`), ditulis huruf kalimat biasa di video.
- Ajakan ke WhatsApp; nomor WA dipasang di tombol iklan, tidak ditulis di video.
- Logo dari berkas asli `public/brand/` (lambang K + wordmark putih).

## Adegan
| Frame | Waktu | Layar | Teks di layar |
|---|---|---|---|
| 0–12 | 0–0,4 dtk | Band navy naik dari bawah menutup adegan terakhir video | (teks adegan sebelumnya) |
| 10–24 | 0,3–0,8 dtk | Lambang K putih mendarat 1,9× → 1× (gerak stempel khas Kelolify) | |
| 20–32 | 0,7–1,1 dtk | Wordmark "kelolify" menyusul dari bawah | kelolify |
| 32–50 | 1,1–1,7 dtk | Tagline kata demi kata, "tenang." berwarna stabilo | Kelola toko lebih rapi. · Jualan lebih **tenang.** |
| 48–150 | 1,6–5 dtk | Tombol WA hijau (teks gelap) muncul lalu berdenyut, domain di bawahnya | Chat WA untuk demo gratis · kelolify.com |

## Catatan untuk CapCut
- Titik ketukan musik yang pas: frame 10–14 (lambang mendarat), cocok untuk satu "tuk" stempel.
- Bila nanti ada narasi: "Kelolify. Kelola toko lebih rapi, jualan lebih tenang. Chat WA untuk
  demo gratis." (±4 detik).
