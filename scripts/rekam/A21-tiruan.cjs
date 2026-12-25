/**
 * Data tiruan A21 (dipasang di peramban perekam, bukan di toko): template cetak, mode cetak, dan Stasiun Cetak. Pengaturan Print toko contoh
 * tidak boleh berubah (skill uji-skenario §2), jadi semua tulisan dijawab di sini. Jendela cetak HP tidak ikut terpotret: `window.open`
 * diganti lapisan di halaman yang memuat dokumen ASLI buatan aplikasi. `D.tulis = true` meloloskan tulisan (scan paket Ratih saja).
 */
const id = (n) => `21a21a21-0000-4000-8000-${String(n).padStart(12, '0')}`;
const T = (n, kind, name, x = {}) => ({ id: id(n), kind, name, paper_width_mm: 210, paper_height_mm: 297, label_width_mm: 64, label_height_mm: 34, columns: 3, gap_mm: 0, margin_top_mm: 0, margin_right_mm: 0, margin_bottom_mm: 0, margin_left_mm: 0, options: {}, is_default: false, ...x });
const A4 = T(1, 'barcode', 'A4 tiga kolom', { is_default: true, options: { showPrice: false, qrScale: 1.1, fontScale: 1.1 } }), ROLL = T(2, 'barcode', 'Label 40 × 25', { paper_width_mm: 40, paper_height_mm: 25, label_width_mm: 40, label_height_mm: 25, columns: 1 });

/** Pengganti jendela cetak: dokumen aplikasi di iframe, diperkecil supaya selebar layar HP. */
const LAYAR_CETAK = () => {
  if (window.__cetak || window.top !== window) return; window.__cetak = 1;
  const asli = window.open;
  window.open = (u, ...x) => {
    if (u && !/^about:blank/.test(u)) return /wa\.me|whatsapp/i.test(String(u)) ? null : asli.call(window, u, ...x);
    document.getElementById('cetak')?.remove();
    const d = document.createElement('div'); d.id = 'cetak';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#E3E4E8;font-family:Inter,Roboto,sans-serif;display:flex;flex-direction:column';
    d.innerHTML = '<div style="height:56px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 16px;box-shadow:0 1px 3px rgba(0,0,0,.15);flex:none"><button type="button" data-tutup style="border:0;background:none;font-size:24px;line-height:1;color:#222126;padding:4px 6px">←</button><b style="font-size:16px;color:#222126">Pratinjau cetak</b></div><div data-isi style="flex:1;overflow:auto;position:relative"></div>';
    const f = document.createElement('iframe'); f.style.cssText = 'border:0;background:#fff;transform-origin:0 0;position:absolute;left:0;top:0;width:794px;height:1200px';
    d.querySelector('[data-isi]').appendChild(f); (document.body).appendChild(d);
    d.querySelector('[data-tutup]').addEventListener('click', () => d.remove());
    const w = f.contentWindow; w.print = () => {}; w.focus = () => {}; w.close = () => d.remove();
    const KERTAS = { A4: [210, 297], A5: [148, 210] };
    const pas = () => { try {
      const t = f.contentDocument; w.print = () => {}; if (!t?.body?.innerHTML || f.dataset.pdf) return;
      const css = [...t.querySelectorAll('style')].map((s) => s.textContent).join(' '), hal = css.match(/@page[^{]*\{[^}]*size:\s*(?:(A4|A5)|([\d.]+)mm(?:\s+([\d.]+)mm)?)/);
      const [mm, tinggi] = hal ? (hal[1] ? KERTAS[hal[1]] : [+hal[2], +(hal[3] ?? 0)]) : [210, 0], tepi = css.match(/@page[^{]*\{[^}]*margin:\s*([^;}]+)/)?.[1] ?? '0', lebar = Math.max(mm * 96 / 25.4, 60), banyak = t.querySelectorAll('.page').length;
      if (f.dataset.pas === `${mm}` && Math.abs(parseFloat(f.style.height) - t.body.scrollHeight) < 6) return;
      // Kertas tampak per lembar: tiap `.page` setinggi kertasnya, dipisah sela abu-abu; dokumen satu lembar memakai tepi @page sebagai ruang kosong.
      if (!t.getElementById('polos')) { const s = t.createElement('style'); s.id = 'polos'; s.textContent = `.toolbar{display:none!important}html{background:#E3E4E8!important}body{margin:0!important;background:${banyak ? '#E3E4E8' : '#fff'}!important;${banyak ? '' : `padding:${tepi}!important;box-sizing:border-box;${tinggi ? `min-height:${tinggi}mm;` : ''}`}}` + (banyak && tinggi ? `.page{height:${tinggi}mm!important;background:#fff!important;box-sizing:border-box;overflow:hidden}.page + .page{margin-top:${Math.max(tinggi / 40, 2)}mm!important}` : ''); t.head.appendChild(s); }
      const sk = Math.min((innerWidth - 32) / lebar, 2.4) * (d.zoom ?? 1); f.style.width = `${lebar}px`; f.style.height = `${Math.max(t.body.scrollHeight, 40)}px`; f.style.transform = `translate(${d.zoom ? 16 - (d.kiri ?? 0) : (innerWidth - lebar * sk) / 2}px,${16 - (d.atas ?? 0)}px) scale(${sk})`; f.dataset.pas = `${mm}`; f.dataset.skala = sk;
    } catch {} };
    /** Perbesar pratinjau seperti dicubit: `zoom` kali, digeser `kiri`/`atas` px layar. */
    window.__besarkan = (zoom, kiri = 0, atas = 0) => { Object.assign(d, { zoom, kiri, atas }); f.dataset.pas = ''; pas(); };
    const pdf = async (url) => { f.dataset.pdf = '1'; f.remove(); const b = new Uint8Array(await (await fetch(url)).arrayBuffer()); let x = ''; for (const c of b) x += String.fromCharCode(c); const g = await window.__pdf(btoa(x)); for (const [i, s] of g.entries()) { const im = new Image(); im.src = s; im.style.cssText = `display:block;width:calc(100% - 32px);margin:${i ? 12 : 16}px auto 0;box-shadow:0 1px 4px rgba(0,0,0,.2)`; d.querySelector('[data-isi]').appendChild(im); await im.decode(); } };
    const jam = setInterval(() => { if (!d.isConnected) return clearInterval(jam); pas(); }, 120);
    // `win.onload = …` milik aplikasi dipasang ke jendela iframe; biarkan jalan (print sudah dimatikan).
    const letak = { set href(u) { pdf(u); }, get href() { return ''; }, replace: pdf, assign: pdf };
    return new Proxy({}, { get: (_, k) => (k === 'location' ? letak : typeof w[k] === 'function' ? w[k].bind(w) : w[k]), set: (_, k, v) => { if (k === 'location') pdf(v); else w[k] = v; return true; } });
  };
};

/** Kamera HP diganti kanvas berisi foto barang + label QR asli (adegan `window.__kam(nama)`); pembaca QR aplikasinya bekerja sungguhan. */
const KAMERA = (G) => {
  if (window.top !== window || window.__kam) return;
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1440; const x = c.getContext('2d'); let kini = 'meja'; const im = {};
  for (const [n, s] of Object.entries(G)) { im[n] = new Image(); im[n].src = s; }
  const gambar = () => { const i = im[kini]; if (i?.complete && i.naturalWidth) x.drawImage(i, 0, 0, 1080, 1440); }; setInterval(gambar, 80);
  window.__kam = (n) => { kini = n; gambar(); };
  const arus = () => { gambar(); const s = c.captureStream(12); for (const t of s.getTracks()) Object.defineProperty(t, 'label', { value: 'camera 0, facing back' }); return s; };
  // Pil "Label sama masih terlihat" di aplikasi meleset ke kanan layar 390 px; diletakkan di tengah supaya terbaca utuh.
  const g = document.createElement('style'); g.textContent = '.fixed p.bg-amber-300{left:50%!important;right:auto!important;margin:0!important;transform:translateX(-50%)}'; document.addEventListener('DOMContentLoaded', () => document.head.appendChild(g));
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => arus(), enumerateDevices: async () => [], addEventListener() {}, removeEventListener() {} } });
};
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
/** PDF asli buatan aplikasi dijadikan gambar (peramban tanpa layar tidak punya pembaca PDF). */
const gambarPdf = (b64) => { const m = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf-')); fs.writeFileSync(path.join(m, 'a.pdf'), Buffer.from(b64, 'base64')); execFileSync('pdftoppm', ['-r', '170', '-png', path.join(m, 'a.pdf'), path.join(m, 'h')]); return fs.readdirSync(m).filter((x) => x.endsWith('.png')).sort().map((x) => `data:image/png;base64,${fs.readFileSync(path.join(m, x)).toString('base64')}`); };

module.exports = async function tiruan(page, awal = {}) {
  const D = { tulis: false, print: [], nota: [], mode: {}, stasiun: null, jobs: [], ...awal };
  D.print = D.print.map((x) => ({ ...x }));
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  await page.exposeFunction('__pdf', gambarPdf).catch(() => {}); await ctx.addInitScript(LAYAR_CETAK);
  const kini = (menit = 0) => new Date(Date.now() - menit * 60e3).toISOString();
  const jawab = (r, isi, o = {}) => r.fulfill({ status: o.status ?? 200, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...(o.range ? { 'content-range': o.range } : {}) }, contentType: 'application/json', body: r.request().method() === 'HEAD' ? '' : JSON.stringify(isi) });
  const daftar = (r, a) => jawab(r, /pgrst\.object/.test(r.request().headers().accept || '') ? a[0] ?? null : a, { range: a.length ? `0-${a.length - 1}/${a.length}` : '*/0' });
  const job = (n, x) => ({ job_id: id(n), job_kind: 'packing_list', job_title: '', job_paper: '80mm', job_status: 'printed', job_created_at: kini(1), job_queued_at: kini(1), job_claimed_at: null, job_finished_at: null, job_error: null, sender_name: 'Sari Wijaya', station_label: 'PC Gudang', is_mine: true, ...x });
  const RPC = {
    admin_print_stations: () => (D.stasiun ? [{ station_id: D.stasiun.id, station_label: D.stasiun.label, last_seen_at: kini(), is_online: true, operator_name: 'Sari Wijaya' }] : []),
    admin_print_jobs: () => D.jobs,
    admin_print_station_start: (b) => { D.stasiun = { id: b.p_station_id, label: b.p_label }; return [{ station_label: b.p_label, replaced_label: null }]; },
    admin_print_station_beat: (b) => { if (b.p_active === false) D.stasiun = null; return null; },
    admin_print_job_claim: () => [], admin_print_job_finish: () => true, admin_print_job_requeue: () => true,
    admin_print_job_enqueue: (b) => { const n = 900 + D.jobs.length; D.jobs.unshift(job(n, { job_kind: 'tes', job_title: b.p_title ?? 'Cetak Tes Stasiun Cetak', job_queued_at: kini() })); return [{ job_id: id(n), station_label: 'PC Gudang' }]; },
  };
  D.job = job;
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname; if (m === 'OPTIONS') return r.fallback();
    if (q.headers()['next-router-prefetch']) return r.abort(); // pramuat halaman tidak perlu: jangan membebani situs toko contoh
    const rest = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (rest) {
      const [, rpc, t] = rest, c = u.searchParams;
      if (rpc && RPC[t]) { if (!/beat|claim|admin_print_jobs$|stations$/.test(t)) console.log(`  TIRUAN ${t}`); return jawab(r, RPC[t](q.postDataJSON() ?? {})); }
      if (t === 'print_templates' || t === 'nota_templates') {
        const K = t === 'print_templates' ? 'print' : 'nota', utama = K === 'print' ? 'barcode' : 'invoice';
        const s = (x) => (c.get('or') ? x.kind === utama : !c.get('kind') || c.get('kind') === `eq.${x.kind}`) && (!c.get('id') || c.get('id') === `eq.${x.id}`) && (!c.get('is_default') || String(x.is_default) === c.get('is_default').slice(3));
        if (m === 'GET' || m === 'HEAD') return daftar(r, D[K].filter(s).sort((a, b) => b.is_default - a.is_default || a.name.localeCompare(b.name)));
        const b = q.postDataJSON(); console.log(`  TIRUAN ${m} ${t} ${JSON.stringify(b).slice(0, 260)}`);
        if (m === 'POST') D[K].push({ id: id(50 + D[K].length), ...b }); if (m === 'PATCH') D[K].filter(s).forEach((x) => Object.assign(x, b)); if (m === 'DELETE') D[K] = D[K].filter((x) => !s(x));
        return jawab(r, null, { status: m === 'POST' ? 201 : 200 });
      }
      if (rpc && D.ubah?.[t]) { const h = await r.fetch(); return r.fulfill({ response: h, body: JSON.stringify(D.ubah[t](await h.json())) }); }
      // Stok Khimar Aisha ditampilkan 10 per warna seperti di narasi (sesudah pesanan Ratih stok aslinya 8, 9, 10); `tanpaSku` = contoh varian tanpa SKU.
      if (!D.tulis && m === 'GET' && /product/.test(t)) {
        const h = await r.fetch(); let b = await h.text();
        if (b.includes('"KHMRK')) { const isi = (x) => { if (Array.isArray(x)) x.forEach(isi); else if (x && typeof x === 'object') { if (/^KHMRK/.test(x.sku ?? '') && 'stock' in x) x.stock = 10; Object.values(x).forEach(isi); } return x; }; b = JSON.stringify(isi(JSON.parse(b))); if (D.tanpaSku) b = b.replaceAll(`"${D.tanpaSku}"`, 'null'); }
        return r.fulfill({ response: h, body: b });
      }
      // Alamat Ratih ditempel tanpa nama; di video tampil dengan nama dan nomor contoh, nomor WA toko contoh juga diganti (hanya tampilan).
      if (D.tulis && !/photo/.test(t)) {
        const h = await r.fetch(), b = await h.text(); if (!/Jl\. Kenanga No\. 7|85159987081/.test(b)) return r.fulfill({ response: h, body: b });
        return r.fulfill({ response: h, body: b.replace(/"recipient_name": ?(null|"Jl[^"]*")/g, '"recipient_name":"Ratih"').replace(/"recipient_phone": ?null/g, '"recipient_phone":"081200007788"').replace(/(62|0)85159987081|(62|0)?85159987081/g, '081200001234') });
      }
      if (D.tulis) return r.fallback();
      if (rpc && /^(log_|admin_(set|save|update|delete|create|packing_(push|reset|finish))|set_|save_|update_|delete_|create_|mark_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
    } else if (!D.tulis && u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); }
    return r.fallback();
  });
  return D;
};
module.exports.kamera = async (page, map) => { const G = {}; for (const f of fs.readdirSync(map).filter((x) => /^kam-.*\.jpg$/.test(x))) G[f.slice(4, -4)] = `data:image/jpeg;base64,${fs.readFileSync(path.join(map, f)).toString('base64')}`; await page.context().addInitScript(KAMERA, G); };
Object.assign(module.exports, { A4, ROLL, T, id });
