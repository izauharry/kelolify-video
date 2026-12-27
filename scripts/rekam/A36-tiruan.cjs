/**
 * Data tiruan A36 (dipasang di peramban perekam, bukan di toko): sisi uang Shopee. Toko contoh tidak punya akun Shopee, jadi semua RPC admin_mp_*
 * dan route /api/admin/marketplace/* dijawab di sini; tidak ada tulisan yang sampai ke server. Angkanya: tabel di naskah/A36-uang-shopee.md.
 * `kejadian` = berapa langkah yang sudah terjadi: 1 laporan diimpor, 2 rekening Tarik Dana dipilih (3.000.000 dicatat), 3 potongan 25.000 dicatat,
 * 4 saldo disamakan (15.000). Tanda lain: `kuning` = koneksi Cabang terputus (langkah 5), `ulangImpor` = file yang sama diimpor lagi (langkah 7).
 */
const id = (n) => `36a36a36-0000-4000-8000-${String(n).padStart(12, '0')}`;
const HARI = '2026-12-27', RB = 1000, JT = 1e6;
const wib = (hari, jam = '10:00') => new Date(Date.parse(`${hari}T${jam}:00+07:00`)).toISOString();
const des = (t, jam) => wib(`2026-12-${String(t).padStart(2, '0')}`, jam);
const UTAMA = { id: id(1), kon: id(11), name: 'Toko Contoh Utama', remote: 880011001 }, CABANG = { id: id(2), kon: id(12), name: 'Toko Contoh Cabang', remote: 880011002 };
const BCA = id(22), BRI = id(23), SARI = 'Sari Wijaya', NIA = 'Nia Kartika';
const ARUNA = ['Gamis Aruna', 'Black M', 'GMSRA-BLK-M', 200 * RB, 110 * RB, id(301)], ARUNA2 = ['Gamis Aruna', 'Navy L', 'GMSRA-NVY-L', 200 * RB, 110 * RB, id(301)], NAURA = ['Khimar Naura', 'Cream', 'KHMNR-CRM', 100 * RB, 55 * RB, id(302)];
// nomor pesanan, tanggal kemas, toko, barang, pcs (perkiraan harga selalu 200.000)
const TUNGGU = [['261208K7QX2M', 8, UTAMA, ARUNA, 1], ['261215H4TR9N', 15, UTAMA, ARUNA2, 1, true], ['261216P8WD3C', 16, CABANG, ARUNA, 1], ['261217M2VX6J', 17, UTAMA, NAURA, 2], ['261218B9KF5T', 18, UTAMA, ARUNA2, 1], ['261220R3NL8Q', 20, CABANG, ARUNA2, 1], ['261221W6GP4H', 21, UTAMA, ARUNA, 1],
  ['261222D5ZC7S', 22, UTAMA, NAURA, 2], ['261223J8MB2V', 23, CABANG, ARUNA, 1], ['261224T4QN6K', 24, UTAMA, ARUNA, 1], ['261225F7XR3W', 25, UTAMA, ARUNA2, 1], ['261225L9HS5P', 25, CABANG, NAURA, 2], ['261226C2VD8G', 26, UTAMA, ARUNA, 1]];
const PERLU = '261215H4TR9N';

const path = require('path'), GAMBAR = 'https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/a36/'; // berkas di aset/A36
const foto = (b) => `${GAMBAR}${b === NAURA ? 'naura' : b === ARUNA2 ? 'navy' : b === ARUNA ? 'black' : 'tunik'}.jpg`;

module.exports = async function tiruan(page, awal = {}) {
  const D = { kejadian: 0, jam: '09:00', izin: true, ...awal };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const geser = Date.parse(wib(HARI, D.jam)) - Date.now();
  await ctx.addInitScript(`(()=>{const A=window.__DateAsli??=Date,g=${geser};window.Date=class extends A{constructor(...x){x.length?super(...x):super(A.now()+g)}static now(){return A.now()+g}};})()`);
  const sudah = (n) => D.kejadian >= n;
  const lanjut = (n) => { D.kejadian = Math.max(D.kejadian, n); console.log(`  TIRUAN kejadian ${n}`); };
  const cocok = (k, v) => { if (JSON.stringify(k) !== JSON.stringify(v)) console.log(`  AWAS isian ${JSON.stringify(k)} seharusnya ${JSON.stringify(v)}`); };

  const barang = (b, qty, n) => ({ id: id(5000 + n), variantId: id(310 + n % 3), productId: b[5], sku: b[2], productName: b[0], variantName: b[1], qty, returnedLayak: 0, returnedRusak: 0 });
  const tunggu = () => TUNGGU.filter((x) => !(sudah(1) && x[0] === PERLU)).map(([no, t, toko, b, q], i) => ({ id: id(400 + i), platform: 'shopee', source: 'shopee_api', shopName: toko.name, orderNo: no, resi: null, status: 'dikemas', packedAt: des(t, '10:20'), packedByName: NIA, itemCount: q, settled: false, items: [barang(b, q, i)], returns: [], hasReturn: false,
    money: { grossEst: 200 * RB, hargaJual: null, potonganToko: null, refund: null, biaya: null, pph22: null, dana: null, feeDetail: null, payoutAt: null, history: [] } }));
  const otomatis = (rev) => ({ mode: 'aktif', status: 'aktif', syncOrders: true, denied: false, scopeMissing: false, lastCheckedAt: wib(HARI, '08:40'), from: des(1, '00:00'), recordedMonth: 3, balance: null, balanceAt: null, review: rev, reviewTotal: rev.length });
  const saldo = () => 4840 * RB - (sudah(2) ? 3 * JT : 0) - (sudah(3) ? 25 * RB : 0) - (sudah(4) ? 15 * RB : 0);
  const menunggu = (toko) => { const n = tunggu().filter((o) => o.shopName === toko.name).length; return { count: n, grossEst: n * 200 * RB, oldestPackedAt: des(toko === UTAMA ? 8 : 16), danaRatio: 0.85, danaEst: n * 170 * RB }; };
  const mutasi = () => {
    const t = (n, toko, kind, category, amount, hari, o = {}) => ({ id: id(700 + n), shopId: toko.id, shopName: toko.name, platform: 'shopee', kind, category, amount, occurredAt: hari, note: null, createdByName: null, createdAt: hari, bankLabel: null, reversesId: null, voidsId: null, withdrawalId: null, cancelledAt: null, cancelledByName: null, ...o });
    return [sudah(4) && t(6, UTAMA, 'samakan', null, -15 * RB, wib(HARI, '09:20'), { createdByName: SARI }), sudah(3) && t(5, UTAMA, 'penyesuaian', D.jenis ?? 'lainnya', -25 * RB, des(24, '14:10'), { createdByName: SARI, note: D.catatan ?? null }), sudah(2) && t(4, UTAMA, 'tarik_dana', null, -3 * JT, des(22, '09:15'), { bankLabel: 'BCA 1234567890' }),
      t(3, CABANG, 'tarik_dana', null, -2 * JT, des(20, '10:05'), { bankLabel: 'BCA 1234567890' }), t(2, UTAMA, 'penyesuaian', 'iklan', -555 * RB, des(16, '08:30')), t(1, UTAMA, 'penyesuaian', 'iklan', -555 * RB, des(3, '08:30'))].filter(Boolean);
  };
  const dompet = () => ({
    canWithdraw: true, txns: mutasi(), txnCount: mutasi().length, accounts: [[BCA, 'BCA', '1234567890'], [BRI, 'BRI', '123401000567890']].map(([i, name, accountNumber]) => ({ id: i, type: 'bank', name, accountNumber, accountHolder: 'Toko Contoh' })),
    shops: [
      { id: UTAMA.id, platform: 'shopee', name: UTAMA.name, isActive: true, danaDilepas: 5950 * RB, danaManual: 0, walletTarik: sudah(2) ? -3 * JT : 0, walletKategori: { iklan: -1110 * RB, biaya_tarik: 0, kompensasi: 0, lainnya: sudah(3) ? -25 * RB : 0 }, walletSamakan: sudah(4) ? -15 * RB : 0, saldoNeraca: saldo(), menunggu: menunggu(UTAMA),
        auto: otomatis(sudah(3) ? [] : [{ id: id(750), reason: 'tak_dikenal', title: 'Penyesuaian saldo', category: null, amount: -25 * RB, occurredAt: des(24, '14:10'), date: '2026-12-24', orderNo: null }]),
        match: { recorded: saldo(), actual: 1800 * RB, actualAt: wib(HARI, '08:40'), pending: 0, withdrawing: 0, ahead: 0, delta: 1800 * RB - saldo(), lastMatchedAt: sudah(4) ? wib(HARI, '09:20') : null, withdrawals: sudah(2) ? [] : [{ id: id(760), recordId: id(761), amount: 3 * JT, occurredAt: des(22, '09:15'), readAt: des(22, '09:40'), date: '2026-12-22', unclear: false }], returned: [] },
        withdrawAuto: { connectionId: UTAMA.kon, chosen: sudah(2), active: sudah(2), since: sudah(2) ? wib(HARI, '09:10') : null, accountId: sudah(2) ? BCA : null, accountName: sudah(2) ? 'BCA' : null, accountNumber: sudah(2) ? '1234567890' : null } },
      { id: CABANG.id, platform: 'shopee', name: CABANG.name, isActive: true, danaDilepas: 2550 * RB, danaManual: 0, walletTarik: -2 * JT, walletKategori: { iklan: 0, biaya_tarik: 0, kompensasi: 0, lainnya: 0 }, walletSamakan: 0, saldoNeraca: 550 * RB, menunggu: menunggu(CABANG), auto: otomatis([]),
        match: { recorded: 550 * RB, actual: 550 * RB, actualAt: wib(HARI, '08:40'), pending: 0, withdrawing: 0, ahead: 0, delta: 0, lastMatchedAt: null, withdrawals: [], returned: [] }, withdrawAuto: { connectionId: CABANG.kon, chosen: true, active: true, since: des(1), accountId: BCA, accountName: 'BCA', accountNumber: '1234567890' } },
    ],
  });
  const retur = () => {
    const r = (n, src, no, toko, b, qty, o) => ({ key: `r${n}`, source: src, id: src === 'retur' ? id(800 + n) : null, remoteOrderId: id(820 + n), connectionId: toko.kon, shopName: toko.name, returnSn: src === 'retur' ? `2612${10 + n}00${n}` : null, orderSn: no, status: src === 'retur' ? 'ACCEPTED' : null, solution: 0, needsLogistics: true, requestType: 0, reason: null, textReason: null, trackingNumber: null, dueAt: null, sellerDueAt: null, createdAt: des(20), updatedAt: des(24),
      bucket: 'menunggu_barang', kasirOrderId: id(840 + n), kasirStatus: 'dikemas', items: [{ itemId: 24681012 + n, modelId: 1, name: b[0], sku: b[2], qty, kasirItemId: id(860 + n), productName: b[0], variantName: b[1] }], ...o });
    return [r(1, 'retur', '261212N5QT8X', UTAMA, ARUNA, 1, { status: 'PROCESSING', reason: 'ITEM_NOT_FIT', textReason: 'Kekecilan, mau tukar ukuran', createdAt: des(23, '11:00'), sellerDueAt: wib(HARI, '21:00') }), r(2, 'gagal_kirim', '261214G3HK7R', UTAMA, ARUNA2, 1, { createdAt: des(24, '15:30') }), r(3, 'retur', '261216S8FW2L', CABANG, ARUNA, 1, { reason: 'ITEM_NOT_FIT', textReason: 'Ukurannya kebesaran', createdAt: des(25, '09:10'), sellerDueAt: des(31, '12:00') }),
      r(4, 'retur', '261211V6PB4D', UTAMA, NAURA, 1, { solution: 1, needsLogistics: false, bucket: 'refund_saja', reason: 'NOT_RECEIPT', createdAt: des(19, '13:00') }),
      r(5, 'retur', '261205X2JC9M', UTAMA, ARUNA, 1, { bucket: 'sudah_diterima', reason: 'WRONG_ITEM', createdAt: des(10, '10:00'), receivedAt: des(15, '11:20'), receivedByName: NIA, receivedKind: 'retur_pembeli' })];
  };
  const hitung = () => retur().reduce((a, r) => ({ ...a, [r.bucket]: (a[r.bucket] || 0) + 1 }), { menunggu_barang: 0, sudah_diterima: 0, refund_saja: 0, selesai: 0 });

  // Iklan 7 hari (20–26 Des): biaya 500.000, penjualan 2.000.000, dilihat 48.000, klik 1.200
  const IKLAN = [[20, 6400, 150, 2, 2, 300, 70], [21, 6700, 165, 2, 2, 200, 68], [22, 6500, 160, 1, 2, 200, 72], [23, 7100, 180, 3, 3, 400, 74], [24, 7300, 190, 3, 3, 400, 76], [25, 7000, 175, 2, 2, 300, 70], [26, 7000, 180, 1, 1, 200, 70]];
  const angka = ([, impression, clicks, orders, items, gmv, expense]) => ({ impression, clicks, orders, items, gmv: gmv * RB, expense: expense * RB });
  const kampanye = [['Gamis Aruna', id(301), 21000, 560, 5, 5, 1000, 200, 'produk', 0.3], ['Khimar Naura', id(302), 17800, 430, 5, 6, 600, 200, 'produk', 0.3], ['Tunik Kirana', id(303), 9200, 210, 4, 4, 400, 100, 'kosong', null]];
  const iklan = (a) => {
    const cabang = a.p_shop_id === CABANG.kon || a.p_shop_id === CABANG.id, toko = (t, balance) => ({ id: t.kon, name: t.name, connected: true, syncOrders: true, balance, polledAt: wib(HARI, '06:15'), historyFrom: '2026-11-01', deniedAt: null }), semua = [toko(UTAMA, 350 * RB), toko(CABANG, 0)];
    const sehari = a.p_start === a.p_end, harian = cabang ? [] : IKLAN.filter((x) => { const d = `2026-12-${x[0]}`; return d >= a.p_start && d <= a.p_end; }).map((x) => ({ day: `2026-12-${x[0]}`, ...angka(x) }));
    return { start: a.p_start, end: a.p_end, canSeeHpp: D.izin, shopOptions: [UTAMA, CABANG].map((t) => ({ id: t.kon, name: t.name })), shops: a.p_shop_id ? semua.filter((s) => s.id === a.p_shop_id) : semua, daily: harian, previous: { impression: 45100, clicks: 1090, orders: 13, items: 14, gmv: 1850 * RB, expense: 480 * RB, complete: !cabang && !sehari }, margin: D.izin ? 0.3 : null,
      campaigns: cabang ? [] : kampanye.map(([name, productId, impression, clicks, orders, items, gmv, expense, basis, rate], i) => ({ shopId: UTAMA.kon, shopName: UTAMA.name, id: String(9100 + i), name, photo: foto([ARUNA, NAURA, null][i]), productId, products: 1, status: 'ongoing', roasTarget: null, impression, clicks, orders, items, gmv: gmv * RB, expense: expense * RB, margin: D.izin ? { basis, rate, modalKosong: basis === 'kosong' } : null })), other: null };
  };

  // Laporan Desember: 50 pesanan final, penjualan bersih 10.000.000
  const uang = (orders, jual, biaya, hpp, potong, o = {}) => ({ orders, final: orders, menunggu: 0, pcs: orders, pcsKembali: 0, hargaJual: jual, potonganToko: 0, refund: 0, penjualanBersih: jual, biaya, pph22: 0, dana: jual - biaya, perkiraanHarga: 0, potonganSaldo: potong, hpp, laba: jual - biaya - hpp + potong, ...o });
  const HARIAN = [1, 1, 2, 1, 2, 1, 2, 2, 1, 2, 1, 3, 2, 1, 2, 2, 1, 2, 3, 2, 2, 1, 3, 4, 3, 3];
  const laporan = (a) => {
    const lalu = a.p_start < '2026-12-01', kemas = a.p_basis === 'kemas';
    const T = (t, m) => ({ shopId: t.id, platform: 'shopee', name: t.name, isActive: true, ...m });
    const u = lalu ? uang(31, 6200 * RB, 930 * RB, 3410 * RB, -555 * RB) : uang(35, 7 * JT, 1050 * RB, 3850 * RB, -1135 * RB, { pcs: 42, pcsKembali: 2, hargaJual: 7400 * RB, refund: 400 * RB }), c = lalu ? uang(14, 2800 * RB, 420 * RB, 1540 * RB, 0) : uang(15, 3 * JT, 450 * RB, 1650 * RB, 0, { pcs: 18 });
    const j = Object.fromEntries(Object.keys(u).map((k) => [k, u[k] + c[k]]));
    if (kemas) for (const [m, n] of [[u, 8], [c, 4], [j, 12]]) Object.assign(m, { orders: m.orders + n, menunggu: n, perkiraanHarga: n * 200 * RB, laba: null });
    const bagi = lalu ? 45 : 50;
    return { basis: a.p_basis, start: a.p_start, end: a.p_end, canSeeHpp: D.izin, ringkasan: j, perToko: [T(UTAMA, u), T(CABANG, c)], perHari: HARIAN.map((n, i) => ({ date: `${lalu ? '2026-11' : '2026-12'}-${String(i + 1).padStart(2, '0')}`, orders: n, final: n, pcs: n, penjualanBersih: n * 200 * RB, biaya: n * 30 * RB, dana: n * 170 * RB, perkiraanHarga: 0 })),
      perProduk: [[ARUNA, 24], [ARUNA2, 16], [NAURA, 20]].map(([b, q], i) => ({ variantId: id(310 + i), productId: b[5], sku: b[2], productName: b[0], variantName: b[1], pcs: q, pcsKembali: i === 0 ? 2 : 0, penjualanBersih: q * b[3], perkiraanHarga: 0, hpp: q * b[4] })), perAdmin: [[NIA, 28, 34], ['Rina Marlina', bagi - 28, 26]].map(([name, orders, pcs], i) => ({ adminId: id(600 + i), name, orders, pcs, dibatalkan: i ? 0 : 1 })),
      rincianBiaya: [[UTAMA, 0.7], [CABANG, 0.3]].map(([t, k]) => ({ shopId: t.id, platform: 'shopee', name: t.name, total: Math.round(1500 * RB * k), tanpaRincian: 0, rows: [['Biaya Administrasi', 800], ['Biaya Layanan', 450], ['Biaya Transaksi', 187.5], ['Biaya Proses Pesanan', 62.5]].map(([label, x]) => ({ label, amount: Math.round(x * RB * k) })) })),
      retur: [['gagal_kirim', 1, 1, 0, 0], ['retur_pembeli', 2, 1, 1, 110 * RB], ['refund_saja', 1, 0, 0, 0]].map(([kind, orders, pcsLayak, pcsRusak, modalRusak]) => ({ kind, orders, pcsLayak, pcsRusak, modalRusak })),
      menunggu: [['baru', 8, 20], ['lama', 3, 16], ['terlalu_lama', 1, 8]].map(([age, count, t]) => ({ age, count, grossEst: count * 200 * RB, danaEst: count * 170 * RB, tanpaPerkiraan: 0, oldestPackedAt: des(t) })), perluDitindak: { refundPenuh: 1, danaMinus: 1, finalManual: 0, afiliasi: 0, final: bagi, hariCairMedian: 7, hariCairMax: 13, hariCairCount: bagi }, dompet: { tarikDana: -5 * JT, iklan: -1110 * RB, biayaTarik: 0, kompensasi: 0, lainnya: -25 * RB } };
  };
  const buku = (a) => (a.p_start < '2026-12-01' ? { bulanTerbuka: '2026-12', months: [{ month: '2026-11', status: 'ditutup', closedAt: des(1, '00:05'), labaRugi: { penjualanBersih: 9200 * RB, biaya: 1380 * RB, pph22: 0, potonganSaldo: 555 * RB, hpp: 5060 * RB }, laporan: { penjualanBersih: 9 * JT, biaya: 1350 * RB, pph22: 0, potonganSaldo: 555 * RB, hpp: 4950 * RB } }] } : { bulanTerbuka: null, months: [] });
  const toko = (i) => (i === CABANG.kon || i === CABANG.id ? CABANG : UTAMA);
  const pesanan = () => [['261227A5KM8R', UTAMA, ARUNA, 1, '07:10'], ['261227C9TW2P', UTAMA, NAURA, 2, '07:42'], ['261227E3JX6L', CABANG, ARUNA2, 1, '08:05'], ['261227G7QB4N', UTAMA, ARUNA2, 1, '08:21'], ['261227K2VR9D', CABANG, ARUNA, 1, '08:33'], ['261227M6HF3S', UTAMA, ARUNA, 1, '08:47']].map(([no, t, b, qty, jam], i) => ({ id: id(900 + i), connectionId: t.kon, shopName: t.name, orderSn: no, resi: null, shipBy: wib('2026-12-28', '23:59'), cod: false, remoteStatus: 'READY_TO_SHIP', stockState: 'dipotong', bucket: 'perlu_dikemas', attention: [], pcs: qty, lines: 1, createdAt: wib(HARI, jam), updatedAt: wib(HARI, jam), tab: 'perlu_dikirim', sub: 'belum', orderedAt: wib(HARI, jam), packageCount: 1, carrier: 'SPX Express', service: 'Reguler', totalAmount: 200 * RB, paymentMethod: 'ShopeePay', paidAt: wib(HARI, jam), complete: true, tags: [], matched: [{ sku: b[2], name: b[0], variation: b[1] }], items: [{ name: b[0], variation: b[1], sku: b[2], qty, price: b[3], image: foto(b) }] }));
  const koneksi = (t) => ({ id: t.kon, environment: 'live', status: 'aktif', remoteShopId: t.remote, remoteShopName: t.name });
  const tulis = (wallet = dompet()) => ({ result: 'ok', wallet });
  const RPC = {
    admin_mp_pack_presence: () => ({ active: true, connections: 2, waiting: 6, unfinished: 0, packed: 0 }), admin_mp_tt_pack_presence: () => ({ active: false, connections: 0 }),
    admin_mp_order_pending: () => ({ shopee: { pending: 6, attention: 0 } }), admin_mp_pick_pending: () => ({ pending: 0, unread: 0, returns: 0 }),
    admin_mp_shops: () => [UTAMA, CABANG].map((t, i) => ({ id: t.id, platform: 'shopee', name: t.name, isActive: true, orderCount: [43, 19][i] })),
    admin_mp_fee_auto: () => ({ connections: [[UTAMA, 35], [CABANG, 15]].map(([t, n]) => ({ platform: 'shopee', shopName: t.name, mode: 'aktif', status: D.kuning && t === CABANG ? 'terputus' : 'aktif', syncOrders: true, lastCheckedAt: wib(HARI, '08:40'), denied: false, scopeMissing: false, filledMonth: n })), waiting: { shopee: tunggu().length, tiktok: 0 }, needsReport: sudah(1) ? [] : [{ platform: 'shopee', orderNo: PERLU, packedAt: des(15, '10:20'), reason: 'tidak_seimbang', settled: false }], needsReportTotal: sudah(1) ? 0 : 1 }),
    admin_mp_list: (a) => { const o = tunggu(); return { filter: a.p_filter, date: HARI, money: true, day: { shopee: 0, tiktok: 0, pcs: 0, settled: 0, voided: 0 }, waiting: o.length, oldestWaitingAt: des(8), orders: a.p_filter === 'menunggu' ? o : [] }; },
    admin_mp_settle: (a) => ({ dryRun: a.p_dry_run, counts: { ok: a.p_rows.length }, results: a.p_rows.map((r, i) => ({ row: i + 1, orderNo: r.orderNo, platform: 'shopee', result: 'ok', dana: 170 * RB, hargaJual: 200 * RB, biaya: 30 * RB, prevDana: null })) }),
    admin_mp_shopee_returns_summary: () => ({ active: true, waiting: hitung().menunggu_barang, dueSoon: 1, connections: [UTAMA, CABANG].map((t, i) => ({ connectionId: t.kon, waiting: [2, 1][i], dueSoon: [1, 0][i], polledAt: wib(HARI, '08:55') })) }), admin_mp_shopee_returns: (a) => ({ counts: hitung(), rows: retur().filter((r) => r.bucket === a.p_filter) }), admin_mp_return_photos: () => Object.fromEntries(retur().map((r) => [r.items[0].kasirItemId, foto([ARUNA, ARUNA2, NAURA].find((b) => b[2] === r.items[0].sku))])), admin_mp_tt_returns_summary: () => ({ active: false, waiting: 0, dueSoon: 0, connections: [] }),
    admin_mp_wallet: dompet,
    admin_mp_withdraw_account_set: (a) => { cocok([a.p_shop_id, a.p_payment_account_id, a.p_record], [UTAMA.id, BCA, true]); lanjut(2); return { recorded: 1, amount: 3 * JT, wallet: dompet() }; },
    admin_mp_wallet_adjust: (a) => { cocok([a.p_shop_id, a.p_amount, a.p_date], [UTAMA.id, -25 * RB, '2026-12-24']); D.jenis = a.p_category; D.catatan = a.p_note; lanjut(3); return tulis(); },
    admin_mp_wallet_match: (a) => { cocok([a.p_shop_id, a.p_actual, a.p_delta], [UTAMA.id, 1800 * RB, -15 * RB]); lanjut(4); return tulis(); },
    admin_mp_ads_report: iklan, admin_mp_report: laporan, admin_mp_report_book: buku, admin_mp_report_waiting: (a) => ({ count: tunggu().length, grossEst: tunggu().length * 200 * RB, oldestPackedAt: des(8), endMonthClosed: a.p_end < '2026-12-01' }),
    admin_mp_report_sources: (a) => ({ final: { api: (a.p_start < '2026-12-01' ? 44 : 49), import: 1, manual: 0 }, bedaOtomatis: 0, perluLaporan: 0, batalDilepas: 0, otomatis: { mode: 'aktif', connections: 2, lastCheckedAt: wib(HARI, '08:40'), denied: false } }),
    admin_mp_api_status: () => ({ apps: [], connections: [koneksi(UTAMA), koneksi(CABANG)] }), admin_mp_tt_status: () => ({ apps: [], connections: [] }),
    admin_mp_order_evidence: () => ({}), admin_mp_photo_counts: () => ({}), admin_mp_ship_info: () => ({ rows: [], prefs: {} }),
    // Pintu Pesanan Marketplace dan Setelan Shopee: hanya latar, jadi isinya secukupnya
    admin_mp_order_list: (a) => { const rows = pesanan().filter((o) => !a.p_filters?.connectionId || o.connectionId === a.p_filters.connectionId); return { platform: 'shopee', rows, total: rows.length, counts: { belumBayar: 1, dalamProses: 0, perluDikirim: 6, subBelum: 6, subSudah: 0, belumKemas: 6, dikirim: 9, mintaBatal: 0 }, focus: {}, carriers: ['SPX Express', 'JNE Reguler'], connections: [UTAMA, CABANG].map((t, i) => ({ id: t.kon, name: t.name, environment: 'live', status: 'aktif', pending: [4, 2][i] })), platforms: { shopee: { pending: 6, attention: 0 } } }; },
    admin_mp_api_sync_health: (a) => ({ connection: { id: a.p_connection_id, status: 'aktif', environment: 'live', syncStock: true, syncOrders: true, remoteShopName: toko(a.p_connection_id).name, authExpiresAt: '2027-11-01T00:00:00Z' }, app: {}, stock: { lastOkAt: wib(HARI, '08:50'), pending: 0, proses: 0, due: 0, failed: 0, failures: [] }, orders: { polledUntil: wib(HARI, '08:55'), lastPushAt: wib(HARI, '08:55'), flagCounts: {} }, reconcile: null, sweep: null, nextDailyAt: null }),
    admin_mp_api_stock_health: (a) => ({ connectionId: a.p_connection_id, checkedAt: wib(HARI, '08:50'), syncStock: true, syncOrders: true, syncOrdersSince: des(1), stock: { linked: 24, targetDiff: 0, external: { count: 0, rows: [] } }, queue: {}, orders: { counts: {}, rows: [] }, unsynced: { counts: {}, ignored: {}, rows: [] }, negative: {}, gap: {} }),
    admin_mp_api_orders: () => ({ syncOrders: true, syncOrdersSince: des(1), polledUntil: wib(HARI, '08:55'), events: {}, counts: {}, flagCounts: {}, orders: [] }), admin_mp_api_link_progress: () => ({ readyVariants: 24, linkedVariants: 24 }),
    admin_mp_api_order_button: () => ({ targetConnectionId: null, showForGroupBuyers: true, shops: [UTAMA, CABANG].map((t) => ({ connectionId: t.kon, enabled: false, itemsFetchedAt: wib(HARI, '08:50'), statusCheckedAt: wib(HARI, '08:50') })) }),
    admin_mp_api_pack_settings: () => ({ platformGate: false, shops: [UTAMA, CABANG].map((t) => ({ connectionId: t.kon, shopName: t.name, messageTemplate: 'Paket Anda sudah dikemas, terima kasih.', proofAttach: false, chatClickEnabled: false })) }),
    admin_mp_api_import_settings: () => ({ settings: { hppPercent: 55, discounts: {}, nameDropWords: [], descDropRules: [], tidyText: true }, shops: [UTAMA, CABANG].map((t) => ({ connectionId: t.kon, shopName: t.name, environment: 'live', status: 'aktif', markupPercent: 0 })) }),
    admin_mp_api_category_maps: () => ({ categories: [], maps: [] }),
    ...(D.rpc || {}),
  };
  const RUTE = {
    '/api/admin/marketplace/orders/live': () => ({ rows: [] }),
    '/api/admin/marketplace/import': (b, q) => { const simpan = /name="mode"\r\n\r\ncommit/.test(q.postData() || ''); if (simpan) lanjut(1); return { dryRun: !simpan, importId: id(880), platform: 'shopee', fileName: 'Income.sudah_dilepas.xlsx', periodFrom: '2026-12-01', periodTo: '2026-12-26', counts: D.ulangImpor ? { same: 1 } : { ok: 1 }, danaWritten: D.ulangImpor ? 0 : 170 * RB, rowsWritten: D.ulangImpor ? 0 : 1, refundRows: 0, results: [{ line: 7, orderNo: PERLU, result: D.ulangImpor ? 'same' : 'ok', orderId: id(401), refund: false, dana: 170 * RB, hargaJual: 200 * RB, biaya: 30 * RB, prevDana: null, prevSource: null }], resultsTruncated: 0, previousImport: D.ulangImpor ? { at: wib(HARI, '09:02'), byName: SARI } : null, pendingApplied: 0 }; },
  };
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    const gb = decodeURIComponent(q.url()).match(/a36\/(\w+)\.jpg/); if (gb) return r.fulfill({ path: path.join(__dirname, 'aset/A36', `${gb[1]}.jpg`), contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' } });
    const isi = () => { try { return q.postDataJSON() || {}; } catch { return {}; } };
    if (RUTE[p]) return jawab(r, RUTE[p](isi(), q));
    if (/^\/api\/admin\/marketplace\//.test(p)) { console.log(`  BELUM ADA ${m} ${p}`); return jawab(r, { error: 'belum ada' }, 400); }
    const x = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (!x) { if ((u.host === 'contoh.kelolify.com' || /\/storage\/v1\//.test(p)) && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } return r.fallback(); }
    const [, rpc, t] = x;
    if (rpc) {
      if (/^admin_mp_/.test(t)) { if (!RPC[t]) { console.log(`  BELUM ADA ${t} ${(q.postData() || '').slice(0, 140)}`); return jawab(r, { message: 'belum ada' }, 400); } return jawab(r, RPC[t](isi())); }
      if (/^(is_|has_|current_|get_)|(list|count|counts|summary|badges?|status|feed|_self|setelan)$/.test(t) && !/^(set_|save_|update_|delete_|create_|mark_|log_)|simpan|hapus/.test(t)) return r.fallback();
      console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
    }
    if (m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
    if (t === 'marketplace_shops') return jawab(r, [{ id: UTAMA.id }]);
    if (t === 'profiles' && /admin_permissions/.test(u.searchParams.get('select') || '') && /^eq\./.test(u.searchParams.get('id') || '')) {
      const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return r.fulfill({ response: h, json: b });
      const z = { ...a, full_name: SARI, is_super_admin: true, admin_role: 'super_admin' }; return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z });
    }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { UTAMA, CABANG, BCA, HARI, id, PERLU });
