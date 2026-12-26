/**
 * Penyaring jawaban server A30 (hanya di peramban perekam, data toko tidak berubah). Yang tampil: lima produk Aluna Daily, ditambah sedikit
 * produk pembanding yang namanya diganti (Kumala). `o.tulis` = klik bertanda (*) boleh menyimpan; selain itu semua tulisan diblokir.
 *   o.sebagian = Outer Aluna seolah baru sebagian disetor (k26) · o.besok, o.lewat = contoh baris Pusat Tindakan (k59–61)
 *   o.lengkap = Rok Aluna seolah sudah datang semua, tampil di sub-kolom Ready (k180–183) · o.belumPindah = 2 pcs masih di kartu Sisa PO (k146–147)
 *   o.sendiri = Tunik Aluna seolah Produksi Sendiri (k88–93) · o.hitung = angka kartu Pusat Tindakan
 */
const a21 = require('./A21-tiruan.cjs');
const ID = { outer: '92b35511-47a0-49e5-89cc-783086ef5d92', gamis: 'e8beb7d8-d4e8-4d29-ac41-e2403d1e8f41', tunik: '90bcf76b-e813-40aa-8a49-576bd351c60a', rok: '333e7052-3d3c-4826-ae32-8fe926c52f8d', khimar: '52669b09-42e9-42b1-a24e-f25c4b28c79f' };
const SAYA = '5f1d2c31-6ce3-44b8-98ca-1a47b3767661', ALUNA = '9b703a37-6acb-473a-9a97-a1a627530940', BCA = '6bfd5d6f-874a-4c47-a1fe-0fa35352925b';
const PRODUK = /^(Outer|Gamis|Tunik|Rok|Khimar) Aluna( \(Ready\))?$/, MEREK = /^(Hawa|Kumala|Silvi|Sita|Aluna Daily|Arumy|Izeta)$/, ADMIN = /^(admin|Dewi|Siska)$/;
/** Produk toko contoh lain yang boleh tampil, dengan nama dan merek pembanding. */
const GANTI = { '6433b46e-e784-4fe4-80e7-35c6faad7efd': ['Blouse Kirana', 'Kumala'], '2822f6e5-6aa5-4d12-9f85-be4df22f8df8': ['Gamis Nadira', 'Kumala'], '46ddb961-bcf3-4382-bedc-faec5bb0e85d': ['Tunik Nadira', 'Kumala'],
  'db9b05bd-a974-41d8-8c2d-aaa3301f58be': ['Rok Plisket Aluna', 'Aluna Daily'], '830582f1-5dfc-410a-a2c2-ef52e9f13846': ['Tunik Kancing Aluna', 'Aluna Daily'], 'ec52c2dc-bd02-4c20-bd36-c82da2e65bd4': ['Gamis Nayra', 'Kumala'] };
const TULIS = /^(admin_(record|pay|set|save|delete|refund|create|update_(?!new_count)|void|add|upsert|submit|mark|move|transfer|cancel|close|action_center_(mark|unmark))|submit_|close_|mark_|post_|copy_|refund_|set_|update_|delete_|move_|create_|insert_|log_)/;

module.exports = async function siap(R, o = {}) {
  const ctx = R.page.context(); await a21(R.page, { tulis: true, print: [a21.A4, a21.ROLL] });
  await ctx.addInitScript(() => { if (window.top !== window || window.__waPasang) return; window.__waPasang = 1; const asli = window.open; window.open = (u, ...x) => (/wa\.me|whatsapp/i.test(String(u)) ? ((window.__wa = String(u)), null) : asli.call(window, u, ...x)); addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="wa.me"],a[href*="whatsapp"]'); if (a) { e.preventDefault(); window.__wa = a.href; } }, true); });
  const boleh = (x) => PRODUK.test(x) || false, lain = (id) => (o.lain === false ? null : GANTI[id]);
  const nama = (x, kn, kb, id) => { const g = lain(id); if (g) { x[kn] = g[0]; if (kb in x) x[kb] = g[1]; if (g[1] === 'Aluna Daily' && 'preorder_deadline' in x) x.preorder_deadline = '2026-12-27'; return true; } return boleh(x[kn]); };
  const baris = (nm, pcs, d) => ({ key: `a30-${nm}`, pcs, amount: null, detail: { merek: 'Aluna Daily', product_name: nm, product_id: ID.outer, pesanan: 3, pelanggan: 3, ...d.detail }, ref_at: d.ref ?? null, source: null, status: d.status ?? null, target: { layar: 'po', product_id: ID.outer }, age_band: d.umur == null ? null : 'netral', age_days: d.umur ?? null, followup: null, unpriced: null, customer_id: null, customer_name: null, customer_phone: null, customer_store_name: null });
  const DAFTAR = (b, q) => {
    b.rows = b.rows.filter((r) => !r.detail?.product_name || boleh(r.detail.product_name));
    if (q.p_category === 'po_menunggu_produksi' && o.lewat) b.rows.push(baris('Blazer Aluna', 9, { status: 'lewat_jadwal', umur: 1, ref: '2026-12-25T17:00:00+00:00', detail: { langkah: 'tutup_po', ditutup_at: null, rencana_tutup: '2026-12-25' } }));
    if (q.p_category === 'closed_po_hari_ini' && o.besok) { if (q.p_filter?.status === 'besok') b.rows = [baris('Rok Plisket Aluna', 11, { status: 'besok', detail: { tutup_po: '2026-12-27' } }), baris('Tunik Kancing Aluna', 7, { status: 'besok', detail: { tutup_po: '2026-12-27' } })]; b.facets.by_status = { besok: { rows: 2, units: 2, amount: 0 } }; }
    const n = b.rows.length, t = b.rows.reduce((a, r) => a + (r.pcs || 0), 0);
    if (b.unit === 'produk') {
      b.views.perlu = { rows: n, units: n }; Object.assign(b.totals, { rows: n, units: n, pcs: t });
      if (q.p_category === 'po_menunggu_produksi') { const f = {}; for (const r of b.rows) { f[r.status] ??= { rows: 0, units: 0, amount: 0 }; f[r.status].rows++; f[r.status].units++; } b.facets.by_status = f; const s = q.p_filter?.status; if (s) b.rows = b.rows.filter((r) => r.status === s); }
    }
    return b;
  };
  const HITUNG = { po_menunggu_produksi: [1, 8, 0], po_lewat_estimasi: [1, 15, 16], ready_sebagian: [1, 4, 0], ...o.hitung };
  const ringkas = (b) => { for (const c of b.categories ?? []) if (HITUNG[c.id]) { const [n, pcs, hari] = HITUNG[c.id]; Object.assign(c, { rows: n, units: n, pcs, oldest_days: hari, lewat_7: hari > 7 ? n : 0, lewat_14: hari > 14 ? n : 0 }); if (c.id === 'po_menunggu_produksi') c.by_status = { belum_submit: { rows: n, units: n, amount: 0 } }; } return b; };
  const T = {
    get_closed_po_summary: (b) => { const h = b.filter((x) => nama(x, 'product_name', 'brand', x.product_id)); if (o.sebagian) for (const x of h) if (x.product_id === ID.outer && /^M/.test(x.variant_name)) Object.assign(x, { submitted_qty: x.pending_qty, pending_qty: 0, submitted_at: '2026-12-26T02:00:00+00:00', production_status: 'in_production' }); return h; },
    admin_products: (b) => b.filter((x) => !x.name || nama(x, 'name', 'brand', x.id)).map((x) => (o.sendiri && x.id === ID.tunik && 'production_cost_mode' in x ? { ...x, production_cost_mode: o.sendiri } : x)),
    products: (b, q, u) => b.filter((x) => !x.name || nama(x, 'name', 'brand', x.id)).filter((x) => x.brand !== 'Aluna Daily' || !/category,segment/.test(u) || Object.values(ID).includes(x.id)),
    admin_action_center_list: DAFTAR, admin_action_center_summary: ringkas,
    admin_action_center_top: (b) => ({ ...b, customers: [] }),
    brand_handlers: (b) => { const h = b.filter((x) => x.brand_id === ALUNA); if (o.handler && !h.length) h.push({ brand_id: ALUNA, admin_id: SAYA, product_brands: { name: 'Aluna Daily' } }); const k = b.find((x) => x.admin_id.startsWith('e1b70702')); if (k) h.push({ ...k, ...(k.product_brands ? { product_brands: { name: 'Kumala' } } : {}), brand_id: k.brand_id }); return h; },
    orders: (b, q, u) => (/products!inner/.test(u) && /product_media|estimated_ready/.test(u) ? b.filter((x) => !x.products?.name || nama(x.products, 'name', 'brand', x.product_id)) : b),
    po_surplus_moves: (b) => (o.belumPindah ? b.filter((x) => x.kind !== 'pindah') : b),
    product_brands: (b) => b.filter((x) => !x.name || MEREK.test(x.name)),
    profiles: (b) => b.filter((x) => !x.full_name || ADMIN.test(x.full_name)),
    production_costs: (b) => b.filter((x) => !x.product_id || Object.values(ID).includes(x.product_id) || lain(x.product_id)).map((x) => (/Naura Daily/.test(x.fund_source_label ?? '') ? { ...x, fund_source_label: x.fund_source_label.replace('Naura Daily', 'Kumala') } : x)),
    payment_accounts: (b) => b.filter((x) => !x.id || x.id === BCA), bank_balances: (b) => b.filter((x) => !x.payment_account_id || x.payment_account_id === BCA),
  };
  await ctx.route(/\/rest\/v1\//, async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), [, rpc, t] = u.pathname.match(/\/rest\/v1\/(rpc\/)?(\w+)/) ?? []; if (m === 'OPTIONS') return r.fallback();
    const nulis = rpc ? TULIS.test(t) : m !== 'GET' && m !== 'HEAD';
    if (nulis) { console.log(`  ${o.tulis ? 'MENYIMPAN' : 'DIBLOKIR'} ${m} ${t} ${(q.postData() ?? '').slice(0, 200)}`); return o.tulis ? r.fallback() : r.abort(); }
    if (!T[t] || m === 'HEAD') return r.fallback();
    const penuh = o.lengkap && t === 'products' && /READY LENGKAP/.test(decodeURIComponent(u.search).replace(/\+/g, ' ')) && /product_variants/.test(u.search); if (penuh) { u.searchParams.delete('status'); u.searchParams.set('id', `eq.${ID.rok}`); }
    const h = await r.fetch(penuh ? { url: u.href } : {}); let b = await h.json().catch(() => null); if (b === null) return r.fulfill({ response: h });
    const satu = !Array.isArray(b) && !rpc; let isi = {}; try { isi = q.postDataJSON() ?? {}; } catch {}
    b = T[t](satu ? [b] : b, isi, decodeURIComponent(u.search)); if (penuh) for (const x of b) { x.status = 'READY LENGKAP'; for (const v of x.product_variants) v.qty_arrived = v.qty_ordered; for (const y of x.orders) if (y.status === 'Belum Ready') y.status = 'Ready'; } return r.fulfill({ response: h, json: satu ? b[0] ?? null : b });
  });
};
Object.assign(module.exports, { ID, SAYA, ALUNA, BCA });
