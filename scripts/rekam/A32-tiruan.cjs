/**
 * Saringan data A32 (di peramban perekam, toko contoh tidak berubah): daftar Pengiriman dan Rekap Produk hanya memuat paket Vera, Desi, Rosa, dan
 * Tami; nama penerima dan nomor HP tampil dengan data contoh. Jendela cetak dan kamera memakai tiruan A21.
 *   D.teman = nama yang tampil di "Dicentang …" (layar HP admin lain) · D.dicetak = paket yang badge "Label Dicetak"-nya boleh tampil
 */
const a21 = require('./A21-tiruan.cjs');
const PAKET = { vera: '2b000ad8', desi: '569d3c24', rosa: '8646722f', tami: 'b5e1d667' };
const ADMIN = 'Sari';
module.exports = async (page, awal = {}) => {
  const D = { teman: null, dicetak: [], ...awal }; D.a21 = await a21(page, { tulis: true });
  const kirim = (j) => j.filter((x) => !x.id || Object.values(PAKET).includes(x.id.slice(0, 8))).map((x) => {
    const baris = (x.ship_address_line ?? '').split('\n'), y = { ...x };
    if (baris.length > 1) { y.recipient_name = baris[0]; y.recipient_phone = baris[1].replace(/\D/g, ''); y.ship_address_line = baris.slice(2).join('\n'); }
    if ('address_label_printed_at' in y && !D.dicetak.includes(y.id.slice(0, 8))) y.address_label_printed_at = null;
    return y;
  });
  await page.context().route(/\/rest\/v1\/(shipment_requests|print_templates|nota_templates|rpc\/admin_recap_picks|rpc\/admin_shipped_board)(\?|$)/, async (r) => {
    const q = r.request(), t = new URL(q.url()).pathname.split('/').at(-1);
    if (/templates/.test(t)) return q.method() === 'GET' ? r.continue() : r.abort();
    if (!/^admin_/.test(t) && q.method() !== 'GET') return r.fallback();
    const h = await r.fetch(); let j; try { j = await h.json(); } catch { return r.fulfill({ response: h }); }
    if (t === 'shipment_requests') { const b = Array.isArray(j) ? kirim(j) : kirim([j])[0] ?? j; return r.fulfill({ response: h, body: JSON.stringify(b).replace(/"full_name": ?"admin"/g, `"full_name":"${ADMIN}"`).replace(/"profiles": ?null/g, `"profiles":{"full_name":"${ADMIN}"}`) }); }
    if (t === 'admin_shipped_board') return r.fulfill({ response: h, body: JSON.stringify(j.filter((x) => Object.values(PAKET).includes(x.id.slice(0, 8))).map((x) => ({ ...x, recipient_name: x.reseller_name, handler_name: ADMIN, handler_id: x.handler_id ?? 'sari' }))) });
    if (D.teman && Array.isArray(j)) j = j.map((x) => ({ ...x, is_mine: false, picked_by_name: D.teman, updated_at: `${new Date().toISOString().slice(0, 10)}T06:07:00Z` }));
    return r.fulfill({ response: h, body: JSON.stringify(j) });
  });
  return D;
};
Object.assign(module.exports, { PAKET, ADMIN, kamera: a21.kamera });
