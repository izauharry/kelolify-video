/**
 * Render satu episode tutorial per potongan, lalu disambung (A03, 24 Des 2026): episode 8 menit tidak perlu dirender ulang
 * seluruhnya bila yang berubah hanya satu adegan, dan render yang terputus bisa dilanjutkan.
 *
 *   node scripts/render-potongan.mjs <id> --pratinjau              # semua potongan yang belum ada → out/pratinjau/<id>-pratinjau.mp4
 *   node scripts/render-potongan.mjs <id> --pratinjau --daftar     # hanya cetak nomor, waktu, bingkai awal, dan isi tiap potongan
 *   node scripts/render-potongan.mjs <id> --pratinjau --ulang 3,14 # render ulang potongan itu dan satu sesudahnya (atau: --ulang layar | analogi | semua)
 *   … --cache-video 300                                            # batas memori bingkai rekaman (MB); bawaannya dipilih dari sisa memori
 *   … --mendatar                                                    # versi 16:9 (episode dengan "bentuk": ["mendatar", …]); suaranya dipakai bersama
 *   … --serentak 3                                                 # jumlah tab render; bawaannya dipilih dari sisa memori, paling banyak 8 di PC
 *
 * Potongan = bagian analogi/layar (episode bergantian) atau satu langkah (episode biasa). Gambarnya dirender tanpa suara, suaranya
 * sekali untuk seluruh episode, jadi tidak ada bunyi patah di sambungan. Tanpa --pratinjau = ukuran penuh dengan motion blur.
 * Gerbang SOP tetap: jalankan cek-sop.mjs dulu (render penuh menolak kalau GAGAL).
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, linkSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { akhiranBentuk, bentukEpisode } from "./muat-template.mjs";
import { pastikanLolos } from "./lolos-sop.mjs";
import { setelanMesin } from "./setelan-mesin.mjs";

const [id, ...arg] = process.argv.slice(2);
const ada = (n) => arg.includes(`--${n}`);
const isi = (n) => (ada(n) ? arg[arg.indexOf(`--${n}`) + 1] : undefined);
if (!id) {
  console.error("Pakai: node scripts/render-potongan.mjs <id episode> [--pratinjau] [--daftar] [--ulang 3,14|layar|analogi|semua] [--serentak 3] [--cache-video 300]");
  process.exit(1);
}
const FPS = 60, JUDUL = 3; // TAKARAN.judul (src/video/tutorial/episode.ts)
const pratinjau = ada("pratinjau");
const ep = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
const akhiran = akhiranBentuk(ada("mendatar") ? "mendatar" : "tegak");
if (akhiran && !bentukEpisode(ep).includes("mendatar")) { console.error(`${id} tidak punya versi mendatar ("bentuk" di naskahnya)`); process.exit(1); }
// Sama dengan remotion.config.ts, yang tidak dibaca saat merender lewat Node: di PC Windows pemilik GPU lewat ANGLE.
const windows = process.platform === "win32";
const chromiumOptions = windows ? { gl: "angle" } : {};
// Tanpa opsi, keduanya dipilih dari memori yang tersisa saat ini (setelan-mesin.mjs).
const mesin = setelanMesin();
const serentak = Number(isi("serentak") ?? mesin.serentak);
const cacheVideo = Number(isi("cache-video") ?? mesin.cacheVideo); // MB; 0 = bawaan Remotion (sebagian dari RAM)
const kerja = resolve(`out/.render/${id}${akhiran}-${pratinjau ? "pratinjau" : "penuh"}`);
const keluar = resolve(pratinjau ? `out/pratinjau/${id}${akhiran}-pratinjau.mp4` : `out/${ep.seri === "admin" ? "tutorial-admin" : ep.seri === "affiliate" ? "affiliate" : "tutorial"}/${id}/${id}${akhiran}.mp4`);

/** Awal tiap potongan (detik rekaman). Bagian layar melebar 0,6 dtk supaya geseran masuk dan keluarnya ikut potongan layar. */
function awalPotongan() {
  const bergantian = ep.kalimat.some((k) => k.tampilan === "analogi");
  if (!bergantian) return ep.langkah.map((l) => ({ t: l.mulai, jenis: "layar", nama: l.judul }));
  const hasil = [];
  for (const k of ep.kalimat) {
    const jenis = k.tampilan ?? "layar", prev = hasil.at(-1);
    if (prev?.jenis === jenis && prev.nama === (k.adegan ?? "")) continue;
    hasil.push({ t: k.mulai + (jenis === "layar" ? -0.6 : prev?.jenis === "layar" ? 0.6 : 0), jenis, nama: k.adegan ?? "" });
  }
  return hasil;
}
/** Di Windows berkas yang baru ditulis bisa terkunci sebentar (antivirus): coba lagi, jangan sampai render panjang berhenti di tengah. */
const pindah = async (asal, tujuan) => {
  for (let i = 0; ; i++) {
    try { return renameSync(asal, tujuan); } catch (e) {
      if (i >= 40 || !["EPERM", "EBUSY", "EACCES"].includes(e.code)) throw e;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
};
const tautkan = (asal, tujuan) => { try { linkSync(asal, tujuan); } catch { copyFileSync(asal, tujuan); } };
const salin = (asal, tujuan, lewati) => {
  mkdirSync(tujuan, { recursive: true });
  for (const f of readdirSync(asal, { withFileTypes: true })) {
    if (f.isDirectory()) salin(`${asal}/${f.name}`, `${tujuan}/${f.name}`, lewati);
    else if (!lewati(`${asal}/${f.name}`)) tautkan(`${asal}/${f.name}`, `${tujuan}/${f.name}`);
  }
};
/**
 * Pratinjau berukuran separuh, jadi rekaman layarnya juga cukup separuh ukuran (bagian layar ±1,4× lebih cepat). Penanda warnanya
 * disamakan dengan aslinya supaya merah toko tidak bergeser. Isi public ditautkan (hard link), karena server bundel menolak symlink.
 */
const publikRingan = () => {
  const asal = `public/${ep.rekaman}.mp4`, { size, mtimeMs } = statSync(asal);
  const ringan = resolve(`out/.render/${id}-rekaman-${size}-${Math.round(mtimeMs)}.mp4`);
  if (!existsSync(ringan)) {
    const warna = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=color_space", "-of", "csv=p=0", asal]).toString().trim();
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", asal, "-an", "-vf", "scale=trunc(iw/4)*2:trunc(ih/4)*2:flags=area", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-g", "60", "-pix_fmt", "yuv420p", ...(warna && warna !== "unknown" ? ["-colorspace", warna] : []), `${ringan}.tmp.mp4`], { stdio: "inherit" });
    renameSync(`${ringan}.tmp.mp4`, ringan);
  }
  const dir = resolve("out/.render/publik");
  rmSync(dir, { recursive: true, force: true });
  salin("public", dir, (f) => /\/rekaman\/.*\.mp4$/.test(f));
  mkdirSync(dirname(`${dir}/${ep.rekaman}`), { recursive: true });
  tautkan(ringan, `${dir}/${ep.rekaman}.mp4`);
  return dir;
};
/**
 * Suara dirender ulang hanya bila yang menentukannya berubah: mp3 dan waktu narasi, waktu klik, waktu langkah, musik, atau kode yang
 * memasangnya. Pratinjau dan render penuh memakai suara yang sama (A03: hemat 5,5 menit tiap revisi gambar).
 */
const teks = (f) => readFileSync(f, "utf8").replaceAll("\r\n", "\n"); // git di Windows menulis CRLF: kuncinya harus sama di cloud dan di PC
const kunciSuara = () => {
  const rek = JSON.parse(readFileSync(`public/${ep.rekaman}.json`, "utf8")), sidik = createHash("sha1");
  const narasi = ep.kalimat.filter((k) => k.narasi);
  sidik.update(JSON.stringify([ep.potong, ep.musik ?? null, ep.langkah.map((l) => l.mulai), narasi.map((k) => [k.mulai, k.selesai]), rek.ketukan.filter((k) => !k.sorot).map((k) => k.t)]));
  // Dari berkas besar hanya bagian musiknya, supaya perubahan kamera atau kartu judul tidak ikut merender ulang suara.
  const bagian = (f, nama) => { const isi = teks(f), i = isi.indexOf(`export const ${nama}`); if (i < 0) throw new Error(`${nama} tidak ada di ${f}`); return isi.slice(i, isi.indexOf("\n};\n", i)); };
  sidik.update(bagian("src/komponen/tutorial/AdeganTutorial.tsx", "MusikLatar")).update(bagian("src/komponen/tutorial/rekaman.ts", "volumeMusik"));
  const kode = ["src/video/tutorial/EpisodeTutorial.tsx", "src/video/tutorial/episode.ts"];
  const bunyi = [...narasi.map((k) => `public/${k.narasi}`), "public/sfx/ketuk.wav", "public/sfx/langkah.wav", ...readdirSync("public/musik").filter((f) => /\.(mp3|wav|m4a|ogg)$/.test(f)).sort().map((f) => `public/musik/${f}`)];
  for (const f of kode) sidik.update(teks(f));
  for (const f of bunyi) sidik.update(readFileSync(f));
  return sidik.digest("hex").slice(0, 12);
};
const serveUrl = resolve("out/.render/bundel");
const siapkan = async () => {
  rmSync(serveUrl, { recursive: true, force: true, maxRetries: 20, retryDelay: 500 });
  mkdirSync(resolve("out/.render"), { recursive: true });
  await bundle({ entryPoint: resolve("src/index.ts"), outDir: serveUrl, symlinkPublicDir: true, ...(pratinjau ? { publicDir: publikRingan() } : {}) });
};
const awal = awalPotongan();
const potongan = awal.map((p, i) => ({
  ...p,
  no: i + 1,
  dari: i ? Math.round((JUDUL + p.t - ep.potong.mulai) * FPS) : 0,
  sampai: awal[i + 1] ? Math.round((JUDUL + awal[i + 1].t - ep.potong.mulai) * FPS) - 1 : null,
  berkas: `${kerja}/${String(i + 1).padStart(2, "0")}.mp4`,
}));
const menit = (f) => `${Math.floor(f / FPS / 60)}:${((f / FPS) % 60).toFixed(1).padStart(4, "0")}`;
if (ada("daftar")) {
  for (const p of potongan) console.log(`${String(p.no).padStart(2)}  ${menit(p.dari)}  ${String(p.dari).padStart(5)}  ${p.jenis.padEnd(8)} ${p.nama}${existsSync(p.berkas) ? "  (sudah ada)" : ""}`);
  process.exit(0);
}
if (!pratinjau) pastikanLolos(id);

mkdirSync(kerja, { recursive: true });
mkdirSync(resolve(keluar, ".."), { recursive: true });
const ulang = isi("ulang");
// Awal potongan masih memutar layar terakhir potongan sebelumnya ±0,5 dtk, jadi potongan sesudahnya ikut dirender ulang
// (A08, A21: nomor yang sudah disamarkan muncul lagi sekejap di awal potongan yang tidak dirender ulang).
const nomorUlang = new Set((ulang ?? "").split(",").filter((n) => /^\d+$/.test(n)).flatMap((n) => [Number(n), Number(n) + 1]));
const kena = (p) => !existsSync(p.berkas) || ulang === "semua" || ulang === p.jenis || nomorUlang.has(p.no);
const hanya = isi("hanya"); // render sebagian dulu tanpa menyambung (mis. --hanya analogi)
const antre = potongan.filter((p) => kena(p) && (!hanya || hanya === p.jenis || hanya.split(",").includes(String(p.no))));

const t0 = Date.now();
const log = (s) => console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s ${s}`);
await siapkan();
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || null;
const browser = await openBrowser("chrome", { browserExecutable, chromiumOptions });
const inputProps = pratinjau ? { pratinjau: true } : {};
const umum = { serveUrl, inputProps, puppeteerInstance: browser, browserExecutable, chromiumOptions, logLevel: "error", overwrite: true, timeoutInMilliseconds: 120000,
  ...(cacheVideo ? { offthreadVideoCacheSizeInBytes: cacheVideo * 1024 * 1024 } : {}) };
const composition = await selectComposition({ ...umum, id: `Tutorial-${id}${akhiran}` });
const gambar = { codec: "h264", pixelFormat: "yuv420p", colorSpace: "bt709", imageFormat: "jpeg", jpegQuality: 92, crf: pratinjau ? 23 : 18, scale: pratinjau ? 0.5 : 1, muted: true };
log(`${antre.length} dari ${potongan.length} potongan, ${serentak} tab, cache ${cacheVideo || "bawaan"} MB${mesin.sisa === null ? "" : `, sisa memori ${mesin.sisa.toFixed(1)} GB`}`);
for (const p of antre) {
  const sampai = p.sampai ?? composition.durationInFrames - 1;
  const mulai = Date.now();
  await renderMedia({ ...umum, ...gambar, composition, frameRange: [p.dari, sampai], concurrency: serentak, outputLocation: `${p.berkas}.tmp.mp4` });
  await pindah(`${p.berkas}.tmp.mp4`, p.berkas);
  const lama = (Date.now() - mulai) / 1000;
  log(`${p.no}/${potongan.length} ${p.jenis} ${p.nama}: ${sampai - p.dari + 1} bingkai, ${lama.toFixed(0)} dtk (${((sampai - p.dari + 1) / lama).toFixed(0)} per dtk)`);
}
if (potongan.every((p) => existsSync(p.berkas)) && !hanya) {
  // Suara yang sudah lolos di cloud boleh dibawa ke PC sebagai .flac (tanpa susut), jadi bunyinya persis sama dengan pratinjau.
  const dasar = resolve(`out/.render/${id}-suara-${kunciSuara()}`), suara = existsSync(`${dasar}.flac`) ? `${dasar}.flac` : `${dasar}.wav`;
  if (existsSync(suara)) log(`suara memakai yang sudah ada: ${suara}`);
  else {
    for (const f of readdirSync(dirname(suara))) if (f.startsWith(`${id}-suara-`)) { rmSync(`${dirname(suara)}/${f}`); log(`${f} bukan suara untuk isi yang sekarang: dibuang, suaranya dirender ulang`); }
    await renderMedia({ ...umum, composition, codec: "wav", outputLocation: `${suara}.tmp.wav` });
    await pindah(`${suara}.tmp.wav`, suara);
    log("suara selesai");
  }
  writeFileSync(`${kerja}/daftar.txt`, potongan.map((p) => `file '${p.berkas.replaceAll("\\", "/")}'`).join("\n") + "\n");
  const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" });
  ff("-f", "concat", "-safe", "0", "-i", `${kerja}/daftar.txt`, "-i", suara, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", keluar);
  const bingkai = Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", keluar]).toString());
  if (bingkai !== composition.durationInFrames) { console.error(`GAGAL: ${bingkai} bingkai, seharusnya ${composition.durationInFrames}`); process.exitCode = 2; }
  log(`${keluar} (${bingkai} bingkai)`);
}
await browser.close({ silent: true });
// Render penuh: lengkapi dengan bahan QA, sampul, dan caption, sama seperti render-tutorial.mjs.
if (!pratinjau && !hanya && !process.exitCode) execFileSync(process.execPath, ["scripts/render-tutorial.mjs", id, "--tanpa-video"], { stdio: "inherit" });
