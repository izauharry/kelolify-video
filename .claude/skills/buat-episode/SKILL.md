---
name: buat-episode
description: SOP membuat satu episode serial tutorial pembeli Kelolify dari nol sampai ekspor — naskah, persetujuan pemilik, rekam layar toko demo, narasi, subtitle, render, qa-visual, sampul dan caption. Pakai setiap kali diminta membuat atau mengubah episode tutorial.
---

# SOP satu episode tutorial pembeli

Urutan ini tetap. Jangan melompati langkah 2: narasi dan render tanpa naskah yang disetujui membuang
kuota ElevenLabs dan waktu render. Rincian komponen: `.claude/skills/kelolify-video/SKILL.md`.

## 1. Naskah (`naskah/tutorial/<nomor>-<slug>.json`)
- Salin `naskah/tutorial/00-contoh.json`. Isi `judul`, `langkah`, `kalimat`, `ringkasan`, `caption`.
  `"status": "draf"`. Waktu kalimat boleh perkiraan dulu; dirapikan sesudah rekaman (langkah 4).
- Alur pembeli diambil dari repo Kelolify (hanya dibaca): `src/lib/tutorial.ts`, `docs/ALUR-ORDER.md`.
  Nama tombol dari layar toko demo, ejaannya dari `naskah/tutorial/kamus-istilah.json`; istilah baru
  ditambahkan ke kamus hanya setelah dilihat di layar.
- **Gaya bahasa:** sapaan **kamu**, kalimat pendek seperti chat WA, bahasa percakapan sehari-hari
  ("Ketuk Ready Stock, ya." bukan "Silakan melakukan pemilihan tab Ready Stock"). Satu kalimat satu
  tindakan, ≤ 12 kata. Rapikan dengan skill `humanizer-id` bila ada di sesi, tanpa mengubah fakta
  dan nama tombol.
- `node scripts/cek-naskah.mjs naskah/tutorial/<id>.json` sampai tanpa GAGAL.

## 2. Persetujuan pemilik (berhenti di sini)
Kirim daftar kalimat + langkah ke pemilik. Tunggu jawabannya. Sesudah disetujui: `"status": "disetujui"`.

## 3. Rekam layar (`scripts/rekam/<id>.cjs`, skill `ui-demo` + catatan lokalnya)
- Salin `scripts/rekam/00-contoh.cjs`. Hanya `contoh.kelolify.com`, data fiktif, akun pembeli uji dari env.
- **Jeda sesuai naskah:** sesudah tiap ketukan tunggu minimal sepanjang kalimat yang menjelaskannya
  (huruf ÷ 15 detik, ≥ 1,5 dtk), supaya narasi tidak berlari.
- `--rehearse` dulu, lalu rekam. Cek satu frame tepat sebelum dan sesudah ketukan pertama (ffmpeg).

## 4. Rapikan waktu
Sesuaikan `potong`, `langkah[].mulai`, dan `kalimat[].mulai/selesai` ke `public/rekaman/<id>.json`.
`node scripts/cek-naskah.mjs naskah/tutorial/<id>.json --rekaman` sampai tanpa GAGAL.

## 5. Narasi (opsional, butuh naskah disetujui)
`ELEVENLABS_VOICE_ID=<id> node scripts/narasi-elevenlabs.mjs naskah/tutorial/<id>.json`. Hanya kalimat
yang berubah yang dibuat ulang. Ejaan bunyi dari `naskah/tutorial/ejaan-bunyi.json`; entri `dengar:false`
diperdengarkan ke pemilik. Kalimat yang suaranya lebih panjang dari jendelanya → rekam ulang dengan jeda
lebih lama (langkah 3), bukan mempercepat suara. Audio bukan dari ElevenLabs: `scripts/transkrip-whisper.mjs`.

## 6. Pratinjau murah dulu
Daftarkan episode di `src/video/tutorial/daftar.ts`. Potret beberapa frame (kartu judul, tiap ketukan,
ringkasan, penutup) dengan `npx remotion still Tutorial-<id> … --scale=0.4` sebelum render penuh.

## 7. Render + QA + ekspor
`node scripts/cek-ketukan.mjs <id>` DULU (murah, sebelum render ±50 menit): lihat lembar ketukannya,
perbaiki yang meleset. Lalu `node scripts/render-tutorial.mjs <id>` → `out/tutorial/<id>/`: SATU MP4 bernarasi
(pemilik 18 Des 2026: render satu jenis saja, selalu dengan narasi; jangan render versi tanpa narasi), sampul, caption unggahan, dan bahan QA. Jalankan daftar lihat-sendiri skill `qa-visual`
pada lembar kontaknya. Hanya audio yang berubah (musik/narasi)? Render audio saja
(`npx remotion render Tutorial-<id> out/a.wav --codec=wav`) lalu ganti trek audionya dengan ffmpeg `-c:v copy`,
jangan render ulang video. Musik latar tutorial rata dan kecil (`VOLUME_MUSIK_TUTORIAL`), tanpa naik-turun.

**SOP pemilik 18 Des 2026 (mengikat):**
- **Kamera:** sekali zoom in, kamera tetap dekat lalu bergeser naik/turun ke tombol berikutnya, tanpa zoom out
  di antaranya. Zoom out hanya bila perlu: di sambungan rekaman (pindah bagian) atau jeda ketukan > 7 dtk
  (`JEDA_GABUNG_KAMERA`, `kelompokKamera` di `rekaman.ts`). Jangan kembali ke zoom in/out per ketukan.
- **Jeda antar narasi rapat:** sesudah `hapus-jeda.mjs`, jalankan `node scripts/rapatkan-narasi.mjs <id>`
  (mempercepat rekaman di sela narasi, ±1,3 dtk per ketukan, maks ×2,5), lalu cek ulang tiap narasi muat.
- **Pratinjau dulu:** render versi ringan (`--scale=0.5`, tanpa motion blur) untuk dicek pemilik sebelum
  render penuh. Render penuh hanya satu versi, selalu bernarasi.
- **Caption:** kertas putih gaya Kelolify, tanpa sapuan stabilo kuning.

## 8. Laporan
Kirim ke pemilik: kedua MP4, sampul, caption, lembar kontak, hasil QA (LOLOS/GAGAL per baris).
Satu episode = satu PR (naskah + skrip rekam + daftar episode). MP4 dan rekaman tidak di-commit.
