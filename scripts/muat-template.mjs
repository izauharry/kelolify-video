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

/** Potongan yang bersambung (episode layar terus) = satu bagian: render tidak memutus kameranya di sana (A21, A24). */
const gabungBersambung = (potongan) =>
  potongan.reduce((h, p) => {
    const q = h[h.length - 1];
    if (q && Math.abs(p.mulai - q.selesai) < 0.05) q.selesai = p.selesai;
    else h.push({ ...p });
    return h;
  }, []);

/** Tiap bagian layar punya kameranya sendiri (`Bergantian.tsx`); episode biasa = satu bagian. */
export const potonganLayar = (rek, bentuk = "tegak") =>
  gabungBersambung(rek.potongan ?? [{ mulai: -Infinity, selesai: Infinity }]).map((p) => ({ ...rek, bentuk, akhir: rek.potongan ? p.selesai : undefined, ketukan: rek.ketukan.filter((k) => k.t >= p.mulai && k.t < p.selesai) }));

/** Bentuk video yang dirender episode ini (`bentuk` di naskah). */
export const bentukEpisode = (nas) => nas.bentuk ?? ["tegak"];
/** Nama komposisi dan akhiran berkas tiap bentuk: tegak tanpa akhiran. */
export const akhiranBentuk = (bentuk) => (bentuk === "mendatar" ? "-mendatar" : "");

/** Tepi atas subtitle (piksel video) pada detik `t`, menurut template. */
export const atasSubtitle = (M, kalimat, t, bentuk) => M.atasSubtitleTeks(kalimat.find((x) => t >= x.mulai && t < x.selesai)?.teks ?? "", bentuk);
