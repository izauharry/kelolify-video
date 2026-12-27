/**
 * Tiruan A35, dipasang di peramban perekam (setelan penomoran toko contoh TIDAK pernah disimpan):
 *   1. Penomoran Dokumen: baca/simpan `numbering_settings`, nomor urut, dan reset dijawab di sini dan ingat isinya (D.atur, D.urut).
 *   2. Nomor PO/INV/KRM/TRX dipasang pada jawaban server, dan pencarian nomor itu diterjemahkan balik ke nomor aslinya.
 *   3. Semua tulisan lain diblokir, kecuali D.tulis = true (klik sekali jalan untuk data khusus Nabila).
 * Nomor asli paket, tagihan, dan struk Nabila ditulis A35-langkah.cjs ke REEL/nomor.json begitu dokumennya terbit.
 */
const fs = require('fs'), path = require('path');
const PESANAN = { 'PO-2DB5D6CB77': 'PO2612270001', 'PO-5C47A707E5': 'PO2612270002' }, NABILA = 'ce4037eb-7eb6-4fed-b6e2-1259453a7438';
const INV = 'INV2612270001', KRM = 'KRM2612270001', TRX = 'TRX2612270001';
const RESI = 'JX3526122701', RESI_LAYAR = 'JX•••••••'; // resi fiktif; di layar selalu bertitik
const berkas = () => path.join(process.env.REEL, 'nomor.json');
const nomor = () => (fs.existsSync(berkas()) ? JSON.parse(fs.readFileSync(berkas(), 'utf8')) : {});
const KOSONG = { enabled: false, dateFormat: 'yymmdd', padding: 4, autoReset: true, template: '' };
const hari = (t) => new Date(new Date(t).getTime() + 7 * 36e5).toISOString().slice(2, 10).replace(/-/g, '');

module.exports = async (page, awal = {}) => {
  const D = { tulis: false, atur: null, urut: [], super: true, ganda: false, ...awal }, peta = {};
  const lain = (jenis, kunci, t, n) => (peta[jenis + kunci] ??= `${jenis}${hari(t)}${String(n).padStart(4, '0')}`), ke = {};
  const maju = (jenis, t) => (ke[jenis + hari(t)] = (ke[jenis + hari(t)] ?? (hari(t) === '261227' ? 1 : 0)) + 1);
  const isiNomor = (x) => {
    if (Array.isArray(x)) return x.forEach(isiNomor); if (!x || typeof x !== 'object') return; const N = nomor();
    if ('invoice_no' in x && x.invoice_no) { if (x.invoice_no === N.inv) x.invoice_code = INV; else if (x.created_at && !x.invoice_code && 'invoice_code' in x) x.invoice_code = peta[`INV${x.invoice_no}`] ?? lain('INV', x.invoice_no, x.created_at, maju('INV', x.created_at)); else if (peta[`INV${x.invoice_no}`]) x.invoice_code = peta[`INV${x.invoice_no}`]; }
    if ('shipment_code' in x) { if (x.id === N.krm) x.shipment_code = KRM; else if (x.id && x.created_at && !x.shipment_code) x.shipment_code = peta[`KRM${x.id}`] ?? lain('KRM', x.id, x.created_at, maju('KRM', x.created_at)); }
    if ('sale_code' in x && x.sale_no) { if (x.sale_no === N.trx) x.sale_code = TRX; else if (x.created_at && !x.sale_code) x.sale_code = peta[`TRX${x.sale_no}`] ?? lain('TRX', x.sale_no, x.created_at, x.sale_no >= 269 ? x.sale_no - 268 : x.sale_no >= 253 ? x.sale_no - 252 : 1); }
    Object.values(x).forEach(isiNomor);
  };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: status === 204 ? '' : JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), m = q.method(), u = new URL(q.url()), rest = u.pathname.match(/\/rest\/v1\/(rpc\/)?(\w+)$/); if (m === 'OPTIONS') return r.fallback();
    if (!rest) {
      if (!D.tulis && (/\/storage\//.test(u.pathname) || u.host === 'contoh.kelolify.com') && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${u.pathname}`); return jawab(r, { ok: true }); }
      return r.fallback();
    }
    const [, rpc, t] = rest, N = nomor();
    if (t === 'site_settings' && !rpc) {
      if (!['GET', 'HEAD'].includes(m)) { const b = [].concat(q.postDataJSON()); for (const x of b) if (x.key === 'numbering_settings') D.atur = x.value; console.log(`  TIRUAN simpan ${b.map((x) => x.key)}`); return jawab(r, null, 201); } // setelan apa pun tidak pernah sampai ke server
      if (u.searchParams.get('key') === 'eq.numbering_settings') return /pgrst\.object/.test(q.headers().accept || '') ? jawab(r, { value: D.atur }) : jawab(r, [{ value: D.atur }]);
      return r.fallback();
    }
    if (t === 'document_counters') return jawab(r, D.urut);
    if (t === 'admin_reset_document_counter') { const b = q.postDataJSON(); console.log('  TIRUAN reset', JSON.stringify(b)); D.urut = [...D.urut.filter((x) => x.kind !== b.p_kind), { kind: b.p_kind, period_key: D.periode ?? '', last_value: b.p_last_value, updated_at: null }]; return jawab(r, null, 204); }
    const baca = ['GET', 'HEAD'].includes(m) || (rpc && !/^(log_|admin_(set|save|update|delete|create|archive|move|mark|cancel|void|record|submit|merge|confirm|add|issue|approve|reject)|set_|save_|update_|delete_|create_|mark_|touch_|insert_|cancel_|pay_|submit_)/.test(t));
    if (!baca && !D.tulis) { console.log(`  DIBLOKIR ${m} ${rpc ? 'rpc ' : ''}${t}`); return jawab(r, rpc ? null : []); }
    if (m === 'HEAD') return r.fallback();
    // Nomor contoh yang sedang diketik (boleh baru separuh) dicari sebagai nomor aslinya.
    const awalan = (tiru, x) => tiru.startsWith(x.toUpperCase()), asli = decodeURIComponent(q.url()), opsi = {}, isi = q.postData() || '', resi = (x) => x.replace(/JX•+/g, RESI);
    const url = resi(asli).replace(/invoice_code\.ilike\.%(INV\d*)%/i, (s, x) => (N.inv && awalan(INV, x) ? `invoice_no.eq.${N.inv}` : s)).replace(/shipment_code\.ilike\.%(KRM\d*)%/i, (s, x) => (N.krm && awalan(KRM, x) ? `id.eq.${N.krm}` : s));
    if (url !== asli) opsi.url = encodeURI(url);
    const isi2 = rpc ? resi(isi).replace(/"(KRM\d*)"/gi, (s, x) => (N.krm && awalan(KRM, x) ? `"${N.krm.slice(0, 8)}"` : s)) : isi; if (isi2 !== isi) opsi.postData = isi2;
    let h, s; try { h = await r.fetch(opsi); s = await h.text(); if (opsi.url) console.log('  cari', h.status(), (opsi.url.match(/or=[^&]*/) || [''])[0]); } catch (e) { console.log('  gagal', e.message.slice(0, 200)); return r.abort().catch(() => {}); }
    let j; try { j = JSON.parse(s); } catch { return r.fulfill({ response: h, body: s }); }
    isiNomor(j); if (D.ubah) j = D.ubah(t, j, u) ?? j;
    s = JSON.stringify(j); for (const [a, b] of Object.entries(PESANAN)) s = s.replaceAll(a, b); s = s.replaceAll(RESI, RESI_LAYAR);
    return r.fulfill({ response: h, body: s });
  });
  return D;
};
Object.assign(module.exports, { NABILA, INV, KRM, TRX, RESI, RESI_LAYAR, nomor, catat: (o) => fs.writeFileSync(berkas(), JSON.stringify({ ...nomor(), ...o })) });
