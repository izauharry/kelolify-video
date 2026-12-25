/**
 * Data tiruan A18 (dipasang di peramban perekam, bukan di toko): rekening, saldo bank, riwayat, setelan. Pengaturan Rekening dan Saldo Bank
 * toko contoh tidak boleh berubah (skill uji-skenario §2), jadi semua tulisan dijawab di sini dan tidak pernah sampai ke server.
 * `kejadian` = berapa langkah uang yang sudah terjadi (urutan di KEJADIAN), `rek` = rekening yang sudah ditambahkan.
 */
const fs = require('fs'), path = require('path');
const ASET = (n) => path.join(__dirname, 'aset/A18', n);
const id = (n) => `18a18a18-0000-4000-8000-${String(n).padStart(12, '0')}`;
const TUNAI = id(1), BCA = id(2), BRI = id(3), QRIS = id(4), LAMA = id(5);
const HARI = '2026-12-24', wib = (h, jam) => new Date(Date.parse(`${HARI}T${jam}:00+07:00`) - h * 864e5).toISOString();
const NO_BRI = '123401000567890';
// [hari lalu, jam, buku, jenis, arah, nominal, catatan, nomor pembayaran]
const LAMA_TX = [
  [40, '10.00', LAMA, 'adjust_out', 'out', 25000, 'biaya admin'], [24, '10.15', BCA, 'invoice_payment', 'in', 1250000, 'Pembayaran Tagihan #30655 — Maya Safitri (BCA)', 11], [19, '15.40', BCA, 'invoice_payment', 'in', 980000, 'Pembayaran Tagihan #30668 — Bunga Lestari (BCA)', 12],
  [13, '09.05', BCA, 'operating_expense', 'out', 350000, 'Biaya operasional — Listrik (tagihan listrik toko)'], [9, '16.20', TUNAI, 'pos_sale', 'in', 260000, 'Penjualan kasir'],
  [6, '11.10', BCA, 'invoice_payment', 'in', 640000, 'Pembayaran Tagihan #30688 — Siska Permata (BCA)', 13], [5, '14.30', BCA, 'topup', 'in', 500000, 'Top-up saldo pelanggan'], [3, '10.45', TUNAI, 'pos_sale', 'in', 145000, 'Penjualan kasir'],
  [2, '13.25', BCA, 'invoice_payment', 'in', 415000, 'Pembayaran Tagihan #30699 — Putri Maharani (BCA)', 14], [1, '16.50', TUNAI, 'pos_sale', 'in', 210000, 'Penjualan kasir'],
  [0, '09.12', BCA, 'invoice_payment', 'in', 325000, 'Pembayaran Tagihan #30709 — Fitri Handayani (BCA)', 15], [0, '10.05', BCA, 'topup', 'in', 200000, 'Top-up saldo pelanggan'], [0, '10.40', TUNAI, 'pos_sale', 'in', 185000, 'Penjualan kasir'],
  [0, '11.20', BCA, 'invoice_payment', 'in', 300000, 'Pembayaran Tagihan #30712 — Dewi Anggraini (BCA)', 16], [0, '12.30', BCA, 'operating_expense', 'out', 120000, 'Biaya operasional — Kemasan (plastik kirim)'],
];
const KEJADIAN = [
  [['13.40', BRI, 'adjust_in', 'in', 2500000, 'saldo awal']], [['13.44', BRI, 'adjust_out', 'out', 6500, 'biaya admin bank']],
  [['13.47', TUNAI, 'mutation_out', 'out', 500000, `Mutasi ke BRI ${NO_BRI} — setoran tunai`], ['13.47', BRI, 'mutation_in', 'in', 500000, 'Mutasi dari Tunai / Kas Toko — setoran tunai']],
  [['13.52', BRI, 'reconcile_in', 'in', 5000, 'bunga bank']], [['13.56', TUNAI, 'operating_expense', 'out', 50000, 'Biaya operasional — Transportasi (bensin motor kurir)']],
  [['14.02', TUNAI, 'reconcile_out', 'out', 10000, 'Hitung Kas Laci: kembalian kelebihan (tercatat Rp 700.000 → dihitung Rp 690.000)']],
];
const JAM = ['13.38', '13.42', '13.46', '13.50', '13.54', '13.59', '14.06'];
const AWAL = { [TUNAI]: 450000, [BCA]: 4310000, [BRI]: 0, [QRIS]: 0, [LAMA]: 0 };   // sampai akhir pagi ini: Tunai 1.250.000, BCA 8.450.000
const BAYAR = { 11: ['30655', 1250000], 12: ['30668', 980000], 13: ['30688', 640000], 14: ['30699', 415000], 15: ['30709', 325000, true], 16: ['30712', 270000] };

module.exports = async function tiruan(page, awal = {}) {
  const D = { kejadian: 0, bri: true, qris: true, sembunyi: false, nonaktif: false, set: {}, ...awal };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  // Jam halaman = siang 24 Des 2026, supaya "Hari Ini" berisi transaksi dan jamnya wajar.
  const geser = Date.parse(wib(0, JAM[D.kejadian].replace('.', ':'))) - Date.now();
  await ctx.addInitScript(`(()=>{const A=window.__DateAsli??=Date,g=${geser};window.Date=class extends A{constructor(...x){x.length?super(...x):super(A.now()+g)}static now(){return A.now()+g}};})()`);
  const rek = () => [
    D.qris && { id: id(24), type: 'qris', name: 'Toko Contoh', account_number: null, account_holder: null, qris_image_url: 'https://contoh.kelolify.com/__a18/qris.png', is_active: !D.nonaktif, buyer_visible: !D.sembunyi, created_at: wib(0, '13:20') },
    D.bri && { id: id(23), type: 'bank', name: 'BRI', account_number: NO_BRI, account_holder: 'Toko Contoh', qris_image_url: null, is_active: true, buyer_visible: true, created_at: wib(0, '13:10') },
    { id: id(22), type: 'bank', name: 'BCA', account_number: '1234567890', account_holder: 'Toko Contoh', qris_image_url: null, is_active: true, buyer_visible: true, created_at: wib(60, '09:00') },
  ].filter(Boolean);
  const buku = () => {
    const s = saldo(), r = rek(), b = (i, kind, p, label) => { const a = r.find((x) => x.id === p); return { id: i, kind, payment_account_id: a ? p : null, label, balance: s[i], updated_at: wib(0, '13:30'), payment_accounts: a ? { type: a.type, is_active: a.is_active, name: a.name, account_number: a.account_number } : null }; };
    return [b(TUNAI, 'cash', null, 'Tunai / Kas Toko'), b(BCA, 'account', id(22), 'BCA 1234567890'), D.bri && b(BRI, 'account', id(23), `BRI ${NO_BRI}`), D.qris && b(QRIS, 'account', id(24), 'QRIS — Toko Contoh'), b(LAMA, 'account', null, 'E-Wallet Lama')].filter(Boolean);
  };
  const tx = () => {
    const s = { ...AWAL }, nama = { [TUNAI]: 'Tunai / Kas Toko', [BCA]: 'BCA 1234567890', [BRI]: `BRI ${NO_BRI}`, [LAMA]: 'E-Wallet Lama' };
    return [...LAMA_TX, ...KEJADIAN.slice(0, D.kejadian).flat().map((x) => [0, ...x])].map(([h, j, bank, type, direction, amount, note, ref], i) => {
      const a = s[bank]; s[bank] += direction === 'in' ? amount : -amount; const t = wib(h, j.replace('.', ':'));
      return { id: id(300 + i), bank_id: bank, type, amount, direction, balance_before: a, balance_after: s[bank], reference_id: ref ? id(400 + ref) : null, note, occurred_at: t, created_at: t, seq: i + 1, bank_balances: { label: nama[bank] } };
    });
  };
  const saldo = () => { const s = { ...AWAL }; for (const t of tx()) s[t.bank_id] = t.balance_after; return s; };
  const jawab = (r, isi, o = {}) => r.fulfill({ status: o.status ?? 200, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...(o.range ? { 'content-range': o.range } : {}) }, contentType: o.jenis ?? 'application/json', body: o.jenis ? isi : JSON.stringify(isi) });
  const daftar = (r, isi) => { const o = /pgrst\.object/.test(r.request().headers().accept || ''); return r.request().method() === 'HEAD' ? jawab(r, null, { range: `*/${isi.length}` }) : jawab(r, o ? isi[0] ?? null : isi, { range: isi.length ? `0-${isi.length - 1}/${isi.length}` : '*/0' }); };
  const lanjut = (n) => { D.kejadian = Math.max(D.kejadian, n); console.log(`  TIRUAN kejadian ${n}`); };
  const kesalahan = (k, v) => { if (JSON.stringify(k) !== JSON.stringify(v)) console.log(`  AWAS isian ${JSON.stringify(k)} seharusnya ${JSON.stringify(v)}`); };
  const RPC = {
    admin_ensure_bank_balances: () => null, admin_guest_invoice_cancel_preview: () => null, admin_kode_unik_setelan_simpan: (b) => { D.set.unique_code_enabled = String(b.p_aktif); D.set.unique_code_mode = b.p_mode; return null; },
    admin_cek_transfer_setelan: () => ({ mode: 'otomatis', enabled: true, auto_accept: true, unique_code_mode: D.set.unique_code_enabled === 'true' ? D.set.unique_code_mode : null, active_devices: 1, fresh_devices: 1, guarantor_problems: 0 }),
    admin_dana_masuk_perangkat_list: () => [{ id: id(700), name: 'HP Kasir', prefix: 'dm_a18', created_by_name: 'Sari Wijaya', created_at: wib(30, '09:00'), last_seen_at: wib(0, '13:36'), last_seen_version: '9.0.0', listener_enabled: true, penjamin_izin_tagihan: true, penjamin_izin_topup: true, toko_lain: false, aplikasi: [['id.co.bri.brimo', 0, '13:15'], ['com.bca', 0, '11:20'], ['id.bmri.livin', 1, '15:05']].map(([paket, h, j]) => ({ paket, terakhir: wib(h, j) })) }],
    admin_cek_transfer_kesehatan: () => ({ aktif: false }), admin_dana_masuk_tanda: () => null,
    admin_adjust_bank_balance: (b) => { if (b.p_direction === 'in') { kesalahan([b.p_amount, b.p_note], [2500000, 'saldo awal']); lanjut(1); } else { kesalahan([b.p_amount, b.p_note], [6500, 'biaya admin bank']); lanjut(2); } return saldo()[BRI]; },
    admin_bank_mutation: (b) => { kesalahan([b.p_from_id, b.p_to_id, b.p_amount, b.p_note], [TUNAI, BRI, 500000, 'setoran tunai']); lanjut(3); return { from_balance: saldo()[TUNAI], to_balance: saldo()[BRI] }; },
    admin_reconcile_bank_balance: (b) => { kesalahan([b.p_actual, b.p_note], [2998500, 'bunga bank']); lanjut(4); return { balance: saldo()[BRI], adjusted: 5000 }; },
    admin_record_cash_expense: (b) => { kesalahan([b.p_amount, b.p_note], [50000, 'bensin motor kurir']); lanjut(5); return { id: b.p_id, amount: 50000, balance: saldo()[TUNAI] }; },
    admin_cash_count: (b) => { kesalahan(b.p_note, 'kembalian kelebihan'); lanjut(6); return { id: b.p_id, recorded: 700000, counted: 690000, difference: -10000, balance: 690000 }; },
    admin_cash_count_history: () => [D.kejadian >= 6 && { id: id(801), countedAt: wib(0, '14:02'), countedByName: 'Sari Wijaya', recorded: 700000, counted: 690000, difference: -10000, denominations: [{ value: 100000, qty: 5 }, { value: 50000, qty: 3 }, { value: 20000, qty: 2 }], otherAmount: 0, note: 'kembalian kelebihan' },
      { id: id(800), countedAt: wib(1, '20:45'), countedByName: 'Nia Kartika', recorded: 1065000, counted: 1065000, difference: 0, denominations: [{ value: 100000, qty: 9 }, { value: 50000, qty: 3 }, { value: 10000, qty: 1 }, { value: 5000, qty: 1 }], otherAmount: 0, note: null }].filter(Boolean),
    admin_bank_period_summary: (b) => { const s = tx().filter((t) => !b.p_bank_id || t.bank_id === b.p_bank_id), di = s.filter((t) => (!b.p_start || t.occurred_at >= b.p_start) && (!b.p_end || t.occurred_at < b.p_end)); const j = (a, d) => a.filter((t) => t.direction === d).reduce((x, t) => x + t.amount, 0), kini = Object.entries(saldo()).filter(([k]) => !b.p_bank_id || k === b.p_bank_id).reduce((x, [, v]) => x + v, 0); return { opening: kini - j(di, 'in') + j(di, 'out'), in: j(di, 'in'), out: j(di, 'out'), closing: kini, count: di.length }; },
    admin_bank_consistency_check: (b) => (b.p_days < 90 ? { checked_days: b.p_days, total_missing: 0, total_amount: 0, total_mismatch: 0, total_mismatch_amount: 0, sources: [] } : { checked_days: 90, total_missing: 1, total_amount: 75000, total_mismatch: 0, total_mismatch_amount: 0, sources: [{ source: 'operating_expense', label: 'Biaya operasional', missing_count: 1, missing_amount: 75000, mismatch_count: 0, mismatch_amount: 0 }] }),
  };
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, f = (k) => u.searchParams.get(k) || '';
    if (m === 'OPTIONS') return r.fallback();
    if (p === '/__a18/qris.png') return jawab(r, fs.readFileSync(ASET('qris-contoh.png')), { jenis: 'image/png' });
    if (/\/storage\/v1\//.test(p)) {
      if (m === 'GET' && /a18-bukti/.test(p)) return jawab(r, fs.readFileSync(ASET('bukti-transfer.png')), { jenis: 'image/png' });
      if (m === 'GET' && /a18-|qris\/\d+_/.test(p)) return jawab(r, fs.readFileSync(ASET('qris-contoh.png')), { jenis: 'image/png' });
      if (m === 'POST' && /object\/sign\/.*a18-bukti/.test(p)) return jawab(r, { signedURL: '/object/sign/payment-proofs/a18-bukti.png?token=a18' });
      if (m === 'GET') return r.fallback();
      const k = p.replace(/^.*\/storage\/v1\/object\//, ''); console.log(`  TIRUAN unggah ${k}`); return jawab(r, { Id: id(990), Key: k });
    }
    const rest = p.match(/\/rest\/v1\/(rpc\/)?([\w]+)$/);
    if (!rest) { if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } return r.fallback(); }
    const [, rpc, t] = rest;
    if (rpc) {
      if (RPC[t]) return jawab(r, RPC[t](q.postDataJSON() || {}));
      if (/^(is_|has_|current_|get_)|(list|count|counts|summary|badges?|status|feed|_self)$/.test(t) && !/^(set_|save_|update_|delete_|create_|mark_|log_)|simpan|hapus/.test(t)) return r.fallback();
      console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
    }
    if (m !== 'GET' && m !== 'HEAD') {
      const b = q.postDataJSON();
      if (t === 'payment_accounts' && m === 'POST') { if (b.type === 'qris') D.qris = true; else { kesalahan([b.name, b.account_number, b.account_holder], ['BRI', NO_BRI, 'Toko Contoh']); D.bri = true; } }
      else if (t === 'payment_accounts' && m === 'PATCH') { if ('is_active' in b) D.nonaktif = !b.is_active; if ('buyer_visible' in b) D.sembunyi = !b.buyer_visible; }
      else if (t === 'site_settings') for (const x of [].concat(b)) D.set[x.key] = x.value;
      else console.log(`  DIBLOKIR ${m} ${t}`);
      console.log(`  TIRUAN ${m} ${t}`); return jawab(r, []);
    }
    if (t === 'profiles' && /admin_permissions/.test(f('select')) && /^eq\./.test(f('id'))) {
      const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return r.fulfill({ response: h, json: b });
      const z = { ...a, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin' }; return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z });
    }
    if (t === 'payment_accounts') return daftar(r, rek().filter((x) => (!f('is_active') || x.is_active) && (!f('buyer_visible') || x.buyer_visible) && (!f('id') || f('id').includes(x.id))));
    if (t === 'bank_balances') return daftar(r, buku());
    if (t === 'payment_unique_codes') return daftar(r, []);
    if (t === 'site_settings' && /qris_fee|unique_code/.test(f('key'))) return daftar(r, Object.entries(D.set).filter(([k]) => f('key').includes(k)).map(([key, value]) => ({ key, value })));
    if (t === 'expense_categories') return daftar(r, ['Gaji', 'Listrik', 'Sewa', 'Transportasi', 'Kemasan', 'ATK'].map((name, i) => ({ id: id(600 + i), name, sort_order: i, is_active: true, is_shipping_cost: false, is_production_freight: false, is_production_cost: false, created_at: wib(90, '09:00') })));
    if (/^(operating_expenses|recurring_expenses|expense_budgets)$/.test(t)) return daftar(r, []);
    if (t === 'bank_balance_transactions') {
      const w = u.searchParams.getAll('occurred_at'), ge = w.find((x) => x.startsWith('gte.'))?.slice(4), lt = w.find((x) => x.startsWith('lt.'))?.slice(3), n = +f('offset') || 0, eq = (k, v) => !f(k) || f(k) === `eq.${v}`;
      return jawab(r, tx().reverse().filter((x) => eq('bank_id', x.bank_id) && eq('direction', x.direction) && eq('type', x.type) && (!ge || x.occurred_at >= new Date(ge).toISOString()) && (!lt || x.occurred_at < new Date(lt).toISOString())).slice(n, n + (+f('limit') || 20)));
    }
    if (t === 'invoice_payments') {
      const s = `${f('id')}${f('or')}${f('batch_id')}`, isi = Object.entries(BAYAR).filter(([k]) => s.includes(id(400 + +k))).map(([k, [no, amount, admin]]) => ({ id: id(400 + +k), batch_id: id(450 + +k), invoice_id: id(500 + +k), amount, status: 'confirmed', method_label: 'BCA', proof_url: admin ? null : 'a18-bukti.png', splits: null, submitted_by: admin ? id(9) : id(8), confirmed_by: id(9), created_at: wib(0, '11:19'), confirmed_at: admin ? wib(0, '11:19') : wib(0, '11:20'), invoices: { invoice_no: +no, invoice_code: null, created_at: wib(1, '10:00') } }));
      return daftar(r, isi);
    }
    if (t === 'balance_transactions') return daftar(r, u.search.includes(id(466)) ? [{ id: id(900), amount: 30000, direction: 'in', type: 'refund', reference_id: id(466), created_at: wib(0, '11:20'), note: 'Kelebihan bayar', payment_kind: null }] : []);
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { TUNAI, BCA, BRI, QRIS, NO_BRI, ASET, KATEGORI: id(603) });
