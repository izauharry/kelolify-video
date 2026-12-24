/* A14, dijalankan di halaman (addInitScript). (1) PAGAR: hanya bacaan yang terdaftar yang sampai ke server; semua tulisan (Simpan, Tambah Grup, Hapus Grup,
   Terapkan Aturan Sekarang) dijawab tiruan, jadi toko contoh tidak berubah. (2) Keadaan contoh (grup, merek, handler) disimpan di localStorage 'a14' dan
   ditumpangkan ke jawaban bacaan. (3) Nama, nomor, dan admin yang tampil hanya data fiktif video ini. Hanya di browser perekam. */
(() => {
  if (window.__pagar) return; window.__pagar = 'A14'; window.__dicegat = [];
  const asli = window.fetch.bind(window);
  const BACA = /\/rpc\/(is_admin|store_subscription_self|admin_pending_counts|admin_action_center_summary|admin_cek_transfer_setelan|group_brand_discount_rules|admin_group_handler_rules|resolve_store\w*|current_store\w*|get_\w+|admin_get_\w+|admin_list_\w+|admin_customer_list\w*|admin_customers_\w+)(\?|$)/;
  const S = () => { try { return JSON.parse(localStorage.getItem('a14') || '{}'); } catch { return {}; } };
  const simpan = (f) => { const s = S(); f(s); localStorage.setItem('a14', JSON.stringify(s)); };
  const J = (x, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json' } });
  const NAURA = 'naura', MEREK = [['a14-1', 'Kirana'], [NAURA, 'Naura Daily'], ['a14-3', 'Rania'], ['a14-4', 'Salwa']];
  const PRODUK = [['p1', 'Gamis Nadira', 195000, 120000], ['p2', 'Rok Laila', 120000, 95000], ['p3', 'Tunik Alesha', 150000, 100000]];
  const ORANG = [['pending', 'Laila Rahma', '081200002201', 'Agen', 2, 500000, '2026-12-24T02:15:00Z'], ['approved', 'Siti Maryam', '081200002202', 'Agen', 2, 500000, '2026-12-23T08:40:00Z'],
    ['rejected', 'Ahmad Fauzi', '081200002203', 'Agen', 2, 500000, '2026-12-22T04:05:00Z'], ['approved', 'Nur Aini', '081200002204', 'Reseller', 1, 0, '2026-12-21T12:30:00Z']];
  const kosong = (slot) => ({ id: `a14-grup-${slot}`, slot, name: '', discount_persen: 0, is_active: false, auto_promote: false, promote_match: 'all', min_spending: 0, min_orders: 0, promote_window: 'all_time', promote_window_days: 30, registration_enabled: false, registration_min_topup: 0, demote_enabled: false, demote_after_months: 6 });
  const badan = async (a, o) => { const t = o.body ?? (a instanceof Request ? await a.clone().text() : ''); try { return JSON.parse(t || '{}'); } catch { return {}; } };
  /** Admin yang tampil hanya Dewi, Siska, dan Rani (nama samaran akun perekam). */
  const ADM = (d, k) => d.filter((x) => /^(Dewi|Siska|admin)$/.test(x[k])).map((x) => (x[k] === 'admin' ? { ...x, [k]: 'Rani' } : x));
  window.fetch = async (a, o = {}) => {
    const u = decodeURIComponent(String(a?.url ?? a)), m = (o.method ?? a?.method ?? 'GET').toUpperCase(), rpc = /\/rpc\/(\w+)/.exec(u)?.[1];
    if (rpc === 'group_brand_discount_rules') return J(S().merek ?? []);
    if (rpc === 'admin_group_handler_rules') {
      const d = await (await asli(a, o)).json(), s = S();
      const G = [...d, ...(s.tambah ?? []).map((g) => ({ group_id: g.id, slot: g.slot, name: g.name, is_active: g.is_active, customer_count: 0, admin_id: null, admin_name: null, admin_valid: false }))];
      return J(G.map((r) => { const p = s.grup?.[r.group_id] ?? {}, h = s.aturan?.[r.group_id]; return { ...r, name: p.name ?? r.name, is_active: p.is_active ?? r.is_active, admin_id: h ?? null, admin_name: h ? 'x' : null, admin_valid: !!h }; }));
    }
    if (m === 'GET' && /\/rest\/v1\/reseller_groups\?/.test(u)) {
      const r = await asli(a, o), d = await r.json(), s = S(); if (!Array.isArray(d) && !s.tambah) return J(d);
      const satu = /id=eq\.(a14-grup-\d+)/.exec(u)?.[1]; if (satu) { const g = (s.tambah ?? []).find((x) => x.id === satu); return /vnd\.pgrst\.object/.test(JSON.stringify([...new Headers(o.headers ?? a?.headers)])) ? J(g) : J([g]); }
      return J([...d, ...(s.tambah ?? [])].map((g) => ({ ...g, ...(s.grup?.[g.id] ?? {}) })));
    }
    if (m === 'GET' && /\/rest\/v1\/product_brands\?/.test(u) && /reseller-groups/.test(location.pathname)) return J(MEREK.map(([id, name]) => ({ id, name })));
    if (m === 'GET' && /\/rest\/v1\/products\?/.test(u) && /reseller-groups/.test(location.pathname)) return J(PRODUK.map(([id, name, price_normal]) => ({ id, name, brand: 'Naura Daily', price_normal })));
    if (m === 'GET' && /variants/.test(u) && /reseller-groups/.test(location.pathname)) return J(PRODUK.map(([id, , h, hpp]) => ({ id: `v${id}`, product_id: id, name: 'M', price_normal: h, price_extra: 0, hpp, diskon_mode: 'persen' })));
    if (m === 'GET' && /\/rest\/v1\/reseller_applications\?/.test(u)) return J(ORANG.map(([status, full_name, phone, n, slot, min, at], i) => ({ id: `a14-p${i}`, status, target_group_name: n, target_group_slot: slot, min_topup: min, is_free: !min, note: null, created_at: at, decided_at: at, customers: { full_name, phone } })));
    if (m === 'GET' && /\/rest\/v1\/site_settings\?/.test(u) && /default_handler_mode/.test(u)) return J(S().handler ?? []);
    if (m === 'GET' && /\/rest\/v1\/profiles\?/.test(u) && /role=eq\.admin/.test(u)) { const d = await (await asli(a, o)).json(); return J(ADM(d, 'full_name')); }
    if (m === 'GET' && /\/api\/admin\/manage/.test(u)) { const d = await (await asli(a, o)).json(); return J(Array.isArray(d) ? ADM(d, 'name') : d); }
    const boleh = /^(GET|HEAD|OPTIONS)$/.test(m) || /\/auth\/v1\//.test(u) || BACA.test(u) || !/\/rest\/v1\/|\/api\/|\/storage\/v1\/|\/functions\/v1\//.test(u);
    if (boleh) return asli(a, o);
    window.__dicegat.push(`${m} ${u.replace(/^https?:..[^/]+/, '').slice(0, 90)}`); const b = await badan(a, o);
    await new Promise((ok) => setTimeout(ok, 120));
    if (rpc === 'admin_save_reseller_group') { simpan((s) => { const k = b.p_group_id; s.grup = { ...s.grup, [k]: { ...s.grup?.[k], ...b.p_patch } }; }); return J(null); }
    if (rpc === 'admin_create_reseller_group') { simpan((s) => { s.tambah = [kosong(5)]; }); return J('a14-grup-5'); }
    if (rpc === 'admin_set_group_brand_discounts') { simpan((s) => { s.merek = b.p_rules.map((r) => ({ group_id: b.p_group_id, brand_id: r.brandId, brand_name: MEREK.find((x) => x[0] === r.brandId)?.[1], discount_persen: r.persen, group_slot: 2, brand_active: true })); }); return J({ added: 1, changed: 0, removed: 0 }); }
    if (rpc === 'admin_save_group_handler_rules') { simpan((s) => { s.aturan = { ...s.aturan }; for (const r of b.p_rules ?? []) s.aturan[r.group_id] = r.admin_id; }); return J((b.p_rules ?? []).length); }
    if (rpc === 'admin_delete_reseller_group') return J({ code: 'P0001', message: 'Grup "Agen" masih berisi 9 pelanggan. Pindahkan mereka ke grup lain dulu (Aksi Masal → Ubah Grup), atau nonaktifkan grupnya saja.', details: null, hint: null }, 400);
    if (rpc === 'recompute_all_reseller_levels') return J(3);
    if (/site_settings/.test(u) && Array.isArray(b)) { simpan((s) => { s.handler = b.map((x) => ({ key: x.key, value: x.value })); }); return J([], 201); }
    return J(/\/rest\/v1\/(?!rpc\/)/.test(u) ? [] : null);
  };
  window.open = (u) => { window.__buka = String(u); return null; };
  const ganti = (s) => s.replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => (/^08120000(22|33)\d\d$/.test(n) ? n : '081200001111')).replace(/(?<![\d.#])\+?62\d{8,13}(?!\d)/g, '6281200001111').replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id').replace(/\bUJI\b[^¶\n]*/g, 'Hana');
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
    } finally { jalan = false; }
  };
  const pasang = () => { const g = document.createElement('style'); g.textContent = 'input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}'; document.head.appendChild(g); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
