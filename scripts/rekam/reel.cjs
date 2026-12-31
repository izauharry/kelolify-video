/**
 * Perekam "per keadaan" (dipakai A03): layar dipotret tiap kali berubah, gulir dan ketikan dipotret per bingkai, lalu
 * `susun-reel.py` menatanya ke waktu suara. Dipakai bila klik di kamera benar-benar mengubah data (Buat Pesanan, Tandai Ready,
 * Terbitkan Tagihan): klik itu hanya bisa direkam sekali, sedangkan waktunya masih bisa digeser sesudahnya tanpa merekam ulang.
 *
 *   SESI=…/sesi.json PROFIL=…/profil node scripts/rekam/reel.cjs buka              # peramban admin, biarkan hidup di latar
 *   REEL=…/reel node scripts/rekam/reel.cjs A03 <nama-langkah> [<nama-langkah> …]  # jalankan bagian dari A03-langkah.cjs
 *
 * Tiap butir reel.json: { jenis: awal|diam|sorot|klik|gulir|ketik, k: nomor kalimat, w: kata, … , gambar | bingkai }.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const B = 'https://contoh.kelolify.com', PORT = Number(process.env.PORT_CDP || 9333), FPS = 60;
// LAYAR=laptop: halaman laptop 1120 × 640 dengan tetikus (A06). Bawaan: HP 390 × 844 dengan sentuhan.
const LAPTOP = process.env.LAYAR === 'laptop', UK = (process.env.UKURAN || '').split('x').map(Number) /* mis. 600x540, jendela laptop ep11 */, VIEW = UK[1] ? { width: UK[0], height: UK[1] } : LAPTOP ? { width: 1120, height: 640 } : { width: 390, height: 844 }, DPR = LAPTOP ? 2 : 3;
const DILARANG = /\/admin\/(langganan|backup|reset-data)/;

// Salinan lokal: tanpa ini peramban tetap lewat proxy dan membuka situs ASLI walaupun alamatnya sudah dipetakan (terjadi di A28).
const TANPA_PROXY = `${process.env.NO_PROXY || ''},contoh.kelolify.com,kelolify.com`;
async function bukaPeramban() {
  process.on('unhandledRejection', (e) => console.log(e.message)); // dialog yang sudah dijawab perekam membuat Playwright di sini melempar galat dan peramban ikut mati
  const c = await chromium.launchPersistentContext(process.env.PROFIL, { headless: true, args: [`--remote-debugging-port=${PORT}`, '--lang=id-ID', `--force-device-scale-factor=${DPR}`, ...(process.env.ARG_TAMBAHAN ? JSON.parse(process.env.ARG_TAMBAHAN) : [])], // ARG_TAMBAHAN: salinan aplikasi lokal (A28)
    env: { ...process.env, LANG: 'id_ID.UTF-8', LANGUAGE: 'id', ...(process.env.ARG_TAMBAHAN ? { NO_PROXY: TANPA_PROXY, no_proxy: TANPA_PROXY } : {}) }, ...(process.env.ARG_TAMBAHAN ? { serviceWorkers: 'block' } : {}), viewport: VIEW, deviceScaleFactor: DPR, isMobile: !LAPTOP, hasTouch: !LAPTOP, locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
  if (process.env.SESI) await c.addCookies(JSON.parse(fs.readFileSync(process.env.SESI, 'utf8')).cookies);
  const p = c.pages()[0] || (await c.newPage());
  const AWAL = process.env.AWAL || '/admin/preorder'; // alamat penuh (about:blank) atau rute toko contoh
  await p.goto(AWAL.startsWith('/') ? `${B}${AWAL}` : AWAL, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch((e) => console.log(e.message));
  console.log('siap'); setInterval(() => {}, 1e6);
}

const spek = (d) => (typeof d === 'string' ? { t: d } : d instanceof RegExp ? { re: d.source, f: d.flags } : { ...d, ...(d.t instanceof RegExp ? { re: d.t.source, f: d.t.flags, t: undefined } : {}), ...(d.dalam ? { dalam: spek(d.dalam) } : {}) });

async function alat(page, akar) {
  const dialog = [], tekan = (h) => (LAPTOP ? h.click() : h.tap());
  page.on('dialog', async (d) => { const jawab = alatnya.jawabDialog; dialog.push({ jenis: d.type(), teks: d.message(), jawab }); console.log(`DIALOG ${d.type()}: ${d.message()} -> ${jawab ? 'OK' : 'Batal'}`); await (jawab ? d.accept() : d.dismiss()).catch(() => {}); });
  const jeda = (ms) => page.waitForTimeout(ms);
  let map, butir = [], terakhir;
  const berkas = (n) => path.join(map, n);
  const simpan = () => fs.writeFileSync(berkas('reel.json'), JSON.stringify({ lebar: VIEW.width, tinggi: VIEW.height, fps: FPS, butir }, null, 1));
  const jepret = () => page.screenshot({ type: 'png', caret: 'hide', timeout: 15000 });
  async function tenang(maks = 14) {
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
    await page.waitForFunction(() => document.fonts.status === 'loaded' && !/Memuat|Checking your browser|Menyimpan(\.\.\.|…)|Memproses/.test(document.body.innerText) && ![...document.querySelectorAll('.animate-pulse,.animate-spin')].some((e) => { const b = e.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; })
      && [...document.images].every((i) => { const b = i.getBoundingClientRect(); return b.bottom < 0 || b.top > innerHeight || b.right <= 0 || b.left >= innerWidth || b.width < 1 || (i.complete && i.naturalWidth > 0); }), null, { timeout: 15000 }).catch(() => console.log('  (masih memuat)'));
    let a = await jepret();
    for (let i = 0; i < maks; i++) { await jeda(160); const b = await jepret(); if (a.equals(b)) return b; a = b; }
    console.log('  AWAS layar belum diam'); return a;
  }
  async function el(d, ms = 9000) {
    const s = spek(d), habis = Date.now() + ms;
    for (;;) {
      const h = (await page.evaluateHandle((s) => window.__cari?.(s), s).catch(() => null))?.asElement();
      if (h) return h;
      if (Date.now() > habis) throw new Error(`tidak ada ${JSON.stringify(s)}`);
      await jeda(100);
    }
  }
  // Baris tabel yang bisa digeser menyamping lebih lebar daripada layar: kotaknya dipotong di tepi wadahnya.
  const potongTepi = async (h) => {
    const b = await h.boundingBox(), t = await h.evaluate((e) => { let a = 0, z = innerWidth; for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) { const q = p.getBoundingClientRect(); if (q.width > 1) { a = Math.max(a, q.left); z = Math.min(z, q.right); } } return [a, z]; });
    const x = Math.max(b.x, t[0]), z = Math.min(b.x + b.width, t[1]); return z - x > 4 ? { ...b, x, width: z - x } : b;
  };
  const kotak = async (ds, tepi = 0) => {
    const bs = []; for (const d of Array.isArray(ds) ? ds : [ds]) bs.push(await potongTepi(await el(d)));
    const x = Math.min(...bs.map((b) => b.x)) - tepi, y = Math.min(...bs.map((b) => b.y)) - tepi;
    const r = (v) => Math.round(v * 100) / 100;
    return { x: r(x), y: r(y), w: r(Math.max(...bs.map((b) => b.x + b.width)) + tepi - x), h: r(Math.max(...bs.map((b) => b.y + b.height)) + tepi - y) };
  };
  const nama = (d, o) => o.nama || (Array.isArray(d) ? spek(d[0]) : spek(d)).t || String(o.w ?? '');
  const tulisGambar = (buf) => { const n = `${String(butir.length + 1).padStart(3, '0')}.png`; fs.writeFileSync(berkas(n), buf); terakhir = buf; return n; };
  const tambah = (b) => { butir.push({ no: butir.length + 1, ...b }); simpan(); console.log(`  ${butir.length} ${b.jenis} ${b.label ?? ''} ${b.k ? `k${b.k} ${b.w ?? ''}` : ''}${b.kotak ? ` [${b.kotak.x},${b.kotak.y} ${b.kotak.w}x${b.kotak.h}]` : ''}`); };
  const alatnya = {
    page, B, jeda, el, kotak, tenang, spek, tambah, dialog, jawabDialog: false,
    nav: (t) => ({ css: 'nav a, nav button', t: new RegExp(`(^| )${t}$`), n: -1 }),
    btn: (t, n = 0) => ({ t, n, naik: 'tombol' }), kartu: (t, n = 0) => ({ t, n, naik: 'kartu' }),
    teks: async (m = 1500, s = 'body') => console.log((await page.evaluate((s) => (document.querySelector(s) || document.body).innerText, s)).replace(/\n+/g, ' ¶ ').slice(0, m)),
    foto: async (n) => fs.writeFileSync(path.join(akar, `${n}.png`), await tenang()),
    /** Pindah ke tab lain (mis. halaman cetak yang dibuka tombol Cetak); potret berikutnya diambil dari sana. */
    pindah: async (p) => { page = p; alatnya.page = p; p.setDefaultTimeout(9000); await p.waitForLoadState('load').catch(() => {}); },
    /**
     * Jendela `confirm()` bawaan browser tidak ikut terpotret, jadi digambar tiruannya (teksnya sama persis). Tombol `t` yang diklik
     * menampilkan tiruan itu; "Oke" menutupnya lalu menjalankan tombol aslinya dengan jawaban OK.
     */
    tiruDialog: async (t, teks, ok = 'Oke') => page.evaluate(([t, teks, host, ok]) => {
      const b = [...document.querySelectorAll('button,a')].filter((e) => e.innerText.trim() === t && e.getClientRects().length).at(-1);
      const cegat = (ev) => {
        ev.preventDefault(); ev.stopImmediatePropagation();
        const d = document.createElement('div'); d.id = 'tiruan';
        d.innerHTML = `<style>#tiruan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}
          #tiruan>div{width:314px;background:#fff;border-radius:24px;padding:24px 22px 14px;color:#222126}#tiruan b{display:block;font-size:17px;font-weight:600;margin-bottom:12px}#tiruan p{font-size:15.5px;line-height:1.45;margin:0;white-space:pre-line}
          #tiruan footer{display:flex;justify-content:flex-end;gap:6px;margin-top:18px}#tiruan button{border:0;background:none;color:#2F5BB7;font:600 15.5px Inter,Roboto,sans-serif;padding:11px 16px;border-radius:20px}</style>
          <div><b></b><p></p><footer><button type="button">Batal</button><button type="button">${ok}</button></footer></div>`;
        d.querySelector('b').textContent = `${host} menyatakan`; d.querySelector('p').textContent = teks; document.body.appendChild(d);
        d.querySelectorAll('button')[1].addEventListener('click', () => { d.remove(); b.removeEventListener('click', cegat, true); window.confirm = (x) => { window.__ditanya = x; return true; }; b.click(); });
      };
      b.addEventListener('click', cegat, true);
    }, [t, teks, new URL(B).host, ok]),
    /** Buka alamat admin tanpa kamera. */
    buka: async (u) => { if (DILARANG.test(u)) throw new Error(`rute dilarang: ${u}`); await page.goto(B + u, { waitUntil: 'domcontentloaded', timeout: 60000 }); await tenang(); if (/not a robot|bukan robot/i.test(await page.evaluate(() => document.body.innerText))) throw new Error('CAPTCHA pelindung situs: berhenti, tunggu, lalu lanjut dengan SATU peramban'); },
    /** Ketuk tanpa kamera (menyiapkan data). */
    ketuk: async (d) => { const h = await el(d); await h.scrollIntoViewIfNeeded(); await tekan(h); await tenang(); },
    /** Mulai segmen baru (potret lama segmen itu diganti nama) atau lanjutkan yang sudah ada. */
    segmen: async (n, lanjut) => {
      map = path.join(akar, n);
      if (lanjut && fs.existsSync(berkas('reel.json'))) { butir = JSON.parse(fs.readFileSync(berkas('reel.json'), 'utf8')).butir; return; }
      if (fs.existsSync(map)) fs.renameSync(map, `${map}.lama-${Date.now()}`); // potret lama disimpan, tidak dihapus
      fs.mkdirSync(map, { recursive: true }); butir = [];
      tambah({ jenis: 'awal', gambar: tulisGambar(await tenang()) });
    },
    /** Banyaknya butir yang memenuhi syarat, mis. semua butir sebelum kalimat 44. */
    jumlah: (f) => butir.filter((b) => b.jenis === 'awal' || f(b)).length,
    /** Buang butir mulai nomor `no` (bagian itu dipotret ulang). */
    butir: () => butir,
    potong: (no) => { butir = butir.filter((b) => b.no < no); simpan(); },
    /** Layar berganti tanpa klik yang terlihat (mis. pindah halaman di luar kamera, atau pesan yang hilang sendiri). */
    diam: async (o = {}) => tambah({ jenis: 'diam', ...o, gambar: tulisGambar(await tenang()) }),
    sorot: async (d, o) => tambah({ jenis: 'sorot', label: nama(d, o), ...o, kotak: await kotak(d, o.tepi ?? 4) }),
    klik: async (d, o) => {
      const h = await el(d); await tenang(); const b = await kotak(d);
      if (o.baca) o.sebelum = await o.baca();
      if (o.aksi) await o.aksi(h); else await tekan(h);
      if (o.muat) await (typeof o.muat === 'function' ? o.muat() : el(o.muat, 30000));
      else await jeda(120);
      const { muat, baca, aksi, ...sisa } = o;
      tambah({ jenis: 'klik', label: nama(d, o), ...sisa, kotak: b, gambar: tulisGambar(await tenang()) });
    },
    /** Gulir halus sampai pusat elemen (atau angka = posisi gulir halaman) ada di y. */
    gulir: async (d, y, o = {}) => {
      const ms = o.ms ?? 550, n = Math.max(2, Math.round((ms / 1000) * FPS));
      const jauh = typeof d === 'number' ? await page.evaluate((v) => window.__siapKe(v), d) : await (await el(d)).evaluate((e, y) => window.__siapGeser(e, y), y);
      if (!jauh) { console.log('  gulir: sudah di tempat'); return false; }
      const no = butir.length + 1, bingkai = [];
      for (let i = 1; i <= n; i++) {
        await page.evaluate((u) => new Promise((ok) => { window.__posisi(u); requestAnimationFrame(() => requestAnimationFrame(ok)); }), i / n);
        const f = `${String(no).padStart(3, '0')}-${String(i).padStart(3, '0')}.png`; const buf = i === n ? await tenang() : await jepret();
        fs.writeFileSync(berkas(f), buf); bingkai.push(f); terakhir = buf;
      }
      const { ms: _, ...sisa } = o; tambah({ jenis: 'gulir', ...sisa, jauh, lama: ms / 1000, bingkai }); return true;
    },
    /** Tarik dengan tetikus dari elemen `d` ke tengah elemen `ke` (isi ke bawah di tabel, blok sel). Dipotret per bingkai, dilepas sesudahnya. */
    seret: async (d, ke, o) => {
      const a = await kotak(d), b = await kotak(ke), lama = o.lama ?? 1, n = Math.round(lama * 20), no = butir.length + 1, bingkai = [], m = page.mouse;
      const dr = { x: a.x + a.w / 2, y: a.y + a.h / 2 }, tj = { x: o.lurus === false ? b.x + b.w / 2 : dr.x, y: o.y ?? b.y + b.h * (o.di ?? .5) };
      await tenang(); await m.move(dr.x, dr.y); await m.down();
      for (let i = 1; i <= n; i++) {
        await m.move(dr.x + ((tj.x - dr.x) * i) / n, dr.y + ((tj.y - dr.y) * i) / n); if (o.tiap) await o.tiap(i / n); await jeda(30);
        const f = `${String(no).padStart(3, '0')}-${String(i).padStart(3, '0')}.png`; fs.writeFileSync(berkas(f), await jepret()); bingkai.push(f);
      }
      const { lama: _, di, lurus, y, tiap, ...sisa } = o;
      tambah({ jenis: 'seret', label: nama(d, o), ...sisa, kotak: a, ke: tj, lama, bingkai });
      if (!o.tahan) { await m.up(); await jeda(150); }
    },
    /** Tetikus diam menahan di tepi, tabel menggulung sendiri: dipotret per bingkai sampai `sudah()` benar. */
    ikut: async (sudah, o) => {
      const no = butir.length + 1, bingkai = [];
      for (let i = 1; i <= 90; i++) { const f = `${String(no).padStart(3, '0')}-${String(i).padStart(3, '0')}.png`; fs.writeFileSync(berkas(f), await jepret()); bingkai.push(f); if (await sudah()) break; await jeda(20); }
      tambah({ jenis: 'gulir', jauh: 1, ...o, bingkai });
    },
    /** Ketik huruf demi huruf di kolom yang sedang aktif. `tunggu` = tiap huruf dipotret sesudah "Memuat…" hilang. */
    ketik: async (teks, o) => {
      const no = butir.length + 1, bingkai = [];
      for (const [i, h] of [...teks].entries()) {
        await page.keyboard.type(h); await jeda(90);
        if (o.tunggu) { await jeda(450); await page.waitForFunction(() => !/Memuat|Mencari/.test(document.body.innerText), null, { timeout: 8000 }).catch(() => {}); }
        const f = `${String(no).padStart(3, '0')}-${String(i + 1).padStart(3, '0')}.png`; const buf = i === teks.length - 1 ? await tenang() : await jepret();
        fs.writeFileSync(berkas(f), buf); bingkai.push(f); terakhir = buf;
      }
      tambah({ jenis: 'ketik', label: teks, ...o, per: o.per ?? 0.09, bingkai });
    },
  };
  return alatnya;
}

(async () => {
  const [kode, ...langkah] = process.argv.slice(2);
  if (kode === 'buka') return bukaPeramban();
  const akar = process.env.REEL; fs.mkdirSync(akar, { recursive: true });
  const b = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`), page = b.contexts()[0].pages().at(-1);
  page.setDefaultTimeout(9000);
  // Skrip halaman dipasang tiap kali tersambung, jadi perubahannya berlaku di halaman yang dibuka berikutnya.
  await page.context().addInitScript({ path: path.join(__dirname, 'reel-halaman.js') });
  if (fs.existsSync(path.join(__dirname, `${kode}-samarkan.js`))) await page.context().addInitScript({ path: path.join(__dirname, `${kode}-samarkan.js`) });
  const R = await alat(page, akar), L = require(process.env.LANGKAH ? path.resolve(process.env.LANGKAH) : path.resolve(__dirname, `${kode}-langkah.cjs`)); // LANGKAH = berkas coba-coba
  for (const n of langkah) {
    const m = Date.now(); console.log(`== ${n}`);
    try { await L[n](R); console.log(`== ${n} selesai ${((Date.now() - m) / 1000).toFixed(0)} dtk`); }
    catch (e) { console.log(`GAGAL ${n}: ${e.message.slice(0, 500)}`); await page.screenshot({ path: path.join(akar, `gagal${PORT}.png`) }).catch(() => {}); process.exit(1); }
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
