/**
 * Data tiruan A41 (pesanan marketplace batal) di atas dunia A20h. Maya: 1 Gamis Aruna Navy L, sudah diatur, resi dicetak, belum dikemas.
 * Dewi: 1 Gamis Aruna Navy L, batal sesudah diambil kurir. `maya`: 'jalan' | 'minta' | 'batal' (salinan Kelolify); `langsung`: jawaban
 * orders/status (bawaan mengikuti salinan, null = marketplace tak menjawab); `lonceng`: kunci KABAR, terbaru dulu. Semua tulisan diblokir.
 */
require('./A41-jam.js');
const T = require('./A20h-tiruan.cjs');
const NO = { maya: '270102MY60LM76', dewi: '261230DW30EF43' };
const RETUR = (sn) => `/admin/marketplace/retur?cari=${sn}`;
const KABAR = {
  minta: ['Pembeli minta batal, jangan dikirim dulu', `Pesanan Shopee ${NO.maya} sudah diatur pengirimannya, tapi pembelinya minta batal. Jangan dikemas dulu. Kalau sudah dibungkus, tahan paketnya sampai permintaannya dijawab.`, 'maya'],
  lanjut: ['Tidak jadi batal, paket boleh dikirim', `Pesanan Shopee ${NO.maya} tidak jadi dibatalkan. Lanjutkan kemas, lalu serahkan ke kurir seperti biasa.`, 'maya'],
  batal: ['Pesanan batal, jangan dikirim', `Pesanan Shopee ${NO.maya} dibatalkan sesudah pengirimannya diatur. Jangan dikemas. Kalau sudah dibungkus, ambil lagi paketnya sebelum kurir datang.`, 'maya'],
  gagal: ['Paket gagal kirim, tunggu barangnya kembali', `Pesanan Shopee ${NO.dewi} batal sesudah diambil kurir. Begitu paketnya kembali, terima lewat tab Retur supaya stoknya masuk lagi.`, 'dewi'],
  ingat: ['Paket gagal kirim belum diterima', `Pesanan Shopee ${NO.dewi} batal sesudah diambil kurir lebih dari 14 hari lalu, dan barangnya belum diterima. Kalau sudah sampai, terima lewat tab Retur. Kalau belum, tanyakan ke kurir.`, 'dewi'],
};
const TT = 'a20b20a2-0000-4000-8000-000000000003', NTT = '577012600300456789';
module.exports = async (page, o = {}) => {
  const D = await T(page, { tahap: 2, ...o, atur: (x, alat) => {
    const { maya: m, dewi: d } = x, st = o.maya ?? 'jalan';
    m.sn = NO.maya; d.sn = NO.dewi; m.alasan = 'Berubah pikiran'; m.attention = []; m.batas = alat.pukul(0, 14, 30); m.buat = alat.pukul(0, 5, 36);
    Object.assign(m, { bucket: 'perlu_dikemas', tab: 'perlu_dikirim' }); alat.diatur(m, alat.pukul(0, 7, 45), { print: 1 });
    if (st === 'minta') Object.assign(m, { status: 'IN_CANCEL', sub: null, ship: 'minta_batal', attention: ['minta_batal'] });
    if (st === 'batal') Object.assign(m, { status: 'CANCELLED', tab: 'batal', sub: null, ship: 'dibatalkan', bucket: 'dibatalkan', kasir: 'batal', cancelBy: 'buyer' });
    if (st === 'bongkar') Object.assign(m, { status: 'CANCELLED', tab: 'batal', sub: null, ship: 'dibatalkan', bucket: 'dibatalkan', attention: ['batal_stok_belum_kembali'], packedAt: alat.pukul(0, 8, 40), act: { N: 1 }, cancelBy: 'buyer' });
    Object.assign(d, { status: 'CANCELLED', tab: 'gagal_kirim', sub: null, bucket: 'dikirim', ship: 'sudah_dikirim', attention: [], packedAt: alat.pukul(-2, 9), buat: alat.pukul(-3, 9), cancelBy: 'buyer', alasan: 'Berubah pikiran' });
    o.atur?.(x, alat);
  } });
  const { maya, dewi } = D.oleh;
  D.rute['orders/status'] = (b) => { const p = D.pesanan.find((y) => y.id === b.id); return { live: o.langsung === null ? null : { status: o.langsung ?? p.status, cancelRequested: false } }; };
  const opsi = D.rute['cancellation/options']; D.rute['cancellation/options'] = (b) => ({ ...opsi(b), buyerReason: 'Berubah pikiran', dueAt: null, ...(D.pesanan.find((y) => y.id === b.id)?.toko === TT ? { rejectReasons: [{ key: 'kemas', text: 'Barang sudah dikemas' }, { key: 'kirim', text: 'Paket sudah siap dikirim' }, { key: 'sepakat', text: 'Pembeli setuju pesanannya dilanjutkan' }] } : {}) });
  const jwbBatal = D.rute['cancellation/answer']; D.rute['cancellation/answer'] = (b) => { if (b.answer !== 'tolak') return jwbBatal(b); const p = D.pesanan.find((y) => y.id === b.id); Object.assign(p, { status: 'PROCESSED', sub: 'sudah', ship: 'sudah_diatur', attention: [] }); return { state: 'berhasil', reason: null, note: null }; };
  const ks = D.kasirO.find((x) => x.items.length === 1 && x.orderNo !== '261221NR55AA66' && /DW30/.test(x.orderNo)) ?? D.kasirO[0]; ks.orderNo = NO.dewi; ks.packedAt = T.pukul(-2, 9);
  const dasar = D.retur.find((r) => r.source === 'gagal_kirim');
  D.retur.unshift({ ...dasar, key: 'dewi', id: 'a20b20a2-0000-4000-8000-000000000699', remoteOrderId: dewi.id, orderSn: dewi.sn, trackingNumber: dewi.resi, kasirOrderId: ks.id, createdAt: T.pukul(0, 8), updatedAt: T.pukul(0, 8), items: ks.items.map((t) => ({ ...dasar.items[0], name: `${t.productName} ${t.variantName}`, sku: t.sku, qty: t.qty, kasirItemId: t.id, productName: t.productName, variantName: t.variantName })) });
  // Satu pesanan TikTok Shop (`tiktok`: 'minta' | 'batal') menumpang bentuk jawaban Shopee dari A20h; nama RPC-nya saja yang berbeda.
  if (o.tiktok) {
    const batal = o.tiktok === 'batal', t = { ...maya, id: 'a41a41a4-0000-4000-8000-0000000000aa', nama: 'dina.amelia', sn: NTT, toko: TT, kurir: 'J&T Express', resi: 'JX5048219926', isi: { B: 1 }, act: {}, ev: [], foto: [], ...(batal ? { status: 'CANCELLED', tab: 'dibatalkan', sub: null, ship: 'dibatalkan', bucket: 'dibatalkan', kasir: 'batal', attention: [], cancelBy: 'buyer' } : { status: 'AWAITING_COLLECTION', tab: 'perlu_dikirim', sub: 'sudah', ship: 'minta_batal', bucket: 'perlu_dikemas', kasir: 'dikemas', attention: ['minta_batal'] }) };
    D.pesanan.push(t); D.oleh.tt = t; const tt = (x) => ({ ...x, kasirSource: 'tiktok_api', commercePlatform: 'TIKTOK_SHOP', trackingKeys: [t.resi], fulfillmentType: 'FULFILLMENT_BY_SELLER', cancelRequested: !batal });
    const asli = D.rpc.admin_mp_order_list, infoS = D.rpc.admin_mp_ship_info, keadaanS = D.rpc.admin_mp_pack_state;
    D.rpc.admin_mp_order_list = (a) => { if (a.p_platform !== 'tiktok') return asli(a); const k = asli({ ...a, p_platform: 'shopee', p_connection_id: TT, p_tab: 'semua', p_sub: null }), r = k.rows.map(tt); return { ...asli(a), rows: r, total: r.length, counts: { perluDikirim: 1 } }; };
    D.rpc.admin_mp_ship_info = (a) => { const r = infoS(a); return { ...r, rows: r.rows.map((x) => (x.id === t.id ? { ...x, platform: 'tiktok' } : x)) }; };
    D.rpc.admin_mp_tt_pack_state = (a) => { const r = keadaanS(a); return { ...r, order: { ...r.order, ...tt(r.order) } }; };
  }
  const jwb = (r, isi, n) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-expose-headers': 'content-range', 'content-range': `0-${Math.max(0, n - 1)}/${n}` }, body: JSON.stringify(isi) });
  const baris = (o.lonceng ?? []).map((k, i) => { const [title, body, nm] = KABAR[k]; return { id: `a41a41a4-0000-4000-8000-00000000000${i}`, type: 'marketplace_order_cancelled', title, body, reference_id: D.oleh[nm].id, link: nm === 'dewi' ? RETUR(dewi.sn) : `/admin/marketplace/shopee?buka=${maya.id}`, is_read: false, customer_id: null, created_at: T.jam(-0.02 - i * 0.6) }; });
  await page.context().route(/\/rest\/v1\/admin_notifications/, (r) => (r.request().method() === 'OPTIONS' ? r.fallback() : jwb(r, r.request().method() === 'GET' ? baris : [], baris.length)));
  return D;
};
Object.assign(module.exports, { KABAR, NO, pukul: T.pukul, jam: T.jam });
