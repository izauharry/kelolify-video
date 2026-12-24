/**
 * Rekam A01 "Kenalan dengan halaman admin" di toko contoh (contoh.kelolify.com), HANYA MELIHAT: tidak ada ACC,
 * Setujui, Tolak, Hapus, Arsipkan, Simpan, atau Submit yang ditekan (hanya disorot).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/A01-kenalan-halaman-admin.cjs --bab=1,2   # satu berkas per bab
 *   node scripts/rekam/A01-kenalan-halaman-admin.cjs --gabung                               # satukan 11 bab
 *
 * Jadwal klik dan sorot mengikuti waktu tiap kata (A01-waktu-kata.json, dari Scribe). Nama data uji dan nomor HP
 * diganti di browser perekam saja (A01-samarkan.js).
 */
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const { execFileSync } = require('child_process');

const AKAR = path.join(__dirname, '..', '..');
// Mesin yang sama dipakai episode admin lain: berkas episodenya mengisi env EPISODE lalu memuat berkas ini (contoh: A02-isi-menu-akun.cjs).
const NAMA = process.env.EPISODE || 'A01-kenalan-halaman-admin', KODE = NAMA.slice(0, 3);
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = process.env.SESI || path.join(os.tmpdir(), `${KODE}-sesi.json`);
const B = 'https://contoh.kelolify.com';
const VIEW = { width: 390, height: 844 }, FPS = 30, SELA = 0.12, SELA_BAB = 0.52, MENDAHULUI = 0.1;
const arg = (n) => (process.argv.find((a) => a === `--${n}` || a.startsWith(`--${n}=`)) || '').replace(/^--[^=]*=?/, '') || process.argv.includes(`--${n}`);
const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const KATA = JSON.parse(fs.readFileSync(path.join(__dirname, `${KODE}-waktu-kata.json`), 'utf8'));
const durasi = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
const BAB = require(`./${KODE}-bab.cjs`);
const AWAL_BAB = BAB.awal || [1, 15, 33, 51, 70, 85, 95, 115, 131, 148, 161, 170];
const rapi = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function rekam(bab) {
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2', '--lang=id-ID'], env: { ...process.env, LANG: 'id_ID.UTF-8', LANGUAGE: 'id' } });
  const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, storageState: SESI,
    locale: 'id-ID', timezoneId: "Asia/Jakarta", recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } });
  await context.addInitScript({ path: path.join(__dirname, 'A01-samarkan.js') });
  // Foto bukti transfer uji di toko contoh memuat tulisan "UJI": tampilkan gambar polos (hanya di browser perekam).
  await context.route(/payment-proofs|topup-proofs/, (r) => (r.request().resourceType() === 'image'
    ? r.fulfill({ path: path.join(__dirname, 'aset', 'contoh-bukti-polos.png') }) : r.continue()));
  await context.addInitScript(() => {
    // Pencari elemen: teks persis (atau pola) pada elemen terdalam yang terlihat.
    window.__cari = (d) => {
      const pola = d.re ? new RegExp(d.re, d.f || '') : null;
      let akar = document.body;
      if (d.dalam) { akar = window.__cari({ ...d.dalam }); if (!akar) return null; }
      const tampak = (e) => { const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
      const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
      const cocok = (e) => { const t = isi(e); return pola ? pola.test(t) : t === d.t; };
      let h;
      if (d.css) h = [...akar.querySelectorAll(d.css)].filter((e) => tampak(e) && (!d.t && !pola || cocok(e)));
      else { h = [...akar.querySelectorAll('*')].filter((e) => tampak(e) && cocok(e)); h = h.filter((e) => ![...e.children].some((c) => h.includes(c))); }
      let e = h.at(d.n ?? 0);
      if (!e) return null;
      if (d.naik === 'tombol') e = e.closest('button,a,label,[role=tab],[role=button]') || e;
      else if (d.naik === 'kartu') { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= (d.lebar ?? 300))) k = k.parentElement; if (k && k !== document.body) e = k; }
      else if (typeof d.naik === 'number') for (let i = 0; i < d.naik; i++) e = e.parentElement;
      return e;
    };
    /** Gulir halus (halaman, wadah, dan baris tab menyamping) sampai pusat elemen ada di y. */
    window.__geser = (e, y, ms) => {
      const T = []; let vertikal = false;
      for (let p = e.parentElement; p; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 2) { const b = e.getBoundingClientRect(), q = p.getBoundingClientRect(); const ke = Math.max(0, Math.min(p.scrollWidth - p.clientWidth, p.scrollLeft + b.left + b.width / 2 - q.left - q.width / 2)); if (Math.abs(ke - p.scrollLeft) > 2) T.push([p, 'scrollLeft', p.scrollLeft, ke]); }
        if (!vertikal && /(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2 && p !== document.body && p !== document.documentElement) { vertikal = true; const b = e.getBoundingClientRect(); const ke = Math.max(0, Math.min(p.scrollHeight - p.clientHeight, p.scrollTop + b.top + b.height / 2 - y)); if (y >= 0 && Math.abs(ke - p.scrollTop) > 2) T.push([p, 'scrollTop', p.scrollTop, ke]); }
        if (s.position === 'fixed') vertikal = true;
      }
      if (getComputedStyle(e).position === 'fixed') vertikal = true;
      const h = document.scrollingElement;
      if (!vertikal && y >= 0) { const b = e.getBoundingClientRect(); const ke = Math.max(0, Math.min(h.scrollHeight - innerHeight, scrollY + b.top + b.height / 2 - y)); if (Math.abs(ke - scrollY) > 2) T.push([h, 'scrollTop', scrollY, ke]); }
      return window.__jalan(T, ms);
    };
    window.__jalan = (T, ms) => new Promise((ok) => {
      if (!T.length) return ok(false);
      const m = performance.now();
      const f = () => { const u = Math.min(1, (performance.now() - m) / ms), k = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; for (const [p, a, x, z] of T) p[a] = x + (z - x) * k; u < 1 ? requestAnimationFrame(f) : ok(true); };
      requestAnimationFrame(f);
    });
    window.__ke = (y, ms) => window.__jalan([[document.scrollingElement, 'scrollTop', scrollY, Math.max(0, Math.min(document.scrollingElement.scrollHeight - innerHeight, y))]], ms);
    // Titik nyaris tak terlihat yang terus bergerak supaya halaman diam tetap terekam.
    const titik = () => { const i = document.createElement('i'); i.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;background:#fdfdfd;z-index:99999;pointer-events:none'; document.body.append(i); i.animate([{ transform: 'none' }, { transform: 'translateX(300px)' }], { duration: 1000, iterations: Infinity }); };
    document.body ? titik() : document.addEventListener('DOMContentLoaded', titik);
  });
  const page = await context.newPage();
  const jeda = (ms) => page.waitForTimeout(ms);
  await page.setContent('<style>@keyframes g{to{transform:translateX(300px)}}i{position:fixed;width:3px;height:3px;background:#e0e;animation:g 1s linear infinite}</style><body style="margin:0;background:#f0f;height:100vh"><i></i></body>');
  await jeda(2500);
  await page.evaluate(() => { document.body.style.background = '#000'; });
  const t0 = Date.now(), jam = () => (Date.now() - t0) / 1000;
  const buang = [];
  const maya = (t = jam()) => t - buang.reduce((a, [m, s]) => a + Math.max(0, Math.min(t, s) - m), 0);
  const CEPAT = arg('cepat'); // uji pencarian elemen saja, tanpa menunggu narasi
  const sampai = async (v) => { if (CEPAT) return; const s = v - maya(); if (s > 0) await jeda(Math.round(s * 1000)); };
  const data = { bab, langkah: [], ketukan: [], tanda: [], awas: [] };
  const awas = (s) => { if (arg('cepat') && !/kata/.test(s)) return; data.awas.push(s); console.log(`  AWAS bab ${bab} k${nomor}: ${s}`); };
  const spek = (d) => (typeof d === 'string' ? { t: d } : d instanceof RegExp ? { re: d.source, f: d.flags } : { ...d, ...(d.t instanceof RegExp ? { re: d.t.source, f: d.t.flags, t: undefined } : {}), ...(d.dalam ? { dalam: spek(d.dalam) } : {}) });
  async function el(d, ms = 12000) {
    if (CEPAT) ms = Math.min(ms, 9000);
    const s = spek(d), habis = Date.now() + ms;
    for (;;) {
      const h = (await page.evaluateHandle((s) => window.__cari(s), s).catch(() => null))?.asElement();
      if (h) return h;
      if (Date.now() > habis) throw new Error(`k${nomor}: tidak ada ${JSON.stringify(s)}`);
      await jeda(120);
    }
  }
  const tenang = async (reda = 700) => {
    await page.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
    await page.waitForFunction(() => !/Memuat|Checking your browser/.test(document.body.innerText) && !document.querySelector('.animate-pulse,.animate-spin') && [...document.images].filter((i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width; }).every((i) => i.complete), null, { timeout: 9000 }).catch(() => awas('halaman masih memuat'));
    await jeda(reda);
  };
  /** Di luar jam video. */
  async function luar(fn, m = jam()) { await fn(); await tenang(); buang.push([m, jam()]); }
  const buka = (u, siap) => luar(async () => { await page.goto(B + u, { waitUntil: 'domcontentloaded', timeout: 60000 }); if (siap) await el(siap, 25000); });
  let akhir = 0.18, mulai = 0, nomor = 0;
  async function K(i) {
    nomor = i; if (CEPAT) console.log(`  k${i} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    await sampai(akhir + (i === AWAL_BAB[bab - 1] ? SELA_BAB : SELA));
    mulai = maya();
    const k = naskah.kalimat[i - 1], lama = durasi(path.join(AKAR, 'public', k.narasi));
    data.tanda.push({ t: jam(), i, teks: k.teks, lama });
    const l = naskah.langkah[bab - 1];
    if (i === AWAL_BAB[bab - 1]) data.langkah.push({ nomor: l.nomor, judul: l.judul, mulai: jam() });
    else if (mulai - akhir > 0.6) awas(`sela ${(mulai - akhir).toFixed(2)}`);
    akhir = mulai + lama;
  }
  /** Jam video kata `w` di kalimat ini ('kata', 'kata#2', angka = detik sesudah kalimat mulai). */
  function W(w, ujung = 1) {
    if (typeof w === 'number') return mulai + w;
    const [q, n] = w.split('#'), h = KATA[nomor].filter((x) => rapi(x[0]).startsWith(rapi(q)) && (rapi(q).length > 1 || rapi(x[0]).length === 1));
    const x = h[(n || 1) - 1];
    if (!x) { const teks = naskah.kalimat[nomor - 1].teks, p = teks.toLowerCase().indexOf(q.toLowerCase()); awas(`kata "${w}" dikira-kira`); return mulai + ((akhir - mulai) * Math.max(0, p)) / teks.length; }
    return mulai + x[ujung];
  }
  async function kotak(hs) {
    const ukur = async () => { const bs = []; for (const h of hs) bs.push(await h.boundingBox()); return bs.some((b) => !b) ? null : bs; };
    let a = await ukur();
    for (let i = 0; i < 12; i++) { await jeda(50); const c = await ukur(); if (a && c && a.every((b, j) => Math.abs(b.x - c[j].x) < 1 && Math.abs(b.y - c[j].y) < 1)) { a = c; break; } a = c; }
    if (!a) throw new Error(`k${nomor}: kotak hilang`);
    const x = Math.min(...a.map((b) => b.x)), y = Math.min(...a.map((b) => b.y));
    return { x, y, w: Math.max(...a.map((b) => b.x + b.width)) - x, h: Math.max(...a.map((b) => b.y + b.height)) - y };
  }
  /** Bawa elemen ke tengah layar bila di luar daerah nyaman. */
  async function tampilkan(hs, { y = 380, paksa, ms = 480 } = {}) {
    const b = await kotak(hs);
    const tetap = await hs[0].evaluate((e) => { for (let p = e; p; p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) return true; return false; });
    const samping = b.x < 4 || b.x + b.w > VIEW.width - 4;
    if (samping || (!tetap && (paksa || b.y < 85 || b.y + b.h > 740))) { await hs[0].evaluate((e, [y, ms]) => window.__geser(e, y, ms), [tetap ? -1 : y - (b.h > 1 ? 0 : 0), ms]); await jeda(60); }
  }
  /** Sorot dari kata `w` sampai kata `w2` (bawaan: ±akhir kalimat). d boleh daftar: kotaknya digabung. */
  async function S(d, w = 0.35, w2, o = {}) {
    const hs = [];
    for (const x of Array.isArray(d) ? d : [d]) hs.push(await el(x));
    await tampilkan(hs, o);
    const b = await kotak(hs), tepi = o.tepi ?? 4;
    const x = Math.max(1, b.x - tepi), y = Math.max(1, b.y - tepi), x2 = Math.min(VIEW.width - 1, b.x + b.w + tepi), y2 = b.y + b.h + tepi;
    const seb = data.ketukan.at(-1);
    const siap = maya();
    let v = W(w);
    if (seb && !seb.sorot) v = Math.max(v, maya(seb.t) + 0.65);
    if (siap - v > 0.7) awas(`sorot "${o.nama || naskah.kalimat[nomor - 1].sorot || w}" terlambat ${(siap - v).toFixed(2)}`);
    await sampai(v);
    const t = jam();
    const sd = w2 === undefined ? akhir - 0.3 : typeof w2 === 'number' && w2 < 0 ? akhir + w2 : typeof w2 === 'number' ? mulai + w2 : W(w2, 1) - 0.12;
    const nama = o.nama || (Array.isArray(d) ? spek(d[0]) : spek(d)).t || naskah.kalimat[nomor - 1].sorot || String(w);
    data.ketukan.push({ t, x, y, w: x2 - x, h: y2 - y, label: nama, sorot: true, lama: Math.max(0.6, sd - maya()), tampilSejak: Math.max(t - 0.3, t - (v - siap) - 0.05), ...(o.zoom ? { zoom: o.zoom } : {}) });
    await sampai(sd);
  }
  /** Klik sesudah kata `w` diucapkan. `muat`: apa yang ditunggu sesudahnya (di luar jam video). */
  async function X(d, w, muat, o = {}) {
    const h = await el(d);
    await tampilkan([h], o);
    const b = await kotak([h]), siap = maya(), v = W(w, 2) + (o.tunda ?? 0.12);
    if (siap - v > 0.5) awas(`klik "${o.nama || w}" terlambat ${(siap - v).toFixed(2)}`);
    await sampai(v);
    const t = jam(), nama = o.nama || spek(d).t || naskah.kalimat[nomor - 1].sorot || String(w);
    data.ketukan.push({ t, x: b.x, y: b.y, w: b.w, h: b.h, label: nama, tampilSejak: Math.max(t - 0.5, t - (v - siap) - 0.02), ...(o.zoom ? { zoom: o.zoom } : {}) });
    const pas = async () => { await h.tap(); if (muat) await (typeof muat === 'function' ? muat() : el(muat, 25000)); };
    await luar(pas, t + 0.05);
  }
  const gulir = (y, ms = 1800) => page.evaluate(([y, ms]) => window.__ke(y, ms), [y, ms]);
  const geserKe = async (d, y, ms) => { const h = await el(d); await h.evaluate((e, [y, ms]) => window.__geser(e, y, ms), [y, ms]); };
  const nav = (t) => ({ css: 'nav a, nav button', t: new RegExp(`(^| )${t}$`), n: -1 });
  const btn = (t, n = 0) => ({ t, n, naik: 'tombol' });
  const kartu = (t, n = 0) => ({ t, n, naik: 'kartu' });
  const klikLuar = async (d) => { const h = await el(d); await h.evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'center' })); await h.tap(); };
  const atas = () => page.evaluate(() => window.scrollTo(0, 0));
  const aman = (f) => (CEPAT ? async (...a) => { try { await f(...a); } catch (e) { console.log(`  GAGAL ${e.message.slice(0, 170)}`); } } : f);
  const alat = { page, K, S: aman(S), X: aman(X), W, el, luar, buka, gulir, geserKe, nav, btn, kartu, klikLuar, atas, jeda, sampai, tenang, B, akhir: () => akhir };
  let gagal;
  try { await BAB[bab](alat); await sampai(akhir + 0.02); if (bab === 11) await sampai(akhir + 0.6); } catch (e) { gagal = e; await page.screenshot({ path: path.join(os.tmpdir(), `${KODE}-gagal-${bab}.png`) }).catch(() => {}); }
  data.akhirVideo = jam(); data.buang = buang;
  await jeda(500);
  if (CEPAT) { console.log(`bab ${bab}: selesai ${gagal?.message ?? ''}`); await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 4000))]); return !gagal; }
  await page.close(); const webm = await page.video().path(); await context.close(); await browser.close();
  const f = path.join(KELUAR, `${NAMA}-b${bab}`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', `${f}.mp4`]);
  fs.unlinkSync(webm);
  // Kilat magenta selesai = jam 0.
  const kecil = execFileSync('ffmpeg', ['-v', 'error', '-t', '8', '-i', `${f}.mp4`, '-vf', 'scale=1:1,format=rgb24', '-f', 'rawvideo', '-'], { maxBuffer: 1e8 });
  let kilat = -1, ada = false;
  for (let i = 0; i < kecil.length / 3; i++) { const [r, g, u] = kecil.subarray(i * 3, i * 3 + 3); if (r > 180 && g < 80 && u > 180) ada = true; else if (ada && r < 90 && u < 90) { kilat = i / FPS; break; } }
  if (kilat < 0) throw new Error(`bab ${bab}: kilat tidak ditemukan`);
  data.kilat = kilat;
  fs.writeFileSync(`${f}.json`, JSON.stringify(data, null, 1));
  console.log(`bab ${bab}: ${maya(data.akhirVideo).toFixed(1)} dtk, kilat ${kilat.toFixed(2)}, ${data.awas.length} awas${gagal ? `, GAGAL ${gagal.message}` : ''}`);
  return !gagal;
}

function gabung() {
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [], potongan: [] };
  const potongan = []; let bingkai = 0;
  const r3 = (x) => Math.round(x * 1000) / 1000;
  for (let n = 1; n <= 11; n++) {
    const f = path.join(KELUAR, `${NAMA}-b${n}`), d = JSON.parse(fs.readFileSync(`${f}.json`, 'utf8'));
    d.kilat -= MENDAHULUI;
    let rentang = [], a = d.buang[0][1];
    for (const [m, s] of d.buang.slice(1)) { if (m > a) rentang.push([a, m]); a = s; }
    rentang.push([a, d.akhirVideo]);
    rentang = rentang.map(([p, q]) => [Math.round((p + d.kilat) * FPS), Math.round((q + d.kilat) * FPS)]).filter(([p, q]) => q > p);
    if (n > 1) { // buang bingkai awal sebelum jeda bab
      const kelebihan = Math.round((d.tanda[0].t + d.kilat) * FPS) - rentang[0][0] - Math.round(SELA_BAB * FPS);
      if (kelebihan > 0) rentang[0][0] += kelebihan;
    }
    const awal = bingkai;
    const peta = (t) => { const b = (t + d.kilat) * FPS; let o = awal; for (const [p, q] of rentang) { if (b < p) return o / FPS; if (b <= q) return (o + b - p) / FPS; o += q - p; } return o / FPS; };
    data.langkah.push(...d.langkah.map((x) => ({ ...x, mulai: r3(peta(x.mulai)) })));
    data.ketukan.push(...d.ketukan.map((x) => ({ ...x, t: r3(peta(x.t)), ...(x.sorot ? { lama: r3(Math.max(0.5, peta(x.t + x.lama) - peta(x.t) - 0.25)) } : {}), ...(x.tampilSejak !== undefined ? { tampilSejak: r3(peta(x.tampilSejak)) } : {}) })));
    data.tanda.push(...d.tanda.map((x) => ({ ...x, t: r3(peta(x.t)) })));
    for (const [p, q] of rentang) { potongan.push([`${f}.mp4`, p, q]); data.potongan.push(bingkai); bingkai += q - p; }
    data.sambungan.push(r3(bingkai / FPS));
  }
  const bagian = [...new Set(potongan.map((p) => p[0]))].map((f, i) => {
    const pilih = potongan.filter((p) => p[0] === f).map(([, p, q]) => `between(n,${p},${q - 1})`).join('+'), o = path.join(KELUAR, `${NAMA}-p${i + 1}.mp4`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', `select='${pilih}',setpts=N/${FPS}/TB`, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', o]);
    return o;
  });
  const daftar = path.join(os.tmpdir(), `${KODE}-gabung.txt`), mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  fs.writeFileSync(daftar, bagian.map((f) => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', daftar, '-c', 'copy', '-bsf:v', 'h264_metadata=matrix_coefficients=5:video_full_range_flag=0', mp4]);
  bagian.forEach((f) => fs.unlinkSync(f));
  data.durasi = durasi(mp4);
  // Kotak (termasuk pudarnya 0,4 dtk) harus hilang sebelum layar berpindah di sambungan.
  for (const k of data.ketukan) if (k.sorot) for (const b of data.potongan) {
    const p = b / FPS; if (p > k.t + 0.05 && p < k.t + k.lama + 0.4) k.lama = r3(Math.max(0.3, p - k.t - 0.4));
  }
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 1));
  naskah.kalimat.forEach((k, i) => { const t = data.tanda[i], nx = data.tanda[i + 1]; if (t.i !== i + 1) throw new Error(`tanda ${i + 1}`); k.mulai = t.t; k.selesai = r3(Math.min(t.t + t.lama + 0.25, nx ? nx.t : 1e9)); });
  naskah.langkah = naskah.langkah.map((l) => ({ ...l, mulai: data.langkah.find((x) => x.nomor === l.nomor).mulai }));
  naskah.potong = { mulai: 0, selesai: Math.floor(data.durasi * 100) / 100 };
  naskah.catatan = 'Serial tutorial ADMIN, penonton pemilik dan admin toko (sapaan Anda). Waktu mengikuti rekaman.';
  fs.writeFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), JSON.stringify(naskah, null, 2) + '\n');
  console.log(`Tergabung ${data.durasi.toFixed(1)} dtk (hitungan ${(bingkai / FPS).toFixed(1)})`);
}

/** Masuk sebagai admin toko contoh (akun uji, dari env), di luar kamera. */
async function masuk() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASS) throw new Error('Isi env ADMIN_EMAIL dan ADMIN_PASS');
  const b = await chromium.launch(), c = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, timezoneId: "Asia/Jakarta" }), p = await c.newPage();
  await p.goto(`${B}/admin/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau admin@email.com').fill(process.env.ADMIN_EMAIL);
  await p.locator('input[type=password]').first().fill(process.env.ADMIN_PASS);
  await p.getByRole('button', { name: /Masuk/ }).first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/admin/login'), { timeout: 60000, waitUntil: 'commit' });
  await p.waitForTimeout(2500); await c.storageState({ path: SESI }); await b.close();
}

(async () => {
  if (arg('gabung')) return gabung();
  if (!fs.existsSync(SESI)) await masuk();
  fs.mkdirSync(KELUAR, { recursive: true });
  let ok = true;
  for (const n of String(arg('bab')).split(',').map(Number)) ok = (await rekam(n)) && ok;
  process.exit(ok ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
