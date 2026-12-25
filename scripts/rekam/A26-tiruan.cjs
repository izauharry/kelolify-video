/**
 * Data tiruan A26 (dipasang di peramban perekam, bukan di toko): riwayat broadcast, daftar popup, template WA, lonceng dan profil Bu Rina.
 * PAGAR: selain bacaan yang terdaftar, tidak ada permintaan yang sampai ke server, jadi tidak ada broadcast yang terkirim dan tidak ada popup yang tampil di toko contoh.
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const LOKAL = process.env.PORT_CDP === '9444', SIMPAN = path.join(require('os').tmpdir(), 'a26-statis'); fs.mkdirSync(SIMPAN, { recursive: true });
const id = (n) => `26a26a26-0000-4000-8000-${String(n).padStart(12, '0')}`;
const lalu = (jam) => new Date(Date.now() - jam * 3600e3).toISOString();
const GAMBAR = path.join(__dirname, 'aset/A26/gamis-nayra.jpg');
const JUDUL = 'PO Gamis Nayra tutup besok', ISI = 'Yang mau ikut, pesan hari ini ya, Kak.', LINK = '/product/gamis-nayra', TUTUP = '2026-12-26T23:59';
const TUTUP_ISO = new Date(`${TUTUP}:00+07:00`).toISOString();
const ORANG = [['Bunga Lestari', 'Bunga Hijab'], ['Dewi Anggraini', 'Dewi Collection'], ['Fitri Handayani', 'Fitri Fashion'], ['Maya Safitri', 'Maya Busana'], ['Rina Amelia', 'Rina Hijab'], ['Siska Permata', 'Siska Store']]
  .map(([full_name, store_name], i) => ({ id: id(100 + i), full_name, store_name, phone: `08120000260${i + 1}` }));
const ADMIN = [['Andi Pratama', 1], ['Nia Kartika', 2]].map(([full_name, n]) => ({ id: id(n), full_name }));
const RIWAYAT = (grup) => [
  { id: id(301), audience: 'by_group', group_id: grup, title: JUDUL, body: ISI, link: LINK, important: false, status: 'sent', scheduled_at: null, sent_at: lalu(2), recipient_count: 9, created_at: lalu(2) },
  { id: id(302), audience: 'all', title: 'Promo akhir tahun', body: 'Diskon untuk semua gamis ready stock.', link: null, important: false, status: 'cancelled', scheduled_at: lalu(20), sent_at: null, recipient_count: 0, created_at: lalu(47) },
  { id: id(303), audience: 'all', title: 'Toko libur 25 Desember', body: 'Pesanan dikirim lagi tanggal 26, ya.', link: null, important: true, status: 'sent', scheduled_at: null, sent_at: lalu(70), recipient_count: 152, created_at: lalu(70) },
];
const TERJADWAL = { id: id(300), audience: 'all', title: 'Rok Laila sudah ready', body: 'Stoknya terbatas, langsung cek ya, Kak.', link: '/product/rok-laila', important: false, status: 'scheduled', scheduled_at: '2026-12-26T06:00:00Z', sent_at: null, recipient_count: 0, created_at: lalu(1) };
const popup = (n, x) => ({ id: id(400 + n), is_active: true, image_url: null, image_link: null, delay_seconds: 0, blocks: [], audience: 'all', group_ids: [], pages: [], frequency: 'once_per_session', starts_at: null, ends_at: null, sort_order: n, created_at: lalu(100 + n), ...x });
const POPUP = [popup(1, { name: 'Info ganti rekening', audience: 'logged_in', pages: ['tagihan'] }), popup(2, { name: 'Ajakan daftar akun', audience: 'guest', pages: ['home'], frequency: 'once_per_day' })];
const teks = (t) => ({ type: 'text', text: t, size: 'large', align: 'center', bold: true, color: '#1f2937' });
const POPUP_NAYRA = (x = {}) => popup(0, { id: id(400), name: 'PO Gamis Nayra', image_url: `https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/tiruan/popups/1798160000000.jpg`, image_link: LINK, pages: ['home'], frequency: 'once_per_day', delay_seconds: 0, ends_at: TUTUP_ISO,
  blocks: [teks('PO Gamis Nayra segera tutup'), { type: 'countdown', target: TUTUP_ISO, label: 'PO tutup dalam', expiredText: 'PO sudah ditutup', align: 'center', color: '#EE4D2D' }, { type: 'button', label: 'Pesan Sekarang', url: LINK, align: 'center', color: '#EE4D2D', textColor: '#ffffff' }], created_at: lalu(0), ...x });
const NOTIF = () => [
  { id: id(501), type: 'admin_broadcast', title: JUDUL, body: ISI, is_read: false, reference_id: null, link: LINK, important: false, created_at: lalu(0.02) },
  { id: id(502), type: 'item_shipped', title: 'Paket kamu sudah dikirim', body: 'Rok Laila 2 pcs dalam perjalanan. Resi sudah bisa dilacak.', is_read: true, reference_id: null, link: null, important: false, created_at: lalu(27) },
  { id: id(503), type: 'invoice_paid', title: 'Pembayaran diterima', body: 'Tagihan kamu sudah lunas. Terima kasih, Kak.', is_read: true, reference_id: null, link: null, important: false, created_at: lalu(50) },
];
const BACA = /^(is_admin|store_subscription_self|admin_pending_counts|admin_action_center_summary|admin_cek_transfer_setelan|group_brand_discount_rules|resolve_store\w*|current_store\w*|get_\w+|storefront_\w+|list_\w+|search_\w+|public_\w+|reseller_registration_options|admin_dashboard_\w+|admin_mitra_stats|admin_guest_checkout_list|admin_mp_\w*status|admin_dana_masuk_list|admin_cek_transfer_kesehatan|admin_get_\w+|admin_list_\w+)$/;

module.exports = async function tiruan(page, awal = {}) {
  const D = { riwayat: [], baca: {}, popup: [...POPUP], notif: [], wa: null, grup: 'dbf62bf0-603b-4795-bc6b-366cc6bd0ba4', tunda: null, kirim: null, ...awal };
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  // Service worker toko mengambil halaman sendiri dan melewati pagar ini, jadi dimatikan di peramban perekam.
  await ctx.addInitScript({ content: "try{navigator.serviceWorker.getRegistrations().then((a)=>a.forEach((x)=>x.unregister()));navigator.serviceWorker.register=()=>new Promise(()=>{})}catch{}" });
  for (const x of ctx.pages()) await x.evaluate(async () => { for (const a of await navigator.serviceWorker.getRegistrations()) await a.unregister(); }).catch(() => {});
  if (!page.__tanpaSW) { page.__tanpaSW = await ctx.newCDPSession(page); await page.__tanpaSW.send('Network.enable'); await page.__tanpaSW.send('Network.setBypassServiceWorker', { bypass: true }); }
  const jawab = (r, isi, status = 200, x = {}) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...x }, contentType: 'application/json', body: r.request().method() === 'HEAD' ? '' : JSON.stringify(isi) });
  /** Gamis Nayra: Coming Soon di toko contoh, di video sudah Open PO dan tutup besok (hanya di peramban perekam). */
  const nayra = (b) => b.replace(/2026-12-26T03:00:00(\+00:00|Z)/g, '2026-12-18T03:00:00$1').replace(/(slug\\*":\\*"gamis-nayra(?:(?!slug).)*?deadline\\*":\\*")2027-01-05/gs, '$12026-12-26')
    .replace(/status(\\*)":(\\*)"COMING SOON(\\*)"/g, (_, s) => `status${s}":${s}"OPEN PO${s}",${s}"price_normal${s}":189000`)
    .replace(/(GMSPW1\\*",\\*"optionIds\\*":\[\],)(\\*)"price_extra/g, (_, a, s) => `${a}${s}"price_normal${s}":189000,${s}"price_extra`);
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, c = u.searchParams;
    try {
      if (m === 'OPTIONS') return r.fallback();
      if (/tiruan(%2F|\/)popups/.test(q.url()) || /popups(%2F|\/)\d{13}\./.test(q.url())) {
        if (m === 'GET') return r.fulfill({ status: 200, contentType: 'image/jpeg', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(GAMBAR) });
        console.log(`  TIRUAN unggah ${p.slice(-40)}`); return jawab(r, { Key: p, Id: id(900) });
      }
      if (/\/storage\/v1\//.test(p) && m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, {}); }
      // (situs asli saja) Rute Playwright mematikan cache peramban: berkas statis disimpan sendiri dan prefetch dibuang, supaya toko tidak dibanjiri permintaan.
      if (q.headers()['next-router-prefetch']) return r.abort();
      if (!LOKAL && m === 'GET' && /\/_next\/(static|image)/.test(p)) {
        const k = path.join(SIMPAN, crypto.createHash('sha1').update(q.url()).digest('hex'));
        if (!fs.existsSync(k)) { const h = await r.fetch(); if (h.status() !== 200) return r.fulfill({ response: h }); fs.writeFileSync(k, await h.body()); fs.writeFileSync(`${k}.json`, JSON.stringify(h.headersArray().filter((x) => /^(content-type|access-control-allow-origin)$/i.test(x.name)).reduce((a, x) => ({ ...a, [x.name]: x.value }), {}))); }
        return r.fulfill({ status: 200, headers: JSON.parse(fs.readFileSync(`${k}.json`)), body: fs.readFileSync(k) });
      }
      if (/wa\.me|api\.whatsapp/.test(u.host)) { console.log('  DIBLOKIR WhatsApp'); return r.abort(); }
      const rest = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
      if (rest) {
        const [, rpc, t] = rest, satu = /pgrst\.object/.test(q.headers().accept || ''), beri = (x) => jawab(r, satu ? x[0] ?? null : x);
        if (rpc) {
          const b = q.postDataJSON?.() || {};
          if (t === 'admin_dispatch_due_broadcasts') return jawab(r, 0);
          if (t === 'admin_broadcast_notification') { console.log('  TIRUAN broadcast', JSON.stringify(b)); D.kirim = b; D.riwayat = [{ ...RIWAYAT(b.p_group_id)[0], title: b.p_title, body: b.p_body, link: b.p_link, sent_at: lalu(0), created_at: lalu(0) }, ...D.riwayat.filter((x) => x.title !== b.p_title)]; return jawab(r, 9); }
          if (t === 'broadcast_read_stats') return jawab(r, b.p_ids.filter((x) => D.baca[x]).map((x) => ({ broadcast_id: x, total: D.baca[x][1], read_count: D.baca[x][0] })));
          if (BACA.test(t)) return r.fallback();
          console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
        }
        if (t === 'popups') {
          if (m === 'POST') { const b = q.postDataJSON(), x = Array.isArray(b) ? b[0] : b; console.log('  TIRUAN simpan popup', x.name, x.is_active, JSON.stringify(x).length); const salin = /salinan/.test(x.name); D.popup = salin ? [...D.popup.slice(0, 1), popup(9, { ...x, id: id(490) }), ...D.popup.slice(1)] : [popup(0, { ...x, id: id(400), created_at: lalu(0) }), ...D.popup]; return jawab(r, null, 201); }
          if (m !== 'GET') { const b = q.postDataJSON?.(), k = c.get('id')?.slice(3); console.log(`  TIRUAN ${m} popup`, JSON.stringify(b)); if (m === 'PATCH') D.popup = D.popup.map((x) => (x.id === k ? { ...x, ...b } : x)); return jawab(r, []); }
          if (c.has('id')) return beri(D.popup.filter((x) => `eq.${x.id}` === c.get('id')));
          return jawab(r, D.popup.filter((x) => !c.has('is_active') || x.is_active).map((x) => (D.tunda == null || !c.has('is_active') ? x : { ...x, delay_seconds: D.tunda })));
        }
        if (t === 'notification_broadcasts' && m === 'GET') return jawab(r, D.riwayat.map((x) => ({ admin_id: null, level: null, customer_ids: null, group_id: null, ...x })));
        if (t === 'notifications') { if (m === 'PATCH') { D.notif = D.notif.map((x) => ({ ...x, is_read: true })); return jawab(r, []); } if (m === 'GET' && c.has('customer_id')) return beri(c.get('is_read') === 'eq.false' ? D.notif.filter((x) => !x.is_read) : D.notif); }
        if (m !== 'GET' && m !== 'HEAD') {
          const b = q.postDataJSON?.(); if (t === 'site_settings') { D.wa = (Array.isArray(b) ? b : [b]).find((x) => x.key === 'wa_message_templates')?.value ?? D.wa; console.log('  TIRUAN simpan template'); return jawab(r, [], 201); }
          console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []);
        }
        if (t === 'site_settings' && c.get('key') === 'eq.wa_message_templates') return D.wa ? beri([{ value: D.wa }]) : jawab(r, satu ? null : []);
        if (t === 'profiles' && c.get('role') === 'eq.admin' && /\/admin\/broadcast/.test(page.url())) return jawab(r, ADMIN);
        if (t === 'products' && /^name,\s*slug,\s*brand$/.test(c.get('select') || '')) { const k = (c.get('name') || '').replace(/^ilike\.%|%$/g, '').toLowerCase(); return jawab(r, [['Gamis Nayra', 'gamis-nayra', null], ['Rok Laila', 'rok-laila', 'Naura Daily'], ['Tunik Alnaira', 'tunik-alnaira', 'Naura Daily']].filter((x) => x[0].toLowerCase().includes(k)).map(([name, slug, brand]) => ({ name, slug, brand }))); }
        if (t === 'product_variants' && /^\/product\/gamis-nayra/.test(new URL(page.url()).pathname)) { const h = await r.fetch(); return r.fulfill({ response: h, body: (await h.text()).replace(/"price_normal":null/g, '"price_normal":189000') }); }
        if (t === 'customers' && c.has('auth_user_id') && /^eq\./.test(c.get('auth_user_id'))) { // Bu Rina = sesi mitra contoh (Ratna)
          const h = await r.fetch(), b = await h.json(), ubah = (x) => x && ({ ...x, full_name: 'Rina Amelia', store_name: 'Rina Hijab', phone: '081200002605', customer_level: 'Agen', ...(D.grup ? { group_id: D.grup, reseller_groups: { id: D.grup, slot: 2, name: 'Agen', discount_persen: 0, is_active: true } } : {}) });
          return r.fulfill({ response: h, json: Array.isArray(b) ? b.map(ubah) : ubah(b) });
        }
        if (t === 'customers' && /\/admin\/broadcast/.test(page.url())) {
          if (m === 'HEAD') { const n = c.has('group_id') ? 9 : c.has('assigned_admin_id') ? 24 : 152; return jawab(r, null, 200, { 'content-range': `0-${n - 1}/${n}` }); }
          return jawab(r, ORANG);
        }
        return r.fallback();
      }
      if (/\/functions\/v1\//.test(p)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, {}); }
      if (u.host === 'contoh.kelolify.com') {
        if (!['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); }
        if (/^\/(product\/.*)?$/.test(p) && (q.isNavigationRequest() || c.has('_rsc') || q.headers().rsc)) { const h = await r.fetch(LOKAL ? { url: `http://127.0.0.1:3000${p}${u.search}`, headers: { ...(await q.allHeaders()), host: u.host } } : {}); return r.fulfill({ response: h, body: nayra(await h.text()) }); }
      }
      return r.fallback();
    } catch (e) { if (!/closed|disposed|already handled/i.test(e.message)) console.log('  AWAS rute', p, e.message.slice(0, 120)); return r.abort().catch(() => {}); }
  });
  return D;
};
Object.assign(module.exports, { id, JUDUL, ISI, LINK, TUTUP, GAMBAR, RIWAYAT, TERJADWAL, POPUP, POPUP_NAYRA, NOTIF });
