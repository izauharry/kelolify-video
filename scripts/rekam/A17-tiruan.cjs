/**
 * Data tiruan A17 (dipasang di peramban perekam, bukan di toko). Setelan ekspedisi, rekening, dan gudang toko contoh tidak boleh berubah
 * (skill uji-skenario §2; toko yang sama dipakai A16), jadi semua tulisan dijawab di sini dan tidak pernah sampai ke server.
 * awal: { asal, aktif, toleransi, kargo, zona: 0|1|2|3, gudang, kurirGudang (id), multi, tukar (JNE YES di atas JNE REG) }
 */
const fs = require('fs'), path = require('path');
const id = (n) => `17a17a17-0000-4000-8000-${String(n).padStart(12, '0')}`;
const KARGO = id(1), JABAR = id(2), SEMUA = id(3), SURABAYA = id(4);
const ASAL = { area: 'IDNP9IDNC22IDND137IDZ40131', kunci: 'IDNP9IDNC22IDND137', label: 'Coblong, Bandung, Jawa Barat. 40131' };
const tangga = (zona, isi) => isi.map(([a, b, h], i) => ({ id: id(100 + Number(zona.slice(-2)) * 10 + i), zone_id: zona, min_weight_gram: a, max_weight_gram: b, price: h, sort_order: i }));

module.exports = async function tiruan(page, awal = {}) {
  const D = { asal: true, aktif: true, toleransi: 0, kargo: false, zona: 0, gudang: false, multi: false, tukar: false, kurirGudang: null, ...awal };
  let n = 500; const baru = () => id(++n);
  const T = { expeditions: [], expedition_zones: [], expedition_rate_tiers: [] }, ubah = {}, G = [];
  if (D.kargo) T.expeditions.push({ id: KARGO, name: 'Kargo Langganan', icon_url: null, is_active: true, sort_order: 99, biteship_courier_code: null, biteship_service_code: null, created_at: null });
  if (D.zona) { T.expedition_zones.push({ id: JABAR, expedition_id: KARGO, province_name: 'Jawa Barat', city_name: null, district_name: null, label: 'Jawa Barat · semua kab./kota', sort_order: 0 }); T.expedition_rate_tiers.push(...tangga(JABAR, [[0, 10000, 40000], [10001, 20000, 70000], ...(D.zona > 2 ? [[20001, null, 100000]] : [])])); }
  if (D.zona > 1) { T.expedition_zones.push({ id: SEMUA, expedition_id: KARGO, province_name: null, city_name: null, district_name: null, label: 'Semua wilayah', sort_order: 1 }); T.expedition_rate_tiers.push(...tangga(SEMUA, [[0, 10000, 90000], [10001, null, 150000]])); }
  const gudang = (o) => ({ id: SURABAYA, name: 'Gudang Surabaya', is_main: false, area_id: 'IDNP11IDNC434IDND5450IDZ60241', district_key: 'IDNP11IDNC434IDND5450', location_label: 'Wonokromo, Surabaya, Jawa Timur. 60241', address: '', counts_stock: true, expedition_ids: null, sort_order: 1, archived_at: null, product_count: 0, missing_weight_count: 0, ...o });
  if (D.gudang) G.push(gudang({ product_count: D.gudang === 'isi' ? 1 : 0, expedition_ids: D.kurirGudang }));
  D.setelan = { shipping_rate_enabled: String(!!D.aktif), shipping_origin_area_id: D.asal ? ASAL.area : '', shipping_origin_district_key: D.asal ? ASAL.kunci : '', shipping_origin_label: D.asal ? ASAL.label : '', shipping_weight_tolerance_gram: String(D.toleransi), multi_warehouse_enabled: String(!!D.multi) };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const kepala = (r) => ({ 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: kepala(r), contentType: 'application/json', body: status === 204 ? '' : JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    const rest = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (rest) {
      const [, rpc, t] = rest;
      if (!rpc && t in T) {
        const syarat = [...u.searchParams].filter(([, v]) => /^(eq|in)\./.test(v) );
        const cocok = (x) => syarat.every(([k, v]) => !(k in x) || (v.startsWith('eq.') ? String(x[k]) === v.slice(3) : v.slice(4, -1).split(',').map((s) => s.replace(/"/g, '')).includes(String(x[k]))));
        if (m === 'GET') {
          let isi = T[t];
          if (t === 'expeditions') { const h = await r.fetch(), b = await h.json(); D.asli = Array.isArray(b) ? b : D.asli; isi = [...(Array.isArray(b) ? b : [b]).filter(Boolean).map((x) => ({ ...x, is_active: true, ...ubah[x.id] })), ...isi];
            if (D.tukar) { const [a, b] = ['JNE REG', 'JNE YES'].map((s) => isi.find((x) => x.name === s)); if (a && b) [a.sort_order, b.sort_order] = [b.sort_order, a.sort_order]; } }
          const s = isi.filter(cocok).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || (a.min_weight_gram ?? 0) - (b.min_weight_gram ?? 0));
          return jawab(r, /pgrst\.object/.test(q.headers().accept || '') ? s[0] ?? null : s);
        }
        const b = q.postDataJSON?.() ?? {}; console.log(`  TIRUAN ${m} ${t}`);
        if (m === 'POST') { const x = (Array.isArray(b) ? b : [b]).map((y) => ({ id: t === 'expeditions' ? KARGO : t === 'expedition_zones' ? (y.province_name ? JABAR : SEMUA) : baru(), ...(t === 'expeditions' ? { icon_url: null, sort_order: 99, created_at: null } : {}), ...y })); T[t].push(...x); return jawab(r, x, 201); }
        if (m === 'PATCH') { T[t].filter(cocok).forEach((x) => Object.assign(x, b)); const i = u.searchParams.get('id')?.slice(3); if (t === 'expeditions' && i) ubah[i] = { ...ubah[i], ...b }; return jawab(r, null, 204); }
        if (m === 'DELETE') { T[t] = T[t].filter((x) => !cocok(x)); return jawab(r, null, 204); }
      }
      if (!rpc && t === 'site_settings') {
        if (m !== 'GET' && m !== 'HEAD') { for (const x of [].concat(q.postDataJSON())) D.setelan[x.key] = String(x.value); console.log('  TIRUAN simpan setelan'); return jawab(r, [], 201); }
        const h = await r.fetch(), b = await h.json(); if (!Array.isArray(b)) return r.fulfill({ response: h, json: b });
        const minta = u.searchParams.get('key'), ada = new Set(b.map((x) => x.key)), isi = b.map((x) => (x.key in D.setelan ? { ...x, value: D.setelan[x.key] } : x));
        for (const [k, v] of Object.entries(D.setelan)) if (!ada.has(k) && (!minta || minta.includes(k))) isi.push({ key: k, value: v });
        return r.fulfill({ response: h, json: isi });
      }
      if (rpc && t === 'admin_list_warehouses') { const h = await r.fetch(), b = await h.json(); return r.fulfill({ response: h, json: [...b.filter((x) => x.is_main).map((x) => ({ ...x, missing_weight_count: 0, product_count: (x.product_count ?? 0) - (G[0]?.product_count ?? 0) })), ...G] }); }
      if (rpc && t === 'admin_save_warehouse') { const x = q.postDataJSON(); console.log('  TIRUAN simpan gudang'); D.kurirGudang = x.p_expedition_ids; G.push(gudang({ name: x.p_name, area_id: x.p_area_id, district_key: x.p_district_key, location_label: x.p_location_label, address: x.p_warehouse_address, expedition_ids: x.p_expedition_ids })); return jawab(r, SURABAYA); }
      if (rpc && t === 'admin_set_products_warehouse') { console.log('  TIRUAN pindah gudang'); return jawab(r, q.postDataJSON().p_product_ids.length); }
      if (rpc && /^(log_|admin_(set|save|update|delete|create|archive|move|mark)|set_|save_|update_|delete_|create_|mark_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
    } else if (/\/api\/shipping\/rates/.test(p)) {
      // Satu kali saja ditanyakan ke kurir, lalu jawabannya dipakai ulang tiap rekam (maks 5 cek ongkir per run).
      const f = path.join(process.env.REEL, 'tarif.json');
      if (!fs.existsSync(f)) { const h = await r.fetch(); fs.writeFileSync(f, await h.text()); console.log('  tarif diambil dari server'); }
      return r.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync(f, 'utf8') });
    } else if (/\/storage\//.test(p) && m !== 'GET') { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, {}); }
    else if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m) && !/\/api\/shipping\//.test(p)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { KARGO });
