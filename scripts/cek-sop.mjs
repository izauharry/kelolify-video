#!/usr/bin/env node
/**
 * Gerbang SOP episode tutorial (pemilik 18 Des 2026: "semua revisi jadi SOP, agent selalu mematuhi SOP").
 * Memeriksa otomatis butir daftar cek skill buat-episode §7b yang bisa dihitung dari data. GAGAL = jangan
 * render dan jangan kirim. Dipanggil render-tutorial.mjs sebelum render; jalankan juga sebelum pratinjau.
 *
 * Pakai: node scripts/cek-sop.mjs <id>
 *
 * Butir yang TIDAK bisa diperiksa mesin (nama "Rima", blur login, kotak klik per frame, nada suara) tetap
 * wajib dicek mata dan dilaporkan per butir ke pemilik.
 */
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const id = process.argv[2];
if (!id) {
  console.error("Pakai: node scripts/cek-sop.mjs <id>");
  process.exit(1);
}
const nas = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
const pRek = `public/rekaman/${id}.json`;
const rek = existsSync(pRek) ? JSON.parse(readFileSync(pRek, "utf8")) : { ketukan: [] };
const durasi = (f) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

let gagal = 0;
let awas = 0;
const GAGAL = (m) => (gagal++, console.log(`GAGAL  ${m}`));
const AWAS = (m) => (awas++, console.log(`AWAS   ${m}`));
const komp = (t) => (3 + t - nas.potong.mulai).toFixed(1); // detik di video jadi (sesudah kartu judul 3 dtk)

// 1. Narasi: wajib ada, suara Laras v4, ejaan bunyi.
const narasi = nas.kalimat.filter((k) => k.narasi);
if (!narasi.length) GAGAL("episode tanpa narasi: tutorial selalu dirender dengan narasi");
const EJAAN_SALAH = [
  [/\bpe o\b|\bpe-o\b/i, 'PO harus "P,O"'],
  [/\bPO\b/, 'PO harus ditulis "P,O" di teks ucapan'],
  [/\bDP\b|\bdepe\b/i, 'DP harus "d.p."'],
  [/\bkeep\b|\bkiip\b/i, 'Keep harus ditulis "kip" di teks ucapan (pemilik 18 Des: "kiip"/"Keep" terdengar salah)'],
  [/\bpcs\b/i, 'pcs harus "pis"'],
];
for (const k of narasi) {
  const p = `public/${k.narasi}`;
  if (!existsSync(p)) GAGAL(`berkas narasi hilang: ${p}`);
  const dari = k.narasiDari ?? "";
  if (!/"model":"eleven_v4"/.test(dari) || !/"suara":"laras"/.test(dari))
    GAGAL(`${komp(k.mulai)} dtk "${k.teks}": narasiDari tidak mencatat Laras + eleven_v4`);
  if (!/^\[(cheerfully|friendly|warmly)\]/.test(dari)) AWAS(`${komp(k.mulai)} dtk "${k.teks}": tanpa tag arahan di awal`);
  const ucapan = dari.replace(/\{.*$/, "");
  for (const [re, pesan] of EJAAN_SALAH) if (re.test(ucapan)) GAGAL(`${komp(k.mulai)} dtk "${k.teks}": ${pesan}`);
}

// 2. Narasi tidak tumpang tindih, muat dalam potongan, dan sela antar narasi rapat/nyambung.
const urut = narasi.map((k) => ({ k, akhir: k.mulai + (existsSync(`public/${k.narasi}`) ? durasi(`public/${k.narasi}`) : 0) }));
urut.sort((a, b) => a.k.mulai - b.k.mulai);
for (let i = 0; i < urut.length; i++) {
  const { k, akhir } = urut[i];
  if (akhir > nas.potong.selesai + 0.05) GAGAL(`"${k.teks}" melewati akhir potongan`);
  if (i === 0) continue;
  const sebelum = urut[i - 1];
  if (k.mulai < sebelum.akhir + 0.05) GAGAL(`${komp(k.mulai)} dtk "${k.teks}" menumpuk narasi sebelumnya (${(sebelum.akhir - k.mulai).toFixed(2)} dtk)`);
  const sela = k.mulai - sebelum.akhir;
  const ketuk = rek.ketukan.filter((t) => t.t > sebelum.akhir - 0.2 && t.t < k.mulai + 0.2).length;
  if (sela > 2.5 && ketuk === 0) GAGAL(`${komp(sebelum.akhir)} dtk: sela ${sela.toFixed(1)} dtk tanpa klik. Isi kalimat penyambung atau potong (hapus-jeda / rapatkan-narasi)`);
  else if (sela > 4) GAGAL(`${komp(sebelum.akhir)} dtk: sela ${sela.toFixed(1)} dtk (${ketuk} klik). Terlalu lama: penyambung atau rapatkan-narasi`);
  else if (sela > 2.5) AWAS(`${komp(sebelum.akhir)} dtk: sela ${sela.toFixed(1)} dtk berisi ${ketuk} klik. Pastikan klik itu sudah dijelaskan kalimat sebelumnya`);
}

// 3. Subtitle: tiap kalimat tampil ≥ 1,5 dtk dan berurutan.
nas.kalimat.forEach((k, i) => {
  if (k.selesai - k.mulai < 1.5) GAGAL(`"${k.teks}" tampil ${(k.selesai - k.mulai).toFixed(2)} dtk < 1,5`);
  const nx = nas.kalimat[i + 1];
  if (nx && k.selesai > nx.mulai + 0.01) GAGAL(`subtitle "${k.teks}" menumpuk kalimat berikutnya`);
});

// 4. Kamera: ketukan pendukung tidak diarahkan kamera (diam) — ketukan tanpa kalimat diberi tahu.
for (const t of rek.ketukan) {
  const dibahas = nas.kalimat.some((k) => t.t >= k.mulai - 1.5 && t.t <= k.selesai + 1.5);
  if (!dibahas) AWAS(`klik "${t.label}" di ${komp(t.t)} dtk tanpa kalimat di dekatnya: perlu dijelaskan atau pakai ketuk {diam:true}`);
}

// 5. Kode: caption tanpa stabilo, musik rata, render satu versi.
const teks = readFileSync("src/komponen/tutorial/TeksTutorial.tsx", "utf8");
const sub = teks.slice(teks.indexOf("export const SubtitleKalimat"));
if (/<Stabilo/.test(sub)) GAGAL("caption memakai sapuan stabilo kuning (dilarang pemilik 18 Des)");
const ep = readFileSync("src/video/tutorial/EpisodeTutorial.tsx", "utf8");
if (!/saatNarasi=\{VOLUME_MUSIK_TUTORIAL\}/.test(ep)) GAGAL("musik latar tidak rata (saatNarasi harus = VOLUME_MUSIK_TUTORIAL)");
if (!/potongLagu=/.test(ep)) GAGAL("musik latar diulang tanpa potongLagu: ada lubang hening di titik ulang");
const render = readFileSync("scripts/render-tutorial.mjs", "utf8");
if (/tanpa-narasi`\]\]/.test(render) || /Tutorial-\$\{ep\.id\}-tanpa-narasi`, `\$\{ep\.id\}-tanpa-narasi`\]/.test(render))
  GAGAL("render-tutorial merender versi tanpa narasi (SOP: satu versi bernarasi)");

console.log(`\nCek SOP ${id}: ${gagal} GAGAL, ${awas} AWAS`);
console.log("Cek mata wajib (laporkan per butir): nama profil Rima, login tanpa blur, kotak/titik klik per frame, nada narasi.");
process.exit(gagal ? 1 : 0);
