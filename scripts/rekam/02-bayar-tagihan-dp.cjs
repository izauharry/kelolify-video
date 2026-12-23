'use strict';
/**
 * Rekaman episode T02 "Bayar tagihan DP lewat transfer" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   RIMA_HP=… RIMA_PASS=… node scripts/rekam/02-bayar-tagihan-dp.cjs --bagian=1 [--rehearse]
 *   (admin toko contoh mengonfirmasi pembayaran Tagihan DP #29413 lewat layar admin)
 *   node scripts/rekam/02-bayar-tagihan-dp.cjs --bagian=2
 *   node scripts/rekam/02-bayar-tagihan-dp.cjs --gabung
 *
 * Bagian 1: Beranda → Tagihan → Tagihan DP → Bayar Sekarang → rekening BCA → Jumlah Nominal → Salin →
 *   upload bukti contoh (scripts/rekam/aset) → Saya Sudah Transfer → Menunggu Verifikasi.
 *   `--rehearse` berhenti SEBELUM Saya Sudah Transfer (membuat pembayaran sungguhan).
 * Bagian 2: rincian tagihan berstatus Lunas + ringkasan.
 * Login di luar kamera (episode ini tidak membahas login); akun dari env, tidak pernah ditulis ke berkas.
 * Tab WhatsApp admin yang dibuka sesudah kirim bukti langsung ditutup.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '02-bayar-tagihan-dp';
const TAGIHAN = 'e58472f8-45a0-4a93-913d-7f52cabc11fc'; // Tagihan DP #29413 Rima (episode 1)
const BUKTI = path.join(__dirname, 'aset', 'contoh-bukti-transfer.png');
const KELUAR = path.join(__dirname, '..', '..', 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T02-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const REHEARSE = !!arg('rehearse');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
/**
 * Bagian rekaman yang dibuang di dalam satu bagian (detik bagian itu): layar "Memuat…" sesudah Masuk.
 * Awal bagian 2 dan 3 (memuat halaman Keep) dibuang otomatis sampai 1,2 dtk sebelum peristiwa pertama.
 */
const BUANG = {};
const NAV_BAWAH = 72; // tinggi menu bawah (px CSS): elemen digulir ke tengah area di atasnya

// Nomor HP pembeli tidak boleh terbaca: kolom masuk diburamkan, teks bernomor HP diburamkan.
const BURAM = `
  (() => {
    const css = 'input[placeholder^="08xx"]{filter:blur(7px)!important}';
    const pasang = () => { if (!document.getElementById('buram-hp')) { const s = document.createElement('style'); s.id = 'buram-hp'; s.textContent = css; (document.head||document.documentElement).appendChild(s); } };
    const pola = /(\\+?62|0)8\\d[\\d\\s-]{6,}/;
    const pindai = () => {
      pasang();
      const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { if (pola.test(n.textContent) && n.parentElement) n.parentElement.style.filter = 'blur(7px)'; }
    };
    setInterval(pindai, 150);
    document.addEventListener('DOMContentLoaded', pindai);
  })();`;

(async () => {
  if (arg('gabung')) return gabung();
  if (!fs.existsSync(SESI)) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    storageState: SESI,
    ...(REHEARSE ? {} : { recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } }),
  });
  await context.addInitScript(BURAM);
  const page = await context.newPage();
  context.on('page', (p) => { if (p !== page) p.close().catch(() => {}); }); // tab WhatsApp admin
  const t0 = Date.now();
  const detik = () => (Date.now() - t0) / 1000;
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [] };
  const jeda = (ms) => page.waitForTimeout(ms);
  // Lama tiap kalimat = durasi MP3 narasinya (scripts/narasi-elevenlabs.mjs dijalankan lebih dulu) + 0,35 dtk.
  // Kalimat yang dipecah dua di naskah tapi dinarasikan utuh (`narasiGabung`) dicari dari awalnya.
  // Tanpa MP3: huruf ÷ 13 detik.
  const ep = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
  const bacaan = (teks) => {
    const k = ep.kalimat.find((x) => x.narasi && (x.teks === teks || (x.narasiGabung && teks.startsWith(x.teks))));
    const mp3 = k && path.join(__dirname, '..', '..', 'public', k.narasi);
    if (mp3 && fs.existsSync(mp3)) return Math.round((durasi(mp3) + 0.35) * 1000);
    return Math.max(1500, Math.round((teks.length / 13) * 1000));
  };
  let bebasPada = 0; // detik saat narasi yang sedang berjalan selesai
  const langkah = (judul) => data.langkah.push({ nomor: data.langkah.length + 1, judul, mulai: detik() });
  /** Tanda kalimat narasi mulai, lalu tunggu sepanjang kalimatnya (`tunggu=false`: aksi berjalan bersamaan). */
  async function kalimat(teks, tunggu = true) {
    // Kalimat berikutnya tidak pernah mulai sebelum narasi sebelumnya selesai.
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000));
    const lama = bacaan(teks);
    data.tanda.push({ t: detik(), teks, lama: lama / 1000 });
    bebasPada = detik() + lama / 1000;
    if (REHEARSE) console.log('  narasi', (lama / 1000).toFixed(1), teks);
    if (tunggu) await jeda(lama);
  }
  // scrollIntoView ikut menggulir wadah bergulir terdekat (isi modal Edit Pesanan), bukan hanya jendela.
  // Tanpa ini Playwright menggulir sendiri SAAT mengetuk dan kotak ketukan yang tercatat meleset
  // (17 Des: Simpan & Download Detail Tagihan dikoreksi manual dari video).
  async function gulirKe(el) {
    await el.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    await jeda(900);
  }
  async function kotak(el, label, cekLayar = true) {
    if (!(await el.isVisible().catch(() => false))) throw new Error(`Tidak terlihat: ${label}`);
    // Tunggu tata letak diam (gambar dimuat, gulir halus selesai): dua ukuran berturut-turut sama.
    let b = await el.boundingBox();
    for (let i = 0; i < 10; i++) {
      await jeda(150);
      const c = await el.boundingBox();
      if (b && c && Math.abs(c.x - b.x) < 1 && Math.abs(c.y - b.y) < 1) break;
      b = c;
    }
    if (!b) throw new Error(`Tanpa kotak: ${label}`);
    if (cekLayar && (b.y < 0 || b.y + b.height > VIEW.height - NAV_BAWAH)) throw new Error(`Di luar layar (akan digulir Playwright saat diketuk): ${label} y=${Math.round(b.y)}`);
    return b;
  }
  // diam: tetap diklik, tapi tanpa kamera/titik/kotak (pemilik 18 Des: adegan "barang di keranjang belum
  // terpesan" jangan mengarah ke ikon keranjang di pojok kanan atas).
  async function ketuk(el, label, { tunggu = 1500, gulir = true, zoom, diam = false } = {}) {
    if (gulir) await gulirKe(el);
    await jeda(600);
    const b = await kotak(el, label, gulir);
    if (REHEARSE) console.log('OK ketuk', label, Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height));
    await jeda(900); // kamera mendekat sebelum ketukan
    if (!diam) data.ketukan.push({ t: detik(), x: b.x, y: b.y, w: b.width, h: b.height, label, ...(zoom ? { zoom } : {}) });
    await el.tap();
    await jeda(tunggu);
  }
  /** Sorot info di layar tanpa mengetuk (kamera mendekat, kotak stabilo `lama` detik). */
  async function sorot(els, label, lama = 2, { gulir = true, zoom } = {}) {
    const daftar = Array.isArray(els) ? els : [els];
    if (gulir) await gulirKe(daftar[0]);
    await jeda(500);
    const bs = [];
    for (const el of daftar) bs.push(await kotak(el, label, gulir));
    const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
    const x2 = Math.max(...bs.map((b) => b.x + b.width)), y2 = Math.max(...bs.map((b) => b.y + b.height));
    if (REHEARSE) console.log('OK sorot', label, Math.round(x), Math.round(y), Math.round(x2 - x), Math.round(y2 - y));
    await jeda(1200); // kamera mendekat
    data.ketukan.push({ t: detik(), x, y, w: x2 - x, h: y2 - y, label, sorot: true, lama, ...(zoom ? { zoom } : {}) });
    await jeda(lama * 1000);
  }
  const tombol = (nama) => page.getByRole('button', { name: nama, exact: true });

  try {
    if (BAGIAN === 1) {
      // Sesi Rima disiapkan di luar kamera (episode ini tidak membahas login).
      await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
      await jeda(1200);
      await kalimat('Tagihan DP sudah muncul? Yuk bayar sampai lunas.');

      langkah('Buka tagihan DP');
      await kalimat('Buka menu Tagihan, lalu klik tagihan DP-mu.', false);
      await ketuk(page.locator('a[href="/tagihan"]:visible').last(), 'Tagihan', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await ketuk(tombol('Tagihan DP'), 'Tagihan DP', { gulir: false, tunggu: 1800 });
      const dp = page.locator(`a[href="/orders/tagihan/${TAGIHAN}"]:visible`).first();
      await ketuk(dp, 'Tagihan DP #29413', { tunggu: 2500 });
      await page.waitForLoadState('networkidle');
      await kalimat('Ini rinciannya: tiga pcs, totalnya Rp90.000.', false);
      // Rp 30.000 × 3 pcs (blok Perhitungan DP); Sisa DP di bawah tertutup subtitle.
      await sorot([page.getByText(/^Subtotal harga produk/).first(), page.getByText('DP yang ditagihkan', { exact: true }).first()], 'Perhitungan DP 3 pcs', 3, { zoom: 1.15 });

      langkah('Klik Bayar Sekarang');
      await kalimat('Siap bayar? Klik Bayar Sekarang.', false);
      const bayar = page.getByRole('link', { name: /Bayar Sekarang/ }).or(page.getByRole('button', { name: /Bayar Sekarang/ })).first();
      await jeda(1200);
      await ketuk(bayar, 'Bayar Sekarang', { tunggu: 2500 });
      await page.waitForURL((u) => u.pathname.startsWith('/orders/pay'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');
      await jeda(1000);

      langkah('Pilih rekening tujuan');
      await kalimat('Di halaman pembayaran, pilih rekening tujuan dulu.', false);
      const metode = page.locator('select:visible').first();
      await ketuk(metode, 'Pilih metode pembayaran', { tunggu: 500 });
      await metode.selectOption({ label: 'BCA' });
      await jeda(1500);
      await kalimat('Nomor rekening toko langsung tampil di bawahnya.', false);
      await sorot([page.getByText('1234567890', { exact: true }).first(), page.getByText('a.n. Toko Contoh', { exact: true }).first()], 'Rekening BCA a.n. Toko Contoh', 2.6, { gulir: false });

      langkah('Cek Jumlah Nominal');
      await kalimat('Jumlah Nominal sudah terisi sisa tagihanmu.', false);
      await sorot(page.locator('input[type=number]:visible').first(), 'Jumlah Nominal', 5.5);

      langkah('Salin rekening dan nominal');
      await kalimat('Klik Salin Nomor Rekening, lalu Salin Nominal.', false);
      await ketuk(page.getByRole('button', { name: /Salin Nomor Rekening/ }).first(), 'Salin Nomor Rekening', { tunggu: 900 });
      await ketuk(page.getByRole('button', { name: /^Salin Nominal$/ }).first(), 'Salin Nominal', { tunggu: 1200, gulir: false });

      langkah('Transfer lewat m-Banking');
      await kalimat('Sudah tersalin. Sekarang transfer dari m-Banking kamu.', false);
      await sorot(page.getByText('Nominal transfer', { exact: true }).first().locator('xpath=..'), 'Nominal transfer berkode', 5.6);

      langkah('Upload bukti transfer');
      await kalimat('Sudah transfer? Upload foto bukti transfernya di sini.', false);
      const unggah = page.getByRole('button', { name: /Pilih foto \/ file bukti transfer/ }).first();
      const [pilih] = await Promise.all([page.waitForEvent('filechooser'), ketuk(unggah, 'Upload Bukti Transfer', { tunggu: 300 })]);
      await pilih.setFiles(BUKTI);
      await jeda(2200);

      langkah('Klik Saya Sudah Transfer');
      await kalimat('Terakhir, klik Saya Sudah Transfer.', false);
      if (REHEARSE) {
        const kirim = tombol('Saya Sudah Transfer');
        await gulirKe(kirim);
        console.log('Rehearse berhenti sebelum Saya Sudah Transfer (membuat pembayaran sungguhan).');
        console.log('Langkah', data.langkah.map((l) => `${l.nomor} ${l.judul} ${l.mulai.toFixed(1)}`).join(' | '));
        return;
      }
      await ketuk(tombol('Saya Sudah Transfer'), 'Saya Sudah Transfer', { tunggu: 3000 });
      await kalimat('Chat WhatsApp ke admin terbuka. Kirim saja pesannya.', false);
      await jeda(800);
      langkah('Tunggu verifikasi');
      const status = page.getByText(/Menunggu Verifikasi/).first();
      await status.waitFor({ state: 'visible', timeout: 20000 });
      await kalimat('Statusnya sekarang Menunggu Verifikasi.', false);
      await sorot(status.locator('xpath=..'), 'Menunggu Verifikasi', 4.5, { zoom: 1.15 });
    } else {
      // Sesudah admin toko contoh mengonfirmasi pembayaran (tidak direkam).
      await page.goto(`${URL_TOKO}/orders/tagihan/${TAGIHAN}`, { waitUntil: 'networkidle' });
      await jeda(1500);
      langkah('Tagihan Lunas');
      await kalimat('Nanti, begitu admin konfirmasi, tagihanmu jadi Lunas.', false);
      // Lencana DP Lunas di pojok atas tertutup bar langkah: sorot baris Sisa DP "Rp 0 · Lunas".
      await sorot(page.getByText(/Rp\s?0\s?·\s?Lunas/).first().locator('xpath=..'), 'Sisa DP Rp 0 Lunas', 3.4, { zoom: 1.2 });
      await jeda(2200);
      await kalimat('Ingat tiga hal: salin nominal, upload bukti, klik Saya Sudah Transfer.');
      await jeda(2500); // ekor: kalimat penutup tidak terpotong
    }
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000) + 800);
    data.durasi = detik();
  } finally {
    await context.close();
    if (!REHEARSE) {
      const webm = await page.video().path();
      const mp4 = path.join(KELUAR, `${NAMA}-b${BAGIAN}.mp4`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
      fs.unlinkSync(webm);
      data.durasi = durasi(mp4);
      fs.writeFileSync(path.join(KELUAR, `${NAMA}-b${BAGIAN}.json`), JSON.stringify(data, null, 2));
      console.log('Tersimpan', mp4, data.durasi.toFixed(1), 'dtk');
    }
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

function durasi(mp4) {
  return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
}

/** Gabung bagian 1–3 jadi satu rekaman, membuang layar memuat; waktu peristiwa dipetakan ulang. */
function gabung() {
  const b = (n) => path.join(KELUAR, `${NAMA}-b${n}`);
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = []; // [berkas, mulai, selesai]
  let offset = 0;
  for (const n of [1, 2]) {
    const d = JSON.parse(fs.readFileSync(`${b(n)}.json`, 'utf8'));
    const pertama = Math.min(...[...d.langkah.map((x) => x.mulai), ...d.ketukan.map((x) => x.t), ...d.tanda.map((x) => x.t)]);
    const awal = n === 1 ? 0 : Math.max(0, pertama - 1.2);
    // Rentang yang dipakai = [awal, durasi] dikurangi BUANG.
    let rentang = [[awal, d.durasi]];
    for (const [x, y] of BUANG[n] || []) rentang = rentang.flatMap(([a, c]) => (y <= a || x >= c ? [[a, c]] : [[a, x], [y, c]].filter(([p, q]) => q > p)));
    const peta = (t) => {
      let o = offset;
      for (const [a, c] of rentang) { if (t >= a && t <= c) return o + (t - a); o += c - a; }
      return null; // jatuh di bagian yang dibuang
    };
    const pasang = (x, kunci) => { const t = peta(x[kunci]); return t === null ? null : { ...x, [kunci]: t }; };
    data.langkah.push(...d.langkah.map((x) => pasang(x, 'mulai')).filter(Boolean));
    data.ketukan.push(...d.ketukan.map((x) => pasang(x, 't')).filter(Boolean));
    data.tanda.push(...d.tanda.map((x) => pasang(x, 't')).filter(Boolean));
    for (const [a, c] of rentang) { potongan.push([`${b(n)}.mp4`, a, c]); offset += c - a; data.sambungan.push(offset); }
  }
  const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  const masukan = potongan.flatMap(([f]) => ['-i', f]);
  const filter = potongan.map(([, a, c], i) => `[${i}:v]trim=start=${a.toFixed(3)}:end=${c.toFixed(3)},setpts=PTS-STARTPTS[v${i}]`).join(';')
    + ';' + potongan.map((_, i) => `[v${i}]`).join('') + `concat=n=${potongan.length}:v=1:a=0[v]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...masukan, '-filter_complex', filter, '-map', '[v]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
  data.langkah = data.langkah.map((l, i) => ({ ...l, nomor: i + 1 }));
  data.durasi = durasi(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
  console.log('Tergabung', mp4, data.durasi.toFixed(1), 'dtk; sambungan', data.sambungan.map((x) => x.toFixed(2)).join(', '));
}

/** Masuk sebagai Rima di luar kamera; sesi disimpan di temp OS (bukan public/). */
async function masukDulu() {
  if (!process.env.RIMA_HP || !process.env.RIMA_PASS) throw new Error('Isi env RIMA_HP dan RIMA_PASS');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(`${URL_TOKO}/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau email@kamu.com').fill(process.env.RIMA_HP);
  await p.getByPlaceholder('Password').fill(process.env.RIMA_PASS);
  await p.getByRole('button', { name: 'Masuk', exact: true }).last().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 20000 });
  await ctx.storageState({ path: SESI });
  await b.close();
}
