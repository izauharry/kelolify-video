/**
 * Majukan klik yang terlambat dari narasinya (pemilik 22 Des 2026, ep4 1:13: "animasinya terlambat").
 * Layar diam SEBELUM klik dipotong `bingkai` bingkai, lalu bingkai diam yang sama banyak disisipkan
 * SESUDAH hasil klik tampil. Durasi total, narasi, dan subtitle tidak berubah; ketukan di antaranya maju.
 *
 *   node scripts/geser-klik.mjs <masuk.mp4> <masuk.json> <geser.json> <keluar.mp4> <keluar.json>
 *
 * geser.json: [{ "potong": detik, "bingkai": n, "sisip": detik }] — detik rekaman masuk, urut, tidak
 * bertumpuk. Rentang potong..potong+n dan titik sisip harus layar diam (skrip GAGAL bila tidak).
 * Jalankan selalu dari rekaman SEBELUM digeser: hasilnya tidak boleh digeser ulang dengan daftar yang sama.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const [mp4, json, daftar, mp4Keluar, jsonKeluar] = process.argv.slice(2);
const FPS = 30;
const geser = JSON.parse(readFileSync(daftar, "utf8"));
const rek = JSON.parse(readFileSync(json, "utf8"));
const f = (d) => Math.round(d * FPS);
const LB = 98, TB = 212;
const abu = (n) => execFileSync("ffmpeg", ["-v", "error", "-ss", String(n / FPS), "-i", mp4, "-frames:v", "1", "-vf", `scale=${LB}:${TB},format=gray`, "-f", "rawvideo", "-"]);
const beda = (a, b) => { const p = abu(a), q = abu(b); let s = 0; for (let i = 0; i < p.length; i++) s += Math.abs(p[i] - q[i]); return s / p.length; };

const bagian = []; // [awal, akhir, tahan]
let kursor = 0;
for (const g of geser) {
  const a = f(g.potong), b = a + g.bingkai, s = f(g.sisip);
  if (a < kursor || s <= b) throw new Error(`rentang bertumpuk di ${g.potong}`);
  const d1 = beda(a, b), d2 = beda(s - 3, s + 3);
  if (d1 > 0.6 || d2 > 0.6) throw new Error(`layar tidak diam: potong ${g.potong} (${d1.toFixed(2)}), sisip ${g.sisip} (${d2.toFixed(2)})`);
  bagian.push([kursor, a, 0], [b, s, g.bingkai]);
  kursor = s;
}
bagian.push([kursor, null, 0]);
const isi = bagian.filter(([a, b]) => b === null || b > a);
const rantai = isi.map(([a, b, n], i) => `[p${i}]trim=start_frame=${a}${b === null ? "" : `:end_frame=${b}`},setpts=PTS-STARTPTS${n ? `,tpad=stop_mode=clone:stop=${n}` : ""}[s${i}]`);
const filter = `[0:v]split=${isi.length}${isi.map((_, i) => `[p${i}]`).join("")};${rantai.join(";")};${isi.map((_, i) => `[s${i}]`).join("")}concat=n=${isi.length}:v=1,fps=${FPS},format=yuv420p[o]`;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", mp4, "-filter_complex", filter, "-map", "[o]", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-r", String(FPS), mp4Keluar]);
const hitung = (v) => Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", v]).toString());
if (hitung(mp4) !== hitung(mp4Keluar)) throw new Error(`jumlah bingkai berubah: ${hitung(mp4)} -> ${hitung(mp4Keluar)}`);

for (const k of rek.ketukan) {
  const g = geser.find((g) => k.t >= g.potong + g.bingkai / FPS && k.t < g.sisip);
  if (!g) continue;
  const lama = k.t;
  k.t = Number((k.t - g.bingkai / FPS).toFixed(3));
  console.log(`${k.label}: ${lama} -> ${k.t}`);
}
writeFileSync(jsonKeluar, JSON.stringify(rek, null, 2) + "\n");
