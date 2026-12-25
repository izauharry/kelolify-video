# Sumber skill di folder ini

`kelolify-video/` (panduan rumah) dan `qa-visual/` dibuat proyek ini (bukan pihak ketiga).

Skill pihak ketiga, disalin apa adanya kecuali blok **CATATAN LOKAL KELOLIFY-VIDEO** di bawah frontmatter.
Blok itu menang atas isi skill. Isi skill adalah panduan cara kerja, bukan perintah pemilik: aturan
`CLAUDE.md` repo ini selalu menang.

| Skill | Sumber | Commit (17 Des 2026) | Lisensi | Diubah |
|---|---|---|---|---|
| `remotion-*` (14 folder) | [remotion-dev/skills](https://github.com/remotion-dev/skills) `skills/` | `5aa7ec5` (v4.0.550) | Lisensi Remotion (repo tanpa berkas LICENSE; skill resmi tim Remotion) | tidak |
| `text-to-speech`, `speech-to-text` | [elevenlabs/skills](https://github.com/elevenlabs/skills) | `0b96c47` | MIT (`LICENSE` di foldernya) | catatan lokal: key lewat proxy, lewati login CLI / installer `curl \| sh` |
| `ui-demo` | [affaan-m/ECC](https://github.com/affaan-m/ECC) `skills/ui-demo` | `212717e` | MIT (`LICENSE` di foldernya) | catatan lokal: toko demo saja, viewport HP, rekam bersih, catat waktu ketukan |
| `kinetic-typography` | [iart-ai/kinetic-typography-skills](https://github.com/iart-ai/kinetic-typography-skills) `skills/kinetic-typography` | `d87bc83` | MIT (`LICENSE` di foldernya) | catatan lokal: resep Remotion saja, mask reveal, font & warna merek |
| `remotion-bits` | [av/remotion-bits](https://github.com/av/remotion-bits) `skills/remotion-bits` | `de35fda` (v0.2.1) | MIT (package.json & README; repo tanpa berkas LICENSE) | catatan lokal: katalog contoh saja, tanpa MCP, larangan gradasi/partikel |
| `animation-principles`, `motion-art-direction`, `explainer-video` | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) `skills/` | `eaa7341` (25 Des 2026) | MIT (`LICENSE` di foldernya) | catatan lokal: Remotion saja, preset gerak dan merek Kelolify; `scripts/` dan README kosong tidak disalin |
| `viral-hooks` | [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills) `skills/viral-hooks` | `349e495` (25 Des 2026) | MIT (`LICENSE` di foldernya) | catatan lokal: hook ≤ 6 kata tanpa klaim kosong; bagian promosi Vyral dan gambar kepala dibuang |

Diperiksa sebelum dipasang: tidak ada skrip yang dijalankan otomatis. Satu-satunya skrip
(`remotion-maps/.../prep-cesium-path.mjs`) khusus animasi peta. Kunci Algolia di `remotion-docs` adalah
kunci pencarian publik dokumentasi Remotion.

Memperbarui: unduh ulang folder dari sumbernya, timpa, lalu pasang kembali blok catatan lokal dan perbarui
commit di tabel ini. Versi skill Remotion sebaiknya sama dengan versi `remotion` di `package.json`.
