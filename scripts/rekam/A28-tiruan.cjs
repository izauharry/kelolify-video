/**
 * Data tiruan A28 (Link Bio, Posting Otomatis, Pixel Iklan), dipasang di peramban perekam. Semua tulisan dijawab di sini, jadi setelan toko
 * contoh tidak berubah dan tidak pernah ada kode akses atau postingan sungguhan. Layarnya dari salinan aplikasi di mesin perekam (A28-salinan/).
 * awal: { sosial, bio: 0|'profil'|'tema'|'blok'|'jadwal'|'tayang', ig: 'belum'|'siap', autopost, fb, th: 'belum'|'siap', pos: 'belum'|'menunggu'|'tayang'|'gagal', pixel }
 */
const fs = require('fs'), path = require('path');
const id = (n) => `28a28a28-0000-4000-8000-${String(n).padStart(12, '0')}`;
const TOKO = '1f358d82-cfed-4bc1-9678-f765db20270e', WA = '081200001111', AKUN = 'tokocontoh.id', TAUTAN = 'https://instagram.com/tokocontoh.id';
const KREM = { textTone: 'dark', backgroundKind: 'solid', backgroundColor: '#faf6ef', backgroundColorTo: '#efe6d8', backgroundImageUrl: '', buttonColor: '#7c5f3d', buttonStyle: 'outline', buttonRadius: 'square', fontKey: 'serif' };
const POLOS = { fontKey: 'sans', textTone: 'dark', buttonColor: '', buttonStyle: 'solid', buttonRadius: 'rounded', backgroundKind: 'solid', backgroundColor: '#ffffff', backgroundColorTo: '#ffffff', backgroundImageUrl: '' };
const BANNER = 'https://vybsrousbwmvfwmdmuwg.supabase.co/storage/v1/object/public/product-media/a28/promo.jpg';
const blok = (n, kind, config, o = {}) => ({ id: id(n), kind, sort_order: n, is_visible: true, starts_at: null, ends_at: null, config, ...o });
const TAGLINE = 'Grosir gamis dan hijab, kirim ke seluruh Indonesia';
const BLOK = () => [blok(1, 'link', { label: 'Lihat Semua Produk', url: '/cari', icon: 'shopping-bag' }), blok(2, 'whatsapp', { label: 'Chat WhatsApp', phone: WA, message: 'Halo Kak, saya mau tanya grosir' }), blok(3, 'catalog', { label: 'Produk Terbaru', source: 'all', scope: 'all', limit: 6 }),
  blok(4, 'social', {}), blok(5, 'banner', { imageUrl: BANNER, url: '/', label: '' }), blok(6, 'text', { text: 'Minimal pembelian 3 pcs' })];
const JADWAL = { starts_at: '2026-12-27T17:00:00Z', ends_at: '2026-12-31T16:59:00Z' };
const sosial = (hanya) => JSON.stringify([{ key: 'instagram', url: TAUTAN, isActive: true }, { key: 'whatsapp', url: 'https://wa.me/6281200001111', isActive: true }, { key: 'tiktok', url: 'https://tiktok.com/@tokocontoh.id', isActive: true }].filter((x) => !hanya || x.key === hanya));

const hariWib = (mundur) => new Date(Date.now() + 7 * 36e5 - mundur * 864e5).toISOString().slice(0, 10);
function statistik(a, b) {
  const n = Math.round((Date.parse(b) - Date.parse(a)) / 864e5) + 1, seri = [];
  for (let i = 0; i < n; i++) { const u = n - 1 - i, v = Math.max(4, Math.round(38 - u * .28 + 9 * Math.sin(u * 1.7) + 6 * Math.cos(u * .6))); seri.push({ day: hariWib(u), visitors: v, clicks: Math.round(v * 1.4) }); }
  const j = (k) => seri.reduce((s, x) => s + x[k], 0), P = j('visitors'), K = j('clicks'), bagi = (r, t) => Math.round(t * r);
  return { start: a, end: b, summary: { today: seri.at(-1).visitors, last7: 0, last30: 0, range: P, rangePrev: Math.round(P * .82), rangeDays: n, total: P, totalClicks: K, totalClickers: bagi(.62, P) }, series: seri,
    blocks: [['whatsapp', 'Chat WhatsApp', .41], ['catalog', 'Produk Terbaru', .3], ['link', 'Lihat Semua Produk', .21], ['social', null, .08]].map(([kind, label, r], i) => ({ blockId: id(i + 1), kind, label, exists: true, clicks: bagi(r, K), clickers: bagi(r * .7, K) })),
    products: [['Gamis Zahra', .13], ['Khimar Salma', .09], ['Tunik Alesha', .05]].map(([ref, r]) => ({ ref, clicks: bagi(r, K), clickers: bagi(r * .8, K) })),
    referrers: [['instagram.com', .58], ['tiktok.com', .24], ['', .18]].map(([host, r]) => ({ host, visitors: bagi(r, P) })), sources: [['instagram', .5], ['whatsapp', .2], ['', .3]].map(([source, r]) => ({ source, visitors: bagi(r, P) })) };
}

module.exports = async function tiruan(page, awal = {}) {
  const D = { sosial: true, bio: 0, ig: 'belum', autopost: false, fb: false, th: 'belum', thAuto: false, topik: null, pos: 'belum', posFb: 'belum', pixel: false, ...awal };
  const tingkat = ['profil', 'tema', 'blok', 'jadwal', 'tayang'].indexOf(D.bio);
  const B = { profile: { displayName: '', tagline: tingkat >= 0 ? TAGLINE : '', logoUrl: '', avatarShape: tingkat >= 1 ? 'rounded' : 'circle' }, theme: tingkat >= 1 ? KREM : POLOS, blocks: tingkat >= 2 ? BLOK() : [], published_at: tingkat >= 4 ? new Date(Date.now() - 36e5).toISOString() : null };
  if (tingkat >= 3) { const b = B.blocks, i = b.findIndex((x) => x.kind === 'whatsapp'); b.unshift(b.splice(i, 1)[0]); Object.assign(b.find((x) => x.kind === 'banner'), JADWAL); b.find((x) => x.kind === 'text').is_visible = false; }
  D.B = B; const S = {
    whatsapp_number: WA, store_social_links: D.sosial ? sosial(D.sosial === true ? '' : D.sosial) : '', store_marketplace_links: '', store_name: 'Toko Contoh',
    ...(D.pixel ? { pixel_meta_id: '123456789012345' } : {}) };
  D.S = S; let n = 100;
  const pos = (kind) => { const s = kind === 'fb' ? D.posFb : D.pos; return { post_id: s === 'belum' ? null : id(kind === 'fb' ? 51 : 50), kind: 'manual', status: s === 'belum' ? null : s, error_code: s === 'gagal' ? 'IG_FOTO_GAGAL_DISIAPKAN' : null, error_message: null, permalink: s === 'tayang' ? 'https://instagram.com/tokocontoh.id' : null, published_at: s === 'tayang' ? new Date().toISOString() : null, updated_at: new Date().toISOString(), pernah_tayang: s === 'tayang', koneksi_siap: D.ig === 'siap' }; };
  const siap = (o) => new Date(Date.now() + o * 864e5).toISOString();
  const RPC = {
    save_link_bio_draft: (b) => { B.profile = b.p_profile; B.theme = b.p_theme; B.blocks = b.p_blocks.map((x, i) => ({ id: x.id || id(++n), kind: x.kind, sort_order: i, is_visible: x.isVisible, starts_at: x.startsAt, ends_at: x.endsAt, config: x.config })); return null; },
    publish_link_bio: () => (B.published_at = new Date().toISOString()), revert_link_bio_draft: () => null, link_bio_stats: (b) => statistik(b.p_start, b.p_end),
    ig_fitur_aktif: () => true, ig_connect_context: () => ({ store_id: TOKO }),
    ig_connection_status: () => (D.ig === 'siap' ? { tersambung: true, username: AKUN, status: 'tersambung', autopost_enabled: D.autopost } : { tersambung: false }),
    fb_connection_status: () => ({ tersambung_ig: D.ig === 'siap', page_id_ada: D.ig === 'siap', page_name: D.ig === 'siap' ? 'Toko Contoh' : null, akses: D.ig === 'siap' ? 'siap' : 'belum_dicek', autopost_enabled: D.fb, siap: D.ig === 'siap' }),
    th_connection_status: () => (D.th === 'siap' ? { tersambung: true, siap: true, username: AKUN, status: 'tersambung', problem: null, token_expires_at: siap(58), data_access_expires_at: siap(88), token_refreshed_at: null, perpanjangan: {}, topic_tag: D.topik, autopost_enabled: D.thAuto, ig_username: AKUN } : { tersambung: false, siap: false, ig_username: D.ig === 'siap' ? AKUN : null }),
    ig_set_autopost: (b) => { D.autopost = b.p_enabled; return null; }, fb_set_autopost: (b) => { D.fb = b.p_enabled; return null; }, th_set_autopost: (b) => { D.thAuto = b.p_enabled; return null; }, th_set_topic: (b) => { D.topik = b.p_topic; return null; },
    ig_status_for_products: (b) => b.p_ids.map((i) => ({ product_id: i, ...pos('ig') })), fb_status_for_products: (b) => b.p_ids.map((i) => ({ product_id: i, ...pos('fb') })), th_status_for_products: (b) => b.p_ids.map((i) => ({ product_id: i, post_id: null, status: null, koneksi_siap: false })),
    autopost_photo_prep_claim: () => [],
  };
  // Pagar: jawaban kelolify.com yang bukan dari salinan lokal (tanda x-salinan) berarti situs asli terbuka; perekaman langsung berhenti.
  if (!page.__pagar) { page.__pagar = true; page.on('response', (r) => { if (/kelolify\.com$/.test(new URL(r.url()).host) && !r.headers()['x-salinan'] && !r.headers()['x-tiruan']) { console.log(`BERHENTI: situs asli terbuka ${r.url()}`); process.exit(1); } }); }
  const ctx = page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  const jawab = (r, isi, { status = 200, jenis = 'application/json' } = {}) => r.fulfill({ status, contentType: jenis, headers: { 'x-tiruan': '1', 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range, x-tiruan' }, body: Buffer.isBuffer(isi) || jenis !== 'application/json' ? isi : JSON.stringify(isi) });
  const daftar = (r, x) => jawab(r, /pgrst\.object/.test(r.request().headers().accept || '') ? x[0] ?? null : x);
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, f = (k) => u.searchParams.get(k) || '';
    if (m === 'OPTIONS') return r.fallback();
    if (p.startsWith('/__a28/')) return jawab(r, fs.readFileSync(path.join(__dirname, 'aset/A28', path.basename(p)), 'utf8'), { jenis: 'text/html; charset=utf-8' });
    if (/product-media\/a28\/|\/link-bio\/\d+\./.test(decodeURIComponent(u.href)) && m === 'GET') return jawab(r, fs.readFileSync(path.join(__dirname, 'aset/A28/promo.jpg')), { jenis: 'image/jpeg' });
    if (/\/functions\/v1\//.test(p)) {
      const b = q.postDataJSON() || {}; console.log(`  TIRUAN fungsi ${p.split('/').at(-1)}`);
      if (b.mode === 'threads') { D.th = 'siap'; return jawab(r, { ok: true, threads: { username: AKUN } }); }
      if (!b.ig_user_id) return jawab(r, { ok: false, code: 'IG_PILIH_AKUN', akun: [{ ig_user_id: '1', username: AKUN }, { ig_user_id: '2', username: 'tokocontoh.anak' }] });
      D.ig = 'siap'; return jawab(r, { ok: true, username: AKUN });
    }
    if (/\/storage\/v1\//.test(p)) { if (m === 'GET') return r.fallback(); const k = p.replace(/^.*\/object\//, ''); console.log(`  TIRUAN unggah ${k}`); return jawab(r, { Id: id(99), Key: k }); }
    if (/\/api\/admin\/pixel\/test-event/.test(p)) return jawab(r, { meta: { attempted: true, ok: true, message: 'Event uji diterima. Cek tab Test Events di Events Manager.' }, tiktok: { attempted: false, ok: false, message: 'Dilewati, Access Token belum diisi.' } });
    const rest = p.match(/\/rest\/v1\/(rpc\/)?(\w+)$/);
    if (!rest) { if (/kelolify\.com$/.test(u.host) && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); } return r.fallback(); }
    const [, rpc, t] = rest;
    if (rpc) {
      if (RPC[t]) return jawab(r, RPC[t](q.postDataJSON() || {}));
      if (/^(is_|has_|current_|get_|resolve_|my_)|(list|count|counts|summary|badges?|status|feed|_self|options)$/.test(t) && !/^(set_|save_|update_|delete_|create_|mark_|log_)|simpan|hapus/.test(t)) return r.fallback();
      console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null);
    }
    if (m !== 'GET' && m !== 'HEAD') { if (t === 'site_settings') for (const x of [].concat(q.postDataJSON())) S[x.key] = x.value; console.log(`  TIRUAN ${m} ${t}`); return jawab(r, []); }
    if (t === 'store_link_bio') return daftar(r, [{ profile: B.profile, theme: B.theme, published_at: B.published_at }]);
    if (t === 'store_link_bio_blocks') return daftar(r, B.blocks);
    if (t === 'secure_settings') return daftar(r, []);
    if (t === 'home_rails') return daftar(r, []);
    if (t === 'profiles' && /phone/.test(f('select')) && f('role') === 'eq.admin') return daftar(r, [{ full_name: 'Sari Wijaya', phone: '081200001500' }, { full_name: 'Nia Kartika', phone: '081200001600' }]);
    if (t === 'profiles' && /admin_permissions/.test(f('select')) && /^eq\./.test(f('id'))) { const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return jawab(r, b); const z = { ...a, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin' }; return jawab(r, Array.isArray(b) ? [z] : z); }
    if (t === 'site_settings') {
      const h = await r.fetch(), b = await h.json(); if (!Array.isArray(b)) return b?.key && b.key in S ? jawab(r, { ...b, value: S[b.key] }) : f('key') === 'eq.whatsapp_number' ? jawab(r, { value: WA }) : jawab(r, b);
      const satu = /^eq\./.test(f('key')) && f('key').slice(3); if (satu && satu in S) return jawab(r, [{ key: satu, value: S[satu] }]);
      const k = f('key'), isi = b.filter((x) => !(x.key in S)); for (const [key, value] of Object.entries(S)) if (!k || k.includes(key)) isi.push({ key, value }); return jawab(r, isi);
    }
    if (t === 'products') { const h = await r.fetch(), b = await h.json().catch(() => null); return jawab(r, Array.isArray(b) ? b.filter((x) => !x.name || /^(Gamis|Khimar|Tunik|Hijab|Kerudung|Rok|Pashmina) (Zahra|Zahira|Nadira|Salma|Alesha|Paris|Kirana|Kaira|Hanum|Laila|Sabrina)$/.test(x.name)) : b); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { AKUN, WA, TAGLINE, BANNER, KREM, BLOK, sosial, TOKO });
