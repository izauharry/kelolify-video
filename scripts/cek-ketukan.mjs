/**
 * QA ketepatan animasi episode tutorial: satu potret per ketukan/sorotan, tepat sebelum ketukan,
 * lalu disusun jadi lembar bernomor. Dilihat sendiri sebelum melapor (skill qa-visual):
 * titik sentuh & kotak stabilo harus tepat di tombolnya, HP tidak keluar bingkai, bar langkah tidak
 * menutupi target.
 *
 *   node scripts/cek-ketukan.mjs 01-order-po-pertama [--mendatar]
 *
 * Hasil: out/qa/<id>-ketukan/lembar-1.png … (12 potret per lembar) + daftar.txt (nomor, menit:detik video, label).
 * Pemilik 18 Des 2026: QA format saja tidak cukup; ketepatan animasi wajib dicek per adegan.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { potretLembar } from "./potret-lembar.mjs";

const id = process.argv[2];
if (!id) {
  console.error("Pakai: node scripts/cek-ketukan.mjs <id episode>");
  process.exit(1);
}
const ep = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
const rekaman = JSON.parse(readFileSync(`public/${ep.rekaman}.json`, "utf8"));
const JUDUL = 3; // TAKARAN.judul (src/video/tutorial/episode.ts)
const akhiran = process.argv.includes("--mendatar") ? "-mendatar" : "";
const folder = `out/qa/${id}${akhiran}-ketukan`;
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });

const potret = rekaman.ketukan
  .filter((k) => k.t >= ep.potong.mulai && k.t < ep.potong.selesai)
  .map((k, i) => {
    const detik = JUDUL + k.t + (k.sorot ? 0.6 : -0.05) - ep.potong.mulai; // sorotan dilihat sesudah kotaknya muncul
    const menit = `${Math.floor(detik / 60)}:${String(Math.floor(detik % 60)).padStart(2, "0")}`;
    return { detik, label: `${i} ${menit} ${k.label}`, baris: `${i}\t${menit}\t${k.sorot ? "sorot" : "ketuk"}\t${k.label}` };
  });
writeFileSync(`${folder}/daftar.txt`, potret.map((p) => p.baris).join("\n") + "\n");
const lembar = await potretLembar({ id: `Tutorial-${id}${akhiran}`, ...(akhiran ? { kolom: 4 } : {}), keluar: `${folder}/lembar.png`, potret, isi: 12 });
console.log(`${potret.length} potret -> ${lembar.length} lembar di ${folder} (daftar.txt untuk menit:detik)`);
