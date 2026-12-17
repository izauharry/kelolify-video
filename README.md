# kelolify-video

Video promosi Kelolify (TikTok & Instagram Reels, 9:16) yang dibuat dengan kode memakai
[Remotion](https://www.remotion.dev). Satu sumber merek untuk semua video: warna, font, dan logo
Kelolify ada di `src/brand/` dan `public/brand/`.

## Cara minta video baru
Bilang ke Claude, misalnya "buat video fitur Pusat Tindakan". Claude:
1. menulis naskahnya di `naskah/` untuk Anda setujui,
2. merangkai animasinya dari komponen yang sudah ada,
3. mengirim MP4 9:16 + potret tiap adegan.

Musik tren TikTok, suara AI, dan sentuhan akhir paling cepat ditambahkan di CapCut.

## Menjalankan sendiri
Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run studio          # pratinjau dan edit di browser
npm run render:contoh   # render video contoh ke out/01-cek-transfer.mp4
```

Render video lain: `npx remotion render <Id> out/<nama>.mp4`. Daftar id ada di `src/Root.tsx`.

## Daftar video
| No | Fitur | Id komposisi | Naskah | Status |
|---|---|---|---|---|
| 01 | Cek Transfer Otomatis | `CekTransfer` | `naskah/01-cek-transfer.md` | Contoh uji render |

Aturan lengkap untuk Claude (format, gaya visual, bahasa, gerbang cek): `CLAUDE.md`.
