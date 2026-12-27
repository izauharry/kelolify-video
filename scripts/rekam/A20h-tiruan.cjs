/**
 * Data tiruan A20 baru (Pesanan Marketplace untuk admin harian), dipasang di peramban perekam. Toko contoh tidak tersambung ke Shopee, jadi
 * semua RPC admin_mp_* dan route /api/admin/marketplace/* dijawab di sini dan semua tulisan diblokir. Nama, nomor, dan nominal karangan.
 * Bentuk jawaban mengikuti pembaca di repo Kelolify (lib/marketplace/orderList.ts, shipping.ts, shipQueue.ts, pickRecap.ts, shopeePack.ts,
 * shopeeReturns.ts). `tahap`: 0 = belum ada yang diatur, 1 = Rina diatur, 2 = lima pesanan diatur, 3 = lima pesanan sudah dikemas.
 */
const path = require('path');
const FOTO = 'https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/a20h/'; // berkas di aset/A20h
const id = (n) => `a20b20a2-0000-4000-8000-${String(n).padStart(12, '0')}`;
const jam = (h) => new Date(Date.now() + h * 36e5).toISOString();
const hari0 = () => { const w = new Date(Date.now() + 7 * 36e5); return Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate()) - 7 * 36e5; };
/** pukul(0, 15) = hari ini 15.00 WIB */
const pukul = (h, j, m = 0) => new Date(hari0() + h * 864e5 + j * 36e5 + m * 6e4).toISOString();
const ADMIN = 'Sari Wijaya', LAIN = 'Budi Santoso';
const UT = id(1), CB = id(2), TT = id(3), KS = { [UT]: id(11), [CB]: id(12), [TT]: id(13) };
const TOKO = { [UT]: 'Toko Contoh Utama', [CB]: 'Toko Contoh Cabang', [TT]: 'Toko Contoh TikTok' };
const B = { k: 'B', p: id(20), v: id(21), produk: 'Gamis Aruna', nama: 'Black, M', sku: 'ARN-BLACK-M', harga: 185000, foto: 'black' };
const N = { k: 'N', p: id(20), v: id(22), produk: 'Gamis Aruna', nama: 'Navy, L', sku: 'ARN-NAVY-L', harga: 185000, foto: 'navy' };
const K = { k: 'K', p: id(23), v: id(24), produk: 'Khimar Naura', nama: 'Cream', sku: 'NAURA-CREAM', harga: 95000, foto: 'khimar' };
const BRG = [B, N, K], brg = (k) => BRG.find((x) => x.k === k), url = (b) => `${FOTO}${b.foto}.jpg`;
const isiJSON = (q) => { try { return q.postDataJSON() || {}; } catch { return {}; } };

function dunia(o = {}) {
  const tahap = o.tahap ?? 0; let n = 100;
  // isi: { B: 1, N: 1 }; act: hasil scan
  const P = (nama, sn, batas, isi, x = {}) => ({ id: id(n++), nama, sn, isi, act: {}, ev: [], batas, toko: UT, kurir: 'SPX Standard', resi: `SPXID05${String(48213700 + n * 137)}1`, status: 'READY_TO_SHIP', tab: 'perlu_dikirim', sub: 'belum', bucket: 'perlu_dikemas', attention: [], shortage: [], kasir: 'dikemas', ship: 'bisa_diatur', last: null, cancel: null, print: 0, packedAt: null, foto: [], pesan: null, buat: pukul(0, 5, 10 + (n % 40)), unmapped: 0, ...x });
  const diatur = (p, at = pukul(0, 7, 40), x = {}) => Object.assign(p, { ship: 'sudah_diatur', status: 'PROCESSED', sub: 'sudah', last: { action: 'atur', method: 'jemput', state: 'berhasil', pickupAt: pukul(0, 14), reason: null, note: null, byName: ADMIN, at }, ...x });
  const rina = P('rina.kurnia', '261227RN10AB21', pukul(0, 15), { B: 1, N: 1 }, { pesan: 'Kak, tolong gamisnya dilipat rapi ya, buat kado.' });
  const wati = P('wati.hijab', '261227WT40GH54', pukul(0, 16), { K: 1 }), sari = P('sari.olshop', '261227SR20CD32', pukul(0, 20), { B: 2 }), dewi = P('dewi_ayu88', '261227DW30EF43', pukul(0, 23, 59), { N: 1 });
  const lina = P('lina.marlina', '261227LN50JK65', pukul(1, 6, 30), { B: 1, K: 2 }, { toko: CB, kurir: 'J&T Express', resi: 'JX5048213377' });
  const maya = P('maya.putri', '261227MY60LM76', pukul(1, 23, 59), { N: 1 }, { status: 'IN_CANCEL', sub: null, ship: 'minta_batal', attention: ['minta_batal'], alasan: 'Ingin mengubah alamat pengiriman' });
  const nisa = P('nisa.amalia', '261227NS71PQ87', pukul(2, 23, 59), { K: 3 }, { shortage: [{ name: K.produk, variation: K.nama, sku: K.sku, qty: 2 }], attention: ['stok_minus'] });
  const fitri = P('fitri_h', '261227FT82RS98', pukul(2, 23, 59), { B: 1 }, { attention: ['belum_terpotong'], bucket: 'belum_terpotong', kasir: null });
  const ayu = P('ayu.lestari', '261227AY93TU09', pukul(2, 23, 59), { N: 1 }, { attention: ['sebagian_belum_dipasangkan'], unmapped: 1 });
  const putri = P('putri.sal', '261227PT04VW10', pukul(2, 23, 59), { B: 1 }, { attention: ['stok_minus'] });
  const tia = diatur(P('tia.rahma', '261226TA15XY21', pukul(1, 12), { B: 1 }, { buat: pukul(-1, 14) }), pukul(-1, 16)); Object.assign(tia, { print: 1, bucket: 'sudah_dikemas', packedAt: pukul(-1, 17, 5), act: { B: 1 } });
  const hana = P('hana.zahra', '261225HN26YZ32', null, { N: 1 }, { tab: 'batal', sub: null, status: 'CANCELLED', bucket: 'dibatalkan', ship: 'dibatalkan', attention: ['batal_stok_belum_kembali'], packedAt: pukul(-1, 11), act: { N: 1 }, cancelBy: 'buyer', alasan: 'Berubah pikiran', buat: pukul(-2, 13) });
  const lainnya = [
    P('nabila.f', '261227NB37AC43', null, { B: 1 }, { tab: 'belum_bayar', sub: null, status: 'UNPAID', bucket: 'belum_siap', ship: 'belum_siap', kasir: null, resi: null, kurir: 'SPX Standard' }),
    P('ratna.dewi', '261225RT48BD54', null, { B: 1, N: 1 }, { tab: 'dikirim', sub: null, status: 'SHIPPED', bucket: 'dikirim', ship: 'sudah_dikirim', packedAt: pukul(-2, 15), buat: pukul(-2, 8) }),
    P('yuni_store', '261225YN59CE65', null, { K: 2 }, { tab: 'dikirim', sub: null, status: 'SHIPPED', bucket: 'dikirim', ship: 'sudah_dikirim', packedAt: pukul(-2, 15, 20), buat: pukul(-2, 9) }),
    P('mega.sari', '261222MG60DF76', null, { N: 2 }, { tab: 'selesai', sub: null, status: 'COMPLETED', bucket: 'dikirim', ship: 'sudah_dikirim', packedAt: pukul(-5, 10), buat: pukul(-5, 8) }),
    P('wulan.a', '261221WL71EG87', null, { K: 1 }, { tab: 'selesai', sub: null, status: 'COMPLETED', bucket: 'dikirim', ship: 'sudah_dikirim', packedAt: pukul(-6, 10), buat: pukul(-6, 8) }),
    P('intan_p', '261224IN82FH98', null, { B: 1 }, { tab: 'batal', sub: null, status: 'TO_RETURN', bucket: 'dikirim', ship: 'sudah_dikirim', hasReturn: true, packedAt: pukul(-3, 10), buat: pukul(-3, 8) }),
    P('salsa.n', '261221SL93GJ09', null, { N: 1 }, { tab: 'gagal_kirim', sub: null, status: 'SHIPPED', bucket: 'dikirim', ship: 'sudah_dikirim', packedAt: pukul(-6, 11), buat: pukul(-6, 9) }),
  ];
  const fira = P('fira.aulia', '261227FR61GG21', pukul(1, 20), { K: 1 }, { kurir: 'SPX Instant', buat: jam(-0.35) });
  let pesanan = [rina, wati, sari, dewi, lina, ...(o.instan ? [fira] : []), maya, nisa, fitri, ayu, putri, tia, hana, ...lainnya];
  // Kartu contoh untuk membaca semua label (langkah 3), hanya tampil di tab Semua.
  const contoh = o.label ? [
    P('citra.d', '261227CT14AA11', pukul(1, 23, 59), { B: 1 }, { status: 'PENDING', bucket: 'belum_siap', kasir: null, ship: 'belum_siap', resi: null }), P('dian_k', '261226DN25BB22', null, { N: 1 }, { tab: 'batal', status: 'CANCELLED', bucket: 'dibatalkan', kasir: 'batal', ship: 'dibatalkan', cancelBy: 'buyer', alasan: 'Berubah pikiran' }),
    P('eka.p', '261224EK36CC33', null, { K: 1 }, { tab: 'batal', status: 'TO_RETURN', bucket: 'dikirim', ship: 'sudah_dikirim', hasReturn: true }),
    P('gita.n', '261227GT47DD44', pukul(1, 23, 59), { K: 1 }), P('hani_s', '261227HN58EE55', pukul(1, 23, 59), { B: 1 }, { last: { action: 'atur', method: 'jemput', state: 'mulai', pickupAt: null, reason: null, note: null, byName: ADMIN, at: jam(0) } }),
    P('indah.w', '261227ID69FF66', pukul(1, 23, 59), { N: 1 }, { last: { action: 'atur', method: 'jemput', state: 'gagal', pickupAt: null, reason: 'jadwal_ditolak', note: null, byName: ADMIN, at: pukul(0, 7) } }), P('jihan.r', '261227JH70GG77', pukul(1, 23, 59), { B: 1 }, { last: { action: 'atur', method: 'jemput', state: 'tidak_pasti', pickupAt: null, reason: 'tak_terjawab', note: null, byName: ADMIN, at: pukul(0, 7) } }),
    diatur(P('kirana_m', '261227KR81HH88', pukul(1, 23, 59), { K: 1 })), diatur(P('laila.f', '261227LL92JJ99', pukul(1, 23, 59), { B: 2 }), undefined, { print: 1 }),
    P('mira.t', '261226MR03KK00', pukul(0, 23, 59), { N: 1 }, { status: 'RETRY_SHIP', sub: 'sudah', ship: 'jemput_ulang', print: 1 }), P('nina.o', '261226NN14LL11', pukul(0, 23, 59), { B: 1 }, { status: 'RETRY_SHIP', sub: 'sudah', ship: 'jemput_ulang', print: 1, last: { action: 'ubah_jadwal', method: 'jemput', state: 'berhasil', pickupAt: pukul(1, 10), reason: null, note: null, byName: ADMIN, at: jam(-0.05) } }),
  ] : [];
  if (o.label) pesanan = [rina, ...contoh, ...pesanan.slice(1)];
  if (tahap >= 1) diatur(rina, pukul(0, 7, 32), { print: 1 });
  if (tahap >= 2) for (const p of [sari, dewi, wati, lina]) diatur(p, pukul(0, 7, 45), { print: o.belumCetak ? 0 : 1 });
  if (tahap >= 3) for (const p of [rina, sari, dewi, wati, lina]) Object.assign(p, { bucket: 'sudah_dikemas', packedAt: pukul(0, 9, 10), act: { ...p.isi } });
  const oleh = Object.fromEntries(pesanan.map((p) => [p.nama.split(/[._]/)[0], p]));
  o.atur?.(oleh, { diatur, pukul, jam });

  const isiP = (p) => Object.entries(p.isi).map(([k, q], i) => ({ ...brg(k), q, i })), pcs = (p) => isiP(p).reduce((a, x) => a + x.q, 0), scan = (p) => Object.values(p.act).reduce((a, b) => a + b, 0);
  const row = (p) => ({ id: p.id, connectionId: p.toko, shopName: TOKO[p.toko], orderSn: p.sn, resi: p.resi, shipBy: p.batas, cod: false, remoteStatus: p.status, stockState: p.kasir ? 'terpotong' : 'terbuka', bucket: p.bucket, attention: p.attention, pcs: pcs(p), lines: isiP(p).length, kasirStatus: p.kasir, kasirSource: p.kasir ? 'shopee_api' : null, packedAt: p.packedAt, packedByName: p.packedAt ? ADMIN : null, createdAt: p.buat, updatedAt: p.buat, scanned: scan(p), kasirShopId: KS[p.toko], flags: [] });
  const kartu = (p, cocok = []) => ({ ...row(p), tab: p.tab, sub: p.sub, orderedAt: p.buat, packageCount: 1, hasReturn: !!p.hasReturn, carrier: p.kurir, service: null, shippingType: null, totalAmount: isiP(p).reduce((a, x) => a + x.q * x.harga, 0) + 12000, paymentMethod: 'Transfer Bank', paidAt: p.buat, autoCancelAt: null, cancelBy: p.cancelBy ?? null, cancelReason: p.alasan ?? null, pickupCode: null, tags: [], complete: true,
    items: isiP(p).map((x) => ({ name: x.produk, variation: x.nama, sku: x.sku, qty: x.q, cancelledQty: 0, price: x.harga, image: url(x), gift: false, preOrder: false })), shortage: p.shortage, matched: cocok, packageMates: [] });
  const PER = () => ({ shopee: { pending: pesanan.filter((p) => !contoh.includes(p) && p.sub === 'belum').length, attention: o.tanpaPerhatian ? 0 : pesanan.filter((p) => p.attention.length).length }, tiktok: { pending: 0, attention: 0 } });
  const KON = () => [UT, CB].map((c) => ({ id: c, name: TOKO[c], platform: 'shopee', environment: 'live', status: 'aktif', pending: pesanan.filter((p) => !contoh.includes(p) && p.toko === c && p.sub === 'belum').length }));
  const urut = (s) => (a, b) => { const f = s?.startsWith('batas') ? (x) => Date.parse(x.batas ?? pukul(9, 0)) : (x) => Date.parse(x.buat), d = f(a) - f(b); return s?.endsWith('desc') ? -d : d; };
  const list = (a) => {
    if (a.p_platform === 'tiktok') return { platform: 'tiktok', rows: [], total: 0, counts: {}, focus: {}, carriers: [], connections: [{ id: TT, name: TOKO[TT], environment: 'live', status: 'aktif', pending: 0 }], platforms: PER() };
    const q = String(a.p_q ?? '').toUpperCase(), cocok = (p) => (['sku', 'produk'].includes(a.p_search_by) && q ? isiP(p).filter((x) => (a.p_search_by === 'sku' ? x.sku === q : `${x.produk} ${x.nama} ${x.sku}`.toUpperCase().includes(q))).map((x) => ({ sku: x.sku, name: x.produk, variation: x.nama })) : []);
    const hidup = pesanan.filter((p) => !a.p_connection_id || p.toko === a.p_connection_id);
    let r = hidup.filter((p) => (a.p_tab === 'semua' || p.tab === a.p_tab) && (!contoh.includes(p) || a.p_tab === 'semua') && (!a.p_sub || p.sub === a.p_sub || (a.p_sub === 'pembatalan' && p.status === 'CANCELLED') || (a.p_sub === 'pengembalian' && p.status === 'TO_RETURN')) && (!a.p_carrier || p.kurir === a.p_carrier)
      && (!a.p_packed || (a.p_packed === 'belum' ? p.bucket === 'perlu_dikemas' : p.bucket === 'sudah_dikemas')) && (a.p_focus === 'overselling' ? p.shortage.length : a.p_focus === 'perhatian' ? p.attention.length : a.p_focus === 'minta_batal' ? p.status === 'IN_CANCEL' : true)
      && (!q || (a.p_search_by === 'pesanan' ? p.sn.includes(q) : a.p_search_by === 'resi' ? p.resi === q : cocok(p).length)));
    if (!(o.label && a.p_tab === 'semua')) r = [...r].sort(urut(a.p_sort));
    if (a.p_focus === 'perhatian') { const U = ['maya', 'dewi', 'hana', 'fitri', 'ayu', 'nisa', 'putri']; r = U.map((k) => oleh[k]).filter((p) => r.includes(p)).concat(r.filter((p) => !U.some((k) => oleh[k] === p))); }
    const h = (f) => hidup.filter((p) => !contoh.includes(p) && f(p)).length, pd = (p) => p.tab === 'perlu_dikirim';
    return { platform: 'shopee', rows: r.map((p) => kartu(p, cocok(p))), total: r.length, counts: { belumBayar: h((p) => p.tab === 'belum_bayar'), dalamProses: 0, perluDikirim: h(pd), subBelum: h((p) => pd(p) && p.sub === 'belum'), subSudah: h((p) => pd(p) && p.sub === 'sudah'), belumKemas: h((p) => pd(p) && p.bucket === 'perlu_dikemas'), dikirim: h((p) => p.tab === 'dikirim'), mintaBatal: h((p) => p.status === 'IN_CANCEL') },
      focus: { perhatian: o.tanpaPerhatian ? 0 : h((p) => p.attention.length), overselling: o.tanpaPerhatian ? 0 : h((p) => p.shortage.length), minta_batal: h((p) => p.status === 'IN_CANCEL') }, carriers: ['J&T Express', 'SPX Standard'], connections: KON(), platforms: PER() };
  };
  // ─── Pengiriman ───
  const info = (a) => ({ rows: (a.p_ids || []).map((x) => pesanan.find((p) => p.id === x)).filter(Boolean).map((p) => ({ id: p.id, connectionId: p.toko, shopName: TOKO[p.toko], platform: 'shopee', orderSn: p.sn, state: p.ship, createdAt: p.buat, shipBy: p.batas, packageKeys: ['-'], last: p.last, cancel: p.cancel, cancelAsk: p.ship === 'minta_batal' ? { reason: p.alasan, pcs: pcs(p), packed: !!p.packedAt, stockCut: true, stockReturns: !p.packedAt } : null, printCount: p.print, printedAt: p.print ? pukul(0, 7, 55) : null, printedBy: p.print ? ADMIN : null })), prefs: {} });
  const antrean = (a) => {
    const sl = (p) => (Date.parse(p.batas) - Date.now()) / 36e5, bt = (p) => (sl(p) < 0 ? 'terlambat' : sl(p) < 24 ? 'kurang_24' : 'lebih_24'), jn = (p) => (isiP(p).length > 1 ? 'beberapa' : 'satu');
    if (a.p_platform === 'tiktok') return { platform: 'tiktok', rows: [], total: 0, counts: { atur: 0, dokumen: 0 }, deadlines: {}, printed: {}, packed: {}, products: {}, carriers: [], carriersTotal: 0, connections: [{ id: TT, name: TOKO[TT], environment: 'live', status: 'aktif', pending: 0 }], platforms: PER() };
    const per = { atur: (p) => p.ship === 'bisa_diatur' && p.tab === 'perlu_dikirim', dokumen: (p) => p.ship === 'sudah_diatur' && p.tab === 'perlu_dikirim' }, dasar = pesanan.filter((p) => !contoh.includes(p) && per[a.p_mode](p) && (!a.p_connection_id || p.toko === a.p_connection_id) && (!a.p_ids || a.p_ids.includes(p.id)));
    const S = { d: (p) => !a.p_deadline || bt(p) === a.p_deadline, c: (p) => !a.p_carrier || p.kurir === a.p_carrier, cetak: (p) => !a.p_printed || (p.print > 0) === (a.p_printed === 'sudah'), kemas: (p) => !a.p_packed || !!p.packedAt === (a.p_packed === 'sudah'), j: (p) => !a.p_products || jn(p) === a.p_products };
    const tanpa = (k) => dasar.filter((p) => Object.entries(S).every(([x, f]) => x === k || f(p))), c = (k, f) => tanpa(k).filter(f ?? (() => true)).length, r = tanpa('').sort(urut(a.p_sort));
    return { platform: 'shopee', rows: r.map((p) => ({ ...kartu(p), pick: isiP(p).map((x) => ({ key: x.v, product: x.p, name: x.produk, variation: x.nama, sku: x.sku, qty: x.q, image: url(x) })) })), total: r.length, counts: { atur: pesanan.filter((p) => !contoh.includes(p) && per.atur(p)).length, dokumen: pesanan.filter((p) => !contoh.includes(p) && per.dokumen(p)).length },
      deadlines: { semua: c('d'), terlambat: c('d', (p) => bt(p) === 'terlambat'), kurang_24: c('d', (p) => bt(p) === 'kurang_24'), lebih_24: c('d', (p) => bt(p) === 'lebih_24') }, printed: { semua: c('cetak'), belum: c('cetak', (p) => !p.print), sudah: c('cetak', (p) => p.print > 0) }, packed: { semua: c('kemas'), belum: c('kemas', (p) => !p.packedAt), sudah: c('kemas', (p) => !!p.packedAt) },
      products: { semua: c('j'), satu: c('j', (p) => jn(p) === 'satu'), beberapa: c('j', (p) => jn(p) === 'beberapa') }, carriers: ['SPX Standard', 'J&T Express'].map((name) => ({ name, count: c('c', (p) => p.kurir === name) })).filter((x) => x.count), carriersTotal: c('c'), connections: KON(), platforms: PER() };
  };
  const slot = (key, at, timeText, recommended = false) => ({ key, at, timeText, recommended });
  const alamat = (cb) => [{ key: 'a1', label: cb ? 'Gudang Cabang, Jl. Kenanga No. 8, Bandung' : 'Gudang Utama, Jl. Melati No. 12, Bandung', main: true, slots: [slot('s1', pukul(0, 14), '14:00 - 16:00', true), slot('s2', pukul(1, 10), '10:00 - 12:00')] }, ...(cb ? [] : [{ key: 'a2', label: 'Toko Depan, Jl. Anggrek No. 3, Bandung', main: false, slots: [slot('s1', pukul(0, 14), '14:00 - 16:00', true), slot('s2', pukul(1, 10), '10:00 - 12:00')] }])];
  const rute = {
    'orders/live': (b) => ({ rows: (b.ids || []).map((x) => pesanan.find((p) => p.id === x)).filter(Boolean).map((p) => ({ id: p.id, buyer: p.nama, message: p.pesan, note: null })) }),
    'shipping/options': (b) => { const g = new Map(); for (const x of b.ids) { const p = pesanan.find((y) => y.id === x), k = `${p.toko}|${p.kurir}`; if (!g.has(k)) g.set(k, []); g.get(k).push(p); }
      return { groups: [...g].map(([key, ps]) => ({ key, connectionId: ps[0].toko, platform: 'shopee', shopName: TOKO[ps[0].toko], carrier: ps[0].kurir, orders: ps.map((p) => ({ id: p.id, orderSn: p.sn, packages: 1 })), options: b.action === 'ubah_jadwal' ? { methods: ['jemput'], pickup: { addresses: [{ ...alamat(false)[0], slots: [slot('s2', pukul(1, 10), '10:00 - 12:00', true), slot('s3', pukul(1, 14), '14:00 - 16:00')] }], needs: [] }, dropoff: null, own: null } : { methods: b.bulk ? ['jemput', 'antar'] : ['jemput', 'antar', 'resi_sendiri'], pickup: { addresses: alamat(ps[0].toko === CB), needs: [] }, dropoff: { branches: [], branchRequired: false, needs: [] }, own: b.bulk ? null : { needs: ['resi'] } }, pref: { method: 'jemput', addressKey: 'a1' }, firstHour: false })), skipped: [] }; },
    'shipping/ship': async (b) => { if (o.tundaKirim && !D.bebas) await new Promise((k) => { D.lepasKirim = () => { D.bebas = true; k(); }; }); return { items: b.ids.map((x) => { const p = pesanan.find((y) => y.id === x), at = jam(0); if (b.action === 'ubah_jadwal') p.last = { action: 'ubah_jadwal', method: 'jemput', state: 'berhasil', pickupAt: b.pickupAt, reason: null, note: null, byName: ADMIN, at }; else { diatur(p, at); p.last.method = b.choice?.method ?? 'jemput'; p.last.pickupAt = b.pickupAt; } return { id: x, orderSn: p.sn, state: 'berhasil', reason: null, note: null }; }) }; },
    'shipping/label': (b) => { const g = new Map(); for (const x of b.ids) { const p = pesanan.find((y) => y.id === x), k = `${p.toko}|${p.kurir}`; p.print++; if (!g.has(k)) g.set(k, { key: k, carrier: p.kurir, ids: [], href: '/api/admin/marketplace/shipping/label/file?k=1' }); g.get(k).ids.push(x); } return { files: [...g.values()], failed: [] }; },
    'cancellation/options': (b) => ({ open: true, canReject: true, rejectReasons: [], buyerReason: 'Ingin mengubah alamat pengiriman', dueAt: pukul(1, 6, 20), lines: isiP(pesanan.find((p) => p.id === b.id)).map((x) => ({ name: `${x.produk}, ${x.nama}`, qty: x.q })) }),
    'cancellation/answer': (b) => { const p = pesanan.find((y) => y.id === b.id); p.cancel = { answer: b.answer ?? 'terima', state: 'berhasil', reason: null, note: null, byName: ADMIN, at: jam(0) }; Object.assign(p, { status: 'CANCELLED', tab: 'batal', ship: 'dibatalkan', bucket: 'dibatalkan', kasir: 'batal', attention: [], cancelBy: 'buyer' }); return { state: 'berhasil', reason: null, note: null }; },
    'shopee/buyer-contact': () => ({ username: 'rina.kurnia' }),
  };
  // ─── Rekap Produk ───
  const tanda = new Map(); let rev = 1; const kun = (a, b) => `${a}|${b}`, mk = (taken, mine = true, at = jam(0)) => ({ taken, rev: String(rev++), by: mine ? ADMIN : LAIN, mine, at });
  const rekap = () => pesanan.filter((p) => !contoh.includes(p) && p.tab === 'perlu_dikirim' && ['perlu_dikemas', 'belum_terpotong'].includes(p.bucket) && ['bisa_diatur', 'sudah_diatur'].includes(p.ship));
  for (const [k, m] of Object.entries(o.tanda ?? {})) { const [nm, b] = k.split('/'), p = oleh[nm], i = isiP(p).find((x) => x.k === b); tanda.set(kun(p.id, String(i.i)), mk(m.n, m.mine !== false, m.at)); }
  const kembali = (o.kembali ?? []).map(([nm, k, q, reason]) => { const p = oleh[nm]; return { order: p.id, orderSn: p.sn, platform: 'shopee', shop: p.toko, line: String(isiP(p).find((x) => x.k === k).i), key: brg(k).v, qty: q, reason }; });
  const papan = () => ({ now: jam(0), orders: rekap().map((p) => ({ id: p.id, orderSn: p.sn, platform: 'shopee', shop: p.toko, kind: p.ship === 'bisa_diatur' ? 'atur' : 'dokumen', deadline: p.batas, items: isiP(p).map((x) => ({ line: String(x.i), key: x.v, qty: x.q, ...(tanda.get(kun(p.id, String(x.i))) ?? {}) })) })), items: Object.fromEntries(BRG.map((x) => [x.v, { product: x.p, name: x.produk, variation: x.nama, sku: x.sku, linked: true, image: url(x) }])), returns: kembali, connections: [...KON(), { id: TT, name: TOKO[TT], platform: 'tiktok', environment: 'live', status: 'aktif' }], platforms: PER() });
  // ─── Scan Kemas ───
  const satu = (a) => pesanan.find((p) => p.id === (a.p_id || a.p_remote_order_id)) || rina;
  const blok = (p) => (p.bucket === 'sudah_dikemas' ? 'sudah_dikemas' : p.attention.includes('minta_batal') ? 'minta_batal' : p.bucket === 'perlu_dikemas' ? null : p.bucket);
  const grup = (p) => isiP(p).map((x) => ({ key: x.v, req: x.q, act: p.act[x.k] ?? 0, codes: [x.sku], alt: [] })), ringkas = (p) => ({ required: pcs(p), scanned: scan(p), extra: 0, complete: scan(p) === pcs(p) });
  const keadaan = (p) => ({ order: { ...row(p), kasirId: id(500 + pesanan.indexOf(p)), block: blok(p), finishBlock: blok(p) || (p.unmapped ? 'belum_dipasangkan' : scan(p) < pcs(p) ? 'belum_lengkap' : null), canUnfinish: p.bucket === 'sudah_dikemas', unmapped: p.unmapped, shipped: p.bucket === 'dikirim', kasirReturnLocked: false },
    lines: isiP(p).map((x) => ({ lineNo: x.i, key: x.v, itemName: x.produk, modelName: x.nama, productName: x.produk, variantName: x.nama, sku: x.sku, shopeeSku: x.sku, qty: x.q, cancelledQty: 0, mapped: !p.unmapped, photoUrl: url(x) })), groups: grup(p), summary: ringkas(p), events: p.ev });
  const push = (a) => { if (D.putus) return null; const p = satu(a), results = (a.p_events || []).map((e) => {
    const s = { scanId: e.scanId, status: 'not_in_order', key: null };
    if (e.undoOfScanId) { const x = p.ev.find((y) => y.scanId === e.undoOfScanId); if (!x) return { ...s, status: 'undo_invalid' }; p.act[BRG.find((b) => b.v === x.key).k]--; p.ev.push({ scanId: s.scanId, key: x.key, code: x.code, qty: -1, method: 'undo', undoOf: e.undoOfScanId, at: jam(0), byName: ADMIN }); return { ...s, status: 'undone', key: x.key }; }
    const b = BRG.find((x) => x.sku === String(e.code ?? '').toUpperCase()); if (!b || !p.isi[b.k]) return s; if ((p.act[b.k] ?? 0) >= p.isi[b.k]) return { ...s, status: 'over_qty', key: b.v };
    p.act[b.k] = (p.act[b.k] ?? 0) + 1; p.ev.push({ scanId: s.scanId, key: b.v, code: b.sku, qty: 1, method: e.method || 'scan', undoOf: null, at: jam(0), byName: ADMIN }); return { ...s, status: 'counted', key: b.v }; }); return { closed: false, block: blok(p), results, groups: grup(p), summary: ringkas(p) }; };
  const fotoState = (a) => { const p = satu(a); return { remoteOrderId: p.id, connectionId: p.toko, orderSn: p.sn, shopName: TOKO[p.toko], packed: !!p.packedAt, packedAt: p.packedAt, packedByName: ADMIN, shippedAt: null, photos: p.foto, maxPhotos: 5, canAdd: !!p.packedAt && !p.kunciFoto, locked: !!p.kunciFoto, hasReturn: !!p.kunciFoto, deleteAfter: jam(24 * 60), settings: { chatClickEnabled: false, proofAttach: true }, chat: { mode: 'A', reason: 'saklar_toko_mati', access: 'terbuka' } }; };
  // ─── Catat Manual dan Retur ───
  let m = 300;
  const O = (nama, orderNo, isi, x = {}) => { const oid = id(m += 10); return { id: oid, platform: 'shopee', source: 'scan', shopName: TOKO[UT], orderNo, resi: null, status: 'dikemas', packedAt: pukul(0, 9, 10), packedByName: ADMIN, itemCount: Object.values(isi).reduce((a, b) => a + b, 0), settled: false, settleSource: null, settledAt: null, voidKind: null, items: Object.entries(isi).map(([k, q], i) => ({ id: id(m * 10 + i), productId: brg(k).p, productName: brg(k).produk, variantId: brg(k).v, variantName: brg(k).nama, sku: brg(k).sku, qty: q, returnedLayak: 0, returnedRusak: 0 })), returns: [], hasReturn: false, commercePlatform: null, money: { grossEst: Object.entries(isi).reduce((a, [k, q]) => a + q * brg(k).harga, 0), hargaJual: null, potonganToko: null, refund: null, biaya: null, pph22: null, dana: null, feeDetail: null, payoutAt: null, history: [] }, ...x }; };
  const kasirO = [O('dewi', dewi.sn, dewi.isi, { source: 'shopee_api' }), O('nur', '261221NR55AA66', { B: 2 }, { source: 'shopee_api', packedAt: pukul(-6, 10) }), O('okta', '261220KT66BB77', { K: 1 }, { source: 'shopee_api', packedAt: pukul(-7, 10) }), O('puji', '261219PJ77CC88', { N: 1 }, { source: 'shopee_api', packedAt: pukul(-8, 10) }), O('rara', '261218RR88DD99', { K: 2 }, { source: 'shopee_api', packedAt: pukul(-9, 10) })];
  const nomor = (sn) => kasirO.find((x) => x.orderNo === sn);
  const R = (i, sn, x = {}) => { const k = nomor(sn); return { key: `r${i}`, source: 'retur', id: id(600 + i), remoteOrderId: id(700 + i), connectionId: UT, shopName: TOKO[UT], returnSn: `2612240${i}RTN8842`, returnId: null, orderSn: sn, status: 'ACCEPTED', solution: 0, needsLogistics: true, returnType: 'RETURN_AND_REFUND', reason: null, textReason: null, trackingNumber: `SPXID06987600${i}`, dueAt: pukul(2, 23, 59), sellerDueAt: null, createdAt: pukul(-2, 9), updatedAt: pukul(-1, 9), bucket: 'menunggu_barang', kasirOrderId: k.id, kasirStatus: k.status, receivedAt: null, receivedByName: null, receivedKind: null, closedAt: null, orderShipped: true, orderStatus: 'DELIVERED', kasirReturns: [], items: k.items.map((t) => ({ itemId: 24681012, modelId: 246810120, name: `${t.productName} ${t.variantName}`, sku: t.sku, qty: t.qty, kasirItemId: t.id, productName: t.productName, variantName: t.variantName })), ...x }; };
  const retur = [R(1, '261221NR55AA66', { reason: 'ITEM_DAMAGED', textReason: 'Ada yang sobek di bagian lengan' }), R(0, '261220KT66BB77', { source: 'gagal_kirim', returnSn: null, status: 'CANCELLED', dueAt: null }), R(3, '261218RR88DD99', { status: 'REQUESTED', sellerDueAt: pukul(1, 18), dueAt: pukul(1, 18), reason: 'CHANGE_MIND', textReason: 'Warnanya tidak cocok' }), R(2, '261219PJ77CC88', { solution: 1, needsLogistics: false, returnType: 'REFUND', bucket: 'refund_saja', trackingNumber: null, dueAt: null, reason: 'NOT_RECEIPT', textReason: 'Paket tidak sampai' })];
  const EM = ['menunggu_barang', 'sudah_diterima', 'refund_saja', 'selesai'];
  const terima = (a) => { console.log('  TIRUAN terima retur', JSON.stringify(a.p_lines)); const r = retur.find((x) => x.id === a.p_return_id), k = kasirO.find((x) => x.id === (a.p_order_id || a.p_id || r?.kasirOrderId)); let layak = 0, rusak = 0; for (const l of a.p_lines || []) { const bagus = l.condition === 'layak', t = k?.items.find((x) => x.id === l.orderItemId); if (bagus) layak += l.qty; else rusak += l.qty; if (t) t[bagus ? 'returnedLayak' : 'returnedRusak'] += l.qty; } if (r) Object.assign(r, { bucket: 'sudah_diterima', receivedAt: jam(0), receivedByName: ADMIN, receivedKind: a.p_kind }); if (k) { k.hasReturn = true; k.returns.push({ kind: a.p_kind, at: jam(0), byName: ADMIN, layak, rusak, note: a.p_note }); } return { result: 'ok', layak, rusak, order: k }; };
  const kosongT = { rows: [], counts: Object.fromEntries(EM.map((b) => [b, 0])) };
  const cari = (kode) => pesanan.find((p) => [p.sn, p.resi].includes(String(kode).toUpperCase()));
  const rpc = {
    admin_mp_order_list: list, admin_mp_order_pending: PER, admin_mp_ship_info: info, admin_mp_ship_queue: antrean, admin_mp_pick_board: papan,
    admin_mp_pick_pending: () => ({ pending: rekap().filter((p) => p.ship === 'sudah_diatur').reduce((s, p) => s + isiP(p).reduce((a, x) => a + x.q - (tanda.get(kun(p.id, String(x.i)))?.taken ?? 0), 0), 0), unread: 0, returns: kembali.reduce((a, x) => a + x.qty, 0) }),
    admin_mp_pick_set: (a) => { for (const r of a.p_rows) { const k = kun(r.order, r.line); if (r.taken === null) tanda.delete(k); else tanda.set(k, mk(r.taken)); } return { ok: true, gone: [], marks: a.p_rows.flatMap((r) => { const t = tanda.get(kun(r.order, r.line)); return t ? [{ order: r.order, line: r.line, ...t }] : []; }) }; },
    admin_mp_pick_returned: (a) => { let j = 0; for (const r of a.p_rows) { const i = kembali.findIndex((x) => x.order === r.order && x.line === r.line); if (i >= 0) j += kembali.splice(i, 1)[0].qty; } return j; },
    admin_mp_pack_presence: () => ({ active: true, connections: 2, perluDikemas: 5, sudahDikemas: 1, perhatian: 0, belumSiap: 0 }), admin_mp_tt_pack_presence: () => ({ active: true, connections: 1, perluDikemas: 0, sudahDikemas: 0, perhatian: 0, belumSiap: 0 }),
    admin_mp_pack_lookup: (a) => { const p = cari(a.p_code); return { kind: p ? (p.sn === String(a.p_code).toUpperCase() ? 'pesanan' : 'resi') : 'tidak_ada', order: p ? row(p) : null, count: p ? 1 : 0, shops: [UT, CB].map((c) => ({ id: KS[c], name: TOKO[c] })) }; }, admin_mp_tt_pack_lookup: () => ({ kind: 'tidak_ada', order: null, count: 0, shops: [{ id: KS[TT], name: TOKO[TT] }] }),
    admin_mp_pack_state: (a) => keadaan(satu(a)), admin_mp_pack_push: push, admin_mp_pack_reset: (a) => { const p = satu(a); p.act = {}; p.ev = []; return { result: 'ok' }; }, admin_mp_pack_finish: (a) => { const p = satu(a); p.bucket = 'sudah_dikemas'; p.packedAt = jam(0); return { result: 'dikemas', packedAt: p.packedAt, packedByName: ADMIN }; }, admin_mp_pack_unfinish: (a) => { const p = satu(a); p.bucket = 'perlu_dikemas'; p.packedAt = null; return { result: 'dibatalkan' }; },
    admin_mp_photo_state: fotoState, admin_mp_photo_counts: () => Object.fromEntries(pesanan.filter((p) => p.foto.length).map((p) => [p.id, p.foto.length])), admin_mp_tt_photo_counts: () => ({}), admin_mp_photo_add: (a) => { const p = satu(a), f = { id: id(800 + p.foto.length), path: a.p_path, bytes: 180000, width: a.p_width, height: a.p_height, takenAt: jam(0), createdAt: jam(0), createdByName: ADMIN }; p.foto.push(f); return { photo: f }; },
    admin_mp_order_evidence: (a) => Object.fromEntries((a.p_remote_order_ids || []).map((x) => [x, { orderSn: null, photos: [], returns: [] }])), admin_mp_tt_order_evidence: () => ({}), admin_mp_evidence_for_kasir: () => ({ remoteOrderId: null, photos: [], returns: [] }),
    admin_mp_api_status: () => ({ apps: [], connections: [UT, CB].map((c, i) => ({ id: c, environment: 'live', status: 'aktif', remoteShopId: 990011223 + i, remoteShopName: TOKO[c] })) }), admin_mp_tt_status: () => ({ apps: [], connections: [{ id: TT, environment: 'live', status: 'aktif', remoteShopKey: '7495', remoteShopName: TOKO[TT], hasTokens: true }] }),
    admin_mp_shops: () => [UT, CB, TT].map((c) => ({ id: KS[c], platform: c === TT ? 'tiktok' : 'shopee', name: TOKO[c], isActive: true, orderCount: 40 })),
    admin_mp_resolve_sku: (a) => { const b = BRG.find((x) => x.sku === String(a.p_code).toUpperCase()); return { candidates: b ? [{ productId: b.p, productName: b.produk, variantId: b.v, variantName: b.nama, sku: b.sku, stock: 12, keep: 0, active: true }] : [] }; },
    admin_mp_save_order: (a) => { console.log('  TIRUAN simpan pesanan', JSON.stringify(a).slice(0, 300)); const isi = {}; for (const l of a.p_lines || []) isi[BRG.find((b) => b.v === (l.variantId ?? l.variant_id)).k] = l.qty; const x = O('', a.p_order_no, isi, { id: a.p_id, packedAt: jam(0) }); kasirO.unshift(x); return { result: 'saved', order: x }; },
    admin_mp_void_order: (a) => { const x = kasirO.find((y) => y.id === a.p_order_id), p = cari(x.orderNo); Object.assign(x, { status: a.p_kind === 'hapus_scan' ? 'dihapus' : 'batal', voidKind: a.p_kind, voidedAt: jam(0), voidedByName: ADMIN, voidNote: a.p_note }); if (p) Object.assign(p, { attention: [], kasir: 'batal' }); return { result: 'ok', order: x }; },
    admin_mp_list: (a) => { const hr = kasirO.filter((x) => Date.parse(x.packedAt) >= hari0()), aktif = hr.filter((x) => x.status === 'dikemas'), orders = a.p_filter === 'cari' ? kasirO.filter((x) => String(a.p_q || '').length > 3 && x.orderNo.includes(String(a.p_q).toUpperCase())) : a.p_filter === 'menunggu' ? kasirO.filter((x) => x.status === 'dikemas') : hr; return { filter: a.p_filter, date: new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), money: false, day: { shopee: aktif.length, tiktok: 0, pcs: aktif.reduce((s, x) => s + x.itemCount, 0), settled: 0, voided: hr.length - aktif.length }, waiting: kasirO.length, oldestWaitingAt: pukul(-9, 10), orders }; },
    admin_mp_shopee_returns: (a) => ({ counts: Object.fromEntries(EM.map((b) => [b, retur.filter((r) => r.bucket === b).length])), rows: retur.filter((r) => (a.p_q ? [r.orderSn, r.trackingNumber, r.returnSn].includes(String(a.p_q).toUpperCase()) : r.bucket === a.p_filter)) }), admin_mp_tt_returns: () => kosongT,
    admin_mp_shopee_returns_summary: () => { const w = retur.filter((r) => r.bucket === 'menunggu_barang').length; return { active: true, waiting: w, dueSoon: 0, connections: [{ connectionId: UT, waiting: w, dueSoon: 0, polledAt: jam(-0.1), cursorAt: jam(-0.1) }] }; }, admin_mp_tt_returns_summary: () => ({ active: true, waiting: 0, dueSoon: 0, connections: [] }),
    admin_mp_receive_shopee_return: terima, admin_mp_receive_return: terima, admin_mp_return_photos: (a) => Object.fromEntries((a.p_item_ids || []).map((x) => [x, kasirO.flatMap((k) => k.items).find((t) => t.id === x)]).filter(([, t]) => t).map(([x, t]) => [x, url(BRG.find((b) => b.v === t.variantId))])),
    ...(o.rpc ?? {}),
  };
  const D = { rpc, rute, oleh, pesanan, kasirO, retur, putus: false, lepasKirim: null };
  return D;
}

module.exports = async function tiruan(page, o = {}) {
  const D = dunia(o), ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*, authorization, apikey, content-type, content-profile, x-client-info, accept-profile, prefer, x-supabase-api-version', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: JSON.stringify(isi) });
  const gambar = (r, f) => r.fulfill({ path: path.join(__dirname, 'aset/A20h', `${f}.jpg`), contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' } });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), M = q.method(), p = u.pathname;
    if (M === 'OPTIONS') return r.fallback();
    const f = decodeURIComponent(q.url()).match(/a20h\/(\w+)\.jpg/); if (f) return gambar(r, f[1]);
    if (/\/object\/sign\//.test(p)) return M === 'POST' ? jawab(r, isiJSON(q).paths ? isiJSON(q).paths.map((x) => ({ path: x, error: null, signedURL: '/object/sign/x/a20h/paket.jpg?token=t' })) : { signedURL: '/object/sign/x/a20h/paket.jpg?token=t' }) : gambar(r, 'paket');
    const a = p.match(/^\/api\/admin\/marketplace\/(.+)$/);
    if (a) { const g = D.rute[a[1]]; if (!g) { console.log(`  BELUM ADA ${M} ${p}`); return jawab(r, { error: 'belum ada' }, 400); } return jawab(r, await g(isiJSON(q))); }
    const x = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (x) {
      const [, rpc, t] = x;
      if (rpc && /^admin_mp_/.test(t)) { if (D.putus) return r.abort('internetdisconnected'); const g = D.rpc[t]; if (!g) { console.log(`  BELUM ADA ${t} ${(q.postData() || '').slice(0, 160)}`); return jawab(r, { message: 'belum ada' }, 400); } return jawab(r, g(isiJSON(q))); }
      if (rpc && /^(log_|admin_(set|save|update|delete|create|record|mark|bulk|send)|set_|save_|update_|delete_|create_|mark_|insert_|apply_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && !['GET', 'HEAD'].includes(M)) { console.log(`  DIBLOKIR ${M} ${t}`); return jawab(r, []); }
      return r.fallback();
    }
    if ((u.host === 'contoh.kelolify.com' || /\/storage\/v1\//.test(p)) && !['GET', 'HEAD'].includes(M)) { console.log(`  DIBLOKIR ${M} ${p}`); return jawab(r, { Key: 'x', Id: 'x', ok: true }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { FOTO, UT, CB, B, N, K, pukul, jam });
