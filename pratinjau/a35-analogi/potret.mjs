// node pratinjau/a35-analogi/potret.mjs <folder halaman> <keluar.png> [id adegan…]  → lembar potret tiap ±1 dtk
import { createRequire } from "node:module";
const { chromium } = createRequire("/opt/node-tools/node_modules/")("playwright");
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
const [, , dir, keluar, ...pilih] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 1 });
const galat = []; p.on("pageerror", (e) => galat.push(String(e)));
await p.goto(`file://${dir}/index.html`); await p.waitForSelector("[data-siap]"); await p.waitForTimeout(800);
await p.addStyleTag({ content: ".kendali{display:none!important}.layar{width:432px!important}" });
const { mulai, id } = await p.evaluate(() => ({ mulai: window.MULAI, id: [...document.querySelectorAll("li[data-id]")].map((l) => l.dataset.id) }));
const akhir = [...mulai.slice(1), await p.evaluate(() => (Number(document.querySelector("#waktu").max) + 1) / 60)];
mkdirSync("/tmp/ptr", { recursive: true });
for (let i = 0; i < id.length; i++) {
  if (pilih.length && !pilih.includes(id[i].slice(6))) continue;
  const f = [];
  const n = Math.min(12, Math.ceil((akhir[i] - mulai[i]) / 1.1));
  for (let k = 0; k < n; k++) {
    const d = ((k + 0.8) * (akhir[i] - mulai[i])) / n;
    await p.evaluate((x) => window.geser(x), mulai[i] + d); await p.waitForTimeout(130);
    const nama = `/tmp/ptr/${i}-${k}.png`; await p.locator(".layar").screenshot({ path: nama }); f.push(nama);
  }
  execFileSync("montage", [...f, "-tile", "6x", "-geometry", "330x+4+4", keluar.replace(".png", `-${id[i].slice(6)}.png`)]);
}
console.log(galat.join("\n") || "tanpa galat"); await b.close();
