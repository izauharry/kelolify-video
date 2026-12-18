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
 * Pakai: node scripts/rapatkan-narasi.mjs <id> [--min=0.8] [--maks=4] [--kering]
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
const MAKS = Number(opsi.maks ?? 6);
if (!id) {
  console.error("Pakai: node scripts/rapatkan-narasi.mjs <id> [--min=0.8] [--maks=4] [--kering]");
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
const LINDUNG_SEBELUM = Number(opsi["lindung-sebelum"] ?? 0.6);
const LINDUNG_SESUDAH = Number(opsi["lindung-sesudah"] ?? 0.3);
// Sorot: yang dilindungi hanya kamera mendekat + 0,9 dtk pertama kotaknya; sisa tahanan (layar diam) ikut
// dipercepat di sela narasi (pemilik 18 Des, pratinjau ep3: "masih ada beberapa jeda"). `lama` ikut dipetakan.
const LINDUNG_SOROT = Number(opsi["lindung-sorot"] ?? 0.9);
const lindung = rek.ketukan
  .map((k) => [k.t - (k.sorot ? 0.9 : LINDUNG_SEBELUM), k.t + (k.sorot ? Math.min(k.lama ?? 2, LINDUNG_SOROT) : LINDUNG_SESUDAH)])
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

rek.ketukan = rek.ketukan.map((k) => ({ ...k, t: geser(k.t), ...(k.sorot ? { lama: +Math.max(0.6, geser(k.t + (k.lama ?? 2)) - geser(k.t)).toFixed(3) } : {}) }));
rek.tanda = (rek.tanda ?? []).map((k) => ({ ...k, t: geser(k.t) }));
rek.langkah = (rek.langkah ?? []).map((l) => ({ ...l, mulai: geser(l.mulai) }));
rek.sambungan = (rek.sambungan ?? []).map(geser);
rek.durasi = durasi(pVid);
writeFileSync(pRek, JSON.stringify(rek, null, 2));

nas.kalimat = nas.kalimat.map((k) => ({ ...k, mulai: geser(k.mulai), selesai: geser(k.selesai) }));
// Sela yang masih > --tarik (sela berisi klik tidak bisa dipercepat): kalimat berikutnya (beserta potongan
// subtitlenya yang tanpa MP3) dimajukan sampai selanya --tarik dtk. Narasi jadi mendahului kliknya ±1 dtk,
// wajar untuk "Klik …" (pemilik 18 Des: "masih ada beberapa jeda"; cek-sop: sela > 2,0 = GAGAL).
const TARIK = Number(opsi.tarik ?? 1.4);
// Kalimat boleh mulai paling awal sekian dtk sebelum klik terakhir di selanya. Pratinjau 2 ep3: "Selesai!"
// terdengar 1 dtk sebelum klik Salin resi (pemilik tidak boleh mendengar hasil sebelum kliknya) → 0,3.
const KLIK_MENDAHULUI = Number(opsi["klik-mendahului"] ?? 0.3);
// Kalimat perintah ("Klik …", "Buka …") wajar terdengar sebelum kliknya: boleh mendahului 1 dtk.
const PERINTAH = /\b(Klik|Buka|Centang|Salin|Pilih|Isi|Tulis|Ketik)\b/;
{
  const ks = nas.kalimat;
  let akhirSebelum = null;
  for (let i = 0; i < ks.length; i++) {
    if (!ks[i].narasi) continue;
    const ujung = ks.findIndex((k, j) => j > i && k.narasi);
    const grup = ks.slice(i, ujung === -1 ? ks.length : ujung);
    if (akhirSebelum !== null) {
      const sela = ks[i].mulai - akhirSebelum;
      // Kalimat sesudah klik biasanya membahas HASIL klik itu: jangan dimajukan melewati klik terakhir di selanya.
      const klikTerakhir = Math.max(-Infinity, ...rek.ketukan.filter((t) => !t.sorot && t.t > akhirSebelum && t.t < ks[i].mulai).map((t) => t.t));
      // Sorot di sela = info yang dibahas kalimat ini: kalimat tidak boleh mulai sebelum sorotnya (pratinjau 2 ep3:
      // "Paketmu ada di kolom Dikemas" terdengar saat daftar belum tampil).
      const sorotTerakhir = Math.max(-Infinity, ...rek.ketukan.filter((t) => t.sorot && t.t > akhirSebelum && t.t <= ks[i].mulai + 0.01).map((t) => t.t));
      const mulaiBaru = Math.max(akhirSebelum + TARIK, klikTerakhir - (ks[i].bolehMendahului ?? (PERINTAH.test(ks[i].teks) ? 1.0 : KLIK_MENDAHULUI)), sorotTerakhir - 0.05);
      if (sela > 1.9 && ks[i].mulai - mulaiBaru > 0.05) {
        const maju = +(ks[i].mulai - mulaiBaru).toFixed(3);
        for (const k of grup) { k.mulai = +(k.mulai - maju).toFixed(3); k.selesai = +(k.selesai - maju).toFixed(3); }
        // Subtitle sebelumnya tidak boleh menumpuk.
        for (let j = i - 1; j >= 0 && ks[j].selesai > ks[i].mulai; j--) ks[j].selesai = ks[i].mulai;
        console.log(`tarik ${maju.toFixed(2)} dtk: ${ks[i].teks.slice(0, 40)}`);
      }
    }
    akhirSebelum = ks[i].mulai + durasi(`public/${ks[i].narasi}`);
  }
}
nas.potong = { mulai: geser(nas.potong.mulai), selesai: Math.min(geser(nas.potong.selesai), +rek.durasi.toFixed(2)) };
if (Array.isArray(nas.langkah))
  nas.langkah = nas.langkah.map((l) => (typeof l === "object" && "mulai" in l ? { ...l, mulai: geser(l.mulai) } : l));
writeFileSync(pNas, JSON.stringify(nas, null, 2) + "\n");
console.log(`selesai: durasi rekaman baru ${rek.durasi.toFixed(2)} dtk`);
