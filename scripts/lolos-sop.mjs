/**
 * Tanda "cek-sop 0 GAGAL" untuk isi yang persis sama (A03, 24 Des 2026). Cek di cloud lebih lengkap (ada tesseract), sedangkan ffmpeg di PC
 * mengukur hening lebih panjang dan bisa menolak suara yang sudah lolos. cek-sop.mjs menulis tanda ini sesudah lolos lengkap; render penuh
 * di mesin lain memakainya. Kuncinya isi naskah, rekaman, suara, dan semua kode: satu huruf berubah = cek-sop dijalankan lagi.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

export const tandaLolos = (id) => {
  const nas = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8")), sidik = createHash("sha1");
  // Daftarnya dari git, supaya berkas sisa di salah satu mesin tidak ikut; isinya dari folder kerja, jadi ubahan yang belum di-commit terhitung.
  const kode = execFileSync("git", ["ls-files", "-z", "src", "scripts", "naskah/tutorial"], { encoding: "utf8" }).split("\0")
    .filter((f) => f && existsSync(f) && (!/^naskah\/tutorial\/A?\d{2}-/.test(f) || f === `naskah/tutorial/${id}.json`));
  const media = [`public/${nas.rekaman}.json`, `public/${nas.rekaman}.mp4`, ...nas.kalimat.filter((k) => k.narasi).map((k) => `public/${k.narasi}`)];
  // Git di Windows menulis CRLF: samakan dulu, supaya kuncinya sama di cloud dan di PC.
  for (const f of kode.sort()) sidik.update(`\n${f}\n`).update(readFileSync(f, "utf8").replaceAll("\r\n", "\n"));
  for (const f of media) sidik.update(`\n${f}\n`).update(existsSync(f) ? readFileSync(f) : "hilang");
  return `out/.cek/lolos-${id}-${sidik.digest("hex").slice(0, 16)}.txt`;
};

/** Gerbang sebelum render penuh: GAGAL = perintahnya berhenti di sini. */
export const pastikanLolos = (id) => {
  const tanda = tandaLolos(id);
  if (existsSync(tanda)) console.log(`cek-sop tidak diulang, isi yang persis sama sudah lolos: ${readFileSync(tanda, "utf8").trim()}`);
  else execFileSync(process.execPath, ["scripts/cek-sop.mjs", id], { stdio: "inherit" });
};
