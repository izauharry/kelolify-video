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
const jam = (h) => new Date(Date.now() + h * 36e5).toISOString();

module.exports = async function tiruan(page, awal = {}) {
  const D = { panel: [], tautan: [], sinkron: false, jeda: null, kategori: 'web', panduan: false, buat: null, langkah: 0, skuBeda: false, stokShopee: [5, 5], ...awal };
  const model = (item, i, o = {}) => ({ itemId: item, modelId: item * 10 + i, itemName: item === ITEM ? 'Gamis Aruna Premium' : 'Gamis Aruna Busui', modelName: NAMA[i], itemSku: item === ITEM ? 'GMSRA' : 'ARUNA-BSI', modelSku: D.skuBeda || item === ITEM2 ? `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` : SKU[i], skuKey: D.skuBeda || item === ITEM2 ? `ARN-${NAMA[i].slice(0, 2).toUpperCase()}` : SKU[i], itemStatus: 'NORMAL', sellerStock: D.stokShopee[i], shopeeStock: 0, reservedStock: 0, gone: false, goneAt: null, fetchedAt: jam(-0.2), holder: null, ...o });
  const links = (args = {}) => {
    const items = new Set([...D.panel, ...(args.p_extra_item_ids || []), ...D.tautan.map((t) => t.itemId)]);
    const listing = (t) => ({ listingId: t.id, variantId: t.variantId, itemId: t.itemId, modelId: t.modelId, status: D.jeda ? 'jeda' : 'aktif', matchSource: t.sumber, variantExists: true, pauseReason: null, lastPushedStock: STOK[V.indexOf(t.variantId)], lastPushedAt: jam(-0.1), matchedAt: jam(-1), queue: null, last: { state: 'selesai', doneAt: jam(-0.1), sentValue: STOK[V.indexOf(t.variantId)] } });
    return { product: { id: PROD, name: 'Gamis Aruna', productType: 'ready_stock', isManual: false, isActive: true, isTestProduct: false },
      connections: [{ id: SH, environment: 'live', status: 'aktif', syncStock: true, syncOrders: true, stockBuffer: 0, remoteShopId: 990011223, remoteShopName: 'Naura Daily Shopee' }], connectionId: SH,
      variants: V.map((v, i) => ({ variantId: v, name: NAMA[i], sku: SKU[i], stock: STOK[i], openQty: 0, isActive: true, optionIds: [OPT[i]] })),
      listings: D.tautan.map(listing), models: [...items].flatMap((it) => [0, 1].map((i) => { const t = D.tautan.find((x) => x.itemId === it && x.modelId === it * 10 + i); return model(it, i, t ? { sellerStock: STOK[V.indexOf(t.variantId)], holder: { listingId: t.id, variantId: t.variantId, status: 'aktif', productId: PROD, productName: 'Gamis Aruna', variantName: NAMA[V.indexOf(t.variantId)] } } : {}); })), pause: D.jeda };
  };
  const preview = () => ({ categoryPath: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', attributes: [{ name: 'Bahan', value: 'Katun', auto: true }, { name: 'Negara Asal', value: 'Indonesia', auto: true }], brand: 'Tanpa merek', brandNote: 'Merek Naura Daily belum ada di Shopee.', brandId: 0, markupPercent: 10, prices: [{ label: 'Black', before: 200000, after: 220000 }, { label: 'Navy', before: 200000, after: 220000 }], weightKg: 0.5, dimension: '30 × 25 × 5 cm', sizeChart: D.panduan ? 'Foto panduan ukuran produk' : 'Gambar bawaan toko', channels: ['Reguler (Cashless)', 'Hemat Kargo', 'Instan'], photoUrls: D.foto ? [D.foto] : [], tiers: [{ name: 'Warna', options: NAMA }], models: NAMA.map((n, i) => ({ label: n, sku: SKU[i], stock: STOK[i], filler: false })), stock: STOK[0] + STOK[1], descriptionNote: null, descriptionRemoved: [], symbolsRemoved: [] });
  const asal = (state, x = {}) => ({ id: id(700), state, uji: false, mode: 'otomatis', itemId: null, sendStartedAt: null, lastError: null, lastErrorCode: null, deletedAt: null, linkResult: null, ...x });
  const RPC = {
    admin_mp_api_product_links: links,
    admin_mp_api_search_remote_items: () => [{ itemId: ITEM, itemName: 'Gamis Aruna Premium', itemSku: 'GMSRA', models: 2, skus: SKU, linked: 0 }, { itemId: ITEM2, itemName: 'Gamis Aruna Busui', itemSku: 'ARUNA-BSI', models: 2, skus: ['ARN-BL', 'ARN-NA'], linked: 0 }],
    admin_mp_api_save_product_links: (a) => { console.log('  TIRUAN simpan tautan', JSON.stringify(a.p_links)); D.tautan = a.p_links.filter((l) => l.itemId ?? l.item_id).map((l, i) => { const it = l.itemId ?? l.item_id; D.panel = [...new Set([...D.panel, it])]; return { id: id(10 + i), variantId: l.variantId ?? l.variant_id, itemId: it, modelId: l.modelId ?? l.model_id, sumber: D.skuBeda || it === ITEM2 ? 'manual' : 'sku_otomatis' }; }); return { linked: D.tautan.length, notSynced: 0, added: D.tautan.length, removed: 0, moved: 0, switched: 0, paused: false }; },
    admin_mp_api_set_product_pause: (a) => { D.jeda = a.p_paused ? { pausedAt: jam(0), note: a.p_note, pausedByName: 'Sari Wijaya' } : null; return { listings: D.tautan.length, queued: D.tautan.length }; },
    admin_mp_api_variant_history: () => [],
    admin_mp_api_sku_sync_plan: () => [],
    admin_mp_api_product_category: () => ({ productId: PROD, webCategory: 'Gamis', own: D.kategori === 'web' ? null : { id: 101, name: 'Gamis Set', path: 'Fashion Muslim > Pakaian Muslim Wanita > Set Muslim', source: 'saran' }, pair: { id: 100, name: 'Gamis', path: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis' }, onShopee: 0 }),
    admin_mp_api_set_product_category: () => { D.kategori = 'sendiri'; return { changed: 1, total: 1 }; },
    admin_mp_api_clear_product_category: () => { D.kategori = 'web'; return { changed: 1, total: 1 }; },
    admin_mp_api_product_size_guide: () => ({ productId: PROD, product: D.panduan ? { path: D.panduan, url: D.panduan } : null, hasPhoto: true, override: null, shopDefault: null, limit: { mandatory: true, supportImage: true }, categoryPath: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', onShopee: 0 }),
    ...(awal.rpc || {}),
  };
  const rute = {
    '/api/admin/marketplace/shopee/export': (b) => {
      if (b.action === 'cek') return { readiness: D.halang ? { ready: false, uji: false, blockers: D.halang, warnings: [], preview: null } : { ready: true, uji: false, blockers: [], warnings: [], preview: preview() }, status: { origin: D.buat }, refError: null, defaultMode: D.izin ? 'langkah' : 'otomatis', defaultShowAfter: false };
      const T = ['foto', 'mengirim', 'variasi', 'menautkan', 'selesai']; if (b.action === 'mulai') D.langkah = 0; else D.langkah++;
      const s = T[Math.min(D.langkah, 4)]; D.buat = asal(s, D.langkah > 1 ? { itemId: ITEM, ...(s === 'selesai' ? { linkResult: { status: 'aktif' } } : {}) } : {});
      if (s === 'selesai') D.tautan = V.map((v, i) => ({ id: id(20 + i), variantId: v, itemId: ITEM, modelId: ITEM * 10 + i, sumber: 'sku_otomatis' }));
      return { result: { status: s === 'selesai' ? 'selesai' : 'berjalan', origin: D.buat, pending: null, message: null, retryInMs: 2000 } };
    },
    '/api/admin/marketplace/shopee/catalog/refresh': () => ({ items: 1, upserted: 2, gone: 0 }),
    '/api/admin/marketplace/shopee/category-suggest': () => ({ names: ['Gamis Aruna'], suggestions: [{ id: 100, name: 'Gamis', path: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis', hits: 5 }, { id: 101, name: 'Set Muslim', path: 'Fashion Muslim > Pakaian Muslim Wanita > Set Muslim', hits: 2 }] }),
    ...(awal.rute || {}),
  };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*, authorization, apikey, content-type, content-profile, x-client-info, accept-profile, prefer, x-supabase-api-version', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    if (rute[p]) return jawab(r, await rute[p](m === 'GET' ? Object.fromEntries(u.searchParams) : (q.postDataJSON?.() ?? {})));
    if (/^\/api\/admin\/marketplace\//.test(p)) { console.log(`  BELUM ADA ${m} ${p}`); return jawab(r, { error: 'belum ada' }, 400); }
    const x = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (x) {
      const [, rpc, t] = x;
      if (rpc && /^admin_mp_/.test(t)) { const f = RPC[t]; if (!f) { console.log(`  BELUM ADA ${t} ${(q.postData() || '').slice(0, 160)}`); return jawab(r, { message: 'belum ada' }, 400); } return jawab(r, typeof f === 'function' ? await f(q.postDataJSON() || {}) : f); }
      if (rpc && /^(log_|admin_(set|save|update|delete|create)|set_|save_|update_|delete_|create_|mark_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
      if (u.search.includes(PROD) && ['admin_products', 'products', 'variant_groups', 'admin_product_variants', 'product_media'].includes(t)) {
        const h = await r.fetch(); let b = await h.json();
        if (t === 'admin_products' || t === 'products') { const f = (a) => ({ ...a, product_type: 'ready_stock', ...('status' in a ? { status: 'READY STOCK' } : {}), category: 'Gamis', ...('variable_stock' in a ? { variable_stock: true, preorder_deadline: null, dp_required: false } : {}) }); b = Array.isArray(b) ? b.map(f) : f(b); }
        if (t === 'variant_groups') b = [{ ...b[0], variant_options: OPT.map((o, i) => ({ ...b[1].variant_options[i], id: o, group_id: G, name: NAMA[i], sort_order: i })) }];
        if (t === 'admin_product_variants') b = b.map((v) => { const i = V.indexOf(v.id); return { ...v, name: NAMA[i], option_ids: [OPT[i]], sku: SKU[i], stock: STOK[i] }; });
        if (t === 'product_media') D.foto = b[0]?.media_url;
        return r.fulfill({ response: h, json: b });
      }
    } else if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } else if (/\/storage\/v1\//.test(p) && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR unggah ${p}`); return jawab(r, { Key: 'x' }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { PROD, V, SH, TT, ITEM, ITEM2, id, jam });
