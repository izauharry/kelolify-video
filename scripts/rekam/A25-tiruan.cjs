/**
 * Setelan tiruan A25 (Tampilan Website + Rail Custom Beranda), dipasang di peramban perekam. Setelan toko contoh tidak pernah tersimpan:
 * semua tulisan dijawab di sini, lalu halaman toko dibangun dari setelan tiruan yang sama (warna, banner, kolom awal, susunan, rail).
 */
const fs = require('fs'), path = require('path');
const crypto = require('crypto'), http = require('http'), LOKAL = process.env.LOKAL || 'http://127.0.0.1:3100', GUDANG_LOKAL = path.join(process.env.REEL || '/tmp', '.simpan');
const TOKO = '1f358d82-cfed-4bc1-9678-f765db20270e', RAIL = '25a25a25-0000-4000-8000-000000000001', kunciRail = `rail:${RAIL}`;
const GUDANG = `https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/${TOKO}/banners`;
const HIJAU = '#16A34A', SEKSI = ['loyalty_strip', 'promo', 'bundles', 'categories', 'brands', 'closing_soon', 'recent', 'newest', 'social_marketplace'];
/** Barang yang boleh tampil: barang contoh berfoto. Barang uji dan barang baru episode lain disaring dari jawaban server. */
const BOLEH = new Set(['khimar-sabrina-ready', 'pashmina-kaira', 'tunik-salma', 'gamis-sabrina', 'khimar-hanum', 'khimar-nara', 'hijab-paris', 'gamis-zahra', 'kerudung-kirana', 'tunik-kirana', 'gamis-safira-ready', 'tunik-kanaya', 'rok-laila', 'khimar-salma',
  'gamis-zahira', 'gamis-nadira', 'tunik-alesha', 'hijab-voal', 'scarf-samastha-2', 'syahreena-homedress-2', 'tunik-alnaira-2', 'olla-bag-by-neyna-kopi-ready', 'gamis-safira', 'gamis-aisyah', 'tunik-salwa', 'rok-nabila', 'gamis-aruna']);
const banner = (n, o = {}) => ({ id: `bn-${n}`, imageUrl: `${GUDANG}/a25-${n}.jpg`, link: '', isActive: true, ...o });
const PILIHAN = [['Gamis Zahira', '2ef1d86c-7385-43e3-81ae-c9c4876b4e11'], ['Gamis Zahra', 'fd0bbc56-ecf4-441d-9c3c-57f899ee2958'], ['Tunik Kirana', '223f1ee7-428e-4956-9b1c-2134035d9e31'], ['Khimar Hanum', 'faa1c0b7-c4f6-40cc-a903-550dafc9b174']];
const rail = (o = {}) => ({ id: RAIL, store_id: TOKO, name: 'Koleksi Lebaran', slug: 'koleksi-lebaran', description: null, is_active: true, target_type: 'product', product_type_scope: 'ready_stock', sort_mode: 'manual', item_limit: 10, icon: 'star',
  home_rail_targets: PILIHAN.map(([name, product_id], i) => ({ kind: 'product', product_id, name, sort_order: i })), ...o });
const susun = (urut, mati = []) => urut.map((key) => ({ key, enabled: !mati.includes(key) }));

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const campur = (c, t, u) => c.map((v) => Math.round(v + (t - v) * u)).join(' ');
const tema = (h) => { const c = rgb(h); return `--theme-primary:${c.join(' ')};--theme-primary-dark:${campur(c, 0, .16)};--theme-primary-light:${campur(c, 255, .22)};--theme-primary-soft:${campur(c, 255, .92)}`; };

/** awal: { warna, banners, kolom, sections, rails } */
module.exports = async function tiruan(page, awal = {}) {
  const D = { warna: null, banners: [], kolom: 'preorder', sections: null, rails: [], unggah: 'gamis', gambar: {}, ...awal };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: isi === undefined ? '' : JSON.stringify(isi) });
  const berkas = (r, n) => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'image/jpeg', body: fs.readFileSync(path.join(__dirname, 'A25-gambar', `${n}.jpg`)) });
  const lolosNama = (n) => !/\bUJI\b|Coba|^Khimar Aisha$/.test(n || '');
  const halaman = (b, u) => {
    if (D.warna) b = b.replace(/--theme-primary:[\d ]+;--theme-primary-dark:[\d ]+;--theme-primary-light:[\d ]+;--theme-primary-soft:[\d ]+/g, tema(D.warna));
    if (u.pathname !== '/') return b;
    const kutip = (x) => JSON.stringify(JSON.stringify(x)).slice(1, -1), ganti = (pola, isi) => { const n = b.length; let ada = false; b = b.replace(pola, () => { ada = true; return isi; }); if (!ada) console.log(`  AWAS tidak terpasang: ${pola}`); };
    ganti('\\"banners\\":[]', `\\"banners\\":${kutip(D.banners)}`);
    if (D.sections) ganti(/\\"sections\\":\[.*?\]/, `\\"sections\\":${kutip(D.sections)}`);
    const aktif = D.rails.filter((x) => x.is_active).map((x) => ({ id: x.id, storeId: x.store_id, name: x.name, slug: x.slug, description: x.description, isActive: true, targetType: x.target_type, scope: x.product_type_scope, sortMode: x.sort_mode, itemLimit: x.item_limit, icon: x.icon, targets: x.home_rail_targets.map((t) => ({ kind: t.kind, productId: t.product_id, name: t.name })) }));
    if (aktif.length) ganti('\\"rails\\":[]', `\\"rails\\":${kutip(aktif)}`);
    return b;
  };
  // Halaman toko dilayani salinan aplikasi di mesin perekam (LOKAL, kode main yang sama), jadi situs toko contoh tidak dibuka sama sekali.
  fs.mkdirSync(GUDANG_LOKAL, { recursive: true });
  const lokal = async (r, u) => { const { host, ...h } = await r.request().allHeaders(); for (const k of Object.keys(h)) if (k[0] === ':') delete h[k]; delete h['accept-encoding'];
    return new Promise((ok, gagal) => http.get(LOKAL + u.pathname + u.search, { headers: { ...h, host: u.host, 'x-forwarded-proto': 'https' } }, (x) => { const c = []; x.on('data', (d) => c.push(d)); x.on('end', () => { const k = Object.fromEntries(Object.entries(x.headers).filter(([n]) => !/^(content-encoding|content-length|transfer-encoding|connection|keep-alive|set-cookie)$/.test(n)).map(([n, v]) => [n, String(v)])); ok({ status: x.statusCode, headers: k, body: Buffer.concat(c) }); }); }).on('error', gagal)); };
  /** Gambar barang di Supabase disimpan di mesin perekam. */
  const simpanan = async (r, url) => {
    const f = path.join(GUDANG_LOKAL, crypto.createHash('sha1').update(url).digest('hex')), j = `${f}.json`;
    if (fs.existsSync(j)) return { ...JSON.parse(fs.readFileSync(j, 'utf8')), body: fs.readFileSync(f) };
    const h = await r.fetch({ url }), body = await h.body(), k = { 'content-type': h.headers()['content-type'] || 'image/jpeg', 'access-control-allow-origin': '*' };
    if (h.ok()) { fs.writeFileSync(f, body); fs.writeFileSync(j, JSON.stringify({ status: 200, headers: k })); }
    return { status: h.status(), headers: k, body };
  };
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    // Gambar banner tiruan (langsung atau lewat pengecil gambar Next).
    const alamat = p === '/_next/image' ? u.searchParams.get('url') || '' : u.href, g = alamat.match(/\/banners\/([^/?]+)$/);
    if (g && m === 'GET') { const n = g[1].match(/^a25-(\w+)\.jpg$/)?.[1] || D.gambar[g[1]]; if (n) return berkas(r, n); }
    if (/\/storage\/v1\/object\//.test(p) && m !== 'GET') { const n = p.split('/').pop(); D.gambar[n] = D.unggah; console.log(`  TIRUAN unggah ${n} = ${D.unggah}`); return jawab(r, { Key: p, Id: RAIL, path: p }); }
    if (p === '/_next/image' && /supabase\.co/.test(alamat)) return r.fulfill(await simpanan(r, alamat));
    if (/kelolify\.com$/.test(u.host) && u.host !== 'contoh.kelolify.com') return r.abort();
    if (u.host === 'contoh.kelolify.com') {
      if (!['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); }
      if (q.resourceType() === 'document') {
        const t = new URL(u); if (p === '/' && !t.searchParams.has('type') && D.kolom === 'ready_stock') t.searchParams.set('type', 'ready_stock');
        const h = await lokal(r, t); return r.fulfill({ ...h, body: halaman(h.body.toString(), u) });
      }
      if (q.headers()['next-router-prefetch']) return r.abort();
      return r.fulfill(await lokal(r, u));
    }
    if (/\/storage\/v1\/(object|render)\//.test(p)) return r.fulfill(await simpanan(r, u.href));
    const rest = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (!rest) return /\/auth\/v1\/(logout|user)/.test(p) && m !== 'GET' ? jawab(r, {}) : r.fallback();
    const [, rpc, t] = rest, cari = u.searchParams, satu = /pgrst\.object/.test(q.headers().accept || '');
    if (rpc) {
      if (t === 'admin_upsert_home_rail') {
        const s = q.postDataJSON(); console.log('  TIRUAN simpan rail', JSON.stringify(s).slice(0, 500));
        const x = rail({ ...s.p_rail, id: RAIL, home_rail_targets: s.p_targets.map((y, i) => ({ kind: y.kind, product_id: y.product_id ?? null, name: y.name, sort_order: i })) });
        D.rails = [x]; return jawab(r, RAIL);
      }
      if (/^(record_|log_|admin_(set|save|update|delete|create|upsert)|set_|save_|update_|delete_|create_|mark_|insert_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      return r.fallback();
    }
    if (t === 'site_settings' && m === 'GET' && /home_banners/.test(cari.get('key') || '')) {
      const S = { theme_primary_color: D.warna, home_banners: D.banners.length ? JSON.stringify(D.banners) : null, home_sections: D.sections ? JSON.stringify(D.sections) : null, home_default_type: D.kolom };
      return jawab(r, Object.entries(S).filter(([k, v]) => v && cari.get('key').includes(k)).map(([key, value]) => ({ key, value })));
    }
    if (t === 'site_settings' && m !== 'GET') {
      const s = [q.postDataJSON()].flat(); for (const { key, value } of s) {
        if (key === 'theme_primary_color') D.warna = value || null; if (key === 'home_default_type') D.kolom = value;
        if (key === 'home_banners') D.banners = JSON.parse(value); if (key === 'home_sections') D.sections = JSON.parse(value);
      }
      console.log('  TIRUAN simpan setelan', s.map((x) => x.key).join()); return jawab(r, undefined, 201);
    }
    if (t === 'home_rails') {
      if (m === 'GET') { const i = cari.get('id')?.slice(3), h = D.rails.filter((x) => !i || x.id === i); return jawab(r, satu ? h[0] : h); }
      console.log(`  TIRUAN ${m} home_rails`); if (m === 'PATCH') D.rails.forEach((x) => Object.assign(x, q.postDataJSON())); if (m === 'DELETE') D.rails = []; return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } });
    }
    if (m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
    if (t === 'products' && m === 'GET') {
      const h = await r.fetch(); let b; try { b = await h.json(); } catch { return r.fulfill({ response: h }); }
      if (Array.isArray(b)) b = b.filter((x) => (x.slug ? BOLEH.has(x.slug) : lolosNama(x.name)));
      return r.fulfill({ response: h, json: b });
    }
    // daftar merek berisi nama merek sungguhan: tampilkan tiga merek toko contoh saja
    if (/^(brands|product_brands|product_categories|categories)$/.test(t) && m === 'GET') { const h = await r.fetch(); const b = await h.json().catch(() => null); return r.fulfill({ response: h, json: Array.isArray(b) ? b.filter((x) => lolosNama(x.name) && (!/brands/.test(t) || !x.name || /^(Lokal|Nadheera|Naura Daily)$/.test(x.name))) : b }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { HIJAU, SEKSI, RAIL, kunciRail, banner, rail, susun });
