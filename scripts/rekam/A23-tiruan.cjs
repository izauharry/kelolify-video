/**
 * Data tiruan A23 (dipasang di peramban perekam, bukan di toko): Biaya Operasional dan Laporan. Biaya, aset, dan laporan toko contoh tidak
 * boleh berubah, jadi semua tulisan dijawab di sini dan tidak pernah sampai ke server.
 * `kejadian` = berapa langkah yang sudah terjadi: 1 listrik, 2 template sewa, 3 sewa dibuat, 4 anggaran iklan, 5 iklan 250.000,
 * 6 barang keluar, 7 aset, 8 prive, 9 setoran modal, 10 saldo ekspedisi, 11 top up, 12 paket memotong saldo.
 */
const fs = require('fs'), path = require('path');
const id = (n) => `23a23a23-0000-4000-8000-${String(n).padStart(12, '0')}`;
const HARI = '2026-12-25', wib = (hari, jam = '10:00') => new Date(Date.parse(`${hari}T${jam}:00+07:00`)).toISOString();
const JT = 1e6, RB = 1000;
// nama, id, jenis (o = ongkir jual, m = ongkir masuk)
const KAT = [['Air', 101], ['ATK', 102], ['Biaya Iklan', 103], ['Gaji Karyawan', 104], ['Internet', 105], ['Lain-lain', 106], ['Listrik', 107], ['Perlengkapan Packing', 108], ['Sewa Toko', 109], ['Transportasi', 110], ['Beban Ongkir Penjualan', 111, 'o'], ['Ongkir Produksi / Supplier', 112, 'm']];
const kat = (n) => KAT.find((k) => k[0] === n);
const BCA = id(22), BRI = id(23);
const DES = [['2026-12-01', 'Gaji Karyawan', 2500 * RB, 'gaji 2 karyawan', 'BCA', id(501)], ['2026-12-10', 'Internet', 350 * RB, 'internet toko', 'BCA', id(502)], ['2026-12-08', 'Biaya Iklan', 350 * RB, 'iklan Instagram koleksi baru', 'BCA'],
  ['2026-12-18', 'Biaya Iklan', 250 * RB, 'iklan promo akhir tahun', 'BCA'], ['2026-12-12', 'Perlengkapan Packing', 200 * RB, 'lakban dan plastik kirim', 'Tunai'], ['2026-12-09', 'Beban Ongkir Penjualan', 230 * RB, 'bayar ongkir JNE', 'BCA'], ['2026-12-19', 'Beban Ongkir Penjualan', 150 * RB, 'bayar ongkir JNE', 'Tunai']];
const LALU = [['2026-11', [['Gaji Karyawan', 2500], ['Internet', 350], ['Sewa Toko', 1000], ['Listrik', 430], ['Biaya Iklan', 350], ['Perlengkapan Packing', 220]]], ['2026-10', [['Gaji Karyawan', 2500], ['Internet', 350], ['Listrik', 410], ['Biaya Iklan', 740], ['Perlengkapan Packing', 200]]],
  ['2026-09', [['Gaji Karyawan', 2500], ['Internet', 350], ['Listrik', 400], ['Biaya Iklan', 250], ['Perlengkapan Packing', 150]]], ['2026-08', [['Gaji Karyawan', 2500], ['Internet', 350], ['Listrik', 420], ['Biaya Iklan', 450], ['Perlengkapan Packing', 180]]], ['2026-07', [['Gaji Karyawan', 2500], ['Internet', 350], ['Listrik', 380], ['Perlengkapan Packing', 170]]]];
// Penjualan Desember: nama, pcs, harga, modal per pcs, varian (jumlahnya 24.000.000 / 14.710.000)
const PRODUK = [['Khimar Salma', 10, 550, 600, ['Hitam', 'Cream']], ['Gamis Zahra', 40, 6000, 3600, ['Hitam / M', 'Hitam / L', 'Mocca / M', 'Mocca / L']], ['Tunik Kirana', 30, 4050, 2550, ['Sage', 'Navy', 'Mocca']], ['Gamis Safira', 20, 3900, 2300, ['Navy / M', 'Navy / L']], ['Gamis Sabrina', 25, 3750, 2250, ['Dusty Pink / M', 'Dusty Pink / L']],
  ['Rok Nabila', 14, 1890, 1120, ['Hitam', 'Cream']], ['Khimar Sabrina', 22, 1760, 990, ['Mocca', 'Hitam']], ['Khimar Hanum', 20, 1500, 1000, ['Sage', 'Navy']], ['Pashmina Kaira', 12, 600, 300, ['Cream', 'Mocca']]];
const NAMA = ['Dewi Anggraini', 'Maya Safitri', 'Bunga Lestari', 'Siska Permata', 'Putri Maharani', 'Fitri Handayani', 'Nina Kartika', 'Laila Rahma', 'Ayu Wulandari', 'Rina Marlina', 'Tari Puspita', 'Yuni Astuti'];
const TAG = [1850, 1650, 1500, 1450, 1350, 1300, 1250, 1200, 1150, 1100, 1050, 1000, 950, 900, 850, 800, 750, 700, 650, 600, 550, 500, 500, 400];
const SEBELUM = { 0: 600, 2: 600 }, KREDIT = { 1: 400, 4: 400 }, SALDO = { 5: 300, 8: 350, 12: 250 };
const tagihan = () => [
  ...TAG.map((b, i) => { const ong = i < 16 ? 25 : 0, om = (b + ong) * RB, s = (SEBELUM[i] || 0) * RB, k = (KREDIT[i] || 0) * RB, d = (SALDO[i] || 0) * RB; return { i, no: 30810 + i * 7, nama: NAMA[i % 12], kind: 'product', barang: b * RB, ongkir: ong * RB, omset: om, uang: om - s - k - d, sebelum: s, kredit: k, saldo: d, lunas: true, tgl: `2026-12-${String(2 + (i * 5) % 22).padStart(2, '0')}` }; }),
  ...[0, 1, 2, 3, 4].map((i) => ({ i: 30 + i, no: 30990 + i * 3, nama: NAMA[(i * 2 + 1) % 12], kind: 'dp', omset: 0, uang: 300 * RB, sebelum: 0, kredit: 0, saldo: 0, lunas: true, tgl: `2026-12-${20 + i}` })),
  { i: 40, no: 31008, nama: 'Rina Marlina', kind: 'product', omset: 0, uang: 300 * RB, sebelum: 0, kredit: 0, saldo: 0, lunas: false, sisa: 500 * RB, tgl: '2026-12-21' }, { i: 41, no: 31015, nama: 'Yuni Astuti', kind: 'product', omset: 0, uang: 200 * RB, sebelum: 0, kredit: 0, saldo: 0, lunas: false, sisa: 450 * RB, tgl: '2026-12-22' },
];
// nomor, nama, tanggal, total, terbayar, sudah dikirim, pcs
const PIUTANG = [[30912, 'Laila Rahma', '2026-12-11', 1250, 0, 1250, 8], [30944, 'Tari Puspita', '2026-12-14', 875, 400, 475, 5], [30967, 'Laila Rahma', '2026-12-16', 600, 0, 0, 4], [31008, 'Rina Marlina', '2026-12-21', 800, 300, 0, 5], [31015, 'Yuni Astuti', '2026-12-22', 650, 200, 0, 4], [31020, 'Siska Permata', '2026-12-23', 1100, 0, 0, 7]];
const EKSPEDISI = ['J&T EZ', 'JNE REG', 'JNE YES', 'SICEPAT REG', 'ANTERAJA REG'].map((name, i) => ({ id: id(801 + i), name, isActive: true }));

module.exports = async function tiruan(page, awal = {}) {
  const D = { kejadian: 0, kategoriBaru: false, nonaktif: false, modalKosong: null, jam: '07:30', ...awal };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const geser = Date.parse(wib(HARI, D.jam)) - Date.now();
  await ctx.addInitScript(`(()=>{const A=window.__DateAsli??=Date,g=${geser};window.Date=class extends A{constructor(...x){x.length?super(...x):super(A.now()+g)}static now(){return A.now()+g}};})()`);
  const sudah = (n) => D.kejadian >= n;
  const dana = (s) => (s === 'BCA' ? { fund_source: 'bank', payment_account_id: BCA, fund_source_label: 'BCA 1234567890' } : s === 'Tunai' ? { fund_source: 'tunai', payment_account_id: null, fund_source_label: 'Tunai' } : { fund_source: null, payment_account_id: null, fund_source_label: null });
  const kategori = () => [...KAT, ...(D.kategoriBaru ? [['Foto Produk', 113]] : [])].sort((a, b) => a[0].localeCompare(b[0])).map(([name, n, j], i) => ({ id: id(n), name, sort_order: i + 1, is_active: !(D.nonaktif && name === D.nonaktif), is_shipping_cost: j === 'o', is_production_freight: j === 'm', is_production_cost: n === 113 && !!D.jenisBaru, created_at: wib('2026-07-01') }));
  const biaya = () => {
    const b = [...DES];
    if (sudah(1)) b.push([HARI, 'Listrik', 450 * RB, 'listrik Desember', 'BCA']);
    if (sudah(3)) b.push(['2026-12-05', 'Sewa Toko', JT, null, 'BCA', id(503)]);
    if (sudah(5)) b.push([HARI, 'Biaya Iklan', 250 * RB, null, 'BCA']);
    if (sudah(6)) b.push([HARI, 'Barang Keluar', 180 * RB, 'Barang Keluar 2 pcs · Endorse · endorse @nauradaily.id', null, null, id(601)]);
    LALU.forEach(([bln, isi]) => isi.forEach(([k, a], i) => b.push([`${bln}-${String(1 + i * 4).padStart(2, '0')}`, k, a * RB, k === 'Gaji Karyawan' ? 'gaji 2 karyawan' : null, 'BCA'])));
    return b.map(([t, k, amount, note, s, rutin, keluar], i) => ({ id: id(200 + i), expense_date: t, category_id: kat(k) ? id(kat(k)[1]) : null, category_label: k, amount, note, ...dana(s), proof_url: null, is_shipping_cost: kat(k)?.[2] === 'o', is_production_freight: false, is_production_cost: false, stock_issue_id: keluar ?? null, recurring_id: rutin ?? null, created_at: wib(t, `10:${String(10 + (i % 49)).padStart(2, '0')}`) }))
      .sort((a, c) => c.expense_date.localeCompare(a.expense_date) || c.created_at.localeCompare(a.created_at));
  };
  const rutin = () => [[501, 'Gaji Karyawan', 2500 * RB, 'gaji 2 karyawan', 1], sudah(2) && [503, 'Sewa Toko', JT, null, 5], [502, 'Internet', 350 * RB, 'internet toko', 10]].filter(Boolean).map(([n, k, amount, note, d]) => ({ id: id(n), category_id: id(kat(k)[1]), category_label: k, amount, note, ...dana('BCA'), day_of_month: d, is_active: true, created_at: wib('2026-07-01') }));
  const aset = () => (sudah(7) ? [{ id: id(701), name: 'Etalase kaca', acquisition_date: HARI, cost: 3600 * RB, salvage_value: 0, useful_life_months: 36, is_active: true, note: null, disposed_at: null, disposal_proceeds: null, ...dana('BCA'), created_at: wib(HARI, '07:10') }] : []);
  const prive = () => (sudah(8) ? [{ id: id(711), draw_date: HARI, amount: 500 * RB, note: null, ...dana('Tunai'), created_at: wib(HARI, '07:12') }] : []);
  const setoran = () => (sudah(9) ? [{ id: id(721), contribution_date: HARI, amount: JT, note: null, ...dana('Tunai'), created_at: wib(HARI, '07:14') }] : []);
  const saldo = () => ({ tunai: 2650 * RB - (sudah(8) ? 500 * RB : 0) + (sudah(9) ? JT : 0), bca: 18450 * RB - [[1, 450], [3, 1000], [5, 250], [7, 3600], [11, 500]].reduce((x, [n, a]) => x + (sudah(n) ? a * RB : 0), 0), bri: 4200 * RB });
  const PAKET = [[18, 'Dewi Anggraini'], [22, 'Maya Safitri'], [16, 'Bunga Lestari']];
  const dompet = () => {
    if (!sudah(10)) return [];
    const p = sudah(12) ? PAKET : [];
    return [{ id: id(810), name: 'Deposit J&T', isActive: true, balance: (sudah(11) ? 500 * RB : 0) - p.reduce((x, y) => x + y[0] * RB, 0), createdAt: wib(HARI, '07:16'), expeditions: [{ id: EKSPEDISI[0].id, name: 'J&T EZ' }], monthUsed: p.reduce((x, y) => x + y[0] * RB, 0), monthPackages: p.length, monthTopUp: sudah(11) ? 500 * RB : 0, txnCount: (sudah(11) ? 1 : 0) + p.length, hasSaldoAwal: true }];
  };
  const riwayat = () => {
    const u = []; let s = 0; const tambah = (o, a) => { s += a; u.push({ id: id(820 + u.length), seq: u.length + 1, amount: a, balanceAfter: s, note: null, createdByName: 'Sari Wijaya', shipmentId: null, shipmentCode: null, recipientName: null, expedition: null, bankLabel: null, ...o }); };
    if (sudah(11)) tambah({ kind: 'top_up', occurredAt: wib(HARI, '07:17'), createdAt: wib(HARI, '07:17'), bankLabel: 'BCA 1234567890' }, 500 * RB);
    if (sudah(12)) PAKET.forEach(([a, n], i) => tambah({ kind: 'paket', occurredAt: wib(HARI, `07:${20 + i * 3}`), createdAt: wib(HARI, `07:${20 + i * 3}`), shipmentId: id(830 + i), shipmentCode: `PKT-${2041 + i}`, recipientName: n, expedition: 'J&T EZ', createdByName: 'Sistem' }, -a * RB));
    return u.reverse();
  };
  const keluar = () => (sudah(6) ? [{ id: id(601), issue_date: HARI, created_at: wib(HARI, '07:06'), purpose: 'Endorse', note: 'endorse @nauradaily.id', total_qty: 2, total_value: 180 * RB, cancelled_at: null, created_by_name: 'Sari Wijaya', expense_id: id(610), lines: [{ product_name: 'Gamis Zahra', variant_name: 'Hitam / M', sku: 'GZH-HTM-M', qty: 2, unit_value: 90 * RB, line_value: 180 * RB }] }] : []);
  const jawab = (r, isi, o = {}) => r.fulfill({ status: o.status ?? 200, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...(o.range ? { 'content-range': o.range } : {}) }, contentType: 'application/json', body: JSON.stringify(isi) });
  const daftar = (r, isi) => { const o = /pgrst\.object/.test(r.request().headers().accept || ''); return r.request().method() === 'HEAD' ? jawab(r, null, { range: `*/${isi.length}` }) : jawab(r, o ? isi[0] ?? null : isi, { range: isi.length ? `0-${isi.length - 1}/${isi.length}` : '*/0' }); };
  const lanjut = (n) => { D.kejadian = Math.max(D.kejadian, n); console.log(`  TIRUAN kejadian ${n}`); };
  const kesalahan = (k, v) => { if (JSON.stringify(k) !== JSON.stringify(v)) console.log(`  AWAS isian ${JSON.stringify(k)} seharusnya ${JSON.stringify(v)}`); };
  const dalam = (b, t) => (!b.p_start || t >= b.p_start) && (!b.p_end || t < b.p_end);
  const bagi = (total, n, i) => Math.floor(total / n) + (i < total % n ? 1 : 0);
  const baris = () => PRODUK.flatMap(([nama, q, om, mo, v], a) => v.map((variant, i) => ({ a, i, nama, variant, qty: bagi(q, v.length, i), harga: (om * RB) / q, modal: (mo * RB) / q })));
  const RPC = {
    admin_closed_months: () => ['2026-11', '2026-10', '2026-09', '2026-08'].map((m) => `${m}-01`), admin_expedition_wallet_active_names: () => dompet().map((x) => x.name),
    admin_generate_recurring_expenses: () => { if (D.kejadian === 2 && D.buatSekarang) { lanjut(3); return 1; } return 0; },
    admin_search_stock_issue_variants: () => [['Hitam / M', 'GZH-HTM-M', 24], ['Mocca / L', 'GZH-MCC-L', 18]].map(([v, sku, n], i) => ({ variant_id: id(620 + i), product_id: id(302), product_name: 'Gamis Zahra', product_type: 'ready_stock', variant_name: v, sku, available: n - (sudah(6) && i === 0 ? 2 : 0), unit_value: 90 * RB, value_from_price: false, exact_sku: false })),
    admin_create_stock_issue: (b) => { kesalahan([b.p_items?.length, b.p_items?.[0]?.qty, b.p_purpose, b.p_note], [1, 2, 'Endorse', 'endorse @nauradaily.id']); lanjut(6); return { issue_id: id(601), total_qty: 2, total_value: 180 * RB, count: 1, value_from_price_count: 0, expense_id: id(610) }; },
    admin_list_stock_issues: () => keluar(),
    admin_expedition_wallet_overview: () => ({ wallets: dompet(), expeditions: EKSPEDISI.map((e, i) => ({ ...e, walletId: i === 0 && sudah(10) ? id(810) : null })), check: [], checkCount: 0, monthStart: wib('2026-12-01', '00:00') }),
    admin_expedition_wallet_history: () => ({ wallet: dompet()[0], items: riwayat(), hasMore: false }),
    admin_expedition_wallet_save: (b) => { kesalahan(b.p_name, 'Deposit J&T'); lanjut(10); return { result: 'ok', id: id(810) }; },
    admin_expedition_wallet_record: (b) => { kesalahan(b.p_amount, 500 * RB); lanjut(11); return { result: 'ok', balance: 500 * RB }; },
    report_pos_missing_hpp: () => ({ items: [], total: 0 }),
    report_profit_loss_buku: (b) => {
      const lalu = b.p_start < wib('2026-12-01', '00:00');
      const m = lalu ? { month: '2026-11', omset_reseller: 21150 * RB, omset_pos: 1200 * RB, pendapatan_ongkir: 350 * RB, hpp_reseller: 13050 * RB, hpp_pos: 690 * RB, biaya: LALU[0][1].map(([label, a]) => ({ label, amount: a * RB })), biaya_total: 4850 * RB, beban_ongkir: 310 * RB, penyusutan: 0, prive: 0, nota_count: 21, pos_count: 8, uang_dp: 900 * RB, uang_nota_belum_lunas: 0, nota_belum_lunas_count: 0, cicilan_bulan_lain: 0, kredit_dp: 600 * RB, dibayar_saldo: 400 * RB, buku: { status: 'ditutup', closed_at: wib('2026-12-01', '00:05'), closed_via: 'otomatis' } }
        : { month: '2026-12', omset_reseller: 24 * JT, omset_pos: 1600 * RB, pendapatan_ongkir: 400 * RB, hpp_reseller: 14710 * RB, hpp_pos: 890 * RB, biaya: [['Gaji Karyawan', 2500], ['Sewa Toko', 1000], ['Biaya Iklan', 850], ['Listrik', 450], ['Internet', 350], ['Perlengkapan Packing', 200], ['Barang Keluar', 180]].map(([label, a]) => ({ label, amount: a * RB })), biaya_total: 5530 * RB, beban_ongkir: 380 * RB, penyusutan: 100 * RB, prive: 500 * RB, nota_count: 24, pos_count: 11, uang_dp: 1500 * RB, uang_nota_belum_lunas: 500 * RB, nota_belum_lunas_count: 2, cicilan_bulan_lain: 1200 * RB, kredit_dp: 800 * RB, dibayar_saldo: 900 * RB, buku: { status: 'terbuka' } };
      return { buku: { ditutup: ['2026-08', '2026-09', '2026-10', '2026-11'].map((p, i) => ({ note: null, period: p, closed_at: wib(`2026-${String(9 + i).padStart(2, '0')}-01`, '00:05'), closed_via: 'otomatis', closed_by_name: 'Sistem (otomatis)' })), pertama: '2026-08', terakhir: '2026-11', tertinggal: [], bisa_dibuka: '2026-11', bisa_ditutup: [], bulan_berjalan: '2026-12', otomatis: true, mulai: '2026-08', dibuka_kembali: [], tanpa_otomatis: [] },
        months: [{ ...(D.ongkirProduksi && !lalu ? { ongkir_produksi: D.ongkirProduksi } : {}), retur: 0, hpp_retur: 0, missing_hpp_reseller: D.modalKosong && !lalu ? 6 : 0, ...m }], missing_hpp_products: D.modalKosong && !lalu ? [D.modalKosong] : [] };
    },
    report_penjualan_uang_masuk: () => ({ lain: { omset_pos: 1600 * RB, omset_marketplace: 0, retur: 0, retur_marketplace: 0 }, tagihan: tagihan().map((t) => ({ invoice_id: id(1000 + t.i), invoice_no: t.no, invoice_code: '', customer_id: id(900 + NAMA.indexOf(t.nama)), customer_name: t.nama, kind: t.kind, omset: t.omset, uang: t.uang, uang_sebelum: t.sebelum, bayar_sebelum: t.sebelum ? wib('2026-11-27') : null, kredit_dp: t.kredit, saldo: t.saldo, refund: 0, barang_menunggu: 0, pcs_menunggu: 0, lunas_akhir: t.lunas, sisa: t.sisa ?? null })) }),
    report_product_margin_analysis: (b) => (dalam(b, wib('2026-12-15')) ? baris().map((x) => ({ product_id: id(300 + x.a), product_name: x.nama, brand: 'Naura Daily', category: /Gamis/.test(x.nama) ? 'Gamis' : /Khimar|Pashmina/.test(x.nama) ? 'Hijab' : 'Atasan', variant_name: x.variant, qty: x.qty, omzet: x.qty * x.harga, modal: x.qty * x.modal, missing_hpp: 0, missing_price: 0, below_qty: x.harga < x.modal ? x.qty : 0, below_loss: x.harga < x.modal ? x.qty * (x.modal - x.harga) : 0, gift_qty: 0, gift_modal: 0 })) : []),
    report_invoice_profit: (b) => { let sisa = 14710 * RB; const s = tagihan().filter((t) => t.omset).map((t, i, a) => { const modal = i === a.length - 1 ? sisa : Math.round((t.barang * [0.6, 0.63, 0.61, 0.62][i % 4]) / 5000) * 5000; sisa -= modal; return { invoice_id: id(1000 + t.i), invoice_no: t.no, invoice_code: '', customer_id: id(900 + NAMA.indexOf(t.nama)), customer_name: t.nama, store_name: '', created_at: wib(t.tgl, '09:00'), paid_at: wib(t.tgl, '10:30'), settled: t.omset - t.kredit, dp_credit: t.kredit, ongkir: t.ongkir, omzet: t.barang, modal, pcs: Math.max(2, Math.round(t.barang / 125000)), missing_hpp: 0, below_cost: 0, gift_modal: 0 }; }); return s.filter((x) => dalam(b, x.paid_at)); },
    report_sales_lines_keyset: (b) => (b.p_after_id ? [] : baris().flatMap((x) => [0, 1].map((h) => ({ x, h, qty: bagi(x.qty, 2, h) }))).map(({ x, h, qty }, i) => ({ order_item_id: id(2000 + i), order_id: id(2200 + i), order_code: `#${30800 + i}`, created_at: wib(`2026-12-${String(2 + (i * 7) % 22).padStart(2, '0')}`, `11:${String(10 + i).padStart(2, '0')}`), customer_id: id(900 + (i % 12)), customer_name: NAMA[i % 12], store_name: '', customer_level: 'Reseller', assigned_admin_id: null, admin_name: '', product_id: id(300 + x.a), product_name: x.nama, brand: 'Naura Daily', category: '', product_type: 'ready_stock', product_status: 'active', order_status: 'completed', dp_required: false, dp_amount: null, dp_mode: '', variant_name: x.variant, qty, unit_price: x.harga, line_value: qty * x.harga, has_price: true, keep_status: 'paid', paid_qty: qty, shipment_status: 'shipped', created_via: 'web', voucher_name: null, voucher_discount: 0 })).filter((y) => y.qty > 0 && dalam(b, y.created_at)).sort((p, q) => p.created_at.localeCompare(q.created_at) || p.order_item_id.localeCompare(q.order_item_id))),
    report_receivable_positions: () => PIUTANG.map(([no, nama, t, total, bayar, kirim, pcs], i) => ({ invoice_id: id(1100 + i), invoice_no: no, invoice_code: '', customer_id: id(900 + NAMA.indexOf(nama)), customer_name: nama, store_name: '', admin_name: 'Nia Kartika', kind: 'product', status: bayar ? 'partial' : 'open', created_at: wib(t), due_at: new Date(Date.parse(wib(t)) + 3 * 864e5).toISOString(), invoice_total: total * RB, settled_effective: bayar * RB, outstanding: (total - bayar) * RB, shipped_outstanding: kirim * RB, unpaid_pcs: pcs, shipped_unpaid_pcs: kirim ? pcs : 0, last_shipped_at: kirim ? wib(`2026-12-${15 + i * 2}`) : null, shipment_codes: kirim ? `PKT-${1988 + i}` : null })),
    report_bank_lines: (b) => {
      const l = [], t = (h, bank, type, amount, note) => l.push({ id: id(3000 + l.length), occurred_at: wib(h, '11:00'), created_at: wib(h, '11:00'), bank_id: id(bank === 'BCA' ? 2 : 1), bank_label: bank === 'BCA' ? 'BCA 1234567890' : 'Tunai / Kas Toko', bank_kind: bank === 'BCA' ? 'account' : 'cash', type, direction: ['invoice_payment', 'pos_sale', 'topup', 'owner_contribution'].includes(type) ? 'in' : 'out', amount, balance_after: 0, note });
      tagihan().forEach((x) => t(x.tgl, x.i % 5 ? 'BCA' : 'Tunai', 'invoice_payment', x.uang, `Pembayaran Tagihan #${x.no} — ${x.nama}`));
      ['04', '11', '18', '23'].forEach((h) => t(`2026-12-${h}`, 'Tunai', 'pos_sale', 400 * RB, 'Penjualan kasir')); t('2026-12-13', 'BCA', 'topup', 750 * RB, 'Top-up saldo pelanggan');
      [['06', 7200], ['16', 5300]].forEach(([h, a]) => t(`2026-12-${h}`, 'BCA', 'stock_purchase', a * RB, 'Pembelian stok Naura Daily'));
      biaya().filter((x) => x.expense_date >= '2026-12' && x.fund_source).forEach((x) => t(x.expense_date, x.fund_source === 'tunai' ? 'Tunai' : 'BCA', 'operating_expense', x.amount, `Biaya operasional — ${x.category_label}${x.note ? ` (${x.note})` : ''}`));
      if (sudah(7)) t(HARI, 'BCA', 'fixed_asset_purchase', 3600 * RB, 'Pembelian aset — Etalase kaca'); if (sudah(8)) t(HARI, 'Tunai', 'owner_draw', 500 * RB, 'Prive'); if (sudah(9)) t(HARI, 'Tunai', 'owner_contribution', JT, 'Setoran modal'); if (sudah(11)) t(HARI, 'BCA', 'expedition_topup', 500 * RB, 'Top up Deposit J&T');
      return l.filter((x) => dalam(b, x.occurred_at));
    },
    report_balance_sheet: () => {
      const s = saldo(), kas = s.tunai + s.bca + s.bri, stok = 62400 * RB, eks = dompet()[0]?.balance ?? 0, aset = kas + stok + eks + 3500 * RB, wajib = 1350 * RB + 2000 * RB;
      return { kas_bank: kas, kas_bank_rincian: [['cash', 'Tunai / Kas Toko', s.tunai], ['account', 'BCA 1234567890', s.bca], ['account', 'BRI 123401000567890', s.bri]].map(([kind, label, balance]) => ({ kind, label, balance, archived: false, account_type: kind === 'cash' ? null : 'bank', account_active: kind === 'cash' ? null : true })), persediaan: stok, persediaan_stok_bebas: stok, saldo_merek: 0, aset_tetap: 3500 * RB, aset_tetap_perolehan: 3600 * RB, aset_tetap_akumulasi_penyusutan: 100 * RB, saldo_ekspedisi: eks, utang_ekspedisi: 0, total_aset: aset, saldo_pelanggan: 1350 * RB, dana_pembeli_umum: 0, uang_muka_pelanggan: 2000 * RB, uang_muka_dp: 1500 * RB, uang_muka_nota_belum_lunas: 500 * RB, uang_muka_barang_belum_ada: 0, total_kewajiban: wajib, ekuitas: aset - wajib, modal_disetor: JT, prive: 500 * RB, piutang_usaha: 1725 * RB, diakui_dari_nota_belum_lunas: 0, tagihan_belum_lunas: 4375 * RB, tagihan_belum_lunas_jumlah: 6, tagihan_belum_lunas_rincian: { dp: 0, dp_jumlah: 0, belum_dikirim: 2650 * RB, belum_dikirim_jumlah: 4, terkirim: 1725 * RB, terkirim_jumlah: 2 } };
    },
    report_balance_sheet_snapshots: () => ['2026-11', '2026-10'].map((p, i) => ({ period: p, taken_at: wib(`2026-${12 - i}-01`, '00:05'), taken_via: 'otomatis' })),
  };
  const TULIS = {
    operating_expenses: (b) => { if (b.category_label === 'Listrik') { kesalahan([b.amount, b.note, b.payment_account_id, b.expense_date], [450 * RB, 'listrik Desember', BCA, HARI]); lanjut(1); } else { kesalahan([b.category_label, b.amount, b.payment_account_id], ['Biaya Iklan', 250 * RB, BCA]); lanjut(5); } },
    recurring_expenses: (b) => { kesalahan([b.category_label, b.amount, b.day_of_month, b.payment_account_id], ['Sewa Toko', JT, 5, BCA]); lanjut(2); },
    expense_budgets: (b) => { kesalahan([b.category_label, b.amount, b.period], ['Biaya Iklan', JT, null]); lanjut(4); },
    fixed_assets: (b) => { kesalahan([b.name, b.cost, b.salvage_value, b.useful_life_months, b.payment_account_id], ['Etalase kaca', 3600 * RB, 0, 36, BCA]); lanjut(7); },
    owner_draws: (b) => { kesalahan([b.amount, b.fund_source], [500 * RB, 'tunai']); lanjut(8); }, owner_contributions: (b) => { kesalahan([b.amount, b.fund_source], [JT, 'tunai']); lanjut(9); },
    expense_categories: (b, m) => { if (m === 'POST') { kesalahan(b.name, 'Foto Produk'); D.kategoriBaru = true; } else if ('is_active' in b) D.nonaktif = b.is_active ? false : D.matikan; else if (b.is_production_cost) D.jenisBaru = true; },
  };
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, f = (k) => u.searchParams.get(k) || '';
    if (m === 'OPTIONS') return r.fallback();
    if (/\/storage\/v1\//.test(p)) { if (m === 'GET') return r.fallback(); const k = p.replace(/^.*\/storage\/v1\/object\//, ''); console.log(`  TIRUAN unggah ${k}`); return jawab(r, { Id: id(990), Key: k }); }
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
      const z = { ...a, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin' }; return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z });
    }
    const tgl = (isi, k) => isi.filter((x) => u.searchParams.getAll(k).every((w) => { const [, o, v] = w.match(/^(gte|lte|lt|gt|eq)\.(.*)$/) || []; return o === 'gte' ? x[k] >= v : o === 'lte' ? x[k] <= v : o === 'lt' ? x[k] < v : o === 'gt' ? x[k] > v : x[k] === v; }));
    const satu = (isi) => (/^eq\./.test(f('id')) ? isi.filter((x) => `eq.${x.id}` === f('id')) : isi);
    if (t === 'operating_expenses') return daftar(r, tgl(satu(biaya()), 'expense_date').filter((x) => !f('recurring_id') || x.recurring_id));
    if (t === 'expense_categories') return daftar(r, kategori().filter((x) => !f('is_active') || x.is_active));
    if (t === 'recurring_expenses') return daftar(r, rutin());
    if (t === 'expense_budgets') return daftar(r, sudah(4) ? [{ id: id(731), category_id: id(103), category_label: 'Biaya Iklan', amount: JT, period: null, is_active: true, note: null, created_at: wib(HARI, '07:04') }] : []);
    if (t === 'owner_draws') return daftar(r, tgl(prive(), 'draw_date'));
    if (t === 'owner_contributions') return daftar(r, tgl(setoran(), 'contribution_date'));
    if (t === 'fixed_assets') return daftar(r, aset());
    if (t === 'payment_accounts') return daftar(r, [['BCA', '1234567890', BCA], ['BRI', '123401000567890', BRI]].map(([name, account_number, i]) => ({ id: i, type: 'bank', name, account_number, account_holder: 'Toko Contoh', qris_image_url: null, is_active: true, buyer_visible: true, created_at: wib('2026-07-01') })));
    if (t === 'bank_balances') { const s = saldo(), a = (i, kind, p, label, balance, nama) => ({ id: id(i), kind, payment_account_id: p, label, balance, updated_at: wib(HARI), payment_accounts: p ? { type: 'bank', is_active: true, name: nama, account_number: label.split(' ')[1] } : null }); return daftar(r, [a(1, 'cash', null, 'Tunai / Kas Toko', s.tunai), a(2, 'account', BCA, 'BCA 1234567890', s.bca, 'BCA'), a(3, 'account', BRI, 'BRI 123401000567890', s.bri, 'BRI')]); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { BCA, BRI, HARI, id, kat: (n) => id(kat(n)[1]), EKSPEDISI });
