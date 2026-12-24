/**
 * Potret banyak detik satu komposisi menjadi lembar gambar (A03, 24 Des 2026). Bundel dan browser dipakai sekali untuk semua
 * potret, jadi 12 potret selesai ±6 detik (`npx remotion still` satu-satu ±15 detik per potret). Dipakai juga oleh cek-ketukan.mjs.
 *
 *   node scripts/potret-lembar.mjs <IdKomposisi> <keluar.png> <detik|dari:sampai:jumlah>... [--skala 0.31] [--kolom 6] [--geser 3]
 *
 * --geser = detik yang ditambahkan ke tiap angka (tutorial: 3 = lama kartu judul, supaya angkanya sama dengan detik rekaman/narasi).
 * Bundel disimpan di out/.potret dan dibuat ulang bila src/, naskah/tutorial/, atau JSON rekaman berubah. Jangan jalankan dua
 * sekaligus tepat sesudah ada perubahan: keduanya membuat bundel di folder yang sama.
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const berkasDi = (d) =>
  existsSync(d) ? readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)) : [];

async function siapkanBundel() {
  const sumber = [...berkasDi("src"), ...berkasDi("naskah/tutorial"), ...berkasDi("public/rekaman").filter((f) => f.endsWith(".json"))].sort();
  const kunci = createHash("md5").update(sumber.map((f) => `${f} ${statSync(f).mtimeMs} ${statSync(f).size}`).join("\n")).digest("hex");
  const bundel = resolve("out/.potret/bundel");
  const tanda = resolve("out/.potret/kunci");
  if (!existsSync(bundel) || !existsSync(tanda) || readFileSync(tanda, "utf8") !== kunci) {
    rmSync(bundel, { recursive: true, force: true });
    await bundle({ entryPoint: resolve("src/index.ts"), outDir: bundel, symlinkPublicDir: true });
    writeFileSync(tanda, kunci);
  }
  return bundel;
}

/** potret: [{ detik (waktu komposisi), label }]. Lebih dari `isi` potret → beberapa lembar: keluar-1.png, keluar-2.png, … */
export async function potretLembar({ id, keluar, potret, skala = 0.31, kolom = 6, isi = Infinity }) {
  const serveUrl = await siapkanBundel();
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || null;
  const browser = await openBrowser("chrome", { browserExecutable });
  const umum = { serveUrl, inputProps: { pratinjau: true }, puppeteerInstance: browser, browserExecutable, logLevel: "error" };
  const composition = await selectComposition({ ...umum, id });
  const tmp = resolve("out/.potret", String(process.pid));
  mkdirSync(tmp, { recursive: true });
  const berkas = potret.map((_, i) => join(tmp, `${String(i).padStart(4, "0")}.png`));
  let berikut = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (berikut < potret.length) {
        const i = berikut++;
        const frame = Math.max(0, Math.min(composition.durationInFrames - 1, Math.round(potret[i].detik * composition.fps)));
        await renderStill({ ...umum, composition, output: berkas[i], frame, scale: skala, overwrite: true, timeoutInMilliseconds: 60000 });
      }
    }),
  );
  await browser.close({ silent: true });
  const lembar = [];
  for (let i = 0; i < potret.length; i += isi) {
    const nama = potret.length > isi ? keluar.replace(/\.png$/, `-${i / isi + 1}.png`) : keluar;
    execFileSync("python3", ["-c", SUSUN, nama, String(kolom), ...berkas.slice(i, i + isi), ...potret.slice(i, i + isi).map((p) => p.label)]);
    lembar.push(nama);
  }
  rmSync(tmp, { recursive: true, force: true });
  return lembar;
}

const SUSUN = `
import sys
from PIL import Image, ImageDraw, ImageFont
keluar, kolom = sys.argv[1], int(sys.argv[2]); n = (len(sys.argv) - 3) // 2
gambar = [Image.open(f).convert('RGB') for f in sys.argv[3:3 + n]]; label = sys.argv[3 + n:]
w, h = gambar[0].size; K = 26; huruf = ImageFont.load_default(size=20)
o = Image.new('RGB', (min(n, kolom) * (w + 6) - 6, -(-n // kolom) * (h + K + 4)), 'white'); g = ImageDraw.Draw(o)
for i, (im, l) in enumerate(zip(gambar, label)):
    x, y = (i % kolom) * (w + 6), (i // kolom) * (h + K + 4)
    while g.textlength(l, font=huruf) > w - 6: l = l[:-1]
    g.text((x + 4, y + 2), l, fill='black', font=huruf); o.paste(im, (x, y + K))
o.save(keluar)
`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opsi = { skala: "0.31", kolom: "6", geser: "0" };
  const sisa = [];
  for (let a = process.argv.slice(2); a.length; a = a.slice(1)) {
    const nama = a[0].replace(/^--/, "");
    if (a[0].startsWith("--") && nama in opsi) [opsi[nama], a] = [a[1], a.slice(1)];
    else sisa.push(a[0]);
  }
  const [id, keluar, ...waktu] = sisa;
  if (!id || !keluar || !waktu.length) {
    console.error("Pakai: node scripts/potret-lembar.mjs <IdKomposisi> <keluar.png> <detik|dari:sampai:jumlah>...");
    process.exit(1);
  }
  const detik = waktu.flatMap((w) => {
    const [dari, sampai, n] = w.split(":").map(Number);
    return n > 1 ? Array.from({ length: n }, (_, i) => +(dari + ((sampai - dari) * i) / (n - 1)).toFixed(2)) : [dari];
  });
  const potret = detik.map((d) => ({ detik: d + Number(opsi.geser), label: d.toFixed(2) }));
  console.log((await potretLembar({ id, keluar, potret, skala: Number(opsi.skala), kolom: Number(opsi.kolom) })).join("\n"));
}
