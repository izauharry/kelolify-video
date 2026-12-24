/**
 * Data tiruan A20 (dipasang di peramban perekam, bukan di toko). Toko contoh tidak punya akun Shopee/TikTok Shop, jadi semua RPC admin_mp_* dan
 * route /api/admin/marketplace/* dijawab di sini. Tidak ada tulisan yang sampai ke server. Produknya "Gamis Aruna" (data A05): di layar
 * perekam jadi ready stock dengan varian Black dan Navy, di toko contoh tidak berubah.
 */
const PROD = '62a0917a-4677-4744-b264-17206d66d369';
const V = ['62db3174-785b-4aae-94a3-3c537fe264b6', 'cc9710c4-9e04-4be3-8934-1eb069bcee9f'];
const G = 'bfe7a14c-7072-44c5-807e-803bcb2e26de', OPT = ['54d72125-1b9a-4847-8111-6505f2d3ffd3', '0dbc50fe-560d-4cde-93db-0f26f28a2fdc'];
const NAMA = ['Black', 'Navy'], SKU = ['GMSRA1', 'GMSRA2'], STOK = [12, 9];
const SH = 'a20a20a2-1111-4000-8000-000000000001', TT = 'a20a20a2-2222-4000-8000-000000000001';
const ITEM = 24681012, ITEM2 = 24681555;
const id = (n) => `a20a20a2-0000-4000-8000-${String(n).padStart(12, '0')}`;
const badan = (r) => { try { return r.request().postDataJSON() || {}; } catch { return {}; } }; // unggahan berkas (multipart) bukan JSON
const isiJSON = (q) => { try { return q.postDataJSON() || {}; } catch { return {}; } }; // unggahan berkas (multipart) bukan JSON
const FOTO = 'https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/a20/'; // berkas di aset/A20
const jam = (h) => new Date(Date.now() + h * 36e5).toISOString();

const path = require('path');
module.exports = async function tiruan(page, awal = {}) {
  const D = { panel: [], tautan: [], sinkron: false, jeda: null, kategori: 'web', panduan: false, buat: null, langkah: 0, skuBeda: false, navyBeda: false, ketiga: false, skuSama: false, daftar: null, stokShopee: [5, 5], ...awal };
  const lain = (item, i) => item === ITEM2 || (!D.skuSama && (D.skuBeda || (D.navyBeda && i === 1)));
  const maroon = { itemId: ITEM, modelId: ITEM * 10 + 2, modelName: 'Maroon', modelSku: 'GMSYR1', skuKey: 'GMSYR1', sellerStock: 8, holder: { listingId: id(90), variantId: id(91), status: 'aktif', productId: id(92), productName: 'Gamis Laras', variantName: 'Maroon' } };
  const model = (item, i, o = {}) => ({ itemId: item, modelId: item * 10 + i, itemName: item === ITEM ? 'Gamis Aruna Premium' : 'Gamis Aruna Busui', modelName: NAMA[i], itemSku: item === ITEM ? 'GMSRA' : 'ARUNA-BSI', modelSku: lain(item, i) ? `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` : SKU[i], skuKey: lain(item, i) ? `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` : SKU[i], itemStatus: 'NORMAL', sellerStock: D.stokShopee[i], shopeeStock: 0, reservedStock: 0, gone: false, goneAt: null, fetchedAt: jam(-0.2), holder: null, ...o });
  const links = (args = {}) => {
    const items = new Set([...D.panel, ...(args.p_extra_item_ids || []), ...D.tautan.map((t) => t.itemId)]);
    const listing = (t) => ({ listingId: t.id, variantId: t.variantId, itemId: t.itemId, modelId: t.modelId, status: D.jeda ? 'jeda' : 'aktif', matchSource: t.sumber, variantExists: true, pauseReason: null, lastPushedStock: STOK[V.indexOf(t.variantId)], lastPushedAt: jam(-0.1), matchedAt: jam(-1), queue: null, last: { state: 'selesai', doneAt: jam(-0.1), sentValue: STOK[V.indexOf(t.variantId)] } });
    return { product: { id: PROD, name: 'Gamis Aruna', productType: 'ready_stock', isManual: false, isActive: true, isTestProduct: false },
      connections: [{ id: SH, environment: 'live', status: 'aktif', syncStock: true, syncOrders: true, stockBuffer: 0, remoteShopId: 990011223, remoteShopName: 'Naura Daily Shopee' }], connectionId: SH,
      variants: V.map((v, i) => ({ variantId: v, name: NAMA[i], sku: SKU[i], stock: STOK[i], openQty: 0, isActive: true, optionIds: [OPT[i]] })),
      listings: D.tautan.map(listing), models: [...items].flatMap((it) => [0, 1].map((i) => { const t = D.tautan.find((x) => x.itemId === it && x.modelId === it * 10 + i); return model(it, i, t ? { sellerStock: STOK[V.indexOf(t.variantId)], holder: { listingId: t.id, variantId: t.variantId, status: 'aktif', productId: PROD, productName: 'Gamis Aruna', variantName: NAMA[V.indexOf(t.variantId)] } } : {}); })).concat(D.ketiga && items.has(ITEM) ? [{ ...model(ITEM, 0), ...maroon }] : []), pause: D.jeda };
  };
  const preview = () => ({ categoryPath: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', attributes: [{ name: 'Bahan', value: 'Katun', auto: true }, { name: 'Negara Asal', value: 'Indonesia', auto: true }], brand: 'Tanpa merek', brandNote: 'Merek Naura Daily belum ada di Shopee.', brandId: 0, markupPercent: 10, prices: [{ label: 'Black', before: 168000, after: 185000 }, { label: 'Navy', before: 168000, after: 185000 }], weightKg: 0.5, dimension: '30 × 25 × 5 cm', sizeChart: D.panduan ? 'Foto panduan ukuran produk' : 'Gambar bawaan toko', channels: ['Reguler (Cashless)', 'Hemat Kargo', 'Instan'], photoUrls: D.foto ? [D.foto] : [], tiers: [{ name: 'Warna', options: NAMA }], models: NAMA.map((n, i) => ({ label: n, sku: SKU[i], stock: STOK[i], filler: false })), stock: STOK[0] + STOK[1], descriptionNote: null, descriptionRemoved: [], symbolsRemoved: [] });
  const asal = (state, x = {}) => ({ id: id(700), state, uji: false, mode: 'otomatis', itemId: null, sendStartedAt: null, lastError: null, lastErrorCode: null, deletedAt: null, linkResult: null, ...x });
  const RPC = {
    admin_mp_api_product_links: links,
    admin_mp_api_search_remote_items: () => [{ itemId: ITEM, itemName: 'Gamis Aruna Premium', itemSku: 'GMSRA', models: D.ketiga ? 3 : 2, skus: [0, 1].map((i) => (lain(ITEM, i) ? `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` : SKU[i])).concat(D.ketiga ? ['GMSYR1'] : []), linked: 0 }, { itemId: ITEM2, itemName: 'Gamis Aruna Busui', itemSku: 'ARUNA-BSI', models: 2, skus: ['ARN-BL', 'ARN-NA'], linked: 0 }],
    admin_mp_api_save_product_links: (a) => { console.log('  TIRUAN simpan tautan', JSON.stringify(a.p_links)); D.tautan = a.p_links.filter((l) => l.itemId ?? l.item_id).map((l, i) => { const it = l.itemId ?? l.item_id; D.panel = [...new Set([...D.panel, it])]; return { id: id(10 + i), variantId: l.variantId ?? l.variant_id, itemId: it, modelId: l.modelId ?? l.model_id, sumber: lain(it, (l.modelId ?? l.model_id) % 10) ? 'manual' : 'sku_otomatis' }; }); return { linked: D.tautan.length, notSynced: 0, added: D.tautan.length, removed: 0, moved: 0, switched: 0, paused: false }; },
    admin_mp_api_set_product_pause: (a) => { D.jeda = a.p_paused ? { pausedAt: jam(0), note: a.p_note, pausedByName: 'Sari Wijaya' } : null; return { listings: D.tautan.length, queued: D.tautan.length }; },
    admin_mp_api_variant_history: () => [{ at: jam(-0.1), kind: 'kirim', state: 'selesai', value: 12, itemName: 'Gamis Aruna Premium' }, { at: jam(-3), kind: 'pesanan', orderNo: '261225AB12CD34', qty: 1, balanceAfter: 12, auto: true, movementType: 'sale' }, { at: jam(-3.1), kind: 'kirim', state: 'selesai', value: 13, itemName: 'Gamis Aruna Premium' }],
    admin_mp_api_sku_sync_plan: () => D.tautan.filter((t) => lain(t.itemId, t.modelId % 10)).map((t) => { const i = V.indexOf(t.variantId); return { listingId: t.id, itemId: t.itemId, modelId: t.modelId, variantId: t.variantId, variantName: NAMA[i], itemName: 'Gamis Aruna Premium', modelName: NAMA[i], websiteSku: SKU[i], shopeeSku: `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` }; }),
    admin_mp_api_set_product_size_guide: (a) => { D.panduan = `${FOTO}ukuran.jpg`; D.saatPanduan?.(); return { set: a.p_product_ids, skipped: [] }; },
    admin_mp_api_product_category: () => ({ productId: PROD, webCategory: 'Gamis', own: D.kategori === 'web' ? null : { id: 101, name: 'Gamis Set', path: 'Fashion Muslim > Pakaian Muslim Wanita > Set Muslim', source: 'saran' }, pair: { id: 100, name: 'Gamis', path: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis' }, onShopee: 0 }),
    admin_mp_api_set_product_category: () => { D.kategori = 'sendiri'; return { changed: 1, total: 1 }; },
    admin_mp_api_clear_product_category: () => { D.kategori = 'web'; return { changed: 1, total: 1 }; },
    admin_mp_api_product_size_guide: () => ({ productId: PROD, media: D.panduan ? [{ id: id(77), media_type: 'image', is_size_guide: true, media_url: D.panduan, storage_path: null, sort_order: 9 }] : [], hasPhoto: true, override: null, shopDefault: null, limit: { mandatory: true, image: true, template: false }, categoryPath: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', onShopee: 0 }),
    ...(awal.rpc || {}),
  };
  const STATUS = { 'Gamis Aruna': ['semua', 'semua'], 'Hijab Paris': ['sebagian', 'belum'], 'Gamis Zahra': ['dijeda', 'semua'], 'Kerudung Kirana': ['belum', 'belum'], 'Tunik Kirana': ['bermasalah', 'sebagian'], 'Gamis Safira (Ready)': ['semua', 'semua'], 'Khimar Salma': ['belum', 'semua'], 'Gamis Zahira': ['bermasalah', 'semua'], 'Tunik Alesha': ['belum', 'belum'], ...(D.daftar || {}) };
  const nyata = {}; // id produk → nama, dari daftar toko contoh
  RPC.admin_mp_api_product_link_states = (a) => ({ connected: true, states: Object.fromEntries((a.p_product_ids || []).map((x) => [x, STATUS[nyata[x]]?.[0] ?? 'belum'])) });
  RPC.admin_mp_tt_product_link_states = (a) => ({ connected: true, states: Object.fromEntries((a.p_product_ids || []).map((x) => [x, STATUS[nyata[x]]?.[1] ?? 'belum'])) });
  const rute = {
    '/api/admin/marketplace/shopee/export': (b) => {
      if (b.action === 'cek' && D.cekKosong) { D.cekKosong = false; return { readiness: null, status: { origin: null }, refError: null, defaultMode: 'otomatis', defaultShowAfter: false }; }
      if (D.paksa) { const x = D.paksa(b); if (x) { D.buat = x.origin; return { result: x, readiness: { ready: true, uji: false, blockers: [], warnings: [], preview: null }, status: { origin: x.origin }, refError: null, defaultMode: 'langkah', defaultShowAfter: false }; } }
      if (b.action === 'cek') return { readiness: D.halang ? { ready: false, uji: false, blockers: D.halang, warnings: [], preview: null } : { ready: true, uji: false, blockers: [], warnings: [], preview: preview() }, status: { origin: D.buat }, refError: null, defaultMode: D.izin ? 'langkah' : 'otomatis', defaultShowAfter: false };
      const T = ['foto', 'mengirim', 'variasi', 'menautkan', 'selesai']; if (b.action === 'mulai') D.langkah = 0; else D.langkah++;
      const s = T[Math.min(D.langkah, 4)]; D.buat = asal(s, D.langkah > 1 ? { itemId: ITEM, ...(s === 'selesai' ? { linkResult: { status: 'aktif' } } : {}) } : {});
      if (s === 'selesai') D.tautan = V.map((v, i) => ({ id: id(20 + i), variantId: v, itemId: ITEM, modelId: ITEM * 10 + i, sumber: 'sku_otomatis' }));
      return { result: { status: s === 'selesai' ? 'selesai' : 'berjalan', origin: D.buat, pending: null, message: null, retryInMs: 2000 } };
    },
    '/api/admin/marketplace/shopee/sku-sync': (b) => { const p = RPC.admin_mp_api_sku_sync_plan().filter((r) => b.listingIds.includes(r.listingId)); D.skuSama = true; return { results: p.map((r) => ({ listingId: r.listingId, variantId: r.variantId, itemId: r.itemId, modelId: r.modelId, from: r.shopeeSku, to: r.websiteSku, ok: true, error: null, pending: false })) }; },
    '/api/admin/marketplace/shopee/reference': (b) => ({ kind: b.kind, key: 'kategori', fetchedAt: jam(-30), expiresAt: jam(300), complete: true, cached: true, payload: { leaves: 1900 } }),
    '/api/admin/marketplace/shopee/catalog/refresh': () => ({ items: 1, upserted: 2, gone: 0 }),
    '/api/admin/marketplace/shopee/category-suggest': () => ({ names: ['Gamis Aruna'], suggestions: [{ id: 100, name: 'Gamis', path: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', hits: 5 }, { id: 101, name: 'Set Muslim', path: 'Fashion Muslim > Pakaian Muslim Wanita > Set Muslim', hits: 2 }] }),
    ...(awal.rute || {}),
  };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*, authorization, apikey, content-type, content-profile, x-client-info, accept-profile, prefer, x-supabase-api-version', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    const foto = decodeURIComponent(q.url()).match(/a20\/(\w+)\.jpg/); if (foto) return r.fulfill({ path: path.join(__dirname, 'aset/A20', `${foto[1]}.jpg`), contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' } });
    if (/\/object\/sign\//.test(p)) return m === 'POST' ? jawab(r, (q.postDataJSON()?.paths || []).map((x) => ({ path: x, error: null, signedURL: `/object/sign/marketplace-pack-photos/a20/paket.jpg?token=t` }))) : r.fulfill({ path: path.join(__dirname, 'aset/A20/paket.jpg'), contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' } });
    if (rute[p]) return jawab(r, await rute[p](m === 'GET' ? Object.fromEntries(u.searchParams) : isiJSON(q)));
    if (/^\/api\/admin\/marketplace\//.test(p)) { console.log(`  BELUM ADA ${m} ${p}`); return jawab(r, { error: 'belum ada' }, 400); }
    const x = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (x) {
      const [, rpc, t] = x;
      if (rpc && /^admin_mp_/.test(t)) { const f = RPC[t]; if (!f) { console.log(`  BELUM ADA ${t} ${(q.postData() || '').slice(0, 160)}`); return jawab(r, { message: 'belum ada' }, 400); } return jawab(r, typeof f === 'function' ? await f(q.postDataJSON() || {}) : f); }
      if (rpc && /^(log_|admin_(set|save|update|delete|create)|set_|save_|update_|delete_|create_|mark_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
      if (t === 'admin_products' && u.searchParams.has('is_manual')) { // daftar Produk: hanya produk contoh yang dipakai episode ini, Gamis Aruna disisipkan
        const saring = (k) => (u.searchParams.get(k) || '').match(/\((.*)\)/)?.[1].split(',').map((x) => x.replace(/"/g, '')), sh = saring('shopee_link_state'), tt = saring('tiktok_link_state'), cari = decodeURIComponent(u.searchParams.getAll('or').join(' ')).match(/%([^%]+)%/)?.[1]?.toLowerCase();
        for (const k of ['shopee_link_state', 'tiktok_link_state', 'or', 'offset', 'limit']) u.searchParams.delete(k); if (!/ready_stock/.test(u.search)) return r.fallback();
        const h = await r.fetch({ url: u.href, headers: { ...q.headers(), range: '0-99' } }), semua = await h.json();
        const contoh = semua.find((x) => x.name === 'Gamis Zahra'); let b = [{ ...contoh, id: PROD, name: 'Gamis Aruna', slug: 'gamis-aruna', price_normal: 168000, product_media: [{ media_url: `${FOTO}produk.jpg`, storage_path: null, is_cover: true, media_type: 'image', sort_order: 0 }] }, ...semua].filter((x) => STATUS[x.name]).sort((a, c) => Object.keys(STATUS).indexOf(a.name) - Object.keys(STATUS).indexOf(c.name));
        for (const x of b) nyata[x.id] = x.name;
        const kunci = { semua: 'semua', sebagian: 'sebagian', dijeda: 'dijeda', bermasalah: 'bermasalah', belum: 'belum' };
        b = b.filter((x) => (!sh || sh.includes(kunci[STATUS[x.name][0]])) && (!tt || tt.includes(kunci[STATUS[x.name][1]])) && (!cari || x.name.toLowerCase().includes(cari)));
        return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': q.headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-expose-headers': 'content-range', 'content-range': `0-${Math.max(0, b.length - 1)}/${b.length}` }, contentType: 'application/json', body: JSON.stringify(b) });
      }
      if (rpc && t === 'admin_product_variant_summary') { const h = await r.fetch(), b = await h.json(); return r.fulfill({ response: h, json: [...b.filter((x) => x.product_id !== PROD), { product_id: PROD, total_stock: 21, price_from: 168000 }] }); }
      if (u.search.includes(PROD) && ['admin_products', 'products', 'variant_groups', 'admin_product_variants', 'product_variants', 'product_media'].includes(t)) {
        const h = await r.fetch(); let b = await h.json();
        if (t === 'admin_products' || t === 'products') { const f = (a) => ({ ...a, product_type: 'ready_stock', ...('status' in a ? { status: 'READY STOCK' } : {}), category: 'Gamis', ...('price_normal' in a ? { price_normal: 168000 } : {}), ...('variable_stock' in a ? { variable_stock: true, preorder_deadline: null, dp_required: false } : {}) }); b = Array.isArray(b) ? b.map(f) : f(b); }
        if (t === 'variant_groups') b = [{ ...b[0], variant_options: OPT.map((o, i) => ({ ...b[1].variant_options[i], id: o, group_id: G, name: NAMA[i], sort_order: i })) }];
        if ((t === 'admin_product_variants' || t === 'product_variants') && Array.isArray(b)) b = b.map((v) => { const i = V.indexOf(v.id); return { ...v, name: NAMA[i], option_ids: [OPT[i]], sku: SKU[i], stock: STOK[i], ...('price_normal' in v ? { price_normal: 168000 } : {}) }; });
        if (t === 'product_media') { b = b.slice(0, 1).map((x) => ({ ...x, media_url: `${FOTO}produk.jpg` })); D.foto = `${FOTO}produk.jpg`; }
        return r.fulfill({ response: h, json: b });
      }
    } else if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } else if (/\/storage\/v1\/object\/sign\//.test(p) && m === 'POST') { let b = {}; try { b = r.request().postDataJSON() || {}; } catch {} const s = '/object/public/product-media/a20/paket.jpg'; return jawab(r, b.paths ? b.paths.map((x) => ({ path: x, signedURL: s, error: null })) : { signedURL: s }); } else if (/\/storage\/v1\//.test(p) && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR unggah ${p}`); return jawab(r, { Key: 'x' }); }
    return r.fallback();
  });
  D.asal = asal; return D;
};
Object.assign(module.exports, { FOTO, PROD, V, SH, TT, ITEM, ITEM2, id, jam });
