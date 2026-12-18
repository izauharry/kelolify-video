#!/usr/bin/env node
/**
 * Rapatkan jeda antar narasi dengan MEMPERCEPAT rekaman di sela narasi (masukan pemilik 18 Des 2026:
 * "jeda antar narasi terlalu panjang"). Berbeda dengan hapus-jeda.mjs (memotong bagian diam), skrip ini
 * mempercepat sela yang berisi ketukan supaya ketukannya tetap terlihat.
 *
 * Sela = dari akhir suara narasi ke awal narasi berikutnya. Sela lebih panjang dari target dipercepat:
 *   bagian sela di luar jendela ketukan (0,95 dtk sebelum s.d. 0,45 dtk sesudah; sorot: selama ditahan)
 *   dipercepat ×--maks. Jendela ketukan tetap kecepatan asli supaya animasi klik pas dengan layar.
 * Video dipercepat per sela (ffmpeg setpts), lalu SEMUA waktu dipetakan ulang (rekaman + naskah).
 *
 * Pakai: node scripts/rapatkan-narasi.mjs <id> [--min=0.8] [--maks=2.5] [--kering]
 * Cadangan: public/rekaman/<id>.sebelum-rapat.{mp4,json} dan naskah/tutorial/<id>.sebelum-rapat.json
 */
import { readFileSync, writeFileSync, copyFileSync, renameSync } from "node:fs";
import { execFileSync } from "node:child_process";

const id = process.argv[2];
const opsi = Object.fromEntries(
  process.argv.slice(3).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);
const MIN = Number(opsi.min ?? 0.8);
const MAKS = Number(opsi.maks ?? 2.5);
if (!id) {
  console.error("Pakai: node scripts/rapatkan-narasi.mjs <id> [--min=0.8] [--maks=2.5] [--kering]");
  process.exit(1);
}

const pRek = `public/rekaman/${id}.json`;
const pVid = `public/rekaman/${id}.mp4`;
const pNas = `naskah/tutorial/${id}.json`;
const rek = JSON.parse(readFileSync(pRek, "utf8"));
const nas = JSON.parse(readFileSync(pNas, "utf8"));
const durasi = (f) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

const narasi = nas.kalimat
  .filter((k) => k.narasi)
  .map((k) => [k.mulai, k.mulai + durasi(`public/${k.narasi}`)])
  .sort((a, b) => a[0] - b[0]);

// Rentang dipercepat: [mulai, selesai, faktor]. Jendela tiap ketukan [t-LINDUNG_SEBELUM, t+LINDUNG_SESUDAH]
// TIDAK dipercepat: koordinat tombol hanya benar di sekitar saat ketukan; kalau sela sebelum ketukan ikut
// dipercepat, kotak sorot dan titik sentuh muncul saat halaman masih bergulir (pemilik 18 Des: "animasi
// klik berantakan").
const LINDUNG_SEBELUM = Number(opsi["lindung-sebelum"] ?? 0.95);
const LINDUNG_SESUDAH = Number(opsi["lindung-sesudah"] ?? 0.45);
const lindung = rek.ketukan
  .map((k) => [k.t - (k.sorot ? 1.25 : LINDUNG_SEBELUM), k.t + (k.sorot ? (k.lama ?? 2) : LINDUNG_SESUDAH)])
  .sort((a, b) => a[0] - b[0]);
const cepat = [];
for (let i = 1; i < narasi.length; i++) {
  const m0 = narasi[i - 1][1] + 0.15;
  const s0 = narasi[i][0] - 0.1;
  if (s0 - m0 <= MIN + 0.2) continue;
  // Bagian sela di luar jendela lindung.
  let potong = [[m0, s0]];
  for (const [lm, ls] of lindung)
    potong = potong.flatMap(([m, s]) => (ls <= m || lm >= s ? [[m, s]] : [[m, lm], [ls, s]].filter(([x, y]) => y - x > 0.05)));
  for (const [m, s] of potong) if (s - m > 0.4) cepat.push([+m.toFixed(3), +s.toFixed(3), MAKS]);
}
let hemat = 0;
for (const [m, s, f] of cepat) {
  hemat += (s - m) * (1 - 1 / f);
  console.log(`percepat ${m.toFixed(2)} → ${s.toFixed(2)}  ×${f.toFixed(2)}  (${(s - m).toFixed(2)} → ${((s - m) / f).toFixed(2)} dtk)`);
}
console.log(`total hemat ${hemat.toFixed(2)} dtk dari ${rek.durasi.toFixed(2)} dtk`);
if (opsi.kering || !cepat.length) process.exit(0);

// Peta waktu lama → baru.
const geser = (t) => {
  let kurang = 0;
  for (const [m, s, f] of cepat) {
    if (t >= s) kurang += (s - m) * (1 - 1 / f);
    else if (t > m) kurang += (t - m) * (1 - 1 / f);
  }
  return +(t - kurang).toFixed(3);
};

const bagian = [];
let a = 0;
for (const [m, s, f] of cepat) {
  bagian.push([a, m, 1]);
  bagian.push([m, s, f]);
  a = s;
}
bagian.push([a, rek.durasi + 1, 1]);
// Satu masukan per potongan (-ss/-to): trim bercabang dari satu masukan menyangga seluruh video di memori
// dan dibunuh OOM pada rekaman ±5 menit (episode 3, 18 Des 2026).
const masukan = bagian.flatMap(([m, s]) => ["-ss", String(m), "-to", String(s), "-i", pVid]);
const filter =
  bagian.map(([m, s, f], i) => `[${i}:v]setpts=(PTS-STARTPTS)/${f}[v${i}]`).join(";") +
  ";" +
  bagian.map((_, i) => `[v${i}]`).join("") +
  `concat=n=${bagian.length}:v=1:a=0,fps=30[v]`;
copyFileSync(pVid, `public/rekaman/${id}.sebelum-rapat.mp4`);
copyFileSync(pRek, `public/rekaman/${id}.sebelum-rapat.json`);
copyFileSync(pNas, `naskah/tutorial/${id}.sebelum-rapat.json`);
const tmp = `public/rekaman/${id}.tmp.mp4`;
execFileSync("ffmpeg", ["-v", "error", "-y", ...masukan, "-filter_complex", filter, "-map", "[v]", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", tmp], { stdio: "inherit" });
renameSync(tmp, pVid);

rek.ketukan = rek.ketukan.map((k) => ({ ...k, t: geser(k.t) }));
rek.tanda = (rek.tanda ?? []).map((k) => ({ ...k, t: geser(k.t) }));
rek.langkah = (rek.langkah ?? []).map((l) => ({ ...l, mulai: geser(l.mulai) }));
rek.sambungan = (rek.sambungan ?? []).map(geser);
rek.durasi = durasi(pVid);
writeFileSync(pRek, JSON.stringify(rek, null, 2));

nas.kalimat = nas.kalimat.map((k) => ({ ...k, mulai: geser(k.mulai), selesai: geser(k.selesai) }));
nas.potong = { mulai: geser(nas.potong.mulai), selesai: Math.min(geser(nas.potong.selesai), +rek.durasi.toFixed(2)) };
if (Array.isArray(nas.langkah))
  nas.langkah = nas.langkah.map((l) => (typeof l === "object" && "mulai" in l ? { ...l, mulai: geser(l.mulai) } : l));
writeFileSync(pNas, JSON.stringify(nas, null, 2) + "\n");
console.log(`selesai: durasi rekaman baru ${rek.durasi.toFixed(2)} dtk`);
