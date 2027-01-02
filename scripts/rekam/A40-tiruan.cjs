/**
 * Data tiruan A40 (Tutup Buku), dipasang di peramban perekam. Buku dan biaya toko contoh tidak boleh berubah: semua tulisan dijawab di sini.
 * `kejadian`: 1 listrik, 2 packing, 3 modal Rok Raisa diisi, 4 Desember ditutup otomatis 1 Jan 00.05, 5 plastik dicatat (koreksi Januari),
 * 6 Desember dibuka kembali, 7 tanggal iklan dipindah ke 31 Des, 8 lembur dicatat, 9 Desember ditutup manual, 10 Januari ditutup juga.
 * `hari` = tanggal di layar (bawaan menurut kejadian); `tahan` = Februari, Desember masih terbuka.
 */
const id = (n) => `40a40a40-0000-4000-8000-${String(n).padStart(12, '0')}`;
const wib = (hari, jam = '10:00') => new Date(Date.parse(`${hari}T${jam}:00+07:00`)).toISOString();
const JT = 1e6, RB = 1000;
const KAT = [['Air', 101], ['ATK', 102], ['Biaya Iklan', 103], ['Gaji Karyawan', 104], ['Internet', 105], ['Lain-lain', 106], ['Listrik', 107], ['Perlengkapan Packing', 108], ['Sewa Toko', 109], ['Transportasi', 110], ['Beban Ongkir Penjualan', 111, 'o'], ['Ongkir Produksi / Supplier', 112, 'm']];
const kat = (n) => KAT.find((k) => k[0] === n);
const BCA = id(22), BRI = id(23);
const RAISA = { id: '62a0917a-4677-4744-b264-17206d66d369', name: 'Rok Raisa' };
const pad = (n) => String(n).padStart(2, '0'), ymWib = (iso) => { const d = new Date(Date.parse(iso) + 7 * 36e5); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`; };

module.exports = async function tiruan(page, awal = {}) {
  const D = { kejadian: 0, jam: '10:00', alasan: 'biaya iklan dan lembur belum masuk', catatan: null, ...awal };
  D.hari ??= D.kejadian < 4 ? '2026-12-30' : D.kejadian < 10 ? '2027-01-04' : '2027-02-03';
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const geser = Date.parse(wib(D.hari, D.jam)) - Date.now();
  await ctx.addInitScript(`(()=>{const A=window.__DateAsli??=Date,g=${geser};window.Date=class extends A{constructor(...x){x.length?super(...x):super(A.now()+g)}static now(){return A.now()+g}};})()`);
  const sudah = (n) => D.kejadian >= n, berjalan = () => D.hari.slice(0, 7);
  const desTutup = () => (sudah(4) && !sudah(6)) || sudah(9), janTutup = () => sudah(10);
  const dana = (s) => (s === 'BCA' ? { fund_source: 'bank', payment_account_id: BCA, fund_source_label: 'BCA 1234567890' } : { fund_source: 'tunai', payment_account_id: null, fund_source_label: 'Tunai' });
  const kategori = () => [...KAT].sort((a, b) => a[0].localeCompare(b[0])).map(([name, n, j], i) => ({ id: id(n), name, sort_order: i + 1, is_active: true, is_shipping_cost: j === 'o', is_production_freight: j === 'm', is_production_cost: false, created_at: wib('2026-07-01') }));
  // tanggal biaya, kategori, nominal, catatan, sumber dana, jadwal rutin, waktu dicatat
  const biaya = () => {
    const b = [['2026-12-25', 'Gaji Karyawan', 2500, 'gaji 2 karyawan', 'BCA', 501], ['2026-12-05', 'Sewa Toko', 1000, null, 'BCA', 503], ['2026-12-10', 'Internet', 350, 'internet toko', 'BCA', 502],
      ['2026-12-08', 'Biaya Iklan', 500, 'iklan koleksi baru', 'BCA'], ['2026-12-19', 'Beban Ongkir Penjualan', 350, 'bayar ongkir kurir', 'Tunai'], ['2026-11-25', 'Gaji Karyawan', 2500, 'gaji 2 karyawan', 'BCA'], ['2026-11-05', 'Sewa Toko', 1000, null, 'BCA'], ['2026-11-10', 'Internet', 350, 'internet toko', 'BCA'], ['2026-11-28', 'Listrik', 430, 'listrik November', 'BCA']];
    if (D.tanpaInternet) b.splice(b.findIndex((x) => x[5] === 502), 1);
    if (sudah(1)) b.push(['2026-12-28', 'Listrik', 450, 'listrik Desember', 'BCA', null, wib('2026-12-30', '10:05')]);
    if (sudah(2)) b.push(['2026-12-30', 'Perlengkapan Packing', 200, 'lakban dan kardus', 'BCA', null, wib('2026-12-30', '10:07')]);
    if (sudah(4)) b.push([sudah(7) ? '2026-12-31' : '2027-01-02', 'Biaya Iklan', 300, 'iklan Desember', 'BCA', null, wib('2027-01-02', '09:10'), 430]);
    if (sudah(5)) b.push(['2026-12-31', 'Perlengkapan Packing', 50, 'plastik packing', 'BCA', null, wib('2027-01-04', '10:10')]);
    if (sudah(8)) b.push(['2026-12-31', 'Gaji Karyawan', 250, 'lembur Desember, dibayar 4 Januari', 'BCA', null, wib('2027-01-04', '10:30')]);
    return b.map(([t, k, a, note, s, rutin, dicatat, no], i) => ({ id: id(no ?? 400 + i), expense_date: t, category_id: id(kat(k)[1]), category_label: k, amount: a * RB, note, ...dana(s), proof_url: null, is_shipping_cost: kat(k)[2] === 'o', is_production_freight: false, is_production_cost: false, stock_issue_id: null, recurring_id: rutin ? id(rutin) : null, created_at: dicatat ?? wib(t, `10:${10 + i}`) }))
      .sort((x, y) => y.expense_date.localeCompare(x.expense_date) || y.created_at.localeCompare(x.created_at));
  };
  const rutin = () => [[503, 'Sewa Toko', JT, null, 5], [502, 'Internet', 350 * RB, 'internet toko', 10], [501, 'Gaji Karyawan', 2500 * RB, 'gaji 2 karyawan', 25]].map(([n, k, amount, note, d]) => ({ id: id(n), category_id: id(kat(k)[1]), category_label: k, amount, note, ...dana('BCA'), day_of_month: d, is_active: true, created_at: wib('2026-07-01') }));
  const saldo = () => ({ tunai: 2650 * RB, bca: 18450 * RB - [[1, 450], [2, 200], [4, 300], [5, 50], [8, 250]].reduce((x, [n, a]) => x + (sudah(n) ? a * RB : 0), 0), bri: 4200 * RB });
  const jawab = (r, isi, o = {}) => r.fulfill({ status: o.status ?? 200, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...(o.range ? { 'content-range': o.range } : {}) }, contentType: 'application/json', body: JSON.stringify(isi) });
  const daftar = (r, isi) => { const o = /pgrst\.object/.test(r.request().headers().accept || ''); return r.request().method() === 'HEAD' ? jawab(r, null, { range: `*/${isi.length}` }) : jawab(r, o ? isi[0] ?? null : isi, { range: isi.length ? `0-${isi.length - 1}/${isi.length}` : '*/0' }); };
  const lanjut = (n) => { D.kejadian = Math.max(D.kejadian, n); console.log(`  TIRUAN kejadian ${n}`); };
  const kesalahan = (k, v) => { if (JSON.stringify(k) !== JSON.stringify(v)) console.log(`  AWAS isian ${JSON.stringify(k)} seharusnya ${JSON.stringify(v)}`); };
  const KOR = 'biaya:Perlengkapan Packing', koreksiJan = () => sudah(5) && !sudah(6);
  const perKat = (ym, tutup) => { const m = new Map(); for (const b of biaya()) { if (b.expense_date.slice(0, 7) !== ym || b.is_shipping_cost || (tutup && Date.parse(b.created_at) > Date.parse(tutup))) continue; m.set(b.category_label, (m.get(b.category_label) || 0) + b.amount); } return m; };
  const TUTUP = { '2026-12': () => (sudah(9) ? { closed_at: wib('2027-01-04', '10:40'), closed_via: 'manual', closed_by_name: 'Sari Wijaya', note: D.catatan } : { closed_at: wib('2027-01-01', '00:05'), closed_via: 'otomatis', closed_by_name: 'Sistem (otomatis)', note: null }), '2027-01': () => ({ closed_at: wib('2027-02-01', '00:05'), closed_via: 'otomatis', closed_by_name: 'Sistem (otomatis)', note: null }) };
  const tertutup = () => [...['2026-08', '2026-09', '2026-10', '2026-11'].map((p) => { const [y, m] = p.split('-').map(Number); return { period: p, closed_at: wib(`${y}-${pad(m + 1)}-01`, '00:05'), closed_via: 'otomatis', closed_by_name: 'Sistem (otomatis)', note: null }; }), ...(desTutup() ? [{ period: '2026-12', ...TUTUP['2026-12']() }] : []), ...(janTutup() ? [{ period: '2027-01', ...TUTUP['2027-01']() }] : [])];
  const bulan = (ym) => {
    const c = tertutup().find((x) => x.period === ym), m = perKat(ym, c?.closed_at), koreksi = {};
    if (ym === '2027-01' && koreksiJan()) { koreksi[KOR] = 50 * RB; m.set('Perlengkapan Packing', (m.get('Perlengkapan Packing') || 0) + 50 * RB); }
    const A = { '2026-12': [24 * JT, 1600 * RB, 400 * RB, (sudah(3) ? 14710 : 14110) * RB, 890 * RB, 24, 11], '2027-01': [2900 * RB, 300 * RB, 50 * RB, 1750 * RB, 170 * RB, 4, 2], '2026-11': [21150 * RB, 1200 * RB, 350 * RB, 13050 * RB, 690 * RB, 21, 8], '2027-02': [1800 * RB, 200 * RB, 25 * RB, 1100 * RB, 110 * RB, 2, 1] }[ym] || [0, 0, 0, 0, 0, 0, 0];
    return { month: ym, omset_reseller: A[0], omset_pos: A[1], pendapatan_ongkir: A[2], hpp_reseller: A[3], hpp_pos: A[4], nota_count: A[5], pos_count: A[6], biaya: [...m].map(([label, amount]) => ({ label, amount })).sort((x, y) => y.amount - x.amount), biaya_total: [...m.values()].reduce((x, y) => x + y, 0), beban_ongkir: ym === '2026-12' ? 350 * RB : 0, penyusutan: 0, prive: 0, retur: 0, hpp_retur: 0, missing_hpp_reseller: 0, uang_dp: 0, uang_nota_belum_lunas: 0, nota_belum_lunas_count: 0, koreksi, buku: c ? { status: 'ditutup', closed_at: c.closed_at, closed_via: c.closed_via, closed_by_name: c.closed_by_name, note: c.note } : { status: 'terbuka' } };
  };
  const RPC = {
    admin_closed_months: () => tertutup().map((c) => ({ month: c.period, closed_at: c.closed_at })), admin_expedition_wallet_active_names: () => [],
    admin_generate_recurring_expenses: () => 0, report_pos_missing_hpp: () => ({ items: [], total: 0 }),
    report_profit_loss_buku: (b) => {
      const ym = ymWib(b.p_start), t = tertutup(), akhir = t.at(-1).period, kosong = ym === '2026-12' && !sudah(3);
      const lag = D.tahan ? [{ period: '2026-12', alasan: 'dibuka_kembali' }, { period: '2027-01', alasan: 'belum' }] : sudah(6) && !sudah(9) ? [{ period: '2026-12', alasan: 'dibuka_kembali' }] : [];
      return { buku: { ditutup: t, pertama: '2026-08', terakhir: akhir, tertinggal: lag, bisa_dibuka: akhir, bisa_ditutup: lag.length ? ['2026-12'] : [], bulan_berjalan: berjalan(), otomatis: D.otomatis !== false, mulai: '2026-08', dibuka_kembali: sudah(6) ? [{ period: '2026-12', reopened_at: wib('2027-01-04', '10:15'), reopened_by_name: 'Sari Wijaya', reason: D.alasan }] : [], tanpa_otomatis: lag.length ? ['2026-12'] : [] },
        months: [bulan(ym)], missing_hpp_products: kosong ? [RAISA] : [] };
    },
    admin_set_accounting_auto_close: (b) => { D.otomatis = b.p_enabled; console.log(`  TIRUAN otomatis ${b.p_enabled}`); return { ok: true, otomatis: b.p_enabled, changed: true }; },
    admin_save_product_variants: () => { lanjut(3); return null; },
    admin_mp_report_sources: () => null,
    admin_close_accounting_period: (b) => { kesalahan(b.p_period, '2026-12-01'); const r = { ok: true, alasan: null, period: '2026-12', arah: 'maju', month: { ...bulan('2026-12'), ...(D.periksa ? { missing_hpp_reseller: 2 } : {}) }, koreksi: {} }; if (b.p_confirm) { D.catatan = b.p_note; lanjut(9); } return r; },
    admin_reopen_accounting_period: (b) => { kesalahan(b.p_period, '2026-12-01'); D.alasan = b.p_reason; lanjut(6); return { ok: true }; },
    // Komisi Admin: Desember beku sejak ditutup, satu koreksi kecil di Januari (k165-167).
    admin_get_commission_settings: () => ({ enabled: true, mode: 'total', rate: 1, updated_at: wib('2026-08-01'), updated_by_name: 'Sari Wijaya' }),
    report_admin_commission_v5: (b) => {
      const ym = String(b.p_start).slice(0, 7), c = tertutup().find((x) => x.period === ym), A = [['Andi Pratama', 710, 3], ['Nia Kartika', 711, 2]];
      const bagian = ym === '2026-12' ? [[30790, 'Rina Marlina', 0, 2400, '12-08'], [30796, 'Lita Anjani', 1, 1850, '12-12'], [30803, 'Maya Safitri', 0, sudah(6) ? 2860 : 3100, '12-17'], [30811, 'Hesti Utami', 1, 1400, '12-22'], [30817, 'Yuli Astuti', 0, 2250, '12-27']] : [[30828, 'Rina Marlina', 0, 1300, '01-02'], [30831, 'Hesti Utami', 1, 950, '01-03']];
      const r = bagian.map(([no, nama, a, rb, t], i) => ({ jenis: 'bagian', kanal: 'tagihan', sumber: c ? 'beku' : 'hidup', tanggal: `${ym.slice(0, 4)}-${t}`, commission_id: id(600 + i), invoice_id: id(620 + i), invoice_label: `#${no}`, customer_name: nama, admin_id: id(A[a][1]), admin_name: A[a][0], paid_at: wib(`${ym.slice(0, 4)}-${t}`), mode: 'total', rate: 1, pcs: 8, sales: rb * RB, cost: rb * 600, komisi: rb * 10, pending: false }));
      if (ym === '2027-01' && !sudah(6)) r.push({ ...r[0], jenis: 'koreksi', tanggal: '2027-01-01', commission_id: id(640), invoice_id: id(641), invoice_label: '#30803', customer_name: 'Maya Safitri', paid_at: wib('2026-12-17'), pcs: -1, sales: -240 * RB, cost: -150 * RB, komisi: -2400 });
      return { rows: r, bulan: [{ bulan: ym, status: c ? 'beku' : 'terbuka', koreksi_berjalan: !c }] };
    },
    admin_activity_feed: () => [[1, '10:40', 'accounting_period_closed', { note: D.catatan ?? 'iklan dan lembur sudah lengkap' }, 9], [2, '10:15', 'accounting_period_reopened', { reason: D.alasan }, 6]].filter((x) => sudah(x[4]))
      .map(([n, jam, action, meta]) => ({ id: id(660 + n), created_at: wib('2027-01-04', jam), action, severity: 'sensitive', admin_id: id(700), admin_name: 'Sari Wijaya', admin_deleted: false, target_type: 'accounting_period', target_id: null, target_label: 'Desember 2026', customer_id: null, meta })),
    report_pl_koreksi_detail: (b) => ({ period: String(b.p_period).slice(0, 7), sumber: 'terbuka', lengkap: true, rows: D.rincian ? [{ invoice_id: id(1001), invoice_code: 'INV-30817', status: 'paid', customer_name: 'Maya Safitri', amount: -240 * RB, hpp: -150 * RB }] : [], total_amount: D.rincian ? -240 * RB : 0, total_hpp: D.rincian ? -150 * RB : 0 }),
  };
  const TULIS = {
    product_variants: () => lanjut(3),
    operating_expenses: (b, m) => {
      if (m === 'PATCH') { kesalahan([b.expense_date, b.amount], ['2026-12-31', 300 * RB]); return lanjut(7); }
      const isi = [b.category_label, b.amount, b.expense_date, b.payment_account_id];
      if (b.category_label === 'Listrik') { kesalahan(isi, ['Listrik', 450 * RB, '2026-12-28', BCA]); lanjut(1); } else if (b.category_label === 'Gaji Karyawan') { kesalahan(isi, ['Gaji Karyawan', 250 * RB, '2026-12-31', BCA]); lanjut(8); } else if (sudah(4)) { kesalahan(isi, ['Perlengkapan Packing', 50 * RB, '2026-12-31', BCA]); lanjut(5); } else { kesalahan(isi, ['Perlengkapan Packing', 200 * RB, '2026-12-30', BCA]); lanjut(2); }
    },
  };
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, f = (k) => u.searchParams.get(k) || '';
    if (m === 'OPTIONS') return r.fallback();
    if (/\/storage\/v1\//.test(p)) { if (m === 'GET') return r.fallback(); const k = p.replace(/^.*\/storage\/v1\/object\//, ''); console.log(`  TIRUAN unggah ${k}`); return jawab(r, { Id: id(990), Key: k }); }
    // Produk contoh yang modalnya kosong (Gamis Aruna) tampil sebagai Rok Raisa; menyimpannya = kejadian 3.
    if (/\/rest\/v1\/(admin_)?products$/.test(p) && m === 'GET' && f('id') === `eq.${RAISA.id}`) { const h = await r.fetch(); return r.fulfill({ response: h, body: (await h.text()).replaceAll('Gamis Aruna', RAISA.name) }); }
    const rest = p.match(/\/rest\/v1\/(rpc\/)?([\w]+)$/);
    if (!rest) { if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } return r.fallback(); }
    const [, rpc, t] = rest;
    if (rpc) {
      if (RPC[t]) return jawab(r, RPC[t](q.postDataJSON() || {}));
      if (/^(is_|has_|current_|get_)|(list|count|counts|summary|badges?|status|feed|_self|setelan)$/.test(t) && !/^(set_|save_|update_|delete_|create_|mark_|log_)|simpan|hapus/.test(t)) return r.fallback();
      console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
    }
    if (m !== 'GET' && m !== 'HEAD') {
      if (TULIS[t]) TULIS[t]([].concat(q.postDataJSON() || {})[0], m); else console.log(`  DIBLOKIR ${m} ${t}`);
      console.log(`  TIRUAN ${m} ${t}`); return jawab(r, []);
    }
    if (t === 'profiles' && /admin_permissions/.test(f('select')) && /^eq\./.test(f('id'))) {
      const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return r.fulfill({ response: h, json: b });
      const z = { ...a, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin', ...(D.biasa ? { full_name: 'Andi Pratama', is_super_admin: false, admin_role: 'admin_umum', admin_permissions: D.biasa } : {}) }; return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z });
    }
    const tgl = (isi, k) => isi.filter((x) => u.searchParams.getAll(k).every((w) => { const [, o, v] = w.match(/^(gte|lte|lt|gt|eq)\.(.*)$/) || []; return o === 'gte' ? x[k] >= v : o === 'lte' ? x[k] <= v : o === 'lt' ? x[k] < v : o === 'gt' ? x[k] > v : x[k] === v; }));
    const satu = (isi) => (/^eq\./.test(f('id')) ? isi.filter((x) => `eq.${x.id}` === f('id')) : isi);
    if (t === 'operating_expenses') return daftar(r, tgl(satu(biaya()), 'expense_date').filter((x) => !f('recurring_id') || x.recurring_id));
    if (t === 'expense_categories') return daftar(r, kategori().filter((x) => !f('is_active') || x.is_active));
    if (t === 'recurring_expenses') return daftar(r, rutin());
    if (t === 'expense_budgets') return daftar(r, false ? [{ id: id(731), category_id: id(103), category_label: 'Biaya Iklan', amount: JT, period: null, is_active: true, note: null, created_at: wib(D.hari, '07:04') }] : []);
    if (t === 'payment_accounts') return daftar(r, [['BCA', '1234567890', BCA], ['BRI', '123401000567890', BRI]].map(([name, account_number, i]) => ({ id: i, type: 'bank', name, account_number, account_holder: 'Toko Contoh', qris_image_url: null, is_active: true, buyer_visible: true, created_at: wib('2026-07-01') })));
    if (t === 'bank_balances') { const s = saldo(), a = (i, kind, p, label, balance, nama) => ({ id: id(i), kind, payment_account_id: p, label, balance, updated_at: wib(D.hari), payment_accounts: p ? { type: 'bank', is_active: true, name: nama, account_number: label.split(' ')[1] } : null }); return daftar(r, [a(1, 'cash', null, 'Tunai / Kas Toko', s.tunai), a(2, 'account', BCA, 'BCA 1234567890', s.bca, 'BCA'), a(3, 'account', BRI, 'BRI 123401000567890', s.bri, 'BRI')]); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { BCA, BRI, id, RAISA });
