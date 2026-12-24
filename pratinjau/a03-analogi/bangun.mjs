/**
 * Halaman contoh gerak analogi A03, untuk didiskusikan dengan pemilik sebelum naskah dan suara dibuat.
 * Bukan video: geraknya dijalankan langsung dari kode adegan yang sama dengan videonya.
 *
 *   node pratinjau/a03-analogi/bangun.mjs <folder-keluaran>
 *
 * Hasil: index.html, app.js (kode adegan + font + logo tertanam), poster.webp (frame 0, tampil selagi app.js dimuat).
 * `esbuild` dan `@remotion/player` ikut terpasang bersama `@remotion/cli`. Font dan logo diperkecil dengan Python:
 * `pip install fonttools brotli pillow`.
 */
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const SINI = dirname(fileURLToPath(import.meta.url));
const AKAR = resolve(SINI, "../..");
const KELUAR = resolve(process.argv[2] ?? join(AKAR, "out/pratinjau-a03"));
const SEMENTARA = join(KELUAR, ".aset");

const FONT = ["Archivo-latin-standard-variable.woff2", "Inter-variable.ttf", "PlusJakartaSans-variable.ttf"];
const HURUF = "U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2022,U+2026,U+2039,U+203A,U+2192";

await mkdir(SEMENTARA, { recursive: true });

/** staticFile("…") di kode → berkas yang ditanam ke app.js. */
const aset = { "brand/lambang-k-putih.png": join(SEMENTARA, "lambang.png") };
for (const f of FONT) {
  const tujuan = join(SEMENTARA, f.replace(/\.\w+$/, ".woff2"));
  execFileSync("python3", ["-m", "fontTools.subset", join(AKAR, "public/font", f), `--unicodes=${HURUF}`, "--flavor=woff2", "--layout-features+=tnum", `--output-file=${tujuan}`]);
  aset[`font/${f}`] = tujuan;
}
execFileSync("python3", ["-c", "import sys;from PIL import Image;g=Image.open(sys.argv[1]).convert('RGBA');g.thumbnail((160,160),Image.LANCZOS);g.save(sys.argv[2],optimize=True)", join(AKAR, "public/brand/lambang-k-putih.png"), aset["brand/lambang-k-putih.png"]]);

const tanamAset = {
  name: "tanam-aset",
  setup(b) {
    b.onLoad({ filter: /src[\\/](brand[\\/]font\.ts|komponen[\\/]Ikon\.tsx)$/ }, async ({ path }) => {
      const impor = [];
      const isi = (await readFile(path, "utf8"))
        .replace(/staticFile\("([^"]+)"\)/g, (_, berkas) => {
          if (!aset[berkas]) throw new Error(`Aset ${berkas} (${path}) belum didaftarkan di bangun.mjs`);
          impor.push(`import aset${impor.length} from ${JSON.stringify(aset[berkas])};`);
          return `aset${impor.length - 1}`;
        })
        .replaceAll('format: "truetype"', 'format: "woff2"');
      return { contents: `${impor.join("\n")}\n${isi}`, loader: path.endsWith("x") ? "tsx" : "ts", resolveDir: dirname(path) };
    });
  },
};

await build({
  entryPoints: [join(SINI, "pemutar.tsx")],
  outfile: join(KELUAR, "app.js"),
  bundle: true,
  minify: true,
  format: "iife",
  target: ["chrome100", "safari16"],
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  alias: { "@remotion/fonts": join(SINI, "font.ts") },
  loader: { ".woff2": "dataurl", ".png": "dataurl" },
  plugins: [tanamAset],
  logLevel: "warning",
});

// Daftar adegan di halaman ditulis tangan: pastikan id dan judulnya sama dengan kode adegannya.
const html = await readFile(join(SINI, "index.html"), "utf8");
const daftar = await readFile(join(AKAR, "src/video/tutorial/analogi/daftar.ts"), "utf8");
const kode = [...daftar.matchAll(/\bid: "([^"]+)",\s*(?:judul: "([^"]+)",)?/g)].map(([, id, judul]) => `${id}|${judul ?? "Pembuka"}`);
const layar = [...html.matchAll(/<li data-id="([^"]+)">\s*<button[^>]*><b>\d+<\/b><span>([^<]+)<\/span>/g)].map(([, id, judul]) => `${id}|${judul}`);
if (kode.join() !== layar.join()) throw new Error(`Daftar adegan beda.\nkode : ${kode.join(", ")}\nlayar: ${layar.join(", ")}`);

await writeFile(join(KELUAR, "index.html"), html);
await copyFile(join(SINI, "poster.webp"), join(KELUAR, "poster.webp"));
await rm(SEMENTARA, { recursive: true });
for (const f of ["index.html", "app.js", "poster.webp"]) console.log(f.padEnd(12), Math.round((await stat(join(KELUAR, f))).size / 1024), "KB");
