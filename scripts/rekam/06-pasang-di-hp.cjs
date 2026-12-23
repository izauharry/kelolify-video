/**
 * Episode 6 "Install aplikasi toko di HP": layar = potret toko contoh asli (06-potret-toko.cjs) di dalam mockup Chrome,
 * Safari, dan layar utama (06-mockup.html/js). Tidak login dan tidak mengubah data toko.
 * Jadwal klik dihitung dari waktu kata narasi (06-waktu-kata.json), jadi hapus-jeda/rapatkan-narasi/geser-klik tidak perlu.
 *
 * Pakai: node scripts/rekam/06-potret-toko.cjs                    (sekali)
 *        node scripts/rekam/06-pasang-di-hp.cjs --jadwal          (tulis waktu ke naskah + ketukan JSON, ±5 dtk)
 *        node scripts/rekam/06-pasang-di-hp.cjs --potret 5,12.4   (lihat bingkai tertentu)
 *        node scripts/rekam/06-pasang-di-hp.cjs                   (rekam penuh)
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const AKAR = path.join(__dirname, '../..');
const ID = '06-pasang-di-hp', FPS = 60;
const fNas = path.join(AKAR, `naskah/tutorial/${ID}.json`);
const REK = path.join(AKAR, `public/rekaman/${ID}`);
const WK = require('./06-waktu-kata.json');
const b2 = (v) => Math.round(v * 100) / 100;

// --- Jadwal kalimat: durasi suara + sela (detik) sebelum tiap kalimat ---
const SELA = { 3: 0.55, 4: 0.35, 6: 0.55, 7: 0.75, 8: 0.35, 9: 0.75, 11: 0.55, 12: 0.6, 13: 0.45, 14: 0.75, 15: 0.7, 17: 0.55, 18: 0.95, 19: 0.75, 20: 0.75, 21: 0.45, 22: 0.75, 23: 1.0, 24: 0.45 };
const K = {}; // K[n] = { m: mulai, a: akhir }
let jam = 0.3;
for (const w of WK) { if (w.n > 1) jam += SELA[w.n] ?? 0.4; K[w.n] = { m: b2(jam), a: b2(jam + w.durasi) }; jam += w.durasi; }
/** Detik rekaman saat kata ke-i (atau yang berawalan `awal`) kalimat n selesai/mulai diucapkan. */
const kata = (n, awal, sisi = 'end', ke = 0) => { const c = WK[n - 1].kata.filter((k) => k.text.toLowerCase().startsWith(awal.toLowerCase()))[ke]; if (!c) throw new Error(`kata ${awal} tidak ada di kalimat ${n}`); return b2(K[n].m + c[sisi]); };
const DUR = b2(K[24].a + 0.5);

const k = {
  pasang: K[5].a - 0.1, instal1: K[6].a - 0.05, bukaA: kata(8, 'aplikasinya') - 0.15,
  titikA: kata(10, 'tiga') + 0.35, menuInstal: K[11].a - 0.15, menuTambah: kata(12, 'utama') + 0.15, instal2: K[13].a - 0.05,
  titikB: kata(16, 'tiga') + 0.4, bagiB: K[17].a - 0.05, bagiL: kata(18, 'Bagikan') + 0.2, tlu: K[19].a + 0.05, tambah: K[21].a - 0.05, bukaB: K[22].a + 0.1,
};
const e = {
  ketikA: K[3].m + 0.35, halA: kata(3, 'link', 'start'), popup: kata(4, 'muncul', 'start'), dlg1: k.pasang + 0.12, tutupPopup: k.pasang + 0.2, tutupDlg1: k.instal1 + 0.12,
  menuA: k.titikA + 0.1, ganti: K[12].m, dlg2: k.menuTambah + 0.12, tutupDlg2: k.instal2 + 0.12,
  splA: k.bukaA + 0.85, gulirA: k.bukaA + 1.35, ketikB: K[15].m + 0.75, halB: kata(15, 'tokonya', 'start'),
  menuB: k.titikB + 0.1, bagi1: k.bagiB + 0.1, tutupBagi1: K[18].m - 0.1, bagi2: k.bagiL + 0.1, gulirBagi: K[19].m + 0.15, tutupBagi2: k.tlu + 0.25, tmb: k.tlu + 0.15, tutupTmb: k.tambah + 0.15,
  splB: k.bukaB + 0.8, selesaiMasuk: K[24].m - 0.1, gulirB: K[24].m + 0.4,
};
const h1 = K[2].m - 0.1, h2 = k.instal1 + 0.25, h3 = k.instal2 + 0.25, h4 = k.tambah + 0.3;
e.munculA = [{ adegan: h1, t: kata(2, 'aplikasinya', 'start') }, { adegan: h2, t: h2 + 0.4 }, { adegan: h3, t: h3 + 0.4 }];
e.munculB = [{ adegan: h4, t: h4 + 0.4 }];
const adegan = [
  { id: 'chat', t: 0 }, { id: 'homeA', t: h1 }, { id: 'chrome', t: K[3].m - 0.15 }, { id: 'homeA', t: h2 }, { id: 'appA', t: k.bukaA + 0.08, cara: 'buka' },
  { id: 'chrome', t: K[9].m - 0.2 }, { id: 'homeA', t: h3 }, { id: 'saf', t: K[15].m - 0.2 }, { id: 'lama', t: K[18].m + 0.1 }, { id: 'homeB', t: h4 }, { id: 'appB', t: k.bukaB + 0.08, cara: 'buka' },
];
const sorot = (t, sampai, sel, label) => ({ t, sorot: true, lama: b2(sampai - t), sel, label });
const ketukan = [
  sorot(e.munculA[0].t + 1.05, K[2].a, '#homeA .toko', 'Aplikasi Contoh di layar utama'),
  sorot(e.popup + 1.1, K[4].a, '#ppA', 'Popup install'),
  { t: k.pasang, sel: '#pasang', label: 'Pasang sekarang' }, { t: k.instal1, sel: '#instal', label: 'Instal' },
  sorot(e.munculA[1].t + 1.1, K[7].a, '#homeA .toko', 'Aplikasi Contoh di layar utama'),
  { t: k.bukaA, sel: '#homeA .toko', label: 'Contoh (buka aplikasinya)' },
  { t: k.titikA, sel: '#titikA', label: 'Titik tiga' }, { t: k.menuInstal, sel: '#mi1', label: 'Instal dan buat pintasan' },
  { t: k.menuTambah, sel: '#mi2', label: 'Tambahkan ke layar utama' }, { t: k.instal2, sel: '#instal', label: 'Instal' },
  sorot(e.munculA[2].t + 1.1, K[14].a, '#homeA .toko', 'Aplikasi Contoh di layar utama'),
  { t: k.titikB, sel: '#titikB', label: 'Titik tiga' }, { t: k.bagiB, sel: '#bagiB', label: 'Bagikan' }, { t: k.bagiL, sel: '#bagiL', label: 'Bagikan' },
  { t: k.tlu, sel: '#tlu', label: 'Tambah ke Layar Utama' }, sorot(K[20].m + 0.75, K[20].a, '#appweb', 'Buka sebagai App Web'),
  { t: k.tambah, sel: '#tambah', label: 'Tambah' }, sorot(e.munculB[0].t + 1.1, K[22].a - 0.45, '#homeB .toko', 'Aplikasi Contoh di layar utama'),
  { t: k.bukaB, sel: '#homeB .toko', label: 'Contoh (buka aplikasinya)' },
  sorot(e.splB + 1.25, K[23].a, '#form', 'Form masuk'),
].map((x) => ({ ...x, t: b2(x.t) }));

const ikon = {};
for (const f of new Set(fs.readFileSync(path.join(__dirname, '06-mockup.js'), 'utf8').match(/'[a-z][a-z0-9-]*'/g).map((s) => s.slice(1, -1)))) {
  const p = path.join(AKAR, 'node_modules/lucide-react/dist/esm/icons', f + '.mjs');
  if (!fs.existsSync(p)) continue;
  let kode = fs.readFileSync(p, 'utf8');
  const alias = kode.match(/export \{ default \} from '\.\/(.+?)'/); // nama lama lucide
  if (alias) kode = fs.readFileSync(path.join(path.dirname(p), alias[1]), 'utf8');
  const m = kode.match(/__iconData = (\{[\s\S]*?\});?\n__iconData\.node/);
  if (m) ikon[f] = eval(`(${m[1]})`).node.map(([t, a]) => `<${t} ${Object.entries(a).filter(([q]) => q !== 'key').map(([q, v]) => `${q}="${v}"`).join(' ')}/>`).join('');
}

(async () => {
  const br = await chromium.launch();
  const J = { e, adegan, ketukan, kotakIkon: {} };
  const buka = async () => {
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 })).newPage();
    p.on('pageerror', (x) => { console.error('GALAT halaman:', x.message); process.exitCode = 1; });
    await p.goto('file://' + path.join(__dirname, '06-mockup.html'));
    await p.evaluate(([i, j]) => window.siap(i, j), [ikon, J]);
    return p;
  };
  const p0 = await buka();
  // Kotak tombol diukur dari mockup tepat sebelum ditekan (bukan ditulis tangan).
  const ukur = (t, sel) => p0.evaluate(([t, sel]) => { window.gambar(t); return window.kotak(sel); }, [t, sel]);
  J.kotakIkon.appA = await ukur(k.bukaA - 0.01, '#homeA .toko .ik');
  J.kotakIkon.appB = await ukur(k.bukaB - 0.01, '#homeB .toko .ik');
  await p0.evaluate((q) => { J.kotakIkon = q; }, J.kotakIkon);
  const kt = [];
  for (const x of ketukan) { const b = await ukur(x.t - 0.01, x.sel); const { sel, ...sisa } = x; kt.push({ ...sisa, x: b2(b.x), y: b2(b.y), w: b2(b.w), h: b2(b.h) }); }

  // Bilah status mengikuti layar di bawahnya (gelap di layar utama, meredup saat lembar iPhone terbuka).
  const st = (t, latar, teks) => ({ t: b2(t), latar, teks });
  const PUTIH = ['#FFFFFF', '#222126'], A = ['#3F628A', '#FFFFFF'], B = ['#C98A78', '#FFFFFF'], REDUP = ['#999999', '#222126'];
  const bilahStatus = [st(0, ...PUTIH), st(h1, ...A), st(K[3].m - 0.15, ...PUTIH), st(e.dlg1, '#8C8C8C', '#222126'), st(h2, ...A), st(k.bukaA + 0.12, ...PUTIH), st(e.dlg2 + 0.08, '#8C8C8C', '#222126'), st(h3, ...A), st(K[15].m - 0.2, ...PUTIH), st(e.bagi1, ...REDUP), st(e.tutupBagi1, ...PUTIH), st(e.bagi2, ...REDUP), st(h4, ...B), st(k.bukaB + 0.12, '#F4F4F4', '#222126'), st(e.selesaiMasuk, ...PUTIH)];

  const n = JSON.parse(fs.readFileSync(fNas, 'utf8'));
  n.kalimat.forEach((q, i) => { const { m, a } = K[i + 1]; q.mulai = m; q.selesai = b2(Math.min((K[i + 2]?.m ?? DUR) - 0.02, Math.max(a + 0.2, m + 1.5))); });
  n.potong = { mulai: 0, selesai: DUR };
  const mulai = [K[3].m, K[4].m, K[7].m, K[9].m, K[15].m, K[16].m, K[19].m, K[22].m];
  n.langkah.forEach((l, i) => { l.mulai = mulai[i]; });
  const data = { lebar: 390, tinggi: 844, durasi: DUR, langkah: n.langkah, ketukan: kt, bilahStatus };
  fs.writeFileSync(REK + '.json', JSON.stringify(data, null, 1));
  fs.writeFileSync(fNas, JSON.stringify(n, null, 2) + '\n');
  console.log(`Durasi ${DUR} dtk, ${kt.length} ketukan/sorotan`);
  for (const q of kt) console.log(q.t.toFixed(2).padStart(6), q.sorot ? `sorot ${q.lama}` : 'klik', q.label, [q.x, q.y, q.w, q.h].map(Math.round).join(','));

  const arg = process.argv.slice(2);
  if (arg[0] === '--jadwal') return br.close();
  if (arg[0] === '--potret') {
    fs.mkdirSync(path.join(AKAR, 'out/06'), { recursive: true });
    for (const t of arg[1].split(',')) { await p0.evaluate((t) => window.gambar(t), +t); await p0.waitForTimeout(40); await p0.screenshot({ path: path.join(AKAR, `out/06/m-${(+t).toFixed(2).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 80 }); }
    return br.close();
  }
  // Rekam: bingkai yang keadaannya sama tidak dipotret ulang; 4 halaman bekerja bersamaan.
  const total = Math.round(DUR * FPS);
  const kunci = await p0.evaluate(([n, f]) => Array.from({ length: n }, (_, i) => window.gambar(i / f)), [total, FPS]);
  const unik = []; kunci.forEach((q, i) => { if (i === 0 || q !== kunci[i - 1]) unik.push(i); });
  console.log(`${total} bingkai, ${unik.length} dipotret`);
  const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ep6-'));
  const hal = [p0, await buka(), await buka(), await buka()];
  let ke = 0;
  await Promise.all(hal.map(async (p) => { while (ke < unik.length) { const i = unik[ke++]; await p.evaluate((t) => { window.gambar(t); return new Promise((r) => requestAnimationFrame(() => r())); }, i / FPS); await p.screenshot({ path: `${TMP}/${i}.jpg`, type: 'jpeg', quality: 95 }); } }));
  await br.close();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-g', '60', REK + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  let isi; for (let i = 0; i < total; i++) { if (fs.existsSync(`${TMP}/${i}.jpg`)) isi = fs.readFileSync(`${TMP}/${i}.jpg`); if (!ff.stdin.write(isi)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  fs.rmSync(TMP, { recursive: true });
  console.log('Selesai:', REK + '.mp4');
})();
