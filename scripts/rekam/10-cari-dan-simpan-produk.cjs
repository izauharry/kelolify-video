'use strict';
/**
 * Rekaman episode T10 "Cari cepat, simpan dulu" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/10-cari-dan-simpan-produk.cjs
 *   node scripts/rekam/10-cari-dan-simpan-produk.cjs --gabung
 *   node scripts/rekam/10-cari-dan-simpan-produk.cjs --kembalikan   (kosongkan Produk Disimpan Rima)
 *
 * Tanpa order dan tanpa mengubah setelan toko. Yang berubah hanya Produk Disimpan akun demo Rima (dikosongkan dulu).
 * Klik dijadwalkan ke waktu kata ElevenLabs (10-waktu-kata.json), pola ep5/ep7 (SOP 5l). Nomor WA akun demo ditulis
 * 081234567890 hanya di rekaman.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '10-cari-dan-simpan-produk';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351';
const SLUG = 'tima-6719', SLUG_TAMPIL = 'rima-6719';
const HP_TAMPIL = '081234567890';
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T10-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '10-waktu-kata.json'), 'utf8'));
const durasi = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const polos = (s) => s.toLowerCase().replace(/[^a-z-]/g, '');
/** Detik (sejak kalimat mulai) saat kata ke-n yang diawali `awal` selesai diucapkan. */
const ucap = (i, awal, n = 1) => {
  const w = kata[i - 1].filter((x) => polos(x[0]).startsWith(polos(awal)))[n - 1];
  if (!w) throw new Error(`Kata "${awal}" tidak ada di kalimat ${i}`);
  return w[2];
};

if (arg('gabung')) gabung();
else if (arg('kembalikan')) diLuarKamera(kosongkan).catch((e) => { console.error(e); process.exit(1); });
else utama().catch((e) => { console.error(e); process.exit(1); });

async function utama() {
  if (!fs.existsSync(SESI) || arg('sesi-baru')) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  await diLuarKamera(kosongkan);
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, permissions: ['clipboard-read', 'clipboard-write'],
    storageState: SESI, timezoneId: "Asia/Jakarta",
    recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } },
  });
  await context.addInitScript(({ SLUG, SLUG_TAMPIL, HP_TAMPIL }) => {
    const ganti = (s) => s.replaceAll(SLUG, SLUG_TAMPIL).replace(/0851\d{8,9}/g, HP_TAMPIL);
    const sapu = (akar) => {
      const w = document.createTreeWalker(akar, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const v = w.currentNode.nodeValue, g = ganti(v); if (g !== v && !/^(SCRIPT|STYLE)$/.test(w.currentNode.parentNode?.nodeName)) w.currentNode.nodeValue = g; }
    };
    // Isian nomor WA (nilai React tidak memicu MutationObserver): dirapikan tiap bingkai, tanpa menyentuh state-nya.
    const isian = () => { for (const e of document.querySelectorAll('input')) if (/0851\d{8}/.test(e.value)) e.value = ganti(e.value); requestAnimationFrame(isian); };
    requestAnimationFrame(isian);
    window.addEventListener('load', () => {
      sapu(document.body);
      new MutationObserver(() => sapu(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  }, { SLUG, SLUG_TAMPIL, HP_TAMPIL });
  const page = await context.newPage();
  const jeda = (ms) => page.waitForTimeout(ms);

  // Kilat penyamaan jam.
  await page.setContent('<style>@keyframes g{to{transform:translateX(300px)}}i{position:fixed;width:3px;height:3px;background:#e0e;animation:g 1s linear infinite}</style><body style="margin:0;background:#f0f;height:100vh"><i></i></body>');
  await jeda(2500);
  await page.evaluate(() => { document.body.style.background = '#000'; });
  const t0 = Date.now();
  const jam = () => (Date.now() - t0) / 1000;
  const buang = []; // [mulai, selesai] jam asli yang dibuang
  const maya = (t = jam()) => t - buang.reduce((a, [m, s]) => a + Math.max(0, Math.min(t, s) - m), 0);
  const sampai = async (v) => { const s = v - maya(); if (s > 0) await jeda(Math.round(s * 1000)); };
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [] };
  /** Kerjakan `fn` di luar jam video. `ekor`: detik sesudah awal yang masih ditampilkan. */
  async function muat(fn, { ekor = 0.25, reda = 700 } = {}) {
    if (ekor) await jeda(ekor * 1000);
    const m = jam();
    const r = await fn();
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForFunction(() => [...document.images].filter((i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width; }).every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
    await jeda(reda);
    buang.push([m, jam()]);
    return r;
  }
  let akhir = 0.3, mulai = 0, nomor = 0; // jam video akhir narasi sebelumnya, awal kalimat ini
  /** Mulai kalimat ke-i. Langkah dari naskah ditandai otomatis. */
  async function kalimat(i) {
    nomor = i;
    await sampai(akhir + SELA);
    mulai = maya();
    const k = naskah.kalimat[i - 1];
    const lama = durasi(path.join(AKAR, 'public', k.narasi));
    data.tanda.push({ t: jam(), i, teks: k.teks, lama });
    const l = naskah.langkah.find((x) => naskah.kalimat.findIndex((y) => y.mulai >= x.mulai - 0.01) === i - 1);
    if (l) data.langkah.push({ nomor: l.nomor, judul: l.judul, mulai: jam() });
    if (mulai - akhir > 1) console.log(`  AWAS sela ${(mulai - akhir).toFixed(2)} sebelum kalimat ${i}`);
    akhir = mulai + lama;
  }
  const pada = (awal, tambah = 0.15, n = 1) => mulai + ucap(nomor, awal, n) + tambah;
  async function gulirKe(el, block = 'center') {
    await el.evaluate((e, block) => e.scrollIntoView({ block, behavior: 'smooth' }), block);
    await jeda(650);
  }
  async function kotak(el, label) {
    await el.waitFor({ state: 'visible', timeout: 10000 });
    let b = await el.boundingBox();
    for (let i = 0; i < 12; i++) {
      await jeda(80);
      const c = await el.boundingBox();
      if (b && c && Math.abs(c.x - b.x) < 1 && Math.abs(c.y - b.y) < 1) break;
      b = c;
    }
    if (!b || b.y < 0 || b.y + b.height > VIEW.height + 1) throw new Error(`Di luar layar: ${label} ${JSON.stringify(b)}`);
    return b;
  }
  /** Ketuk pada jam video `v` (bawaan: secepatnya). */
  async function ketuk(el, label, v = 0, { gulir = true, diam = false, zoom, bingkai } = {}) {
    if (gulir) await gulirKe(el);
    const b = await kotak(bingkai || el, label);
    if (bingkai) { b.x -= 5; b.y -= 5; b.width += 10; b.height += 10; }
    await sampai(v);
    const lambat = maya() - v;
    if (v && lambat > 0.5) console.log(`  AWAS "${label}" terlambat ${lambat.toFixed(2)} dtk (kalimat ${nomor})`);
    if (!diam) data.ketukan.push({ t: jam(), x: b.x, y: b.y, w: b.width, h: b.height, label, ...(zoom ? { zoom } : {}) });
    await el.tap();
  }
  /** Sorot dari jam video `v` sampai `v2`. */
  async function sorot(els, label, v, v2, { gulir = true, tepi = 4 } = {}) {
    const daftar = Array.isArray(els) ? els : [els];
    if (gulir) await gulirKe(daftar[0]);
    const bs = [];
    for (const el of daftar) bs.push(await kotak(el, label));
    const x = Math.max(1, Math.min(...bs.map((b) => b.x)) - tepi), y = Math.max(1, Math.min(...bs.map((b) => b.y)) - tepi);
    const x2 = Math.min(VIEW.width - 1, Math.max(...bs.map((b) => b.x + b.width)) + tepi), y2 = Math.max(...bs.map((b) => b.y + b.height)) + tepi;
    await sampai(v);
    data.ketukan.push({ t: jam(), x, y, w: x2 - x, h: y2 - y, label, sorot: true, lama: Math.max(0.8, v2 - maya()) });
    await sampai(v2);
  }
  const tombol = (nama) => page.getByRole('button', { name: nama, exact: true });
  const tombolTeks = (re) => page.locator('button:visible, a:visible').filter({ hasText: re }).first();
  const ketik = (el, teks, delay = 45) => el.pressSequentially(teks, { delay });
  const buka = (u, siap) => muat(async () => { await page.goto(u, { waitUntil: 'load' }); if (siap) await siap(); }, { ekor: 0 });
  const nav = (href) => page.locator(`a[href="${href}"]:visible`).last();
  /** Geser jari ke atas (synthesizeScrollGesture tidak menggeser Jelajah). */
  async function geserAtas() {
    const posisi = () => page.evaluate(() => document.body.innerText.match(/\d+\s*\/\s*\d+/)?.[0]);
    const awal = await posisi();
    const cdp = await context.newCDPSession(page); // dibuat sesudah halaman termuat
    const T = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y }] });
    await T('touchStart', 640);
    for (let y = 616; y >= 80; y -= 24) { await T('touchMove', y); await jeda(16); }
    await T('touchEnd');
    await jeda(500);
    await cdp.detach();
    if ((await posisi()) === awal) throw new Error(`Jelajah tidak tergeser (${awal})`);
  }
  const gulir = (y) => page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), y);
  const cari = page.getByPlaceholder('Cari produk, merek, atau varian').first();
  const saring = (judul) => page.getByText(judul, { exact: true }).first().locator('xpath=..');
  const produk = page.locator('a[href*="/product/"]:visible');
  const jumlah = (n) => page.getByText(`${n} produk`, { exact: true }).first().waitFor({ timeout: 15000 });
  const hati = (n) => page.getByRole('button', { name: n });

  let gagal;
  try {
    await buka(URL_TOKO, () => cari.waitFor());
    await kalimat(1);
    await kalimat(2);
    await kalimat(3);
    await ketuk(cari, 'Kolom pencarian', pada('pencarian', 0), { gulir: false });
    await kalimat(4);
    await sampai(pada('armi', -0.35));
    await ketik(cari, 'army', 90);
    await ketuk(page.getByRole('button', { name: 'Cari', exact: true }).first(), 'Ikon kaca pembesar', pada('pembesar', 0.05), { gulir: false });
    await muat(async () => { await page.waitForURL(/\/cari/, { waitUntil: 'commit' }); await jumlah(2); });
    await kalimat(5);
    await sampai(mulai + 0.8);
    await gulir(230);
    await kalimat(6);
    await sorot([page.getByText(/^Varian: Army/).first(), page.getByText(/^Varian: ARMY/).first()], 'Warna army', pada('sini', -0.4), akhir, { gulir: false });
    await kalimat(7);
    await sampai(akhir - 0.8);
    await gulir(0);
    await kalimat(8);
    await ketuk(page.getByLabel('Hapus pencarian'), 'Tanda silang', pada('silang', 0), { gulir: false });
    await sampai(pada('ketik', -0.1));
    await ketik(cari, 'anak', 90);
    await sampai(akhir - 0.1);
    await cari.press('Enter');
    await muat(() => jumlah(3), { ekor: 0 });
    await kalimat(9);
    await sorot([produk.nth(0).locator('img').first(), produk.nth(1).locator('img').first()], 'Pre-Order dan Ready', pada('pri', -0.4), akhir, { gulir: false });
    await kalimat(10);
    await ketuk(tombol('Ready'), 'Ready', pada('redi', 0), { gulir: false });
    await muat(() => jumlah(2));
    await kalimat(11);
    await ketuk(tombol('10'), 'Ukuran 10', pada('sepuluh', 0), { gulir: false });
    await muat(() => page.getByLabel('Hapus filter Ukuran 10').waitFor());
    await kalimat(12);
    await sorot([produk.nth(0).locator('img').first(), produk.nth(1).locator('img').first()], 'Produk yang punya ukuran 10', pada('produk', -0.4), akhir, { gulir: false });
    await kalimat(13);
    await sorot(saring('Kategori'), 'Kategori', pada('kategori', -0.4), pada('dan', 0.05), { gulir: false, tepi: -1 });
    await sorot(saring('Merek'), 'Merek', pada('merek', -0.2), akhir, { gulir: false, tepi: -1 });
    await kalimat(14);
    const lepas = page.getByLabel('Hapus filter Ukuran 10');
    await ketuk(lepas, 'Ukuran 10', pada('sepuluh', 0), { gulir: false, bingkai: lepas.locator('xpath=..') });
    await muat(() => lepas.waitFor({ state: 'detached' }));
    await kalimat(15);
    await ketuk(tombolTeks(/^Paling Relevan/), 'Paling Relevan', pada('relevan', 0), { gulir: false });
    await kalimat(16);
    await ketuk(tombol('Terbaru'), 'Terbaru', pada('terbaru', 0.05), { gulir: false });
    await muat(() => tombolTeks(/^Terbaru/).waitFor());
    await kalimat(17);
    await ketuk(produk.first(), 'Produk pilihan', pada('produknya', 0), { gulir: false, bingkai: produk.first().locator('img').first() });
    const simpan = page.locator('button:visible').filter({ hasText: /^Simpan$/ }).first();
    await muat(async () => { await page.waitForURL(/product/, { waitUntil: 'commit' }); await simpan.waitFor(); await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => b.innerText.trim() === 'Simpan' && !b.disabled)); });
    await kalimat(18);
    await ketuk(simpan, 'Simpan', pada('dulu', -0.1), { gulir: false });
    await kalimat(19);
    await sorot(page.locator('button:visible').filter({ hasText: /^Disimpan$/ }).first(), 'Disimpan', pada('disimpan', -0.3), akhir, { gulir: false });
    await kalimat(20);
    await kalimat(21);
    await ketuk(nav('/jelajah'), 'Jelajah', pada('jelajah', 0.05), { gulir: false });
    const ready = page.locator('button:visible').filter({ hasText: /^Ready Stock$/ }).first();
    await muat(async () => { await page.waitForURL(/jelajah/, { waitUntil: 'commit' }); await ready.waitFor(); });
    await kalimat(22);
    await ketuk(ready, 'Ready Stock', pada('stok', 0.05), { gulir: false });
    await muat(() => page.getByText(/^\s*1\s*\/\s*6\s*$/).first().waitFor({ timeout: 8000 }).catch(() => {}));
    await kalimat(23);
    await sampai(pada('atas', -0.3));
    await geserAtas();
    await kalimat(24);
    const diLayar = async (l) => { for (const e of await l.all()) { const b = await e.boundingBox(); if (b && b.y > -5 && b.y < VIEW.height - 60) return e; } throw new Error('Tidak ada di layar'); };
    await ketuk(await diLayar(hati('Simpan produk')), 'Tanda hati', pada('hatinya', 0), { gulir: false });
    await kalimat(25);
    await geserAtas();
    const foto = await diLayar(page.locator('article img:visible'));
    const fb = await kotak(foto, 'Foto produk');
    await sampai(pada('fotonya', -0.3));
    data.ketukan.push({ t: jam(), x: fb.x + fb.width / 2 - 60, y: fb.y + fb.height / 2 - 60, w: 120, h: 120, label: 'Foto, dua kali klik' });
    await page.touchscreen.tap(fb.x + fb.width / 2, fb.y + fb.height / 2);
    await jeda(130);
    await page.touchscreen.tap(fb.x + fb.width / 2, fb.y + fb.height / 2);
    await jeda(400);
    await kalimat(26);
    await ketuk(nav('/account'), 'Akun Saya', pada('saya', 0), { gulir: false });
    const menu = page.locator('a:visible').filter({ hasText: /^Produk Disimpan/ }).first();
    await muat(async () => { await page.waitForURL(/\/account$/, { waitUntil: 'commit' }); await menu.waitFor(); await menu.evaluate((e) => e.scrollIntoView({ block: 'center' })); });
    await kalimat(27);
    await ketuk(menu, 'Produk Disimpan', pada('disimpan', 0), { gulir: false });
    const buangHati = hati('Hapus dari Produk Disimpan');
    await muat(async () => { await page.waitForURL(/disimpan/, { waitUntil: 'commit' }); await jumlah(3).catch(() => buangHati.first().waitFor()); });
    await kalimat(28);
    const isi = produk.locator('img:visible');
    await sorot([isi.nth(0), isi.nth(1)], 'Produk yang disimpan', pada('produk', -0.2), akhir, { gulir: false });
    await kalimat(29);
    await sorot(isi.nth(0), 'Klik produknya', pada('klik', -0.3), akhir, { gulir: false });
    await kalimat(30);
    await ketuk(buangHati.nth(1), 'Tanda hati', pada('hatinya', 0), { gulir: false });
    await kalimat(31);
    await kalimat(32);
    await sampai(akhir);
    await sampai(akhir + 0.8);
    data.akhirVideo = jam();
  } catch (e) {
    gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T10-gagal.png') }).catch(() => {});
  }
  await context.close();
  const webm = await page.video().path();
  await browser.close();
  if (gagal) { fs.unlinkSync(webm); throw gagal; }
  const mp4 = path.join(KELUAR, `${NAMA}-b${BAGIAN}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-crf', '15', mp4]);
  fs.unlinkSync(webm);
  data.buang = buang;
  data.kilat = saatKilat(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}-b${BAGIAN}.json`), JSON.stringify(data, null, 1));
  console.log(`Bagian ${BAGIAN}: ${maya(data.akhirVideo).toFixed(1)} dtk tampil, kilat di ${data.kilat.toFixed(3)} dtk video`);
}

/** Detik video saat kilat magenta berganti hitam (= jam 0). */
function saatKilat(mp4) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-t', '6', '-i', mp4, '-vf', 'scale=1:1,format=rgb24', '-f', 'rawvideo', '-'], { maxBuffer: 1e8 });
  let lihat = false;
  for (let i = 0; i * 3 + 2 < raw.length; i++) {
    const m = raw[i * 3] > 150 && raw[i * 3 + 1] < 90 && raw[i * 3 + 2] > 150;
    if (m) lihat = true;
    else if (lihat) {
      // Normalnya ±1,17 dtk. Jauh lebih awal = perekam terlambat mulai dan jamnya meleset: rekam ulang.
      if (i / FPS < 0.9) throw new Error(`Perekam terlambat mulai (kilat di ${(i / FPS).toFixed(2)} dtk): rekam ulang bagian ini`);
      return i / FPS;
    }
  }
  throw new Error('Kilat penyamaan jam tidak ditemukan');
}

function gabung() {
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = [];
  let bingkai = 0; // bingkai keluaran yang sudah tersusun
  for (const n of [1]) {
    const f = path.join(KELUAR, `${NAMA}-b${n}`);
    const d = JSON.parse(fs.readFileSync(`${f}.json`, 'utf8'));
    d.kilat -= MENDAHULUI;
    let rentang = [];
    let a = d.buang[0][1]; // sesudah pemuatan pertama
    for (const [m, s] of d.buang.slice(1)) { if (m > a) rentang.push([a, m]); a = s; }
    rentang.push([a, d.akhirVideo]);
    rentang = rentang.map(([p, q]) => [Math.round((p + d.kilat) * FPS), Math.round((q + d.kilat) * FPS)]).filter(([p, q]) => q > p);
    const awal = bingkai;
    const peta = (t) => {
      const b = (t + d.kilat) * FPS;
      let o = awal;
      for (const [p, q] of rentang) { if (b < p) return o / FPS; if (b <= q) return (o + b - p) / FPS; o += q - p; }
      return o / FPS;
    };
    const r3 = (x) => Math.round(x * 1000) / 1000;
    data.langkah.push(...d.langkah.map((x) => ({ ...x, mulai: r3(peta(x.mulai)) })));
    data.ketukan.push(...d.ketukan.map((x) => ({ ...x, t: r3(peta(x.t)), ...(x.sorot ? { lama: r3(peta(x.t + x.lama) - peta(x.t)) } : {}) })));
    data.tanda.push(...d.tanda.map((x) => ({ ...x, t: r3(peta(x.t)) })));
    for (const [p, q] of rentang) { potongan.push([`${f}.mp4`, p, q]); bingkai += q - p; }
    data.sambungan.push(r3(bingkai / FPS));
  }
  // Satu berkas per bagian, dipilih per bingkai (hemat memori).
  const bagian = [...new Set(potongan.map((p) => p[0]))].map((f, i) => {
    const pilih = potongan.filter((p) => p[0] === f).map(([, p, q]) => `between(n,${p},${q - 1})`).join('+');
    const o = path.join(KELUAR, `${NAMA}-p${i + 1}.mp4`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', `select='${pilih}',setpts=N/${FPS}/TB`, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', o]);
    return o;
  });
  const daftar = path.join(os.tmpdir(), 'T10-gabung.txt');
  fs.writeFileSync(daftar, bagian.map((f) => `file '${f}'`).join('\n'));
  const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', daftar, '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), mp4]);
  bagian.forEach((f) => fs.unlinkSync(f));
  data.potongan = potongan.reduce((a, [, p, q]) => [...a, (a.at(-1) || 0) + q - p], []); // bingkai awal tiap potongan
  data.durasi = durasi(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
  // Waktu naskah mengikuti rekaman.
  naskah.kalimat.forEach((k, i) => {
    const t = data.tanda.find((x) => x.i === i + 1), nx = data.tanda.find((x) => x.i === i + 2);
    k.mulai = t.t;
    k.selesai = Math.round(Math.min(t.t + t.lama + 0.25, nx ? nx.t : 1e9) * 1000) / 1000;
  });
  naskah.langkah = naskah.langkah.map((l) => ({ ...l, mulai: data.langkah.find((x) => x.nomor === l.nomor).mulai }));
  naskah.potong = { mulai: 0, selesai: Math.floor(data.durasi * 100) / 100 };
  fs.writeFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), JSON.stringify(naskah, null, 2) + '\n');
  console.log(`Tergabung ${data.durasi.toFixed(1)} dtk (hitungan ${(bingkai / FPS).toFixed(1)})`);
}

// ---- Di luar kamera ------------------------------------------------------------------------------------------
async function diLuarKamera(fn) {
  if (!fs.existsSync(SESI)) await masukDulu();
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, timezoneId: "Asia/Jakarta", storageState: SESI });
  const p = await c.newPage();
  try {
    await p.goto(`${URL_TOKO}/account/disimpan`, { waitUntil: 'load' });
    await p.getByText(/^\d+ produk|Belum ada produk disimpan/).first().waitFor({ timeout: 30000 });
    await p.waitForTimeout(1500);
    await fn(p);
    console.log('  simpanan Rima dikosongkan');
    await c.storageState({ path: SESI });
  } finally { await b.close(); }
}
/** Kosongkan Produk Disimpan Rima, lalu pastikan memang kosong. */
async function kosongkan(p) {
  const h = p.getByRole('button', { name: 'Hapus dari Produk Disimpan' });
  for (let i = 0; i < 20 && await h.count(); i++) { await h.first().tap(); await p.waitForTimeout(1200); }
  await p.reload({ waitUntil: 'load' });
  await p.getByText('Belum ada produk disimpan').first().waitFor({ timeout: 30000 });
}

/** Sesi Rima lewat "Login sebagai Pelanggan" (API impersonate) di luar kamera; akun admin dari env. */
async function masukDulu() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASS) throw new Error('Isi env ADMIN_EMAIL dan ADMIN_PASS (admin toko contoh)');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, timezoneId: "Asia/Jakarta" })).newPage();
  await p.goto(`${URL_TOKO}/admin/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau admin@email.com').fill(process.env.ADMIN_EMAIL);
  await p.locator('input[type=password]').first().fill(process.env.ADMIN_PASS);
  await p.getByRole('button', { name: /Masuk/ }).first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/admin/login'), { timeout: 60000, waitUntil: 'commit' });
  const tautan = await p.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, RIMA);
  if (!tautan) throw new Error('Tautan Login sebagai Pelanggan gagal dibuat');
  const ctx = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, timezoneId: "Asia/Jakarta" });
  const q = await ctx.newPage();
  await q.goto(tautan, { waitUntil: 'networkidle' });
  await q.waitForTimeout(2500);
  await ctx.storageState({ path: SESI });
  await b.close();
}
