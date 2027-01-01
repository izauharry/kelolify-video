/**
 * Render semua (atau satu) episode tutorial sekaligus, lengkap dengan hasil ekspornya.
 *
 *   node scripts/render-tutorial.mjs            # semua episode berstatus "disetujui"
 *   node scripts/render-tutorial.mjs 00-contoh  # satu episode, apa pun statusnya
 *   node scripts/render-tutorial.mjs 00-contoh --tanpa-video   # videonya sudah ada (render-potongan.mjs): hanya QA, sampul, dan caption
 *
 * Per episode, di out/tutorial/<id>/:
 *   <id>.mp4               SATU versi saja, selalu dengan narasi (pemilik 18 Des 2026: jangan render
 *                          dua versi; versi tanpa narasi tidak dirender)
 *   <id>-mendatar.mp4      hanya bila naskahnya "bentuk": ["mendatar", "tegak"] (A06), berikut sampulnya
 *   <id>-sampul.png        sampul 1080 × 1920
 *   <id>-caption.txt       teks unggahan WhatsApp/Instagram
 *   qa/                    bahan qa-visual (laporan + lembar kontak)
 * Serial ADMIN (id `A01-…`): keluar di out/tutorial-admin/<id>/ (pemilik 24 Des 2026: folder sendiri).
 * Container cloud: set REMOTION_BROWSER_EXECUTABLE (lihat skill qa-visual).
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { akhiranBentuk, bentukEpisode } from "./muat-template.mjs";
import { pastikanLolos } from "./lolos-sop.mjs";

const pilih = process.argv[2];
const tanpaVideo = process.argv.includes("--tanpa-video");
const semua = readdirSync("naskah/tutorial")
  .filter((f) => /^[AF]?\d{2}-.+\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(`naskah/tutorial/${f}`, "utf8")));
const daftar = pilih ? semua.filter((e) => e.id === pilih) : semua.filter((e) => e.status === "disetujui");
if (!daftar.length) {
  console.error(pilih ? `Episode ${pilih} tidak ada.` : "Belum ada episode berstatus disetujui.");
  process.exit(1);
}

// Windows tidak bisa menjalankan "npx" lewat execFileSync (npx = npx.cmd): panggil Node yang sedang
// berjalan, dan CLI Remotion langsung dari node_modules.
const jalankan = (perintah, args) =>
  perintah === "npx" && args[0] === "remotion"
    ? execFileSync(process.execPath, ["node_modules/@remotion/cli/remotion-cli.js", ...args.slice(1)], { stdio: "inherit" })
    : execFileSync(perintah === "node" ? process.execPath : perintah, args, { stdio: "inherit" });
const captionUnggahan = (ep) =>
  [
    ep.judul.charAt(0).toUpperCase() + ep.judul.slice(1),
    "",
    ep.caption.pembuka,
    ...ep.ringkasan.map((l, i) => `${i + 1}. ${l}`),
    "",
    ep.seri === "admin" ? "Halaman admin ini bagian dari Kelolify (kelolify.com)." : ep.seri === "affiliate" ? "Besar fee dan aturannya bisa berubah. Cek di kelolify.com/affiliate." : "Toko online ini dibuat dengan Kelolify (kelolify.com).",
    "",
    ep.caption.tagar.join(" "),
  ].join("\n");

for (const ep of daftar) {
  const folder = `out/${ep.seri === "admin" ? "tutorial-admin" : ep.seri === "affiliate" ? "affiliate" : "tutorial"}/${ep.id}`;
  mkdirSync(folder, { recursive: true });
  if (!tanpaVideo) {
    jalankan("node", ["scripts/cek-naskah.mjs", `naskah/tutorial/${ep.id}.json`, "--rekaman"]);
    // Gerbang SOP (pemilik 18 Des 2026): GAGAL = berhenti, jangan render.
    pastikanLolos(ep.id);
  }
  const adaNarasi = ep.kalimat.some((k) => k.narasi);
  if (!adaNarasi) {
    console.error(`${ep.id}: narasi belum ada. Tutorial selalu dirender DENGAN narasi (pemilik 18 Des 2026); buat narasi + ACC dulu.`);
    process.exit(1);
  }
  // Satu versi per bentuk (A06: mendatar dan tegak); dengan --tanpa-video hanya yang MP4-nya sudah ada.
  const versi = bentukEpisode(ep).map((b) => [`Tutorial-${ep.id}${akhiranBentuk(b)}`, `${ep.id}${akhiranBentuk(b)}`]).filter(([, nama]) => !tanpaVideo || existsSync(`${folder}/${nama}.mp4`));
  for (const [komposisi, nama] of versi) {
    if (!tanpaVideo) jalankan("npx", ["remotion", "render", komposisi, `${folder}/${nama}.mp4`, "--log=error"]);
    jalankan("node", ["scripts/qa-visual.mjs", `${folder}/${nama}.mp4`, "--jenis=tutorial", "--setiap=6"]);
    rmSync(`${folder}/qa-${nama}`, { recursive: true, force: true });
    // Windows kadang menolak memindah folder yang baru ditulis (EPERM, ep13): salin saja.
    cpSync(`out/qa/${nama}`, `${folder}/qa-${nama}`, { recursive: true });
  }
  for (const a of bentukEpisode(ep).map(akhiranBentuk)) jalankan("npx", ["remotion", "still", `Sampul-${ep.id}${a}`, `${folder}/${ep.id}${a}-sampul.png`, "--log=error"]);
  writeFileSync(`${folder}/${ep.id}-caption.txt`, captionUnggahan(ep) + "\n");
  console.log(`Episode ${ep.id} selesai -> ${folder}/`);
}
