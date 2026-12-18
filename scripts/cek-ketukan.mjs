/**
 * QA ketepatan animasi episode tutorial: satu potret per ketukan/sorotan, tepat sebelum ketukan,
 * lalu dijadikan satu lembar kontak bernomor. Dilihat sendiri sebelum melapor (skill qa-visual):
 * titik sentuh & kotak stabilo harus tepat di tombolnya, HP tidak keluar bingkai, bar langkah tidak
 * menutupi target.
 *
 *   node scripts/cek-ketukan.mjs 01-order-po-pertama
 *
 * Hasil: out/qa/<id>-ketukan/k00.png … + lembar-ketukan.png + daftar.txt (nomor, detik video, label).
 * Pemilik 18 Des 2026: QA format saja tidak cukup; ketepatan animasi wajib dicek per adegan.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const id = process.argv[2];
if (!id) {
  console.error("Pakai: node scripts/cek-ketukan.mjs <id episode>");
  process.exit(1);
}
const ep = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
const rekaman = JSON.parse(readFileSync(`public/${ep.rekaman}.json`, "utf8"));
const FPS = 60;
const JUDUL = 3; // TAKARAN.judul (src/video/tutorial/episode.ts)
const folder = `out/qa/${id}-ketukan`;
mkdirSync(folder, { recursive: true });

const daftar = rekaman.ketukan.filter((k) => k.t >= ep.potong.mulai && k.t < ep.potong.selesai);
const baris = [];
daftar.forEach((k, i) => {
  const detikVideo = JUDUL + (k.t - 0.05 - ep.potong.mulai);
  const nama = `${folder}/k${String(i).padStart(2, "0")}.png`;
  // Windows: "npx" tak bisa lewat execFileSync (npx.cmd) — panggil CLI Remotion lewat Node yang berjalan.
  execFileSync(process.execPath, ["node_modules/@remotion/cli/remotion-cli.js", "still", `Tutorial-${id}`, nama, `--frame=${Math.round(detikVideo * FPS)}`, "--scale=0.3", "--log=error"]);
  const mm = Math.floor(detikVideo / 60);
  const ss = String(Math.floor(detikVideo % 60)).padStart(2, "0");
  baris.push(`${i}\t${mm}:${ss}\t${k.sorot ? "sorot" : "ketuk"}\t${k.label}`);
  process.stdout.write(".");
});
writeFileSync(`${folder}/daftar.txt`, baris.join("\n") + "\n");
const kolom = 9;
const barisLembar = Math.ceil(daftar.length / kolom);
execFileSync("ffmpeg", [
  "-v", "error", "-y", "-framerate", "1", "-i", `${folder}/k%02d.png`,
  "-vf", `drawtext=text='%{frame_num}':start_number=0:x=12:y=12:fontsize=36:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=${kolom}x${barisLembar}:padding=4:color=white`,
  "-frames:v", "1", `${folder}/lembar-ketukan.png`,
]);
console.log(`\n${daftar.length} potret -> ${folder}/lembar-ketukan.png (daftar.txt untuk menit:detik)`);
