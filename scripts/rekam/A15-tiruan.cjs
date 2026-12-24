/**
 * Data tiruan A15 (dipasang di peramban perekam, bukan di toko): daftar admin, mitra, dan log fiktif. Akun admin toko contoh tidak boleh
 * berubah (skill uji-skenario §2), jadi semua tulisan dijawab di sini dan tidak pernah sampai ke server.
 */
const UMUM = ['pesanan.kelola', 'pesanan.kirim', 'pesanan.packing', 'pesanan.cetak', 'stok.lihat', 'stok.kelola', 'stok.pembelian', 'stok.retur', 'produk.kelola', 'produk.master', 'produk.promo', 'produk.voucher', 'produk.bundel', 'produk.hadiah', 'pelanggan.kelola', 'pelanggan.level', 'pelanggan.broadcast', 'pelanggan.kritik-saran', 'kasir.akses', 'kasir.void', 'keuangan.laporan'];
const BIAYA = ['pesanan.kelola', 'pesanan.kirim', 'pesanan.packing', 'pesanan.cetak', 'tagihan.kelola', 'tagihan.konfirmasi', 'tagihan.tandai-lunas', 'saldo.topup', 'saldo.kelola', 'saldo.merek', 'saldo.poin', 'kasir.akses', 'kasir.void', 'keuangan.laporan', 'keuangan.biaya-produksi', 'keuangan.biaya-operasional'];
const id = (n) => `15a15a15-0000-4000-8000-${String(n).padStart(12, '0')}`;
const ANDI = id(1), NIA = id(2), RANI = id(3);
// [nama, toko, level, admin, order aktif]
const MITRA = [['Bunga Lestari', 'Bunga Hijab', 'Agen', ANDI, 4], ['Dewi Anggraini', 'Dewi Collection', 'Reseller', ANDI, 3], ['Fitri Handayani', 'Fitri Fashion', 'Reseller', ANDI, 2], ['Maya Safitri', 'Maya Busana', 'Agen', ANDI, 5],
  ['Siska Permata', 'Siska Store', 'Reseller', NIA, 1], ['Putri Maharani', 'Putri Gamis', 'Reseller', NIA, 2], ['Lina Kartika', 'Lina Moslem', 'Reseller', null, 1], ['Tia Rahma', 'Tia Hijab', 'Agen', null, 0]];

module.exports = async function tiruan(page, awal = {}) {
  const D = { saya: null, rani: false, izinRani: UMUM, izinSaya: null, wajibGanti: false, mitra: MITRA.map((m, i) => ({ id: id(100 + i), full_name: m[0], store_name: m[1], phone: `08120000${String(1500 + i)}`, customer_level: m[2], status: 'active', group_id: null, reseller_groups: null, assigned_admin_id: m[3], aktif: m[4] })), ...awal };
  const admin = () => [
    { id: ANDI, full_name: 'Andi Pratama', phone: '081200001501', is_super_admin: false, admin_role: 'admin_umum', admin_permissions: UMUM, email: 'andi@tokocontoh.id' },
    { id: NIA, full_name: 'Nia Kartika', phone: '081200001502', is_super_admin: false, admin_role: 'admin_biaya', admin_permissions: BIAYA, email: 'nia@tokocontoh.id' },
    ...(D.rani ? [{ id: RANI, full_name: 'Rani Amelia', phone: '081200001503', is_super_admin: false, admin_role: 'admin_umum', admin_permissions: D.izinRani, email: 'wa-081200001503@tokocontoh.id', isDummyEmail: true }] : []),
    { id: D.saya, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin', admin_permissions: [], email: 'sari@tokocontoh.id' },
  ];
  const waktu = (jam) => new Date(Date.now() - jam * 3600e3).toISOString();
  const log = () => [
    [1, ANDI, 'Andi Pratama', 'invoice_marked_paid', 'sensitive', 'invoice', '#30641', { amount: 350000, customer_name: 'Dewi Anggraini' }],
    [2, NIA, 'Nia Kartika', 'balance_adjusted_in', 'sensitive', 'customer', 'Maya Safitri', { amount: 200000 }],
    [4, ANDI, 'Andi Pratama', 'customer_level_changed', 'info', 'customer', 'Bunga Lestari', { dari: 'Reseller', ke: 'Agen' }],
    [21, D.saya, 'Sari Wijaya', 'admin_added', 'sensitive', 'admin', 'Rani Amelia', {}],
    [26, NIA, 'Nia Kartika', 'invoice_unmarked_paid', 'sensitive', 'invoice', '#30622', { customer_name: 'Siska Permata' }],
    [30, ANDI, 'Andi Pratama', 'customer_account_created', 'info', 'customer', 'Tia Rahma', {}],
    [49, D.saya, 'Sari Wijaya', 'admin_permissions_changed', 'sensitive', 'admin', 'Andi Pratama', {}],
  ].map(([j, a, n, action, severity, tt, tl, meta], i) => ({ id: id(500 + i), created_at: waktu(j), action, severity, admin_id: a, admin_name: n, admin_deleted: false, target_type: tt, target_id: null, target_label: tl, customer_id: null, meta }));
  const ctx = page.context();
  await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  D.grup = new Promise((ok) => { D.isiGrup = ok; setTimeout(() => ok([]), 12000); }); // grup asli toko contoh, dibaca dari jawaban halaman
  const PELANGGAN = () => /\/admin\/customers/.test(page.url());
  const ringkas = async () => { const g = D.grupKini ?? await D.grup; return D.mitra.map((c, i) => { const x = g.find((y) => y.name === c.customer_level); return { customer_id: c.id, full_name: c.full_name, store_name: c.store_name, phone: c.phone, email: null, status: 'active', customer_level: x ? 'Reseller' : 'Umum', group_id: x?.id ?? null, group_name: x?.name ?? null, assigned_admin_id: c.assigned_admin_id, assigned_admin_name: admin().find((a) => a.id === c.assigned_admin_id)?.full_name ?? null, created_at: waktu(24 * (9 + 3 * ((i + 2) % 8))), total_order: 6 + i * 2, total_belanja: 2150000 + i * 485000, last_order_at: waktu(20 + i * 9) }; }).sort((a, b) => b.created_at.localeCompare(a.created_at)); };
  const jawab = (r, isi, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range' }, contentType: 'application/json', body: JSON.stringify(isi) });
  await ctx.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), p = u.pathname;
    if (m === 'OPTIONS') return r.fallback();
    if (p === '/api/admin/manage') {
      if (m === 'GET') return jawab(r, admin().map((a) => ({ id: a.id, name: a.full_name, email: a.email, isSelf: a.id === D.saya, isDummyEmail: !!a.isDummyEmail })));
      console.log(`  TIRUAN ${m} ${p}`); if (m === 'POST') D.rani = true;
      return jawab(r, { ok: true, sessionsEnded: 1 });
    }
    // Halaman Pelanggan membawa 20 baris pertama dari server: isi muatan RSC-nya diganti mitra fiktif (buka lewat menu, bukan goto).
    if (p === '/admin/customers' && m === 'GET' && (u.searchParams.has('_rsc') || q.headers().rsc)) {
      const h = await r.fetch(); let b = await h.text();
      const potong = (k) => { const a = b.indexOf(`"${k}":`); if (a < 0) return null; const i = a + k.length + 3; let d = 0, kutip = false, j = i; for (; j < b.length; j++) { const c = b[j]; if (kutip) { if (c === '\\') j++; else if (c === '"') kutip = false; } else if (c === '"') kutip = true; else if (c === '[' || c === '{') d++; else if ((c === ']' || c === '}') && --d === 0) break; } return [i, j + 1]; };
      const g = potong('initialGroups'); if (!g) return r.fulfill({ response: h, body: b });
      const grup = JSON.parse(b.slice(...g)); D.grupKini = grup; const isi = await ringkas();
      const c = potong('initialCustomers'); b = b.slice(0, c[0]) + JSON.stringify(isi) + b.slice(c[1]);
      const n = potong('initialCounts'), hit = JSON.parse(b.slice(...n));
      for (const k of Object.keys(hit)) { const x = grup.find((y) => k.includes(y.id)); hit[k] = k === 'all' ? isi.length : x ? isi.filter((y) => y.group_id === x.id).length : 0; }
      b = b.slice(0, n[0]) + JSON.stringify(hit) + b.slice(n[1]); console.log('  TIRUAN daftar pelanggan');
      return r.fulfill({ response: h, body: b });
    }
    if (p === '/api/admin/customers/bulk' && m === 'POST') {
      const b = q.postDataJSON(); console.log(`  TIRUAN aksi masal ${b.action} ${b.ids.length}`); if (b.action === 'handler') D.mitra.forEach((c) => { if (b.ids.includes(c.id)) c.assigned_admin_id = b.params.adminId; });
      return jawab(r, { results: b.ids.map((x) => ({ id: x, ok: true })), successCount: b.ids.length, failedCount: 0 });
    }
    if (/\/auth\/v1\/user$/.test(p) && m === 'GET') {
      const h = await r.fetch(), b = await h.json(); D.saya = b.id ?? D.saya;
      if (D.wajibGanti) b.app_metadata = { ...b.app_metadata, must_change_password: true };
      return r.fulfill({ response: h, json: b });
    }
    const rest = p.match(/\/rest\/v1\/(rpc\/)?([\w]+)$/);
    if (rest) {
      const [, rpc, t] = rest, cari = u.searchParams;
      if (rpc && t === 'admin_activity_feed') { const s = q.postDataJSON() || {}; const a = Object.entries(s).find(([k]) => /admin/.test(k))?.[1]; return jawab(r, log().filter((x) => !a || x.admin_id === a)); }
      if (rpc && t === 'admin_set_role_permissions') { console.log('  TIRUAN simpan izin'); D.izinRani = q.postDataJSON().p_permissions; return jawab(r, null); }
      if (rpc && t === 'admin_assign_handler') { const s = q.postDataJSON(); console.log('  TIRUAN assign'); D.mitra.find((x) => x.id === s.target_customer_id).assigned_admin_id = s.target_admin_id; return jawab(r, null); }
      if (rpc && /^(log_|admin_(set|save|update|delete|create)|set_|save_|update_|delete_|create_|mark_)/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      if (!rpc && m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
      if (t === 'profiles' && cari.get('role') === 'eq.admin') return jawab(r, admin().sort((a, b) => a.full_name.localeCompare(b.full_name)).map(({ email, isDummyEmail, ...x }) => x));
      if (t === 'profiles' && /admin_permissions/.test(cari.get('select') || '') && /^eq\./.test(cari.get('id') || '')) {
        const h = await r.fetch(), b = await h.json(), a = Array.isArray(b) ? b[0] : b; if (!a?.id) return r.fulfill({ response: h, json: b });
        D.saya = a.id; const z = { ...a, full_name: 'Sari Wijaya', phone: '081200001500', is_super_admin: true, admin_role: 'super_admin', ...(D.izinSaya ? { full_name: 'Rani Amelia', is_super_admin: false, admin_role: 'admin_umum', admin_permissions: D.izinSaya } : {}) };
        return r.fulfill({ response: h, json: Array.isArray(b) ? [z] : z });
      }
      if (!rpc && t === 'reseller_groups' && m === 'GET') { const h = await r.fetch(), b = await h.json(); if (Array.isArray(b) && b[0]?.name) D.isiGrup(b); return r.fulfill({ response: h, json: b }); }
      if (t === 'customer_summary' && PELANGGAN()) {
        const f = (k) => cari.get(k), kata = (f('or') || '').match(/full_name\.ilike\.["%*]*([^%*",]+)/)?.[1]?.toLowerCase();
        const isi = (await ringkas()).filter((c) => (!f('customer_id') || f('customer_id') === `eq.${c.customer_id}`) && (!f('status') || f('status') === 'eq.active') && (!f('group_id') || f('group_id') === (c.group_id ? `eq.${c.group_id}` : 'is.null')) && (!kata || `${c.full_name} ${c.store_name}`.toLowerCase().includes(kata)));
        return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': q.headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-expose-headers': 'content-range', 'content-range': `0-${Math.max(0, isi.length - 1)}/${isi.length}` }, contentType: 'application/json', body: m === 'HEAD' ? '' : JSON.stringify(/pgrst\.object/.test(q.headers().accept || '') ? isi[0] : isi) });
      }
      if (t === 'customers' && PELANGGAN() && /15a15a15/.test(cari.get('id') || '')) return jawab(r, cari.has('auth_user_id') ? [] : D.mitra.filter((c) => cari.get('id').includes(c.id)).map((c) => ({ id: c.id, auth_user_id: c.id, handler_source: null })));
      if (t === 'orders' && PELANGGAN() && /15a15a15/.test(u.search)) return jawab(r, []);
      if (t === 'customers' && cari.has('assigned_admin_id') && (PELANGGAN() || /\/admin\/settings\/admin-management/.test(page.url()))) {
        const f = cari.get('assigned_admin_id'), nama = (a) => admin().find((x) => x.id === a)?.full_name;
        return jawab(r, D.mitra.filter((c) => (f === 'is.null' ? !c.assigned_admin_id : f === 'not.is.null' ? c.assigned_admin_id : f === `eq.${c.assigned_admin_id}`)).sort((a, b) => a.full_name.localeCompare(b.full_name)).map(({ aktif, ...c }) => ({ ...c, profiles: { full_name: nama(c.assigned_admin_id) } })));
      }
      if (t === 'orders' && /15a15a15/.test(cari.get('customer_id') || '')) {
        const f = cari.get('customer_id');
        return jawab(r, D.mitra.filter((c) => f.includes(c.id)).flatMap((c, i) => Array.from({ length: c.aktif }, (_, j) => ({ id: id(900 + i * 20 + j), customer_id: c.id, status: 'Diproses', created_at: waktu(30 + j) }))));
      }
    } else if (u.host === 'contoh.kelolify.com' && !['GET', 'HEAD'].includes(m)) { console.log(`  DIBLOKIR ${m} ${p}`); return jawab(r, { ok: true }); }
    return r.fallback();
  });
  return D;
};
Object.assign(module.exports, { UMUM, BIAYA, ANDI, NIA, RANI });
