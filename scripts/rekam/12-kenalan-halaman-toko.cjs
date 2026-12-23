'use strict';
/**
 * Rekaman episode T12 "Kenalan dengan halaman toko" (skill `ui-demo`, SOP 5l).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/12-kenalan-halaman-toko.cjs
 *   node scripts/rekam/12-kenalan-halaman-toko.cjs --gabung
 *
 * Tidak membuat pesanan dan tidak mengubah data toko. Yang disiapkan hanya Keranjang di browser perekam (1 Scarf).
 * Butuh: Rima punya tagihan Scarf 1 pcs yang belum lunas (23 Des 2026: #30502) dan Tunik Army/XL ber-Batas keep.
 * Label yang tidak dimiliki Rima ditampilkan dengan mengganti teks + kelas warna di rekaman saja (`label`), sesuai kode
 * Kelolify (`poStageLabel`, `getStatusTone`, `cartBadgeColor`). Nomor WA dan slug akun demo juga ditulis ulang.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '12-kenalan-halaman-toko';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351';
const SLUG = 'tima-6719', SLUG_TAMPIL = 'rima-6719';
const HP_TAMPIL = '081234567890';
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T12-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const durasi = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
if (arg('gabung')) gabung();
else utama().catch((e) => { console.error(e); process.exit(1); });

async function utama() {
  if (!fs.existsSync(SESI) || arg('sesi-baru')) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  await isiKeranjang();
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
    // Label contoh: __label = { tahap: [teks, kelas], dp: [teks, kelas], bayar: [teks, kelas] }; null = asli.
    window.__label = { tahap: null, dp: ['DP Belum Ditagih', 'bg-zinc-100 text-zinc-600'], bayar: null };
    const asli = new WeakMap();
    const pasang = (e, isi, dasar) => {
      if (!e) return;
      if (!asli.has(e)) asli.set(e, [e.textContent, e.className]);
      const [t, k] = isi ? [isi[0], `${dasar} ${isi[1]}`] : asli.get(e);
      if (e.textContent !== t) e.firstChild.nodeValue = t;
      if (e.className !== k) e.className = k;
    };
    const tampak = (e, ya) => { if (e) e.style.display = ya ? '' : 'none'; };
    const label = () => {
      const L = window.__label;
      const kartu = document.querySelector('article[data-list-anchor^="order:"]');
      if (kartu && /Rossa/.test(kartu.textContent)) {
        pasang(kartu.querySelector('span.h-6.rounded-full'), L.tahap, 'inline-flex h-6 items-center rounded-full px-2.5 text-[10px] font-bold tracking-normal');
        pasang(kartu.querySelector('a[title^="Lihat tagihan DP pesanan"]'), L.dp, 'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold');
        tampak(kartu.querySelector('.bg-sky-50'), !L.dp);
        tampak([...kartu.querySelectorAll('p')].find((p) => /^PO sudah ditutup/.test(p.textContent))?.parentElement, !L.tahap);
        const ket = [...document.querySelectorAll('p,span,div')].find((p) => !p.children.length && /^sudah dipotong DP/.test(p.textContent));
        tampak(ket, !L.dp);
        const total = [...document.querySelectorAll('p,span,div')].find((p) => !p.children.length && /^total belum lunas = Rp/.test(p.textContent));
        if (total) { if (!asli.has(total)) asli.set(total, [total.textContent]); const v = L.dp ? 'total belum lunas = Rp\u00a0166.600' : asli.get(total)[0]; if (total.textContent !== v) total.firstChild.nodeValue = v; }
      }
      const lunas = document.querySelector('[data-t12-lunas]');
      if (lunas) pasang(lunas, L.bayar, 'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold');
      requestAnimationFrame(label);
    };
    requestAnimationFrame(label);
    // Produk uji (nama berawalan UJI) milik pengujian lain tidak ditampilkan di Beranda.
    const uji = () => {
      let n = 0;
      for (const a of document.querySelectorAll('a[href*="/product/"]')) if (/(^|\n)\s*UJI /.test(a.innerText) || a.dataset.uji) { a.dataset.uji = '1'; n++; let k = a; while (k.parentElement && k.parentElement.children.length === 1) k = k.parentElement; if (k.style.display !== 'none') k.style.display = 'none'; }
      if (n) for (const b of document.querySelectorAll('button')) if (/^Pre-Order\s*2 produk$/.test(b.innerText)) { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (/^2/.test(w.currentNode.nodeValue)) w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/^2/, '1'); }
      requestAnimationFrame(uji);
    };
    requestAnimationFrame(uji);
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
  async function muat(fn, { ekor = 0, reda = 900 } = {}) {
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
  const tombolTeks = (re) => page.locator('button:visible, a:visible').filter({ hasText: re }).first();
  const buka = (u, siap) => muat(async () => { await page.goto(u, { waitUntil: 'load' }); if (siap) await siap(); }, { ekor: 0 });
  const nav = (href) => page.locator(`a[href="${href}"]:visible`).last();
  const gulir = (y) => page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), y);
  const T = (x) => mulai + x; // detik sejak kalimat ini mulai (dari 12-waktu-kata.json)
  const label = (o) => page.evaluate((o) => { Object.assign(window.__label, o); }, o);
  const G = { gulir: false };
  const teks = (re) => page.getByText(re).locator('visible=true').first();
  const tab = (re) => page.locator('button:visible').filter({ hasText: re }).first();
  /** Gulir sampai tepi atas `el` ada di y. */
  const taruh = async (el, y) => { await el.evaluate((e, y) => window.scrollTo({ top: Math.max(0, scrollY + e.getBoundingClientRect().top - y), behavior: 'smooth' }), y); };

  let gagal;
  try {
    // 1. Beranda
    await buka(URL_TOKO, () => page.getByText('Pre-Order', { exact: true }).first().waitFor());
    await kalimat(1);
    await kalimat(2);
    await kalimat(3);
    await sorot(nav('/'), 'Beranda', T(1.5), T(2.6), G);
    await kalimat(4);
    const po = tab(/^Pre-Order/), rs = tab(/^Ready Stock/);
    await sorot(po, 'Pre-Order', T(0.4), akhir, { ...G, tepi: -1 });
    await kalimat(5);
    await ketuk(rs, 'Ready Stock', T(1.2), G);
    await muat(() => page.getByText('Scarf Samastha').first().waitFor());
    await kalimat(6);
    await sorot([nav('/jelajah'), nav('/orders'), nav('/tagihan'), nav('/account')], 'Menu bawah', T(0.9), akhir, { ...G, tepi: -1 });
    await kalimat(7);
    await ketuk(nav('/jelajah'), 'Jelajah', T(0.6), G);
    await muat(async () => { await page.waitForURL(/jelajah/, { waitUntil: 'commit' }); await page.getByText('Lihat produk').first().waitFor(); });
    // 2. Keranjang
    await kalimat(8);
    await ketuk(nav('/'), 'Beranda', T(0.35), G);
    const tas = page.getByLabel(/^Keranjang/).locator('visible=true').first();
    await muat(async () => { await page.waitForURL((u) => u.pathname === '/', { waitUntil: 'commit' }); await tas.waitFor(); await jeda(800); await page.evaluate(() => window.scrollTo(0, 0)); });
    await kalimat(9);
    await ketuk(tas, 'Ikon tas', T(1.5), G);
    const keep = tab(/^Keep Produk/);
    await muat(async () => { await page.waitForURL(/keranjang/, { waitUntil: 'commit' }); await keep.waitFor(); });
    await kalimat(10);
    const kartu = page.getByText('Scarf Samastha').first().locator('xpath=ancestor::div[.//img][1]');
    await sorot(kartu, 'Barang di Keranjang', T(0.8), T(3.0), G);
    await kalimat(11);
    await sorot(keep, 'Keep Produk', T(1.4), akhir, G);
    await kalimat(12);
    await ketuk(nav('/orders'), 'Keep', T(2.9), G);
    const belum = tab(/^Belum Ready/), sudah = tab(/^Sudah Ready/);
    await muat(async () => { await page.waitForURL(/orders/, { waitUntil: 'commit' }); await sudah.waitFor(); await page.getByText('PO-3A5B497F66').first().waitFor(); });
    // 3. Belum Ready
    await kalimat(13);
    await ketuk(belum, 'Belum Ready', T(2.45), G);
    const rossa = page.locator('article[data-list-anchor^="order:"]:visible').first();
    await muat(() => rossa.waitFor());
    await kalimat(14);
    await sorot(rossa, 'Barang PO', T(0.4), akhir, { ...G, tepi: 2 });
    await kalimat(15);
    const tahap = rossa.locator('span.h-6.rounded-full').first();
    await sorot(tahap, 'Label tahap PO', T(0.3), akhir, G);
    const ganti = async (i, dari, isi, nama) => { await kalimat(i); await sampai(T(dari)); await label({ tahap: isi }); await jeda(120); await sorot(tahap, nama, T(dari + 0.15), akhir, G); };
    await ganti(16, 0, ['Open PO', 'bg-leaf text-white'], 'Open PO');
    await ganti(17, 0, null, 'PO Ditutup');
    await kalimat(18);
    await sampai(T(0.7));
    await label({ tahap: ['Persiapan Produksi', 'bg-marigold text-white'] });
    await jeda(120);
    await sorot(tahap, 'Persiapan Produksi', T(0.85), T(2.6), G);
    await label({ tahap: ['Sedang Produksi', 'bg-shopee text-white'] });
    await jeda(120);
    await sorot(tahap, 'Sedang Produksi', T(2.75), akhir, G);
    await ganti(19, 0, ['Datang Bertahap', 'bg-pink-600 text-white'], 'Datang Bertahap');
    await kalimat(20);
    await sorot(teks(/^Ready Tengah Februari/), 'Perkiraan datang', T(0.3), akhir, G);
    await label({ tahap: null });
    await kalimat(21);
    const dp = rossa.locator('a[title^="Lihat tagihan DP pesanan"]').first();
    await sorot(dp, 'Label DP', T(1.9), akhir, G);
    await kalimat(22);
    await sorot(dp, 'DP Belum Ditagih', T(0.1), akhir, G);
    await kalimat(23);
    await label({ dp: ['DP Belum Lunas', 'bg-orange-100 text-orange-600'] });
    await jeda(120);
    await sorot(dp, 'DP Belum Lunas', T(0.15), akhir, G);
    await kalimat(24);
    await sampai(T(2.4));
    await label({ dp: null });
    await jeda(120);
    await sorot(dp, 'DP Lunas', T(2.55), akhir, G);
    // 4. Sudah Ready
    await kalimat(25);
    await ketuk(sudah, 'Sudah Ready', T(3.4), G);
    const baru = page.getByText('PO-E7560A158D').first().locator('xpath=ancestor::*[self::label or .//input[@type="checkbox"]][1]');
    const lama = page.getByText('PO-3A5B497F66').first().locator('xpath=ancestor::*[self::label or .//input[@type="checkbox"]][1]');
    await muat(() => baru.waitFor());
    await lama.getByText('Lunas', { exact: true }).first().evaluate((e) => e.setAttribute('data-t12-lunas', '1'));
    const lunas = page.locator('[data-t12-lunas]');
    await kalimat(26);
    const kepala = page.getByText('Scarf Samastha').first().locator('xpath=ancestor::div[.//img][1]');
    await sorot(kepala, 'Barang Ready Stock', T(0.3), akhir, G);
    await kalimat(27);
    await sorot(lunas, 'Lunas', T(0.3), akhir, G);
    await kalimat(28);
    await label({ bayar: ['2/5 Lunas', 'bg-sky-100 text-sky-700'] });
    await jeda(120);
    await sorot(lunas, '2/5 Lunas', T(0.5), akhir, G);
    await kalimat(29);
    await label({ bayar: null });
    await sorot(baru.getByText('Belum Lunas', { exact: true }).first(), 'Belum Lunas', T(0.15), akhir, G);
    await kalimat(30);
    const batas = teks(/^Batas keep/);
    await taruh(batas, 420);
    await sorot(batas.locator('xpath=ancestor-or-self::*[contains(@class,"rounded")][1]'), 'Batas keep', T(0.85), akhir, G);
    await kalimat(31);
    await sorot(batas.locator('xpath=ancestor-or-self::*[contains(@class,"rounded")][1]'), 'Lewat batas', T(0.2), T(2.6), G);
    await kalimat(32);
    await sampai(T(0.1));
    await gulir(0);
    const nomorTagihan = baru.locator('a[href^="/orders/tagihan/"]').filter({ hasText: /^Tagihan #/ }).first();
    await sorot(nomorTagihan, 'Tagihan dan nomornya', T(1.5), akhir, G);
    await kalimat(33);
    await ketuk(nomorTagihan, 'Nomor tagihan', T(2.1), G);
    const sisa = page.getByText('Sisa tagihan', { exact: true }).locator('visible=true').first();
    await muat(async () => { await page.waitForURL(/orders\/tagihan\//, { waitUntil: 'commit' }); await sisa.waitFor(); await page.getByText('Nominal transfer ke bank').first().waitFor(); });
    await kalimat(34);
    await sorot(teks(/^RINCIAN$|^Rincian$/).locator('xpath=..'), 'Rincian tagihan', T(0.3), T(2.2), { ...G, tepi: 2 });
    await sorot(sisa.locator('xpath=..'), 'Sisa tagihan', T(2.6), akhir, G);
    await kalimat(35);
    await sorot(tombolTeks(/^Bayar Sekarang/), 'Bayar Sekarang', T(1.7), akhir, G);
    // 5. Tagihan
    await kalimat(36);
    await ketuk(nav('/tagihan'), 'Tagihan', T(2.75), G);
    const tBelum = tab(/^Belum Lunas/), tSudah = tab(/^Sudah Lunas/), semua = tab(/^Semua$/);
    await muat(async () => { await page.waitForURL((u) => u.pathname === '/tagihan', { waitUntil: 'commit' }); await page.getByText(/^Tagihan Barang #30502/).first().waitFor(); });
    await kalimat(37);
    await sorot(tBelum, 'Belum Lunas', T(1.8), akhir, G);
    await kalimat(38);
    await ketuk(semua, 'Semua', T(0.75), G);
    await muat(() => page.getByText(/SEMUA TAGIHAN/i).first().waitFor());
    await kalimat(39);
    await sorot(tab(/^Tagihan\s*Barang$/), 'Tagihan Barang', T(0.2), akhir, { ...G, tepi: 1 });
    await kalimat(40);
    await sorot(tab(/^Tagihan DP$/), 'Tagihan DP', T(0.2), akhir, { ...G, tepi: 1 });
    await kalimat(41);
    await sorot(tab(/^Tagihan Ongkir$/), 'Tagihan Ongkir', T(0.2), T(2.4), { ...G, tepi: 1 });
    await sorot(tab(/^Tagihan\s*Barang$/), 'Digabung di Tagihan Barang', T(3.6), akhir, { ...G, tepi: 1 });
    await kalimat(42);
    await ketuk(tSudah, 'Sudah Lunas', T(3.2), G);
    await muat(() => page.getByText(/^Tagihan Barang #29580/).first().waitFor());
    // 6. Pengiriman
    await kalimat(43);
    await ketuk(nav('/orders'), 'Keep', T(2.45), G);
    const kirim = tab(/^Pengiriman/);
    await muat(async () => { await page.waitForURL(/orders/, { waitUntil: 'commit' }); await page.getByText('PO-3A5B497F66').first().waitFor(); });
    await ketuk(kirim, 'Pengiriman', T(4.2), G);
    await muat(() => page.getByText('#EEF128F8').first().waitFor());
    await kalimat(44);
    await sorot(tab(/^Dikemas/), 'Dikemas', T(0.2), T(1.4), { ...G, tepi: 1 });
    await sorot(page.getByText('#EEF128F8').first().locator('xpath=ancestor::*[contains(@class,"bg-white")][1]'), 'Paket disiapkan', T(1.7), akhir, { ...G, tepi: 2 });
    await kalimat(45);
    await ketuk(tab(/^Dikirim/), 'Dikirim', T(2.45), G);
    const resi = page.getByText('JP1234567890').first();
    await muat(() => resi.waitFor(), { reda: 2000 });
    await kalimat(46);
    await sorot(resi.locator('xpath=ancestor::*[contains(@class,"rounded")][1]'), 'Nomor resi', T(0.1), akhir, G);
    await kalimat(47);
    await sorot(tab(/^Pesanan Diterima/), 'Pesanan Diterima', T(1.7), akhir, G);
    // 7. Lonceng dan Akun Saya
    await kalimat(48);
    await ketuk(nav('/'), 'Beranda', T(0.6), G);
    const lonceng = page.locator('a[href="/notifications"]:visible').first();
    await muat(async () => { await page.waitForURL((u) => u.pathname === '/', { waitUntil: 'commit' }); await lonceng.waitFor(); await jeda(800); await page.evaluate(() => window.scrollTo(0, 0)); });
    await ketuk(lonceng, 'Ikon lonceng', T(2.95), G);
    await muat(async () => { await page.waitForURL(/notifications/, { waitUntil: 'commit' }); await page.getByText('Tandai semua dibaca').first().waitFor(); });
    await kalimat(49);
    const kabar = page.locator('xpath=//*[contains(., "Tagihan #30502") and contains(., "lalu")]').filter({ hasNotText: 'Tagihan #29580' }).first();
    await sorot(kabar, 'Kabar tagihan baru', T(2.4), akhir, { ...G, tepi: -2 });
    await kalimat(50);
    await ketuk(nav('/account'), 'Akun Saya', T(1.9), G);
    const baris = (re) => page.locator('a:visible, button:visible').filter({ hasText: re }).first();
    await muat(async () => { await page.waitForURL(/\/account$/, { waitUntil: 'commit' }); await baris(/^Alamat Pengiriman/).waitFor(); await page.getByText('Statistik Website').first().waitFor(); });
    await kalimat(51);
    await sorot(baris(/^Alamat Pengiriman/), 'Alamat Pengiriman', T(0.1), T(1.05), { ...G, tepi: -2 });
    await taruh(baris(/^Saldo Saya/), 330);
    await sorot(baris(/^Saldo Saya/), 'Saldo Saya', T(1.6), T(2.45), { ...G, tepi: -2 });
    await sorot(baris(/^Riwayat Pembayaran/), 'Riwayat Pembayaran', T(2.7), akhir, { ...G, tepi: -2 });
    await kalimat(52);
    await taruh(baris(/^Hubungi Admin/), 480);
    await sorot(baris(/^Hubungi Admin/), 'Hubungi Admin', T(1.5), akhir, { ...G, tepi: -2 });
    await kalimat(53);
    await sampai(akhir + 0.8);
    data.akhirVideo = jam();
  } catch (e) {
    gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T12-gagal.png') }).catch(() => {});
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
  const daftar = path.join(os.tmpdir(), 'T12-gabung.txt');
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
/** Keranjang di browser perekam berisi 1 Scarf (belum dipesan, tidak menahan stok). */
async function isiKeranjang() {
  if (!fs.existsSync(SESI)) await masukDulu();
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, timezoneId: 'Asia/Jakarta', storageState: SESI });
  const p = await c.newPage();
  try {
    await p.goto(`${URL_TOKO}/keranjang`, { waitUntil: 'load' });
    await p.waitForTimeout(3500);
    if (!(await p.getByText('Scarf Samastha').count())) {
      await p.goto(URL_TOKO, { waitUntil: 'load' });
      await p.getByText('Ready Stock', { exact: true }).first().click();
      await p.getByText('Scarf Samastha').first().click();
      await p.waitForURL(/product/);
      await p.waitForTimeout(3000);
      await p.getByText('Luxuryous').last().click().catch(() => {});
      await p.waitForTimeout(500);
      await p.getByRole('button', { name: /Tambah ke Keranjang/ }).first().click();
      await p.waitForTimeout(1500);
    }
    await c.storageState({ path: SESI });
  } finally { await b.close(); }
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
