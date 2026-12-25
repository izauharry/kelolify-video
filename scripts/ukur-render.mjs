/**
 * Ukur kecepatan render di mesin ini untuk beberapa setelan, supaya --serentak dan --cache-video dipilih dari angka, bukan tebakan
 * (RAM PC pemilik naik ke 32 GB, 25 Des 2026). Jangan dijalankan selagi ada render lain: angkanya jadi salah dan render itu melambat.
 *
 *   node scripts/ukur-render.mjs <Komposisi> --dari 9000 --bingkai 480 --setelan 4/600,6/3000,8/3000,8/3000/4,2x4/3000
 *
 * Satu setelan = tab/cacheMB[/thread video[/preset x264]]; "2x4" = dua render berjajar, masing-masing 4 tab (cache per render).
 * Hasil: tabel di layar + out/ukur-render.json. Gambarnya ukuran penuh dan dibuang sesudah diukur.
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import { exec } from "node:child_process";
import { mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { cpus, freemem } from "node:os";
import { resolve } from "node:path";

const [id, ...arg] = process.argv.slice(2);
const isi = (n, bawaan) => (arg.includes(`--${n}`) ? arg[arg.indexOf(`--${n}`) + 1] : bawaan);
if (!id || id.startsWith("--")) { console.error("Pakai: node scripts/ukur-render.mjs <Komposisi> [--dari 9000] [--bingkai 480] [--setelan 4/600,8/3000]"); process.exit(1); }
const dari = Number(isi("dari", 0)), bingkai = Number(isi("bingkai", 480));
const setelan = isi("setelan", "4/600,4/3000,6/3000,8/3000,10/3000,8/3000/4,2x4/3000").split(",").map((s) => {
  const [tab, cache, thread, preset] = s.split("/");
  const [jajar, serentak] = tab.includes("x") ? tab.split("x").map(Number) : [1, Number(tab)];
  return { nama: s, jajar, serentak, cache: Number(cache), thread: Number(thread || 2), preset: preset || null };
});
const windows = process.platform === "win32", GB = 1024 ** 3;
const chromiumOptions = windows ? { gl: "angle" } : {}, browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || null;
const dir = resolve("out/.ukur"), serveUrl = `${dir}/bundel`;
rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 500 });
mkdirSync(dir, { recursive: true });
await bundle({ entryPoint: resolve("src/index.ts"), outDir: serveUrl, symlinkPublicDir: true });

const waktuCpu = () => cpus().reduce((a, c) => { const j = Object.values(c.times).reduce((x, y) => x + y, 0); return [a[0] + j - c.times.idle, a[1] + j]; }, [0, 0]);
/** Sisa commit Windows (yang membuat render gagal 0xC000012D), bukan sekadar RAM bebas. */
const sisaCommit = () => new Promise((ok) => (windows
  ? exec('powershell -NoProfile -Command "(Get-CimInstance Win32_OperatingSystem).FreeVirtualMemory"', { windowsHide: true }, (e, o) => ok(e ? null : (Number(o) * 1024) / GB))
  : ok(null)));

const hasil = [];
async function ukur(s, catat = true) {
  const browser = await openBrowser("chrome", { browserExecutable, chromiumOptions });
  const umum = { serveUrl, puppeteerInstance: browser, browserExecutable, chromiumOptions, logLevel: "error", overwrite: true, timeoutInMilliseconds: 120000 };
  let ramMin = freemem() / GB, commitMin = null, jalan = true;
  const jam = setInterval(() => { ramMin = Math.min(ramMin, freemem() / GB); }, 500);
  const pantau = (async () => { while (jalan) { const c = await sisaCommit(); if (c !== null) commitMin = Math.min(commitMin ?? c, c); await new Promise((r) => setTimeout(r, 2000)); } })();
  let galat = null, detik = 0, cpu = 0, ukuran = 0;
  try {
    const composition = await selectComposition({ ...umum, id });
    const [a0, b0] = waktuCpu(), t0 = Date.now(), per = Math.floor(bingkai / s.jajar);
    // allSettled: render pasangannya harus benar-benar berhenti sebelum browser ditutup.
    const keluar = await Promise.allSettled(Array.from({ length: s.jajar }, async (_, i) => {
      const f = `${dir}/uji-${i}.mp4`;
      await renderMedia({ ...umum, composition, codec: "h264", pixelFormat: "yuv420p", colorSpace: "bt709", imageFormat: "jpeg", jpegQuality: 92, crf: 18, muted: true,
        ...(s.preset ? { x264Preset: s.preset } : {}), offthreadVideoCacheSizeInBytes: s.cache * 1024 * 1024, offthreadVideoThreads: s.thread,
        frameRange: [dari + i * per, dari + (i + 1) * per - 1], concurrency: s.serentak, outputLocation: f });
      ukuran += statSync(f).size / 1024 / 1024;
    }));
    detik = (Date.now() - t0) / 1000;
    const [a1, b1] = waktuCpu();
    cpu = (a1 - a0) / (b1 - b0);
    const gagal = keluar.find((k) => k.status === "rejected");
    if (gagal) throw gagal.reason;
  } catch (e) { galat = String(e?.message ?? e).slice(0, 200); }
  jalan = false; clearInterval(jam); await pantau;
  await browser.close({ silent: true });
  if (!catat) return;
  const h = { setelan: s.nama, perDetik: galat ? 0 : +((Math.floor(bingkai / s.jajar) * s.jajar) / detik).toFixed(1), detik: +detik.toFixed(1), cpuPersen: Math.round(cpu * 100), ramBebasMinGB: +ramMin.toFixed(1), commitSisaMinGB: commitMin === null ? null : +commitMin.toFixed(1), ukuranMB: +ukuran.toFixed(1), galat };
  hasil.push(h);
  console.log(JSON.stringify(h));
  writeFileSync("out/ukur-render.json", JSON.stringify({ komposisi: id, dari, bingkai, hasil }, null, 1));
}
await ukur(setelan[0], false); // pemanasan: berkas rekaman masuk cache Windows dulu, supaya setelan pertama tidak dirugikan
for (const s of setelan) await ukur(s);
console.table([...hasil].sort((a, b) => b.perDetik - a.perDetik));
rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 500 });
