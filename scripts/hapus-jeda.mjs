#!/usr/bin/env node
/**
 * Hapus jeda diam di rekaman tutorial (masukan pemilik 18 Des 2026: "ada beberapa jeda, hapus jedanya").
 *
 * Jeda = rentang tanpa narasi DAN tanpa ketukan/sorot (termasuk 0,9 dtk kamera mendekat sebelum ketukan).
 * Jeda lebih panjang dari --min dipendekkan jadi --sisa detik (sebagian disisakan sesudah kejadian sebelumnya,
 * sebagian sebelum kejadian berikutnya). Video dipotong dengan ffmpeg, lalu SEMUA waktu digeser:
 * public/rekaman/<id>.json (ketukan, tanda, langkah, sambungan, durasi) dan naskah/tutorial/<id>.json
 * (kalimat mulai/selesai, potong).
 *
 * Pakai: node scripts/hapus-jeda.mjs <id> [--min=1.0] [--sisa=0.8] [--kering]
 *   --kering  hanya mencetak rentang yang akan dipotong.
 * Cadangan berkas lama: public/rekaman/<id>.sebelum-hapus-jeda.{mp4,json} dan naskah ...json.bak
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
const MIN = Number(opsi.min ?? 1.0);
const SISA = Number(opsi.sisa ?? 0.8);
const SESUDAH = SISA * 0.45; // sisa diam sesudah kejadian sebelumnya
if (!id) {
  console.error("Pakai: node scripts/hapus-jeda.mjs <id> [--min=1.0] [--sisa=0.8] [--kering]");
  process.exit(1);
}

const pRek = `public/rekaman/${id}.json`;
const pVid = `public/rekaman/${id}.mp4`;
const pNas = `naskah/tutorial/${id}.json`;
const rek = JSON.parse(readFileSync(pRek, "utf8"));
const nas = JSON.parse(readFileSync(pNas, "utf8"));
const durasi = (f) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

// Kejadian [mulai, selesai] dalam waktu rekaman.
const kejadian = [];
for (const k of nas.kalimat) if (k.narasi) kejadian.push([k.mulai, k.mulai + durasi(`public/${k.narasi}`)]);
for (const k of rek.ketukan) kejadian.push([k.t - 0.9, k.t + (k.sorot ? (k.lama ?? 2) : 0.6)]);
kejadian.sort((a, b) => a[0] - b[0]);

const buang = [];
let akhir = nas.potong.mulai;
for (const [m, s] of kejadian) {
  if (m - akhir > MIN) buang.push([+(akhir + SESUDAH).toFixed(3), +(m - (SISA - SESUDAH)).toFixed(3)]);
  akhir = Math.max(akhir, s);
}
const total = buang.reduce((a, [m, s]) => a + s - m, 0);
for (const [m, s] of buang) console.log(`buang ${m.toFixed(2)} → ${s.toFixed(2)}  (${(s - m).toFixed(2)} dtk)`);
console.log(`total dibuang ${total.toFixed(2)} dtk dari ${rek.durasi.toFixed(2)} dtk`);
if (opsi.kering || !buang.length) process.exit(0);

// Peta waktu lama → baru. Waktu di dalam rentang buang jatuh ke awal rentang.
const geser = (t) => {
  let kurang = 0;
  for (const [m, s] of buang) {
    if (t >= s) kurang += s - m;
    else if (t > m) kurang += t - m;
  }
  return +(t - kurang).toFixed(3);
};

// Potong video: simpan bagian di luar rentang buang.
const simpan = [];
let a = 0;
for (const [m, s] of buang) {
  simpan.push([a, m]);
  a = s;
}
simpan.push([a, rek.durasi + 1]);
// Satu masukan per potongan (-ss/-to): trim bercabang dari satu masukan menyangga seluruh video di memori
// dan dibunuh OOM pada rekaman ±5 menit (episode 3, 18 Des 2026).
const masukan = simpan.flatMap(([m, s]) => ["-ss", String(m), "-to", String(s), "-i", pVid]);
const filter =
  simpan.map(([m, s], i) => `[${i}:v]setpts=PTS-STARTPTS[v${i}]`).join(";") +
  ";" +
  simpan.map((_, i) => `[v${i}]`).join("") +
  `concat=n=${simpan.length}:v=1:a=0,fps=30[v]`;
copyFileSync(pVid, `public/rekaman/${id}.sebelum-hapus-jeda.mp4`);
copyFileSync(pRek, `public/rekaman/${id}.sebelum-hapus-jeda.json`);
copyFileSync(pNas, `${pNas}.bak`);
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
