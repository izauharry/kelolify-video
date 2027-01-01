/**
 * Bahan QA visual dari MP4 hasil render (skill `qa-visual`).
 *
 *   node scripts/qa-visual.mjs out/01-cek-transfer.mp4 [--setiap=2] [--jenis=promosi|tutorial|reels]
 *
 * Hasil di `out/qa/<nama>/`:
 * - `laporan.txt`      : ukuran, fps, codec, durasi, audio, dan lolos/gagal tiap syarat format
 * - `f-<detik>.png`    : potret per `--setiap` detik (+ frame 0 dan frame terakhir), dengan garis zona aman
 * - `lembar-kontak.png`: semua potret dalam satu lembar untuk dilihat sekaligus
 *
 * Garis merah = batas zona aman (src/brand/format.ts). Teks/tombol yang menyentuh area merah = gagal.
 * Pratinjau ringan (`…-pratinjau….mp4`) dirender separuh ukuran: ukurannya diperiksa 540×960 dan zona amannya ikut diperkecil.
 * Skrip ini hanya menyiapkan bahan; penilaian (teks terpotong, kontras, font, warna) dilakukan dengan
 * MELIHAT potretnya, mengikuti daftar di .claude/skills/qa-visual/SKILL.md.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const mp4 = args.find((a) => !a.startsWith("--"));
const opsi = Object.fromEntries(
  args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")),
);
if (!mp4) {
  console.error("Pakai: node scripts/qa-visual.mjs <video.mp4> [--setiap=2] [--jenis=promosi|tutorial|reels]");
  process.exit(1);
}
const setiap = Number(opsi.setiap ?? 2);
const jenis = opsi.jenis ?? (/^R\d{2}-/.test(path.basename(mp4)) ? "reels" : "promosi");

// Sama dengan src/brand/format.ts (skrip ini JS murni, jadi angkanya disalin; ubah keduanya bersamaan).
const SKALA = /pratinjau/i.test(path.basename(mp4)) ? (/R\d{2}-/.test(path.basename(mp4)) ? 0.6 : 0.5) : 1; // pratinjau Reels memakai --scale=0.6
// Versi mendatar 16:9 (A06): nama berkasnya memuat "-mendatar"; tepinya memuat bar langkah (20 px) dan subtitle (34 px).
const mendatar = /-mendatar/.test(path.basename(mp4));
const LEBAR = (mendatar ? 1920 : 1080) * SKALA;
const TINGGI = (mendatar ? 1080 : 1920) * SKALA;
const FPS = jenis === "tutorial" ? 60 : 30; // tutorial 60 fps (FPS_TUTORIAL)
const AMAN = mendatar ? { atas: 20 * SKALA, bawah: 34 * SKALA, kiri: 100 * SKALA, kanan: 100 * SKALA } : { atas: 220 * SKALA, bawah: 420 * SKALA, kiri: 60 * SKALA, kanan: 120 * SKALA };
const admin = process.argv.some((a) => /(^|[\\/])A\d{2}-/.test(a)); // serial admin boleh di atas 5 menit (pemilik 24 Des 2026)
const DURASI = jenis === "tutorial" ? [15, admin ? 1200 : /^F\d{2}-/.test(path.basename(mp4)) ? 420 : 300] : jenis === "reels" ? [15, 60] : [15, 30]; // Reels maksimal 60 (pemilik 25 Des 2026); affiliate (F..) 420: naskah ±6,5 menit disetujui 31 Des 2026; detik, termasuk penutup (tutorial 2–5 menit, putusan pemilik 17 Des 2026; contoh boleh pendek)

const probe = JSON.parse(
  execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", mp4]).toString(),
);
const v = probe.streams.find((s) => s.codec_type === "video");
const a = probe.streams.find((s) => s.codec_type === "audio");
const [fn, fd] = v.r_frame_rate.split("/").map(Number);
const fps = fn / fd;
const durasi = Number(probe.format.duration);

const cek = [
  [`ukuran ${v.width}×${v.height} = ${LEBAR}×${TINGGI}`, v.width === LEBAR && v.height === TINGGI],
  [`fps ${fps} = ${FPS}`, Math.abs(fps - FPS) < 0.01],
  [`codec ${v.codec_name} = h264`, v.codec_name === "h264"],
  [`pix_fmt ${v.pix_fmt} = yuv420p`, v.pix_fmt === "yuv420p"],
  [`durasi ${durasi.toFixed(2)} dtk dalam ${DURASI[0]}–${DURASI[1]} dtk (${jenis})`, durasi >= DURASI[0] && durasi <= DURASI[1]],
];
const laporan = [
  `QA visual: ${mp4}`,
  ...cek.map(([t, ok]) => `${ok ? "LOLOS" : "GAGAL"}  ${t}`),
  `info   audio: ${a ? `${a.codec_name} ${a.sample_rate} Hz` : "tidak ada"}`,
].join("\n");

const nama = path.basename(mp4).replace(/\.[^.]+$/, "");
const folder = path.join("out", "qa", nama);
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });
writeFileSync(path.join(folder, "laporan.txt"), laporan + "\n");

// Garis zona aman: area di luar zona diarsir merah tipis + garis batas merah.
const kotak = [
  `drawbox=x=0:y=0:w=iw:h=${AMAN.atas}:color=red@0.18:t=fill`,
  `drawbox=x=0:y=ih-${AMAN.bawah}:w=iw:h=${AMAN.bawah}:color=red@0.18:t=fill`,
  `drawbox=x=0:y=${AMAN.atas}:w=${AMAN.kiri}:h=ih-${AMAN.atas + AMAN.bawah}:color=red@0.18:t=fill`,
  `drawbox=x=iw-${AMAN.kanan}:y=${AMAN.atas}:w=${AMAN.kanan}:h=ih-${AMAN.atas + AMAN.bawah}:color=red@0.18:t=fill`,
  `drawbox=x=${AMAN.kiri}:y=${AMAN.atas}:w=iw-${AMAN.kiri + AMAN.kanan}:h=ih-${AMAN.atas + AMAN.bawah}:color=red:t=4`,
].join(",");

const waktu = [0];
for (let t = setiap; t < durasi - 0.05; t += setiap) waktu.push(t);
waktu.push(Math.max(0, durasi - 1 / FPS));
for (const t of waktu) {
  const berkas = path.join(folder, `f-${t.toFixed(1).padStart(5, "0")}.png`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(t), "-i", mp4, "-frames:v", "1", "-vf", kotak, berkas]);
}

const potret = readdirSync(folder).filter((f) => f.startsWith("f-")).sort();
const kolom = Math.min(6, potret.length);
const baris = Math.ceil(potret.length / kolom);
// Daftar berkas, bukan pola glob: ffmpeg Windows tidak mendukung -pattern_type glob.
const daftarPotret = path.join(folder, "potret.txt");
writeFileSync(daftarPotret, potret.map((f) => `file '${f}'`).join("\n") + "\n");
execFileSync("ffmpeg", [
  "-v", "error", "-y",
  "-f", "concat", "-safe", "0", "-i", daftarPotret,
  "-vf", `scale=${mendatar ? "480:270" : "270:480"},tile=${kolom}x${baris}:padding=8:color=white`,
  "-frames:v", "1", path.join(folder, "lembar-kontak.png"),
]);

console.log(laporan);
console.log(`${potret.length} potret + lembar kontak -> ${folder}/`);
process.exit(cek.every(([, ok]) => ok) ? 0 : 2);
