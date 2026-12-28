/**
 * Data tiruan A38 (Program Poin), dipasang di peramban perekam. Program, setelan, tier, hadiah, klaim, poin, dan tagihan contoh hidup di memori sini:
 * semua tulisan dijawab di sini dan tidak pernah sampai ke toko contoh. Data lama toko contoh ("UJI …") tidak ikut tampil. Angkanya = naskah/A38-program-poin.md.
 */
const fs = require('fs'), path = require('path');
const SUPA = 'https://vybsrousbwmvfwmdmuwg.supabase.co';
const id = (n) => `38a38a38-0000-4000-8000-${String(n).padStart(12, '0')}`;
const wib = (t, jam = '09:00') => new Date(`${t}T${jam}:00+07:00`).toISOString();
const akhir = (t) => new Date(`${t}T23:59:59+07:00`).toISOString();
const TAGIHAN = '2d17f49d-28b5-48ac-a6cc-6d2f309c2c9c', KODE = 'INV2612280007'; // tagihan demo Rima yang dipinjam alamatnya; isinya diganti
const foto = (n) => `${SUPA}/storage/v1/object/public/product-media/a38/${n}.jpg`; // berkas di aset/A36/<n>.jpg
const P = { belanja: id(1), lebaran: id(2), gamis: id(3), agustus: id(4) };
const prog = (i, name, o = {}) => ({ id: i, name, description: null, is_active: true, starts_at: null, ends_at: null, redeem_starts_at: null, redeem_ends_at: null, product_type_scope: 'all', basis: 'nominal', target_type: 'all', threshold: 100000, points_value: 10, created_at: wib('2026-12-28', '09:10'), target: [], ...o });
const BELANJA = prog(P.belanja, 'Poin Belanja');
const LEBARAN = prog(P.lebaran, 'Reward Lebaran', { starts_at: wib('2027-01-01', '00:00'), ends_at: akhir('2027-02-28'), redeem_starts_at: wib('2027-03-01', '00:00'), redeem_ends_at: akhir('2027-03-07'), product_type_scope: 'ready_stock', basis: 'pcs', target_type: 'brand', threshold: 1, points_value: 20, target: [{ kind: 'brand', product_id: null, name: 'Naura Daily' }], created_at: wib('2026-12-28', '09:25') });
const GAMIS = prog(P.gamis, 'Promo Gamis November', { starts_at: wib('2026-11-01', '00:00'), ends_at: akhir('2026-11-30'), basis: 'pcs', target_type: 'category', threshold: 1, points_value: 15, target: [{ kind: 'category', product_id: null, name: 'Gamis' }], created_at: wib('2026-10-30') });
const AGUSTUS = prog(P.agustus, 'Poin Agustus', { is_active: false, starts_at: wib('2026-08-01', '00:00'), ends_at: null, threshold: 50000, points_value: 5, created_at: wib('2026-08-01') });
const KHIMAR = { id: id(20), name: 'Khimar Gratis', description: null, points_cost: 500, stock: 10, image_url: foto('naura'), is_active: true, created_at: wib('2026-12-28', '09:40') };
const VOUCHER = { id: id(21), name: 'Voucher Belanja Rp50.000', description: null, points_cost: 600, stock: null, image_url: null, is_active: true, created_at: wib('2026-12-28', '09:45') };
const SETELAN = { loyalty_saldo_enabled: 'true', loyalty_rupiah_per_point: '100', loyalty_min_redeem_points: '100', loyalty_points_expiry_enabled: 'true', loyalty_points_expiry_days: '180' };
/** [id, nama, HP, poin, total, potensi] pada pertengahan Januari 2027. */
const PELANGGAN = [[101, 'Bunga Lestari', '089912340101', 640, 1140, 40], [102, 'Maya Safitri', '089912340102', 420, 920, 150], [103, 'Dewi Anggraini', '089912340103', 260, 260, 230], [104, 'Wulan', '089912340104', 180, 680, 0], [105, 'Fitri Handayani', '089912340105', 90, 90, 110], [106, 'Salma', '089912340106', 20, 120, 0]].map(([n, name, phone, points, lifetimePoints, potentialPoints]) => ({ customerId: id(n), name, phone, points, lifetimePoints, potentialPoints }));
const klaim = (n, orang, t, jam) => ({ id: id(n), customer_id: PELANGGAN.find((p) => p.name === orang).customerId, type: 'reward', reward_id: KHIMAR.id, reward_name: 'Khimar Gratis', points_spent: 500, rupiah_credited: null, status: 'pending', note: null, created_at: wib(t, jam), fulfilled_at: null, customer: { full_name: orang, store_name: null, phone: PELANGGAN.find((p) => p.name === orang).phone } });
const tarik = (n, due, taken, saldo, t) => ({ id: id(n), invoice_id: id(900 + n), customer_id: id(106), points_due: due, points_taken: taken, points_short: due - taken, points_via_saldo: saldo, rupiah_reclaimed: saldo * 100, points_unrecoverable: due - taken - saldo, created_at: wib(t) });
const trx = (n, type, points, balance_after, t, o = {}) => ({ id: id(n), type, direction: /redeem|revoke|expire/.test(type) ? 'out' : 'in', points, balance_after, program_id: null, reference_id: null, note: null, created_at: t, ...o });
const dari = (nama, p) => ({ program_id: p, note: `Poin dari program: ${nama}` });

/** Keadaan pembeli: poin, total, saldo, lot, riwayat, potensi. */
const SALMA = {
  belum: { nama: 'Salma', points: 0, lifetime: 0, saldo: 0, lots: [], riwayat: [], potensi: true, lunas: false },
  masuk: { nama: 'Salma', points: 120, lifetime: 120, saldo: 0, lots: [[120, P.belanja, null, akhir('2027-06-26')]], riwayat: [trx(301, 'earn', 120, 120, wib('2026-12-28', '10:20'), { ...dari('Poin Belanja', P.belanja), reference_id: TAGIHAN })], potensi: false, lunas: true },
  tukar: { nama: 'Salma', points: 20, lifetime: 120, saldo: 10000, lots: [[20, P.belanja, null, akhir('2027-06-26')]], riwayat: [trx(302, 'redeem_saldo', 100, 20, wib('2026-12-28', '10:32'), { note: 'Tukar poin ke saldo' }), trx(301, 'earn', 120, 120, wib('2026-12-28', '10:20'), { ...dari('Poin Belanja', P.belanja), reference_id: TAGIHAN })], potensi: false, lunas: true },
};
const WULAN = { nama: 'Wulan', points: 680, lifetime: 680, saldo: 0, lots: [[600, P.belanja, null, akhir('2027-07-10')], [80, P.lebaran, LEBARAN.redeem_starts_at, LEBARAN.redeem_ends_at]], riwayat: [], potensi: false, lunas: true };

/** Laporan Poin Januari 2027: [tanggal, jam, nama, jenis, poin, saldo sesudahnya, program]. */
const LAPORAN = [['05', '10:20', 'Bunga Lestari', 'earn', 240, 640, BELANJA], ['09', '11:05', 'Maya Safitri', 'earn', 180, 420, BELANJA], ['11', '09:30', 'Wulan', 'earn', 60, 600, BELANJA], ['11', '09:30', 'Wulan', 'earn', 80, 680, LEBARAN], ['12', '13:10', 'Dewi Anggraini', 'earn', 160, 260, BELANJA], ['15', '09:40', 'Wulan', 'redeem_reward', 500, 180, null], ['18', '10:15', 'Wulan', 'admin_adjust', 50, 230, null], ['22', '14:20', 'Fitri Handayani', 'earn', 90, 90, BELANJA], ['26', '16:00', 'Maya Safitri', 'redeem_saldo', 100, 320, null]]
  .map(([t, j, customer_name, type, points, balance_after, p], n) => ({ id: id(800 + n), customer_id: PELANGGAN.find((x) => x.name === customer_name).customerId, customer_name, customer_level: 'Reseller', type, direction: /redeem/.test(type) ? 'out' : 'in', points, balance_after, program_id: p?.id ?? null, program_name: p?.name ?? '', note: null, created_at: wib(`2027-01-${t}`, j) })).reverse();
const KABAR = (n, body, t, jam) => ({ id: id(n), type: 'reward_redeemed', title: 'Klaim Hadiah Poin', body, link: '/admin/loyalty', customer_id: null, is_read: false, created_at: wib(t, jam) });

module.exports = async function tiruan(page, awal = {}) {
  const D = { hari: '2026-12-28', jam: '10:15', program: [], target: null, setelan: {}, tier: undefined, hadiah: [], klaim: [], tarik: [], pelanggan: PELANGGAN.map((p) => ({ ...p })), pembeli: SALMA.belum, terkunci: true, laporan: [], notifAdmin: [], retro: { invoices: 12, customers: 7, points: 620 }, ...structuredClone(awal) };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const geser = Date.parse(wib(D.hari, D.jam)) - Date.now(), kini = (menit = 0) => new Date(Date.now() + geser + menit * 6e4).toISOString();
  await ctx.addInitScript(`(()=>{const A=window.__DateAsli??=Date,g=${geser};window.Date=class extends A{constructor(...x){x.length?super(...x):super(A.now()+g)}static now(){return A.now()+g}};})()`);
  const baris = (p) => { const { target, ...x } = p; return x; };
  const target = () => D.program.flatMap((p) => p.target.map((t) => ({ program_id: p.id, ...t })));
  const RPC = {
    admin_upsert_loyalty_program: ({ p_program: a, p_targets: t }) => {
      if (a.dryRun) return { id: a.id, rulesChanged: true, dryRun: true, retro: D.retro };
      const lama = D.program.find((p) => p.id === a.id), baru = prog(a.id || id(50 + D.program.length), a.name, { description: a.description || null, is_active: a.isActive !== false, starts_at: a.startsAt || null, ends_at: a.endsAt || null, redeem_starts_at: a.redeemStartsAt || null, redeem_ends_at: a.redeemEndsAt || null, product_type_scope: a.productTypeScope, basis: a.basis, target_type: a.targetType, threshold: a.threshold, points_value: a.pointsValue, created_at: lama?.created_at || kini(), target: (t || []).map((x) => ({ kind: x.kind, product_id: x.productId ?? x.product_id ?? null, name: x.name })) });
      D.program = lama ? D.program.map((p) => (p === lama ? baru : p)) : [baru, ...D.program]; return { id: baru.id, rulesChanged: !!a.applyRetro, dryRun: false, retro: a.applyRetro ? D.retro : null };
    },
    admin_fulfill_redemption: ({ p_redemption_id: i }) => { D.klaim = D.klaim.filter((k) => k.id !== i); return null; },
    admin_reject_redemption: ({ p_redemption_id: i }) => { D.klaim = D.klaim.filter((k) => k.id !== i); return null; },
    admin_loyalty_customer_points: ({ p_query: q, p_sort: s }) => { const u = s === 'potential' ? ['potentialPoints', 'points'] : ['points', 'potentialPoints']; return D.pelanggan.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b[u[0]] - a[u[0]] || b[u[1]] - a[u[1]]); },
    admin_adjust_loyalty_points: ({ p_customer_id: i, p_points: n, p_direction: d }) => { const p = D.pelanggan.find((x) => x.customerId === i); p.points += d === 'in' ? n : -n; if (d === 'in') p.lifetimePoints += n; return p.points; },
    get_my_loyalty_potential: () => (D.pembeli.potensi ? { programs: [{ programId: P.belanja, name: 'Poin Belanja', endsAt: null, invoicedPoints: 120, invoicedQty: 7, uninvoicedPoints: 0, uninvoicedQty: 0, uninvoicedExact: true }], invoices: [{ invoiceId: TAGIHAN, invoiceNo: 30712, invoiceCode: KODE, status: 'open', programId: P.belanja, programName: 'Poin Belanja', qty: 7, points: 120 }] } : { programs: [], invoices: [] }),
    get_my_invoice_loyalty_points: () => { const e = [{ programId: P.belanja, programName: 'Poin Belanja', endsAt: null, qty: 7, points: 120 }]; return { status: D.pembeli.lunas ? 'paid' : 'open', earned: D.pembeli.lunas ? e : [], potential: D.pembeli.lunas ? [] : e }; },
    redeem_points_to_saldo: ({ p_points: n }) => { D.pembeli = structuredClone(SALMA.tukar); return { pointsAfter: 20, saldoAfter: 10000, rupiah: n * 100 }; },
    redeem_points_reward: () => { Object.assign(D.pembeli, { points: 180, lots: [[100, P.belanja, null, akhir('2027-07-10')], D.pembeli.lots[1]] }); D.hadiah = D.hadiah.map((h) => (h.id === KHIMAR.id ? { ...h, stock: h.stock - 1 } : h)); return { pointsAfter: 180 }; },
    report_loyalty_lines: () => D.laporan,
    storage_upload_prefix: () => 'a38',
    customer_unpaid_count: () => (D.pembeli.lunas ? 0 : 1),
  };
  const lintas = (r) => ({ 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'content-range' });
  const jawab = (r, isi, s = 200, h = {}) => r.fulfill({ status: s, headers: { ...lintas(r), ...h }, contentType: 'application/json', body: JSON.stringify(isi) });
  const satu = (r, a) => (/pgrst\.object/.test(r.request().headers().accept || '') ? jawab(r, a[0] ?? null, a[0] ? 200 : 406) : jawab(r, a, 200, { 'content-range': a.length ? `0-${a.length - 1}/${a.length}` : '*/0' }));
  const tagihan = (b) => { const a = b[0]; if (!a?.invoice_lines) return b; const l = a.invoice_lines.filter((x) => x.kind === 'product_item'), isi = [['Gamis Aruna', 'Black / M', 5, 200000, 'Naura Daily'], ['Khimar Kaira', 'Mocca', 2, 125000, 'Naura Daily']];
    return [{ ...a, invoice_code: KODE, invoice_no: 30712, status: D.pembeli.lunas ? 'paid' : 'open', amount_paid: D.pembeli.lunas ? 1250000 : 0, paid_at: D.pembeli.lunas ? kini(-5) : null, created_at: wib('2026-12-28', '08:40'), due_at: null, source_order_id: null, shipment_request_id: null, invoice_payments: [], invoice_lines: l.slice(0, 2).map((x, i) => { const [n, v, q, h, m] = isi[i]; return { ...x, description: `${n} (${v})`, qty: q, amount: q * h, paid_qty: 0, unit_normal_price: h, shipment_request_id: null, created_at: wib('2026-12-28', '08:40'), order_items: { ...x.order_items, qty: q, paid_qty: 0, variant_name: v, unit_price: h, keep_status: 'ready', level_discount_mode: null, level_discount_value: null, promo_discount_mode: null, promo_discount_value: null, products: { ...x.order_items?.products, brand: m } } }; }) }]; };
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, isi = () => { try { return q.postDataJSON() || {}; } catch { return {}; } };
    if (m === 'OPTIONS') return /a38\//.test(p) ? r.fulfill({ status: 200, headers: lintas(r) }) : r.fallback();
    const gb = decodeURIComponent(q.url()).match(/a38\/([\w-]+)\.jpg/); if (gb) return r.fulfill({ path: path.join(__dirname, 'aset/A36', `${gb[1]}.jpg`), contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' } });
    if (/\/storage\/v1\/object\/product-media\//.test(p) && m === 'POST') return jawab(r, { Key: 'product-media/a38/naura.jpg', path: 'a38/naura.jpg', Id: id(77) });
    const x = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (!x) { if ((u.host === 'contoh.kelolify.com' || /\/storage\/v1\//.test(p)) && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } return r.fallback(); }
    const [, rpc, t] = x;
    if (rpc) {
      if (RPC[t]) return jawab(r, RPC[t](isi()));
      if (/^(is_|has_|current_|get_|group_brand_|reseller_registration_options|product_has_|ig_status|fb_status|th_status)|(list|count|counts|facets|summary|badges?|status|feed|_self|setelan|enabled)$/.test(t) && !/^(set_|save_|update_|delete_|create_|mark_|log_)|simpan|hapus|claim|redeem/.test(t)) return r.fallback();
      console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
    }
    const sel = u.searchParams.get('select') || '', keys = u.searchParams.get('key') || '';
    if (m !== 'GET' && m !== 'HEAD') {
      const b = isi(), i = (u.searchParams.get('id') || '').replace('eq.', '');
      if (t === 'site_settings') { for (const s of [].concat(b)) { if (s.key === 'loyalty_tiers') D.tier = JSON.parse(s.value); else D.setelan[s.key] = s.value; } return jawab(r, []); }
      if (t === 'loyalty_programs' && m === 'PATCH') { D.program = D.program.map((y) => (y.id === i ? { ...y, ...b } : y)); return jawab(r, []); }
      if (t === 'loyalty_rewards' && m === 'POST') { D.hadiah = [{ id: id(20), description: null, ...[].concat(b)[0], image_url: foto('naura'), created_at: kini() }, ...D.hadiah]; return jawab(r, []); }
      console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []);
    }
    const semua = (a) => satu(r, a);
    if (t === 'loyalty_programs') return semua(D.program.filter((y) => !u.searchParams.has('is_active') || y.is_active).map(baris));
    if (t === 'loyalty_program_targets') return semua(target());
    if (t === 'loyalty_rewards') return semua(D.hadiah);
    if (t === 'loyalty_redemptions') return semua(D.klaim);
    if (t === 'loyalty_clawback_shortfalls') return semua(D.tarik);
    if (t === 'loyalty_points') return semua([{ points: D.pembeli.points, lifetime_points: D.pembeli.lifetime }]);
    if (t === 'loyalty_transactions') return semua(D.pembeli.riwayat);
    if (t === 'loyalty_point_lots') return semua(/customer_id/.test(sel) ? (D.terkunci ? [{ customer_id: id(104), points_remaining: 80, redeemable_from: LEBARAN.redeem_starts_at, expires_at: LEBARAN.redeem_ends_at }] : []) : D.pembeli.lots.map(([a, b, c, d]) => ({ points_remaining: a, program_id: b, redeemable_from: c, expires_at: d })));
    if (t === 'customer_balance') return semua([{ balance: D.pembeli.saldo }]);
    if (t === 'site_settings' && /loyalty_tiers/.test(keys)) return D.tier === undefined ? satu(r, []) : satu(r, [{ value: JSON.stringify(D.tier) }]);
    if (t === 'site_settings' && /loyalty_saldo/.test(keys)) return semua(Object.entries(D.setelan).map(([key, value]) => ({ key, value })));
    if (t === 'popups') return semua([]);
    if (t === 'customers' && /auth_user_id/.test(u.search)) { const h = await r.fetch(), b = await h.json(), g = (c) => c && { ...c, full_name: D.pembeli.nama, store_name: null, phone: '089912340106', reseller_groups: c.reseller_groups && { ...c.reseller_groups, name: 'Reseller' } }; return r.fulfill({ response: h, json: Array.isArray(b) ? b.map(g) : g(b) }); }
    if (t === 'notifications') return semua(D.pembeli.lunas && !/^\w*id,is_read,type,important$/.test(sel) && /title/.test(sel) ? [{ id: id(401), type: 'points_earned', title: 'Poin Bertambah', body: 'Kamu dapat 120 poin dari program "Poin Belanja". 🎉', is_read: false, reference_id: TAGIHAN, link: null, important: false, created_at: wib('2026-12-28', '10:20') }, { id: id(402), type: 'invoice_paid', title: 'Tagihan Lunas', body: `Pembayaran tagihan ${KODE} sudah dikonfirmasi.`, is_read: true, reference_id: TAGIHAN, link: null, important: false, created_at: wib('2026-12-28', '10:20') }] : D.pembeli.lunas ? [{ id: id(401), is_read: false, type: 'points_earned', important: false }] : []);
    if (t === 'admin_notifications') return semua(/title/.test(sel) ? D.notifAdmin : D.notifAdmin.filter((n) => !n.is_read).map((n) => ({ id: n.id })));
    if (t === 'invoices' && u.search.includes(TAGIHAN)) {
      if (/^id,invoice_no,invoice_code$/.test(sel)) return semua([{ id: TAGIHAN, invoice_no: 30712, invoice_code: KODE }]);
      if (/merged_into_invoice_id=in/.test(u.search)) return semua([]);
      if (/invoice_lines/.test(sel)) { const h = await r.fetch(), b = await h.json(); const a = tagihan(Array.isArray(b) ? b : [b]); return r.fulfill({ response: h, json: Array.isArray(b) ? a : a[0] }); }
    }
    if (/orders\/tagihan/.test(page.url()) && (t === 'invoices' || t === 'orders' || (t === 'order_items' && /shipment/.test(sel)))) return semua([]);
    if (t === 'invoices' && m === 'HEAD') return r.fulfill({ status: 200, headers: { ...lintas(r), 'content-range': D.pembeli.lunas ? '*/0' : '0-0/1' } });
    if (/orders\/tagihan/.test(page.url()) && ['shipment_intents', 'shipment_requests', 'balance_transactions', 'invoice_payments', 'order_returns', 'invoice_lines'].includes(t)) return semua([]);
    if (t === 'products' && sel === 'id,name,brand') { const k = (u.searchParams.get('name') || '').replace(/ilike\.|%/g, '').toLowerCase(); return semua([['Gamis Aruna', 'Naura Daily'], ['Gamis Nadira', 'Naura Daily'], ['Gamis Safira', 'Aluna Daily'], ['Khimar Kaira', 'Naura Daily']].filter(([n]) => n.toLowerCase().includes(k)).map(([name, brand], n) => ({ id: id(600 + n), name, brand }))); }
    if (t === 'products') { const h = await r.fetch(); let b = null; try { b = await h.json(); } catch { return r.fulfill({ response: h }); } return r.fulfill({ response: h, json: Array.isArray(b) ? b.filter((y) => !/uji/i.test(`${y.slug || ''} ${y.name || ''} ${y.brand || ''}`)) : b }); }
    if (t === 'product_categories' && /admin/.test(page.url())) return semua(['Gamis', 'Khimar', 'Pashmina', 'Tunik'].map((name, n) => ({ id: id(700 + n), name, note: null, icon_url: null, created_at: wib('2026-08-01') })));
    if (/brands$/.test(t) && /admin/.test(page.url())) return semua(['Aluna Daily', 'Naura Daily', 'Nayma Hijab'].map((name, n) => ({ id: id(710 + n), name, note: null, logo_url: null, is_active: true, created_at: wib('2026-08-01') })));
    if (t === 'profiles' && /admin_permissions/.test(sel) && /^eq\./.test(u.searchParams.get('id') || '')) { const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return r.fulfill({ response: h, json: b }); const z = { ...a, full_name: 'Sari Wijaya', is_super_admin: true, admin_role: 'super_admin' }; return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { id, wib, akhir, P, BELANJA, LEBARAN, GAMIS, AGUSTUS, KHIMAR, VOUCHER, SETELAN, SALMA, WULAN, klaim, tarik, TAGIHAN, KODE, PELANGGAN, LAPORAN, KABAR });
