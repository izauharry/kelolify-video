/** Fungsi murni template tutorial (kamera, kotak sorot) untuk skrip Node: memakai kode yang dirender, bukan tiruannya. */
import { build } from "esbuild";
import { mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const muatTemplate = async () => {
  mkdirSync("out/.cek", { recursive: true });
  const berkas = resolve(`out/.cek/template-${process.pid}.mjs`);
  await build({
    stdin: { contents: 'export * from "./src/komponen/tutorial/rekaman"; export * from "./src/komponen/tutorial/LayarRekaman";', resolveDir: process.cwd(), loader: "ts" },
    bundle: true, outfile: berkas, format: "esm", platform: "node", jsx: "automatic", logLevel: "error",
    banner: { js: 'import { createRequire as buatRequire } from "node:module"; const require = buatRequire(import.meta.url);' },
    plugins: [{ name: "tanpa-font", setup(b) { // pemuat font hanya jalan di browser
      b.onResolve({ filter: /^@remotion\/fonts$/ }, (a) => ({ path: a.path, namespace: "kosong" }));
      b.onLoad({ filter: /.*/, namespace: "kosong" }, () => ({ contents: "export const loadFont = () => Promise.resolve();" }));
    } }],
  });
  try { return await import(pathToFileURL(berkas).href); } finally { rmSync(berkas, { force: true }); }
};

/** Tiap potongan layar punya kameranya sendiri (`Bergantian.tsx`); episode biasa = satu potongan. */
export const potonganLayar = (rek) =>
  (rek.potongan ?? [{ mulai: -Infinity, selesai: Infinity }]).map((p) => ({ ...rek, akhir: rek.potongan ? p.selesai : undefined, ketukan: rek.ketukan.filter((k) => k.t >= p.mulai && k.t < p.selesai) }));

/** Tepi atas subtitle (piksel video): kalimat tiga baris mulai lebih tinggi. Bar langkah berakhir di 345. */
export const BAR_LANGKAH = 345;
export const atasSubtitle = (kalimat, t) => {
  const teks = kalimat.find((x) => t >= x.mulai && t < x.selesai)?.teks ?? "";
  return teks.length > 62 ? 1264 : teks ? 1290 : 1920;
};
