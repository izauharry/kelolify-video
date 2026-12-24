/**
 * Data ganti untuk layar rekaman A12: jawaban server yang memuat pelanggan dan admin lama toko contoh diganti pelanggan fiktif, langsung di browser
 * perekam (page.route). Tidak ada yang ditulis ke toko. Baris Maya Safitri (08990000122601) asli, diambil dari server.
 */
const G = { res: 'aa998a2d-ac57-4b4a-a468-f0cb491fc385', agen: 'dbf62bf0-603b-4795-bc6b-366cc6bd0ba4' };
const DEWI = '5f1d2c31-6ce3-44b8-98ca-1a47b3767661', SISKA = 'e1b70702-898d-419b-ad0e-36fbab27d62d', TAMU = 'cead6156-4d8f-4da9-97fe-863fe3106f93', HP_MAYA = '08990000122601';
const D = ['Ratna', 'Bella', 'Hana', 'Citra', 'Yuni', 'Laila', 'Dina', 'Intan', 'Wina', 'Aulia', 'Nadia', 'Tiara', 'Mega'], B = ['Dewanti', 'Amira', 'Pertiwi', 'Maharani', 'Astuti', 'Fitri', 'Oktavia'];
const TOKO = ['Ratna Hijab', '', 'Hana Outfit', '', '', 'Laila Butik', '', 'Intan Moslem', ''];
const idDari = (i) => `a1200000-0000-4000-8000-${String(i).padStart(12, '0')}`;
const hari = (n) => new Date(Date.UTC(2026, 11, 22, 3) - n * 864e5).toISOString();
const baris = Array.from({ length: 84 }, (_, i) => {
  const g = i % 5 === 1 || i % 5 === 3 ? 'res' : i % 7 === 2 ? 'agen' : null, s = i % 9 < 5 ? DEWI : SISKA;
  return { customer_id: idDari(i + 1), full_name: `${D[i % 13]} ${B[(i * 3 + Math.floor(i / 13)) % 7]}`, store_name: TOKO[i % 9] && i < 9 ? TOKO[i % 9] : null, phone: `0899000010${String(1101 + i * 7).padStart(4, '0')}`, email: null, status: i > 80 ? 'inactive' : 'active',
    customer_level: g ? 'reseller' : 'customer', group_id: g ? G[g] : null, group_name: g === 'res' ? 'Reseller' : g ? 'Agen' : null, assigned_admin_id: s, assigned_admin_name: s === DEWI ? 'Dewi' : 'Siska',
    created_at: hari(i * 2), total_order: 3 + (i % 8), total_belanja: 385000 + ((i * 7) % 23) * 145000, last_order_at: hari(i % 12) };
});
const tunggu = [['Fira Nabila', 'Fira Fashion', 3], ['Sinta Amalia', null, 5]].map(([n, t, j], i) => ({ ...baris[0], customer_id: idDari(900 + i), full_name: n, store_name: t, phone: `0899000010${9011 + i}`, status: 'pending', customer_level: 'customer', group_id: null, group_name: null, assigned_admin_id: null, assigned_admin_name: null, total_order: 0, total_belanja: 0, last_order_at: null, created_at: hari(-1 - j / 24) }));
const tamu = { ...baris[0], customer_id: TAMU, full_name: 'Rina Marlina', store_name: null, phone: '089900001288', group_id: null, group_name: null, customer_level: 'customer', assigned_admin_id: null, assigned_admin_name: null, total_belanja: 285000, created_at: hari(0), last_order_at: hari(0) };
const nonaktifMaya = { v: false };
const keadaan = { pending: false, tamu: false };

const cors = { 'access-control-allow-origin': '*', 'access-control-expose-headers': '*', 'content-type': 'application/json' };
async function mayaAsli(route) {
  const u = new URL(route.request().url()); u.search = ''; u.searchParams.set('select', '*'); u.searchParams.set('phone', `eq.${HP_MAYA}`);
  const h = { ...route.request().headers() }; delete h.range; delete h.prefer;
  const r = await route.fetch({ url: u.href, method: 'GET', headers: h }).catch(() => null); if (!r || !r.ok()) return [];
  return (await r.json()).map(rapi);
}
const rapi = (x) => ({ ...x, assigned_admin_name: x.assigned_admin_id === DEWI ? 'Dewi' : x.assigned_admin_name });
async function daftar(route) {
  const q = route.request(), u = new URL(q.url()), p = u.searchParams;
  if (p.get('customer_id')) { const r = await route.fetch(); let b = await r.json().catch(() => null); if (Array.isArray(b)) b = b.map(rapi); else if (b?.customer_id) b = rapi(b); return route.fulfill({ response: r, json: b }); }
  let a = [...(await mayaAsli(route)), ...(keadaan.pending ? tunggu : []), ...(keadaan.tamu ? [tamu] : []), ...baris];
  const st = p.get('status'), g = p.get('group_id'), or = p.get('or');
  if (st) { const s = st.replace(/^(eq|in)\./, '').replace(/[()"]/g, '').split(','); a = a.filter((x) => s.includes(x.status)); }
  if (g) a = a.filter((x) => (g === 'is.null' ? !x.group_id : x.group_id === g.slice(3)));
  if (or) { const c = /ilike\.[%*]([^%*]*)[%*]/.exec(or)[1].toLowerCase(); a = a.filter((x) => `${x.full_name}|${x.store_name ?? ''}|${x.phone}`.toLowerCase().includes(c)); }
  const n = a.length, o = Number(p.get('offset') || 0), l = Number(p.get('limit') || 1000);
  return route.fulfill({ status: 200, headers: { ...cors, 'content-range': n ? `${o}-${Math.min(n, o + l) - 1}/${n}` : `*/0` }, body: q.method() === 'HEAD' ? '' : JSON.stringify(a.slice(o, o + l)) });
}
async function pasang(page) {
  const c = page.context();
  await c.unrouteAll({ behavior: 'ignoreErrors' }).catch(() => {});
  await c.route(/\/rest\/v1\/customer_summary\?/, daftar);
  await c.route(/\/rest\/v1\/profiles\?.*role=eq\.admin/, async (r) => { const x = await r.fetch(), b = await x.json(); return r.fulfill({ response: x, json: Array.isArray(b) ? b.filter((p) => [DEWI, SISKA].includes(p.id)).map((p) => (p.id === DEWI ? { ...p, full_name: 'Dewi' } : p)) : b }); });
  await c.route(/\/rest\/v1\/customers\?.*select=id%2Cassigned_admin_id/, async (r) => {
    const m = (await mayaAsli2(r)); const a = [...baris.filter((x) => x.status === 'active').map((x) => ({ id: x.customer_id, assigned_admin_id: x.assigned_admin_id })), ...m];
    const o = Number(new URL(r.request().url()).searchParams.get('offset') || 0); return r.fulfill({ status: 200, headers: cors, body: JSON.stringify(a.slice(o, o + 1000)) });
  });
  await c.route(/\/rest\/v1\/customers\?.*auth_user_id=is\.null/, (r) => r.fulfill({ status: 200, headers: cors, body: JSON.stringify(decodeURIComponent(r.request().url()).includes(TAMU) ? [{ id: TAMU }] : []) }));
  await c.route(/\/rest\/v1\/rpc\/admin_group_handler_rules/, (r) => (r.request().method() === 'OPTIONS' ? r.continue() : r.fulfill({ status: 200, headers: cors, body: '[]' })));
  // Aksi Masal di kamera memakai pelanggan fiktif: jawabannya dibuat di sini, tidak pernah sampai ke server.
  await c.route(/\/api\/admin\/customers\/bulk/, (r) => {
    const { action, ids, params } = r.request().postDataJSON();
    if (action === 'handler') for (const b of baris) if (ids.includes(b.customer_id)) { b.assigned_admin_id = params.adminId; b.assigned_admin_name = params.adminId === DEWI ? 'Dewi' : 'Siska'; }
    return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ results: ids.map((id) => ({ id, ok: true })), successCount: ids.length, failedCount: 0 }) });
  });
}
async function mayaAsli2(route) {
  const u = new URL(route.request().url()); u.search = ''; u.searchParams.set('select', 'id,assigned_admin_id'); u.searchParams.set('phone', `eq.${HP_MAYA}`);
  const h = { ...route.request().headers() }; delete h.range; delete h.prefer;
  const r = await route.fetch({ url: u.href, method: 'GET', headers: h }).catch(() => null); return r?.ok() ? (await r.json()).filter((x) => x.assigned_admin_id) : [];
}
module.exports = { pasang, keadaan, HP_MAYA, DEWI, SISKA, TAMU };
