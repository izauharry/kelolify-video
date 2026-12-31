/**
 * Cek naskah episode tutorial sebelum narasi/render (murah: tanpa render, tanpa kuota).
 *
 *   node scripts/cek-naskah.mjs naskah/tutorial/00-contoh.json [--rekaman]
 *
 * Memeriksa takaran waktu tetap, kamus istilah, sorotan, dan bentuk kalimat. `--rekaman` juga
 * mencocokkan dengan public/<rekaman>.json (waktu ketukan & durasi). Exit 2 bila ada GAGAL.
 */
import { existsSync, readFileSync } from "node:fs";

const TAMPIL_MIN = 1.5; // detik, = PRESET_GERAK.tampilMin
const KATA_MAKS = 12; // satu kalimat subtitle (dua baris ≤ 8 kata)
const BACA_KARAKTER_PER_DETIK = 15;

const [berkas, ...opsi] = process.argv.slice(2);
if (!berkas) {
  console.error("Pakai: node scripts/cek-naskah.mjs naskah/tutorial/<id>.json [--rekaman]");
  process.exit(1);
}
const ep = JSON.parse(readFileSync(berkas, "utf8"));
const kamus = JSON.parse(readFileSync("naskah/tutorial/kamus-istilah.json", "utf8"));
const admin = ep.seri === "admin" || ep.seri === "affiliate"; // serial admin dan program affiliate: sapaan Anda + istilah layar admin
const kamusAdmin = admin ? JSON.parse(readFileSync("naskah/tutorial/kamus-istilah-admin.json", "utf8")).layar : [];
const istilah = [...kamus.layar, ...kamusAdmin].map((x) => x.istilah).concat(kamus.kosakata).map((s) => s.toLowerCase());
const hasil = [];
const gagal = (t) => hasil.push(`GAGAL  ${t}`);
const peringatan = (t) => hasil.push(`AWAS   ${t}`);

if (ep.status !== "disetujui") peringatan(`status "${ep.status}": narasi ElevenLabs belum boleh dibuat (tunggu persetujuan pemilik)`);
const { mulai: pm, selesai: ps } = ep.potong;
let akhirSebelum = -Infinity;
ep.kalimat.forEach((k, i) => {
  const n = `kalimat ${i + 1} "${k.teks}"`;
  const lama = k.selesai - k.mulai;
  if (lama < TAMPIL_MIN) gagal(`${n}: tampil ${lama.toFixed(2)} dtk < ${TAMPIL_MIN} dtk`);
  if (lama < k.teks.length / BACA_KARAKTER_PER_DETIK) peringatan(`${n}: ${k.teks.length} huruf dalam ${lama.toFixed(1)} dtk, terlalu cepat dibaca`);
  if (k.mulai < akhirSebelum - 1e-6) gagal(`${n}: bertumpuk dengan kalimat sebelumnya`);
  if (k.mulai < pm || k.selesai > ps + 1e-6) gagal(`${n}: di luar potongan rekaman ${pm}–${ps}`);
  akhirSebelum = k.selesai;
  const kata = k.teks.trim().split(/\s+/).length;
  if (kata > KATA_MAKS) gagal(`${n}: ${kata} kata > ${KATA_MAKS}`);
  if (k.sorot && !k.teks.includes(k.sorot)) gagal(`${n}: sorot "${k.sorot}" tidak ada di teks`);
  if (k.sorot && !istilah.includes(k.sorot.toLowerCase())) peringatan(`${n}: sorot "${k.sorot}" belum ada di kamus istilah`);
  for (const h of kamus.hindari) if (!(h.kata === "nota" && k.tampilan === "analogi") && new RegExp(`\\b${h.kata}\\b`, "i").test(k.teks)) gagal(`${n}: "${h.kata}" → pakai "${h.ganti}"`);
  if (!admin && /\b(Anda)\b/.test(k.teks)) gagal(`${n}: sapaan pembeli = "kamu", bukan "Anda"`);
  if (admin && /\b(kamu\w*|\w+mu)\b/i.test(k.teks.replace(/\b(kemu|temu|ketemu|ilmu|semu|tamu|jamu)\b/gi, ""))) gagal(`${n}: sapaan admin = "Anda", bukan "kamu"`);
  if (/[A-Z]{4,}/.test(k.teks.replace(/\b(PO|DP)\b/g, ""))) peringatan(`${n}: ada HURUF KAPITAL untuk penekanan`);
  if (k.narasi && !existsSync(`public/${k.narasi}`)) gagal(`${n}: berkas narasi public/${k.narasi} tidak ada`);
});
for (const l of ep.langkah) {
  if (!istilah.some((s) => l.judul.toLowerCase().includes(s)) && l.nomor > 1) peringatan(`langkah ${l.nomor} "${l.judul}": tak memuat istilah kamus (cek nama tombol)`);
}

if (opsi.includes("--rekaman")) {
  const p = `public/${ep.rekaman}.json`;
  if (!existsSync(p)) gagal(`${p} belum ada: jalankan skrip rekam dulu`);
  else {
    const r = JSON.parse(readFileSync(p, "utf8"));
    if (ps > r.durasi + 1e-6) gagal(`potong.selesai ${ps} > durasi rekaman ${r.durasi.toFixed(2)}`);
    for (const kt of r.ketukan.filter((x) => x.t >= pm && x.t < ps)) {
      const dinarasikan = ep.kalimat.find((k) => kt.t >= k.mulai - 1.5 && kt.t <= k.selesai);
      if (!dinarasikan) peringatan(`ketukan "${kt.label}" (${kt.t.toFixed(1)} dtk) tanpa kalimat yang menjelaskannya`);
    }
  }
}

console.log(`Cek naskah ${berkas}: ${ep.kalimat.length} kalimat`);
console.log(hasil.length ? hasil.join("\n") : "LOLOS  semua pemeriksaan");
process.exit(hasil.some((h) => h.startsWith("GAGAL")) ? 2 : 0);
