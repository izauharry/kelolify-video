/**
 * Langkah rekam A14 (dijalankan reel.cjs). `sNN` = potongan langkah NN. k = nomor kalimat, w = kata. Tidak ada yang tersimpan ke toko contoh:
 * tulisan ke server dicegat di A14-samarkan.js, keadaan contoh hidup di localStorage 'a14'. Karena itu tiap sNN boleh diulang.
 */
const GP = '/admin/reseller-groups', T = { tempat: true };
const G2ID = 'dbf62bf0-603b-4795-bc6b-366cc6bd0ba4', G3ID = '49c1cbb2-e5a5-4e58-a488-bf04828189a1';
const NADIRA = '/admin/products/ab5bc40d-0cad-43aa-bcf6-1a116618d8e0/edit';
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const G = (n) => ({ css: 'article', t: new RegExp(`^Grup ${n} `, 'i') });
const pil = (n) => ({ css: 'span.inline-flex', dalam: G(n) }), saklarAktif = (n) => ({ css: 'label span.rounded-full', dalam: G(n) }), tulisanAktif = (n) => ({ css: 'label.cursor-pointer', dalam: G(n) });
const kolom = (n, i) => ({ css: 'input', dalam: G(n), n: i }), blok = (n, t) => ({ css: 'label', t: new RegExp(`^${t}`, 'i'), dalam: G(n), naik: 1 });
const contoh = (n) => ({ css: 'p', t: /^Contoh: Rp 100/, dalam: G(n) });
const bag = (n, t) => ({ css: 'div.rounded-lg', t: new RegExp(`^${t}`, 'i'), dalam: G(n) });
const DM = 'Diskon per Merek', AN = 'Auto Naik', PM = 'Pendaftaran Mandiri', MA = 'Masa Aktif Keanggotaan';
const btn = (n, t) => ({ css: 'button', t, dalam: G(n) });
const kartu = (t) => ({ css: 'article', t: new RegExp(`^${esc(t)}`) }), judul = (t) => ({ css: 'article h2, article h3', t });
const nav = (t) => ({ css: 'nav a, nav button', t: new RegExp(`(^| )${t}$`), n: -1 });
const pesan = { css: 'p.text-shopee.shadow-sm' };
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const letak = async (R, d, y) => { if (d) await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollBy(0, b.top + b.height / 2 - y); }, y); else await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); };
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; const x = e.tagName === 'SELECT' ? [...e.options].find((o) => o.textContent.trim() === v)?.value ?? v : v; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, x); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); await R.jeda(250); };
const cek = async (R, n) => R.foto(`cek-${n}`);

/* Keadaan contoh. */
const DISTRI = { name: 'Distributor', discount_persen: 20, is_active: true }, AUTO = { auto_promote: true, promote_match: 'all', min_spending: 5000000, min_orders: 10, promote_window: 'calendar_month', promote_window_days: 90 };
const DAFTAR = { registration_enabled: true, registration_min_topup: 500000 }, AKTIF = { demote_enabled: true, demote_after_months: 3 };
const NAURA = [{ group_id: G2ID, group_slot: 2, brand_id: 'naura', brand_name: 'Naura Daily', brand_active: true, discount_persen: 25 }];
const atur = async (R, s, lv) => R.page.evaluate(([s, lv]) => { if (window.__pagar !== 'A14') throw new Error('pagar belum terpasang'); localStorage.setItem('a14', JSON.stringify(s)); localStorage.setItem('a14lv', lv ?? ''); }, [s, lv]);
const g2 = (...x) => ({ [G2ID]: Object.assign({}, ...x), [G3ID]: DISTRI });
/** Halaman Grup Pelanggan dengan keadaan `s`, digeser supaya `d` berada di y. Pesan "tersimpan" tidak hilang sendiri. */
const hal = async (R, s, d, y = 330) => {
  if (!(await R.page.evaluate(() => window.__pagar === 'A14' && location.host === 'contoh.kelolify.com').catch(() => false))) await R.buka('/daftar');
  if (!R.__pagar) { R.__pagar = true; await R.page.context().route(/\/rpc\/(recompute_all|admin_(save|create|delete|set)_|autopost)/, (r) => { console.log('  PAGAR KEDUA', r.request().url().slice(-60)); r.abort(); }); }
  await atur(R, s); await R.buka(GP); await R.el(G(3), 30000); await R.el({ t: 'Simpan Aturan' }, 30000); await R.el(judul('Pengajuan Mitra Terbaru')); await R.tenang();
  await R.page.evaluate(() => { const a = window.setTimeout; window.setTimeout = (f, ms, ...x) => (ms === 2000 || ms === 2500 ? 0 : a(f, ms, ...x)); }); await letak(R, d, y); await R.tenang();
};
/** Daftar pilihan bawaan HP tidak ikut terpotret, jadi digambar tiruannya. Klik kolomnya lewat #pemicu, lalu pilih barisnya. */
const siapPilihan = async (R, d) => (await R.el(d)).evaluate((e) => {
  document.getElementById('pemicu')?.remove(); const b = e.getBoundingClientRect(), k = document.createElement('div'); k.id = 'pemicu'; k.style.cssText = `position:absolute;z-index:99999;left:${b.left}px;top:${b.top + scrollY}px;width:${b.width}px;height:${b.height}px`;
  k.addEventListener('click', () => {
    k.remove(); const L = document.createElement('div'); L.id = 'daftar';
    L.innerHTML = '<style>#daftar{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#daftar ul{list-style:none;margin:0;padding:10px 0;width:300px;background:#fff;border-radius:20px}#daftar li{display:flex;align-items:center;justify-content:space-between;padding:15px 22px;font-size:16px;color:#222126}#daftar i{width:20px;height:20px;border-radius:50%;border:2px solid #8a8a8f;box-sizing:border-box}#daftar li.ya i{border:6px solid #2F5BB7}</style><ul></ul>';
    for (const o of e.options) { const li = document.createElement('li'); const s = document.createElement('span'); s.textContent = o.textContent.trim(); li.append(s, document.createElement('i')); if (o.selected) li.className = 'ya';
      li.addEventListener('click', () => { L.remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(e, o.value); e.dispatchEvent(new Event('change', { bubbles: true })); }); L.querySelector('ul').appendChild(li); }
    document.body.appendChild(L);
  }); document.body.appendChild(k);
});
const baris = (t) => ({ css: '#daftar li', t });
const bukaPilihan = async (R, d, o) => { await siapPilihan(R, d); await R.klik({ css: '#pemicu' }, { ...o, muat: { css: '#daftar ul' }, gerak: 'lebur' }); };
const ambil = (R, t, o) => R.klik(baris(t), { nama: t, ...o, gerak: 'lebur', muat: async () => { await R.jeda(400); await lepas(R); } });
/** Kotak konfirmasi bawaan browser (teks sama dengan aslinya); Oke menjalankan tombolnya dengan jawaban OK. */
const tiru = async (R, d, teks) => (await R.el(d)).evaluate((b, [teks, host]) => {
  const cegat = (ev) => {
    ev.preventDefault(); ev.stopImmediatePropagation(); const d = document.createElement('div'); d.id = 'tiruan';
    d.innerHTML = '<style>#tiruan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#tiruan>div{width:314px;background:#fff;border-radius:24px;padding:24px 22px 14px;color:#222126}#tiruan b{display:block;font-size:17px;font-weight:600;margin-bottom:12px}#tiruan p{font-size:15.5px;line-height:1.45;margin:0;white-space:pre-line}#tiruan footer{display:flex;justify-content:flex-end;gap:6px;margin-top:18px}#tiruan button{border:0;background:none;color:#2F5BB7;font:600 15.5px Inter,Roboto,sans-serif;padding:11px 16px;border-radius:20px}</style><div><b></b><p></p><footer><button type="button">Batal</button><button type="button">OK</button></footer></div>';
    d.querySelector('b').textContent = `${host} menyatakan`; d.querySelector('p').textContent = teks; document.body.appendChild(d);
    d.querySelectorAll('button')[1].addEventListener('click', () => { d.remove(); b.removeEventListener('click', cegat, true); window.confirm = () => true; b.click(); });
  }; b.addEventListener('click', cegat, true);
}, [teks, 'contoh.kelolify.com']);
const OKE = { css: '#tiruan button', t: 'OK' };
/** Sorot sepotong kalimat di dalam paragraf (kotaknya diukur dari hurufnya). */
const kata = async (R, d, potong, o) => {
  const b = await (await R.el(d)).evaluate((e, p) => {
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), N = []; let s = ''; while (w.nextNode()) { N.push([w.currentNode, s.length]); s += w.currentNode.nodeValue; }
    const i = s.replace(/\s/g, ' ').indexOf(p); if (i < 0) return { gagal: s }; const cari = (k) => { const x = N.filter((n) => n[1] <= k).at(-1); return [x[0], k - x[1]]; };
    const r = document.createRange(); r.setStart(...cari(i)); r.setEnd(cari(i + p.length - 1)[0], cari(i + p.length - 1)[1] + 1); const q = r.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height };
  }, potong);
  if (b.gagal) throw new Error(`potongan tidak ada: ${potong} | ${b.gagal}`);
  R.tambah({ jenis: 'sorot', label: potong, ...o, kotak: { x: b.x - 4, y: b.y - 3, w: b.w + 8, h: b.h + 6 } });
};
/** Daftar Pelanggan: semua kartu ditulis ulang dengan nama fiktif; kartu pertama Rina (daftar putih, halamannya dirender server). */
const samarPelanggan = (R, lv) => R.page.evaluate((lv) => {
  const N = ['Rina', 'Salwa', 'Nabila', 'Hana', 'Farida', 'Yuniar', 'Lestari', 'Melati'], teks = (e) => (e.innerText || '').trim();
  const E = [...document.querySelectorAll('main button, main a')].filter((e) => teks(e) === 'Buat Pesanan'); if (!E.length) throw new Error('kartu pelanggan tidak ada');
  E.forEach((b, i) => {
    let k = b; while (k.parentElement && [...k.parentElement.querySelectorAll('button,a')].filter((x) => teks(x) === 'Buat Pesanan').length === 1) k = k.parentElement;
    if (i >= N.length) return k.remove();
    const w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT), T = []; while (w.nextNode()) if (w.currentNode.nodeValue.trim()) T.push(w.currentNode); let n = 0;
    for (const t of T) { const s = t.nodeValue.trim(); if (!n && /[A-Za-z]{2}/.test(s)) { n = 1; t.nodeValue = N[i]; continue; } if (/^\d{9,}$|· ?\d{9,}/.test(s)) t.nodeValue = i ? `08120000330${i}` : 'Rina Hijab · 081200003300'; else if (!i && /^(Reseller|Agen|Customer)( · \d+%)?$/.test(s)) t.nodeValue = lv; else if (/^(admin|Dewi|Siska|Admin Contoh|Contoh Admin|Hana)$/.test(s)) t.nodeValue = i % 2 ? 'Siska' : 'Dewi'; }
    window[`__k${i}`] = T.map((t) => t.nodeValue.trim()).join('|');
    if (!i) { const L = T.findIndex((t) => t.nodeValue === lv); if (L >= 0) { const p = T[L].parentElement; p.id = 'lvrina'; p.textContent = lv; }
      for (const t of T) { if (/^Belum pernah order/.test(t.nodeValue.trim())) t.nodeValue = 'Order terakhir 24 Des 2026'; if (/Collection/.test(t.nodeValue)) t.nodeValue = 'Rina Hijab'; else if (/^·? ?Rina Hijab · /.test(t.nodeValue.trim())) t.nodeValue = T.some((x) => x.nodeValue === 'Rina Hijab') ? '081200003300' : t.nodeValue; } }
    if (!i) { const r = T.find((t) => /^Rp/.test(t.nodeValue.trim())); if (r) r.nodeValue = r.nodeValue.replace(/Rp\s?[\d.]+/, 'Rp 5.200.000'); }
  }); return [window.__k0, window.__k1];
}, lv);
const rina = async (R, lv = 'Reseller · 10%') => { await R.buka('/admin/customers'); await R.el('Buat Pesanan', 30000); await R.jeda(1200); console.log(await samarPelanggan(R, lv)); await R.tenang(); };
const chip = (t) => ({ css: 'main span, main p, main button', t: new RegExp(`^${esc(t)}$`) });
/** Formulir daftar toko; pilihan level ditambah sesuai keadaan contoh. */
const daftar = async (R, L) => {
  await R.buka('/daftar'); await R.el(/^Customer Umum/); await R.page.evaluate((L) => {
    const h = [...document.querySelectorAll('main *')].filter((e) => /^Reseller\b/.test(e.innerText || '') && /Diskon 10%/.test(e.innerText)), k = h.at(0).closest('button,label') ?? h.at(0); let lalu = k;
    for (const [n, d, m] of L) { const c = k.cloneNode(true); const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.nodeValue = w.currentNode.nodeValue.replace('Reseller', n).replace('10%', d).replace(/^10$/, d.replace('%', '')).replace('100.000', m); lalu.after(c); lalu = c; }
  }, L); await R.tenang();
};
const opsi = (t) => ({ css: 'main button, main label', t: new RegExp(`^${t}`) });

module.exports = {
  lihat: async (R) => { await hal(R, { grup: g2(AUTO, DAFTAR, AKTIF), merek: NAURA }, null); await R.foto('lihat-gp'); for (const [n, f] of Object.entries({ rina: () => rina(R), daftar: () => daftar(R, [['Agen', '15%', '500.000']]) })) { await f(); await R.foto(`lihat-${n}`); await R.teks(900); } console.log(await R.page.evaluate(() => window.__dicegat.join(' | '))); await R.buka(NADIRA); await R.foto('lihat-nadira'); await R.teks(3000); },
  lihat2: async (R) => { await rina(R); await R.foto('lihat-rina'); await R.teks(500, 'main'); await atur(R, { grup: g2() }); await R.buka(NADIRA); await R.ketuk({ css: 'main button', t: 'Harga' }); await R.foto('lihat-nadira'); await R.teks(3500, 'main'); console.log(await R.page.evaluate(() => [...document.querySelectorAll('main input')].map((e, i) => `${i}:${e.type}:${e.placeholder}:${e.value}:${Math.round(e.getBoundingClientRect().top)}`).join(' | '))); },

  s01: async (R) => {
    await hal(R, {}, null); await R.segmen('01');
    await R.gulir(blok(2, 'Diskon'), 420, { k: 1, w: 'Harga', ms: 3000 });
    await R.sorot(contoh(2), { k: 2, w: 'harga', w2: -0.05, nama: 'harga Agen', tepi: 5 });
    await R.gulir(0, 0, { k: 3, w: 0.2, ms: 1400 });
    await R.klik(nav('Akun'), { k: 4, w: 'Akun', nama: 'Akun', muat: 'admin@tokocontoh.id' });
    const m = { css: 'main a, main button', t: /^Grup Pelanggan/ };
    await R.gulir(m, 400, { k: 5, w: 'Geser', ms: 1300 });
    await R.klik(m, { k: 5, w: 'Pelanggan.', nama: 'Grup Pelanggan', muat: async () => { await R.el(G(3), 30000); await R.el({ t: 'Simpan Aturan' }, 30000); await letak(R, null); } });
    await R.sorot(judul('Level & Diskon Pelanggan'), { k: 6, w: 'grup', w2: -0.05, nama: 'Level & Diskon Pelanggan', tepi: 5 });
    await R.sorot({ css: 'article p', t: '2 dari 4 grup aktif' }, { k: 7, w: 'tertulis', w2: -0.05, nama: '2 dari 4 grup aktif', tepi: 1 });
    const p = { css: 'article p', t: /^Tersedia hingga/ };
    await kata(R, p, 'Tersedia hingga 15 grup pelanggan.', { k: 8, w: 'toko', w2: -0.05 });
    await kata(R, p, 'Setiap grup punya', { k: 9, w: 'Nama', w2: -0.05 });
    await daftar(R, []); await R.diam({ k: 10, w: 0.1, label: 'Daftar Akun' });
    await R.sorot(opsi('Customer Umum'), { k: 10, w: 'belum', w2: -0.05, nama: 'harga normal', tepi: 3 });
    await R.buka('/admin/account'); await letak(R, m, 400); await R.diam({ k: 11, w: 0.1, label: 'Akun' });
    await R.sorot(m, { k: 11, w: 'menu', w2: 'izinnya', nama: 'Grup Pelanggan', tepi: 0 });
  },
  s02: async (R) => {
    await hal(R, {}, null); await R.segmen('02');
    await R.gulir(blok(1, 'Nama Grup'), 330, { k: 12, w: 'Geser', ms: 1900 });
    await R.sorot(pil(1), { k: 13, w: 'grup', w2: 'terisi.', nama: 'Grup 1', tepi: 4 });
    await R.sorot(blok(1, 'Diskon$|^Diskon '), { k: 13, w: 'Diskonnya', w2: -0.02, nama: 'Diskon 10%', tepi: 7 });
    await R.gulir(blok(2, 'Nama Grup'), 330, { k: 14, w: 0.0, ms: 700 });
    await R.sorot(blok(2, 'Nama Grup'), { k: 14, w: 'namanya', w2: 'Agen.', nama: 'Agen', tepi: 4 });
    await R.sorot(blok(2, 'Diskon$|^Diskon '), { k: 14, w: 'Diskonnya', w2: -0.02, nama: 'Diskon 15%', tepi: 7 });
    await R.gulir(blok(3, 'Nama Grup'), 330, { k: 15, w: 'kita', ms: 1000 });
    await R.sorot(pil(3), { k: 16, w: 'tiga', w2: -0.05, nama: 'Grup 3', tepi: 4 });
    await R.klik(saklarAktif(3), { k: 17, w: 'geser', nama: 'tombol geser', muat: () => R.jeda(400) });
    await R.sorot(tulisanAktif(3), { k: 17, w: 'tulisannya', w2: -0.02, nama: 'Aktif', tepi: 4 });
    await pilih(R, kolom(3, 0)); await R.sorot(kolom(3, 0), { k: 18, w: 'nama', w2: 'dengan', nama: 'Nama Grup', tepi: 3 });
    await R.ketik('Distributor', { k: 18, w: 'distributor.', per: 0.07 });
    await pilih(R, kolom(3, 1)); await R.sorot(kolom(3, 1), { k: 19, w: 'diskon,', w2: 'misalnya', nama: 'Diskon', tepi: 3 });
    await R.ketik('20', { k: 19, w: '20.', per: 0.14 }); await lepas(R);
    await R.sorot(contoh(3), { k: 20, w: 'langsung', w2: -0.05, nama: 'contoh harga', tepi: 5 });
    await R.sorot(contoh(3), { k: 21, w: '100.000', w2: -0.05, nama: 'Rp 80.000', tepi: 5 });
    await R.gulir(btn(3, 'Simpan'), 430, { k: 22, w: 0.1, ms: 1000 });
    await R.klik(btn(3, 'Simpan'), { k: 22, w: 'Simpan', nama: 'Simpan', muat: async () => { await R.el('Grup tersimpan.', 15000); await R.jeda(2500); } });
    await R.gulir(pesan, 330, { k: 23, w: 0.0, ms: 900 });
    await R.sorot(pesan, { k: 23, w: 'muncul', w2: -0.05, nama: 'Grup tersimpan', tepi: 2 });
    await R.gulir(btn(1, 'Simpan'), 430, { k: 24, w: 0.0, ms: 800 });
    await R.sorot(btn(1, 'Simpan'), { k: 24, w: 'tombol', w2: -0.05, nama: 'Simpan', tepi: 3 });
    await R.gulir(blok(3, 'Diskon$|^Diskon '), 350, { k: 25, w: 0.0, ms: 1000 });
    await R.sorot(blok(3, 'Diskon$|^Diskon '), { k: 25, w: 'harga', w2: -0.05, nama: 'harga Distributor', tepi: 7 });
    const m = { css: 'main a, main button', t: /^Pelanggan Daftar pelanggan/ }; await R.buka('/admin/account'); await letak(R, m, 400); await R.diam({ k: 26, w: 0.1, label: 'Akun' });
    await R.klik(m, { k: 26, w: 'Pelanggan.', nama: 'Pelanggan', muat: async () => { await R.el('Buat Pesanan', 30000); await R.jeda(1200); await samarPelanggan(R, 'Reseller · 10%'); } });
  },
  s03: async (R) => {
    const s = { grup: g2() }; await hal(R, s, blok(1, 'Nama Grup'), 330); await R.segmen('03');
    await R.sorot(pil(1), { k: 27, w: 'nomor', w2: -0.05, nama: 'nomor grup', tepi: 4 });
    await R.sorot(pil(1), { k: 28, w: 'satu', w2: 'rendah', nama: 'Grup 1', tepi: 4 });
    await R.gulir(blok(2, 'Nama Grup'), 330, { k: 28, w: 'dan', ms: 800 }); await R.gulir(blok(3, 'Nama Grup'), 330, { k: 28, w: 'nomornya,', ms: 800 });
    await R.sorot(pil(3), { k: 28, w: 'tinggi', w2: -0.02, nama: 'Grup 3', tepi: 4 });
    await letak(R, blok(1, 'Nama Grup'), 330); await R.diam({ k: 29, w: 0.1, ...T });
    await R.sorot(blok(1, 'Diskon$|^Diskon '), { k: 29, w: 'diskon', w2: 'dulu,', nama: 'diskon terkecil', tepi: 7 });
    await letak(R, blok(3, 'Nama Grup'), 330); await R.diam({ k: 29, w: 'baru', ...T });
    await R.sorot(blok(3, 'Diskon$|^Diskon '), { k: 29, w: 'paling', w2: -0.02, nama: 'diskon terbesar', tepi: 7 });
    await R.gulir(bag(3, AN), 400, { k: 30, w: 0.0, ms: 700 });
    await R.sorot(bag(3, AN), { k: 30, w: 'naik', w2: -0.05, nama: 'Auto Naik ke Grup Ini', tepi: 2 });
    const tb = { css: 'button', t: 'Tambah Grup' }; await R.gulir(0, 0, { k: 31, w: 0.0, ms: 900 });
    await R.klik(tb, { k: 31, w: 'Tambah', nama: 'Tambah Grup', muat: async () => { await R.el(G(5), 15000); await R.jeda(2500); } });
    await R.gulir(blok(5, 'Nama Grup'), 330, { k: 32, w: 0.0, ms: 1100 });
    await R.sorot(tulisanAktif(5), { k: 32, w: 'nonaktif', w2: 'nonaktif', nama: 'Nonaktif', tepi: 4 });
    await R.sorot(kolom(5, 1), { k: 32, w: 'diskonnya', w2: -0.02, nama: 'Diskon 0', tepi: 3 });
    await R.sorot([blok(5, 'Nama Grup'), blok(5, 'Diskon$|^Diskon ')], { k: 33, w: 'harga', w2: -0.05, nama: 'grup baru', tepi: 4 });
  },
  s04: async (R) => {
    const s = { grup: g2() }, S = bag(2, DM), sel = { css: 'select', dalam: S }, per = { css: 'input', dalam: S }; await hal(R, s, blok(2, 'Nama Grup'), 330); await R.segmen('04');
    await R.gulir(blok(2, 'Diskon$|^Diskon '), 290, { k: 34, w: 0.5, ms: 700 });
    await R.sorot(blok(2, 'Diskon$|^Diskon '), { k: 35, w: 'agen', w2: '15%,', nama: 'Diskon 15%', tepi: 7 });
    await R.sorot({ css: 'span', t: DM, dalam: S }, { k: 36, w: 'diskon', w2: 'merek,', nama: DM, tepi: 5 });
    await R.gulir({ css: 'button', t: 'Tambah Merek', dalam: S }, 420, { k: 36, w: 'di#2', ms: 500 });
    await R.klik({ css: 'button', t: 'Tambah Merek', dalam: S }, { k: 37, w: 'Tambah', nama: 'Tambah Merek', muat: sel });
    await bukaPilihan(R, sel, { k: 38, w: 0.15, nama: 'pilih merek' }); await ambil(R, 'Naura Daily', { k: 38, w: 'mereknya,' }); await pilih(R, per);
    await R.ketik('25', { k: 38, w: '25', per: 0.15 }); await lepas(R);
    const ct = { css: 'p', t: /^Contoh: Rp 100/, dalam: S };
    await R.sorot(ct, { k: 39, w: '100.000', w2: -0.05, nama: 'Rp 75.000', tepi: 4 }); await cek(R, '4a');
    await R.klik({ css: 'button', t: 'Lihat dampak', dalam: S }, { k: 40, w: 'Lihat', nama: 'Lihat dampak', muat: { css: 'p', t: /produk aktif terkena/ } }); await cek(R, '4b');
    await R.gulir({ css: 'p', t: /produk aktif terkena/ }, 330, { k: 41, w: 0.0, ms: 450 });
    await R.sorot({ css: 'p', t: /produk aktif terkena/ }, { k: 41, w: 'berapa', w2: -0.05, nama: '3 produk aktif terkena', tepi: 3 });
    await R.sorot([{ css: 'p', t: /^Gamis Nadira/, dalam: S }, { css: 'p', t: /^Tunik Alesha/, dalam: S }], { k: 42, w: 'lama', w2: -0.05, nama: 'harga lama dan harga baru', tepi: 3 });
    await R.sorot({ css: 'p', t: /di bawah modal/, dalam: S }, { k: 43, w: 'harganya', w2: -0.05, nama: 'di bawah modal', tepi: 3 });
    const sm = { css: 'button', t: 'Simpan Diskon per Merek', dalam: S };
    await tiru(R, sm, 'Simpan diskon per merek Agen?\n\n+ Naura Daily\n\nHarga katalog SELURUH pembeli Agen untuk merek ini langsung berubah. Pesanan yang sudah masuk tidak ikut berubah.');
    await R.gulir(sm, 470, { k: 44, w: 0.0, ms: 500 });
    await R.klik(sm, { k: 44, w: 'Simpan', nama: 'Simpan Diskon per Merek', muat: OKE });
    await R.klik(OKE, { k: 45, w: 'oke.', nama: 'OK', muat: { css: 'p', t: /^Tersimpan:/ } }); await cek(R, '4c');
    await R.sorot(sm, { k: 46, w: 'ini', w2: 'dari', nama: 'Simpan Diskon per Merek', tepi: 3 });
    await letak(R, btn(2, 'Simpan'), 430); await R.diam({ k: 46, w: 'simpan', ...T }); await R.sorot(btn(2, 'Simpan'), { k: 46, w: 'yang', w2: -0.02, nama: 'Simpan', tepi: 3 });
    await letak(R, ct, 400); await R.diam({ k: 47, w: 0.1, ...T }); await R.sorot({ css: 'p', t: /^Tersimpan:/, dalam: S }, { k: 47, w: 'pesanan', w2: -0.05, nama: 'Tersimpan', tepi: 2 });
    await R.klik({ css: 'button[aria-label="Hapus merek"]', dalam: S }, { k: 48, w: 'sampah,', nama: 'ikon tempat sampah', muat: () => R.jeda(400) });
    await R.sorot(sm, { k: 48, w: 'simpan', w2: -0.02, nama: 'Simpan Diskon per Merek', tepi: 3 });
  },
  s05: async (R) => {
    const s = { grup: g2(), merek: NAURA }, S = bag(2, DM), ds = blok(2, 'Diskon$|^Diskon '), brs = { css: 'div.bg-white.shadow-sm', dalam: S }, ket = { css: 'p', t: /^Merek di daftar ini/, dalam: S };
    const lvl = { css: 'main input', n: 0 }; await hal(R, s, S, 400); await R.segmen('05');
    await R.gulir(ds, 250, { k: 49, w: 0.6, ms: 800 });
    await R.sorot({ css: 'span', t: DM, dalam: S }, { k: 50, w: 'diutamakan', w2: -0.05, nama: DM, tepi: 5 });
    await R.sorot(brs, { k: 51, w: 'mereknya', w2: -0.05, nama: 'aturan merek', tepi: 2 });
    const edit = async (y = 400) => { await atur(R, { grup: g2() }); await R.buka(NADIRA); await R.ketuk({ css: 'main button', t: 'Harga' }); await R.el(agenP); await letak(R, agenP, y); await R.tenang(); };
    const agenP = { css: 'main input[placeholder*="bawaan grup"]', n: 1 }, agenH = { t: /^Agen Rp/, css: 'main div' };
    await edit(); await R.diam({ k: 52, w: 0.1, label: 'halaman produk' });
    await R.sorot({ css: 'main label', t: /^Diskon Agen/i, naik: 1 }, { k: 52, w: 'level', w2: -0.05, nama: 'diskon Agen di produk', tepi: 3 }); await cek(R, '5a');
    await hal(R, s, ds, 330); await R.diam({ k: 53, w: 'barulah', label: 'Grup Pelanggan' });
    await R.sorot(ds, { k: 53, w: 'diskon', w2: -0.02, nama: 'Diskon grup', tepi: 7 });
    await R.sorot(contoh(2), { k: 54, w: '15%', w2: -0.05, nama: 'Agen 15%', tepi: 5 });
    await edit(); await pilih(R, agenP); await R.diam({ k: 55, w: 0.2, label: 'halaman gamis' });
    await R.sorot(agenP, { k: 55, w: 'gamis,', w2: 'isi', nama: 'Diskon Agen', tepi: 3 });
    await R.ketik('20', { k: 55, w: '20%', per: 0.15 }); await lepas(R);
    const yb = { css: 'main div', t: /^Agen Rp 1[\d.]+$/ }; await R.gulir(yb, 380, { k: 56, w: 0.0, ms: 600 });
    await R.sorot(yb, { k: 56, w: 'agen', w2: -0.05, nama: 'harga Agen', tepi: 3 }); await cek(R, '5b');
    await hal(R, s, S, 400); await R.diam({ k: 57, w: 0.2, label: 'Grup Pelanggan' });
    await R.sorot(brs, { k: 57, w: 'mereknya', w2: '25%,', nama: 'merek 25%', tepi: 2 });
    await R.sorot({ css: 'p', t: /^Contoh: Rp 100/, dalam: S }, { k: 57, w: 'itu', w2: -0.02, nama: 'jadi 25%', tepi: 4 });
    await kata(R, ket, 'menggantikan diskon 15% level ini dan isian diskon per-produk Agen.', { k: 58, w: 'tidak', w2: -0.05 });
    await kata(R, ket, 'Produk Non Web tidak ikut.', { k: 59, w: 'non-web', w2: -0.05 });
  },
  s06: async (R) => {
    const s = { grup: g2(), merek: NAURA }, S = bag(2, AN), f1 = { css: 'label', t: /^Min\. Total Belanja/i, dalam: S, naik: 1 }, f2 = { css: 'label', t: /^Min\. Jumlah Order/i, dalam: S, naik: 1 }, i1 = { css: 'input', dalam: S, n: 0 }, i2 = { css: 'input', dalam: S, n: 1 };
    const semua = { css: 'button', t: 'Penuhi semua syarat', dalam: S }, satu = { css: 'button', t: 'Cukup salah satu', dalam: S };
    await hal(R, s, blok(2, 'Nama Grup'), 330); await R.segmen('06');
    await R.gulir(S, 380, { k: 60, w: 0.4, ms: 1300 });
    await R.klik({ css: 'span.rounded-full', dalam: S }, { k: 61, w: 'auto', nama: AN, muat: f1 });
    await R.gulir(f1, 370, { k: 62, w: 0.0, ms: 450 });
    await R.sorot(f1, { k: 62, w: 'total', w2: 'dan', nama: 'total belanja', tepi: 3 });
    await R.sorot(f2, { k: 62, w: 'jumlah', w2: -0.02, nama: 'jumlah order', tepi: 3 });
    await pilih(R, i1); await R.sorot(i1, { k: 63, w: 'minimal', w2: 'belanja,', nama: 'Min. Total Belanja', tepi: 3 });
    await R.ketik('5000000', { k: 63, w: '5', per: 0.09 });
    await pilih(R, i2); await R.sorot(i2, { k: 64, w: 'minimal', w2: 'order,', nama: 'Min. Jumlah Order', tepi: 3 });
    await R.ketik('10', { k: 64, w: '10', per: 0.14 });
    await pilih(R, i2); await R.sorot(i2, { k: 65, w: 'salah', w2: 'dipakai,', nama: 'syarat yang tidak dipakai', tepi: 3 }); await R.ketik('0', { k: 65, w: 'nol.', per: 0.12 });
    await nilai(R, i2, '10'); await lepas(R); await R.diam({ k: 66, w: 0.0, ...T });
    await R.sorot([semua, satu], { k: 66, w: 'ada', w2: -0.05, nama: 'dua pilihan', tepi: 3 });
    await R.sorot(semua, { k: 67, w: 'Penuhi', w2: -0.05, nama: 'Penuhi semua syarat', tepi: 3 });
    await R.klik(satu, { k: 68, w: 'salah', nama: 'Cukup salah satu' });
    await R.sorot({ css: 'p', t: /^Jika belanja/, dalam: S }, { k: 68, w: 'Yang', w2: -0.05, nama: 'belanja atau order', tepi: 2 });
    await (await R.el(semua)).evaluate((e) => e.click()); await R.jeda(200); await R.diam({ k: 69, w: 0.0, ...T });
    await R.sorot(f1, { k: 69, w: 'dihitung', w2: -0.05, nama: 'belanja yang sudah dibayar', tepi: 3 });
    await R.sorot(f2, { k: 70, w: 'Order', w2: -0.05, nama: 'order yang sudah dibayar', tepi: 3 }); await cek(R, '6');
  },
  s07: async (R) => {
    const s = { grup: g2({ ...AUTO, promote_window: 'all_time' }), merek: NAURA }, S = bag(2, AN), sel = { css: 'select', dalam: S }, fs = { css: 'label', t: /^Periode Hitung/i, dalam: S, naik: 1 }, hari = { css: 'label', t: /^Jumlah Hari/i, dalam: S, naik: 1 }, ring = { css: 'p', t: /^Jika belanja/, dalam: S };
    await hal(R, s, { css: 'label', t: /^Min\. Total Belanja/i, dalam: S, naik: 1 }, 370); await R.segmen('07');
    await R.gulir(fs, 390, { k: 71, w: 0.0, ms: 450 });
    await bukaPilihan(R, sel, { k: 71, w: 'periode', nama: 'Periode Hitung' });
    await R.sorot(baris('Sepanjang waktu'), { k: 72, w: 'Sepanjang', w2: -0.05, nama: 'Sepanjang waktu', tepi: -4 });
    await R.sorot(baris('Bulan berjalan'), { k: 73, w: 'Bulan', w2: -0.05, nama: 'Bulan berjalan', tepi: -4 });
    await R.sorot(baris('Tahun berjalan'), { k: 74, w: 'Tahun', w2: -0.05, nama: 'Tahun berjalan', tepi: -4 });
    await ambil(R, 'N hari terakhir', { k: 75, w: 'terakhir,' }); const ih = { css: 'input', dalam: hari };
    await R.sorot(hari, { k: 75, w: 'isi', w2: 'harinya,', nama: 'Jumlah Hari', tepi: 3 });
    await pilih(R, ih); await R.ketik('90', { k: 75, w: '90.', per: 0.14 }); await lepas(R);
    await bukaPilihan(R, sel, { k: 76, w: 'contoh', nama: 'Periode Hitung' }); await ambil(R, 'Bulan berjalan', { k: 76, w: 'berjalan.' });
    await R.sorot(ring, { k: 77, w: 'Ringkasan', w2: -0.05, nama: 'ringkasan syarat', tepi: 2 });
    await R.gulir(btn(2, 'Simpan'), 430, { k: 78, w: 0.0, ms: 700 });
    await R.klik(btn(2, 'Simpan'), { k: 78, w: 'Simpan.', nama: 'Simpan', muat: 'Grup tersimpan.' });
    await rina(R); await R.diam({ k: 79, w: 0.1, label: 'Daftar Pelanggan' }); const lv = () => ({ css: '#lvrina' });
    await R.sorot(lv('Reseller · 10%'), { k: 79, w: 'levelnya', w2: -0.05, nama: 'level Bu Rina', tepi: 4 });
    await R.sorot({ css: 'main *', t: /^Rp 5\.200\.000 belanja$/ }, { k: 80, w: 'belanjanya', w2: 'rupiah', nama: 'Rp 5.200.000', tepi: 4 });
    await R.page.evaluate(() => { document.getElementById('lvrina').textContent = 'Agen · 15%'; });
    await R.diam({ k: 81, w: 'otomatis', ...T }); await R.sorot(lv('Agen · 15%'), { k: 81, w: 'naik', w2: -0.02, nama: 'naik ke Agen', tepi: 4 });
    await R.page.evaluate(() => { const d = document.createElement('div'); d.id = 'lapis'; d.innerHTML = '<style>#lapis{position:fixed;left:12px;right:12px;top:300px;z-index:2147483647;background:#fff;border-radius:22px;padding:16px 18px;box-shadow:0 10px 34px rgba(0,0,0,.34);font-family:Inter,sans-serif;color:#222126}#lapis small{display:block;font-size:12.5px;color:#6b6b70;margin-bottom:6px}#lapis b{display:block;font-size:16px;margin-bottom:4px}#lapis p{margin:0;font-size:14.5px;line-height:1.4}</style><small>HP Bu Rina</small><b>Selamat, level Anda naik!</b><p>Anda kini berstatus Agen. Nikmati harga &amp; benefit khusus level baru Anda.</p>'; document.body.appendChild(d); });
    await R.diam({ k: 82, w: 'dapat', ...T }); await R.sorot({ css: '#lapis' }, { k: 82, w: 'notifikasi', w2: -0.02, nama: 'notifikasi naik level', tepi: 2 }); await cek(R, '7');
    await hal(R, { grup: g2(AUTO) }, blok(3, 'Nama Grup'), 330); await R.diam({ k: 83, w: 0.1, label: 'Grup Pelanggan' });
    await R.sorot([pil(3), blok(3, 'Nama Grup')], { k: 83, w: 'masuk', w2: -0.05, nama: 'level tertinggi', tepi: 4 });
    await letak(R, blok(1, 'Nama Grup'), 330); await R.diam({ k: 84, w: 0.1, ...T });
    await R.sorot([pil(1), blok(1, 'Nama Grup')], { k: 84, w: 'satu', w2: -0.05, nama: 'Grup 1', tepi: 4 });
  },
  s08: async (R) => {
    const tb = { css: 'button', t: 'Terapkan Aturan Sekarang' }, K = kartu('Terapkan ke Semua Pelanggan'), p = { css: '#tiruan p' };
    await hal(R, { grup: g2(AUTO) }, { css: 'p', t: /^Jika belanja/, dalam: bag(2, AN) }, 400); await R.segmen('08');
    await R.sorot({ css: 'p', t: /^Jika belanja/, dalam: bag(2, AN) }, { k: 85, w: 'syarat,', w2: -0.05, nama: 'syarat baru', tepi: 2 });
    await R.gulir(0, 0, { k: 86, w: 0.0, ms: 1100 });
    await R.sorot(judul('Terapkan ke Semua Pelanggan'), { k: 86, w: 'Terapkan', w2: -0.05, nama: 'Terapkan ke Semua Pelanggan', tepi: 5 });
    await tiru(R, tb, 'Terapkan aturan level ke SEMUA pelanggan sekarang? Level naik massal, diskon berubah seketika, dan notifikasinya tidak bisa ditarik.');
    await R.klik(tb, { k: 87, w: 'Terapkan', nama: 'Terapkan Aturan Sekarang', muat: OKE });
    await kata(R, p, 'Terapkan aturan level ke SEMUA pelanggan sekarang?', { k: 88, w: 'Semua', w2: -0.05 });
    await kata(R, p, 'Level naik massal, diskon berubah seketika, dan notifikasinya tidak bisa ditarik.', { k: 89, w: 'level', w2: -0.05 });
    await R.klik(OKE, { k: 90, w: 'oke.', nama: 'OK', muat: '3 pelanggan naik level mengikuti aturan terbaru.' });
    await R.sorot({ css: 'p', t: /^3 pelanggan naik level/ }, { k: 91, w: 'terlihat', w2: -0.05, nama: '3 pelanggan naik level', tepi: 2 });
    await R.sorot(tb, { k: 92, w: 'Tombol', w2: -0.05, nama: 'Terapkan Aturan Sekarang', tepi: 3 }); await cek(R, '8');
  },
  s09: async (R) => {
    const s = { grup: g2(AUTO), merek: NAURA }, S = bag(2, PM), i1 = { css: 'input', dalam: S }, hint = { css: 'p', t: /^Kosongkan \/ 0/, dalam: S };
    await hal(R, s, bag(2, AN), 380); await R.segmen('09');
    await R.gulir(S, 380, { k: 93, w: 0.5, ms: 800 });
    await R.klik({ css: '[role=switch]', dalam: S }, { k: 94, w: 'mandiri', nama: PM, muat: i1 });
    await daftar(R, [['Agen', '15%', '500.000']]); await R.diam({ k: 95, w: 0.1, label: 'Daftar Akun' });
    await R.sorot(opsi('Agen'), { k: 95, w: 'agen', w2: -0.05, nama: 'pilihan Agen', tepi: 3 });
    await hal(R, { grup: g2(AUTO, { registration_enabled: true, registration_min_topup: 0 }), merek: NAURA }, S, 390); await R.diam({ k: 96, w: 0.1, label: 'Grup Pelanggan' });
    await kata(R, { css: 'p', t: /^Pembeli bisa mendaftar/, dalam: S }, 'halaman /mitra', { k: 96, w: 'sudah', w2: -0.05 });
    await R.sorot({ css: 'label', t: /^Syarat Top-up/i, dalam: S, naik: 1 }, { k: 97, w: 'syarat', w2: -0.05, nama: 'Syarat Top-up Saldo Minimal', tepi: 3 });
    await kata(R, hint, 'GRATIS (level langsung aktif tanpa verifikasi).', { k: 98, w: 'gratis', w2: -0.05 });
    await pilih(R, i1); await R.ketik('500000', { k: 99, w: '500.000', per: 0.09 }); await lepas(R);
    await R.sorot({ css: 'p', t: /^Syarat daftar Agen/, dalam: S }, { k: 99, w: 'pelanggan', w2: -0.05, nama: 'syarat daftar Agen', tepi: 2 });
    await kata(R, hint, 'uangnya masuk saldo belanjanya,', { k: 100, w: 'masuk', w2: -0.05 });
    await kata(R, hint, 'level naik otomatis saat top-up di-approve di Kelola Saldo.', { k: 101, w: 'setujui', w2: -0.05 });
    await R.sorot(i1, { k: 102, w: 'sebaiknya', w2: -0.05, nama: 'syarat top-up', tepi: 3 });
    await R.gulir(btn(2, 'Simpan'), 430, { k: 103, w: 0.0, ms: 700 });
    await R.klik(btn(2, 'Simpan'), { k: 103, w: 'Simpan.', nama: 'Simpan', muat: 'Grup tersimpan.' }); await cek(R, '9');
  },
  s10: async (R) => {
    const s = { grup: g2(AUTO, DAFTAR), merek: NAURA }, S = bag(2, MA), i1 = { css: 'input', dalam: S }, p = { css: 'p', t: /^Level ini turun/, dalam: S }, A = bag(2, AN), sel = { css: 'select', dalam: A }, fs = { css: 'label', t: /^Periode Hitung/i, dalam: A, naik: 1 }, awas = { css: 'p', t: /Grup ini juga menyalakan/, dalam: S };
    await hal(R, s, bag(2, PM), 340); await R.segmen('10');
    await R.gulir(S, 380, { k: 104, w: 0.3, ms: 700 });
    await R.klik({ css: '[role=switch]', dalam: S }, { k: 105, w: 'masa', nama: MA, muat: i1 });
    await R.sorot({ css: 'label', t: /^Masa Aktif \(bulan\)/i, dalam: S, naik: 1 }, { k: 106, w: 'masa', w2: 'misalnya', nama: 'Masa Aktif', tepi: 3 });
    await pilih(R, i1); await R.ketik('3', { k: 106, w: 'tiga', per: 0.12 }); await lepas(R);
    await kata(R, p, 'bila pelanggan tidak belanja selama masa aktif.', { k: 107, w: 'tidak', w2: -0.05 });
    await kata(R, p, 'turun otomatis ke pelanggan umum', { k: 108, w: 'kembali', w2: -0.05 });
    await kata(R, p, 'ada peringatan H-7 ke pelanggan.', { k: 109, w: 'sebelumnya,', w2: -0.05 });
    await kata(R, p, 'Belanja apa pun (tagihan terbayar) memperpanjang otomatis;', { k: 110, w: 'Belanja', w2: -0.05 }); await cek(R, '10a');
    await R.gulir(fs, 400, { k: 111, w: 0.0, ms: 900 });
    await R.sorot(fs, { k: 111, w: 'perhatikan', w2: -0.05, nama: 'Periode Hitung', tepi: 3 });
    await nilai(R, sel, 'Sepanjang waktu'); await lepas(R); await R.diam({ k: 112, w: 'pilih', ...T });
    await R.sorot(fs, { k: 112, w: 'sepanjang', w2: 'waktu', nama: 'Sepanjang waktu', tepi: 3 });
    await R.gulir(awas, 400, { k: 112, w: 'karena', ms: 800 });
    await R.sorot(awas, { k: 113, w: 0.05, w2: -0.05, nama: 'peringatan', tepi: 2 }); await cek(R, '10b');
    await R.gulir(fs, 400, { k: 114, w: 0.0, ms: 600 });
    await nilai(R, sel, 'Bulan berjalan'); await lepas(R); await R.diam({ k: 114, w: 'berjalan', ...T });
    await R.sorot(fs, { k: 114, w: 'atau', w2: -0.02, nama: 'Bulan berjalan', tepi: 3 });
  },
  s11: async (R) => {
    const K = kartu('Admin Handler Otomatis'), md = (t) => ({ css: 'button', t, dalam: K }), rot = (t) => ({ css: 'label', t: new RegExp(`^${t}`), dalam: K });
    await rina(R, 'Agen · 15%'); await R.segmen('11');
    await R.sorot({ css: 'main *', t: 'Dewi' }, { k: 115, w: 'admin', w2: -0.05, nama: 'admin handler', tepi: 4 });
    await hal(R, { grup: g2(AUTO) }, judul('Admin Handler Otomatis'), 240); await R.diam({ k: 116, w: 0.1, label: 'Grup Pelanggan' });
    await R.sorot(judul('Admin Handler Otomatis'), { k: 116, w: 'admin', w2: -0.05, nama: 'Admin Handler Otomatis', tepi: 5 });
    await R.sorot([md('Manual'), md('Acak (bagi rata)')], { k: 117, w: 'ada', w2: -0.02, nama: 'tiga pilihan', tepi: 3 });
    await R.sorot(md('Manual'), { k: 118, w: 'Manual,', w2: -0.05, nama: 'Manual', tepi: 3 });
    await R.klik(md('Admin tertentu'), { k: 119, w: 'tertentu.', nama: 'Admin tertentu' });
    await R.sorot({ css: 'label', t: /^Admin Handler$/i, dalam: K, naik: 1 }, { k: 119, w: 'dipegang', w2: -0.05, nama: 'pilih admin', tepi: 3 });
    await R.klik(md('Acak (bagi rata)'), { k: 120, w: 'bagi', nama: 'Acak (bagi rata)' });
    await kata(R, { css: 'p', t: /^Dibagi ke beberapa/, dalam: K }, 'yang paling sedikit memegang dapat giliran lebih dulu.', { k: 121, w: 'paling', w2: -0.05 }); await cek(R, '11a');
    await R.gulir([rot('Dewi')][0], 380, { k: 122, w: 0.0, ms: 500 });
    await R.klik({ css: 'input', dalam: rot('Rani') }, { k: 122, w: 'yang', nama: 'centang Rani' });
    await R.sorot([rot('Dewi'), rot('Siska')], { k: 122, w: 'Dewi', w2: -0.02, nama: 'Dewi dan Siska', tepi: 3 });
    const sm = { css: 'button', t: 'Simpan Setelan Handler' }; await R.gulir(sm, 430, { k: 123, w: 0.0, ms: 550 });
    await R.klik(sm, { k: 123, w: 'Setelan', nama: 'Simpan Setelan Handler', muat: 'Setelan tersimpan.' }); await cek(R, '11b');
  },
  s12: async (R) => {
    const HD = [{ key: 'default_handler_mode', value: 'balanced' }], s = { grup: g2(AUTO), handler: HD }, K = kartu('Handler otomatis per grup'), li = (t) => ({ css: 'li', t: new RegExp(`^${t}`), dalam: K }), sel = (t) => ({ css: 'select', dalam: li(t) }), info = { css: 'p', t: /^Berlaku untuk pelanggan baru/, dalam: K };
    await hal(R, s, null); // pilihan langkah 11 (hanya Dewi dan Siska) ikut terbawa
    const ids = await R.page.evaluate(() => { const o = [...document.querySelectorAll('select option')]; return ['Dewi', 'Siska'].map((n) => o.find((x) => x.textContent.trim() === n).value); });
    s.handler = [...HD, { key: 'default_handler_pool', value: JSON.stringify(ids) }]; await hal(R, s, judul('Handler otomatis per grup'), 250); await R.segmen('12');
    await R.sorot(judul('Handler otomatis per grup'), { k: 124, w: 'handler', w2: -0.05, nama: 'Handler otomatis per grup', tepi: 5 });
    await bukaPilihan(R, sel('Agen'), { k: 125, w: 'agen', nama: 'admin untuk Agen' }); await ambil(R, 'Dewi', { k: 125, w: 'Dewi' });
    await R.sorot(sel('Distributor'), { k: 125, w: 'distributor', w2: -0.02, nama: 'admin untuk Distributor', tepi: 3 });
    await bukaPilihan(R, sel('Distributor'), { k: 126, w: 'nama', nama: 'admin untuk Distributor' }); await ambil(R, 'Siska', { k: 126, w: 'grup,' });
    const sm = { css: 'button', t: 'Simpan Aturan' }; await R.gulir(sm, 470, { k: 126, w: 'lalu', ms: 400 });
    await R.klik(sm, { k: 126, w: 'Aturan.', nama: 'Simpan Aturan', muat: 'Aturan handler disimpan.' }); await cek(R, '12a');
    await letak(R, judul('Handler otomatis per grup'), 250); await R.diam({ k: 127, w: 0.1, ...T });
    await R.sorot({ css: 'p', t: 'Satu admin boleh memegang beberapa grup.', dalam: K }, { k: 127, w: 'Satu', w2: -0.05, nama: 'beberapa grup', tepi: 4 });
    await R.sorot(li('Reseller'), { k: 128, w: 'tidak', w2: -0.05, nama: 'Ikut default toko', tepi: 2 });
    await R.gulir(judul('Admin Handler Otomatis'), 250, { k: 129, w: 0.0, ms: 900 });
    await R.sorot(judul('Admin Handler Otomatis'), { k: 129, w: 'admin', w2: -0.05, nama: 'Admin Handler Otomatis', tepi: 5 });
    await R.gulir(info, 380, { k: 130, w: 0.0, ms: 900 });
    await kata(R, info, 'Berlaku untuk pelanggan baru dan pelanggan yang pindah grup.', { k: 130, w: 'berlaku', w2: -0.05 });
    await kata(R, info, 'Pelanggan lama tidak diubah.', { k: 131, w: 'pelanggan', w2: -0.05 });
    await kata(R, info, 'Handler yang dipilih manual tidak ditimpa.', { k: 132, w: 'manual', w2: -0.05 });
  },
  s13: async (R) => {
    const K = kartu('Pengajuan Mitra Terbaru'), br = (n) => ({ css: 'div.flex.items-center.gap-3', dalam: K, n }), st = (t, n = 0) => ({ css: 'span.rounded-full', t, dalam: K, n });
    await hal(R, { grup: g2(AUTO, DAFTAR) }, btn(4, 'Simpan'), 430); await R.segmen('13');
    await R.gulir(K, 420, { k: 133, w: 0.0, ms: 800 });
    await R.sorot(judul('Pengajuan Mitra Terbaru'), { k: 133, w: 'pengajuan', w2: -0.05, nama: 'Pengajuan Mitra Terbaru', tepi: 5 });
    await R.sorot({ css: 'p', t: /^Laila Rahma/, dalam: K }, { k: 134, w: 'siapa', w2: 'dan', nama: 'nama pendaftar', tepi: 3 });
    await kata(R, { css: 'p', t: /^→ Agen/, dalam: K }, '→ Agen', { k: 134, w: 'level', w2: -0.02 });
    await R.sorot(st('Menunggu dikonfirmasi'), { k: 135, w: 'Menunggu', w2: -0.05, nama: 'Menunggu dikonfirmasi', tepi: 4 });
    await R.sorot(nav('Saldo'), { k: 136, w: 'menu', w2: -0.05, nama: 'Saldo', tepi: 0 });
    await R.sorot(st('Disetujui'), { k: 137, w: 'Disetujui.', w2: -0.05, nama: 'Disetujui', tepi: 4 });
    await R.sorot(st('Ditolak'), { k: 138, w: 'Ditolak.', w2: -0.05, nama: 'Ditolak', tepi: 4 });
    await R.sorot(br(3), { k: 139, w: 'gratis', w2: 'jadi', nama: 'daftar gratis', tepi: 2 });
    await kata(R, { css: 'p', t: /^Nur Aini/, dalam: K }, '081200002204', { k: 139, w: 'sapa', w2: -0.02 }); await cek(R, '13');
  },
  s14: async (R) => {
    const s = { grup: g2(AUTO, DAFTAR) }, hp = btn(2, 'Hapus Grup'), ds = blok(3, 'Diskon$|^Diskon ');
    await hal(R, s, blok(3, 'Nama Grup'), 330); await R.segmen('14');
    await R.sorot([pil(3), blok(3, 'Nama Grup')], { k: 140, w: 'level', w2: -0.05, nama: 'Distributor', tepi: 4 });
    await R.klik(saklarAktif(3), { k: 141, w: 'nonaktif,', nama: 'tombol geser', muat: () => R.jeda(400) });
    await R.gulir(btn(3, 'Simpan'), 430, { k: 141, w: 'lalu', ms: 480 });
    await R.klik(btn(3, 'Simpan'), { k: 141, w: 'simpan.', nama: 'Simpan', muat: 'Grup tersimpan.' });
    await letak(R, blok(3, 'Nama Grup'), 330); await R.diam({ k: 142, w: 0.2, ...T });
    await R.sorot(tulisanAktif(3), { k: 142, w: 'sementara', w2: -0.05, nama: 'Nonaktif', tepi: 4 });
    await R.sorot(ds, { k: 143, w: 'diskonnya', w2: -0.05, nama: 'diskon tetap tersimpan', tepi: 7 });
    await letak(R, btn(3, 'Hapus Grup'), 430); await R.diam({ k: 144, w: 0.1, ...T });
    await R.sorot(btn(3, 'Hapus Grup'), { k: 144, w: 'Hapus', w2: -0.05, nama: 'Hapus Grup', tepi: 3 }); await cek(R, '14a');
    await R.page.evaluate(() => { window.confirm = () => true; }); await (await R.el(hp)).evaluate((e) => e.click()); await R.el({ css: 'p', t: /^Grup "Agen" masih berisi/ }); const m = { css: 'p', t: /^Grup "Agen" masih berisi/ };
    await letak(R, m, 330); await R.diam({ k: 145, w: 0.2, ...T }); await kata(R, m, 'masih berisi 9 pelanggan.', { k: 145, w: 'pelanggannya', w2: -0.05 });
    await R.sorot(m, { k: 146, w: 'juga', w2: -0.05, nama: 'pesan penolakan', tepi: 2 });
    await kata(R, m, 'Pindahkan mereka ke grup lain dulu', { k: 147, w: 'menyebut', w2: -0.05 }); await cek(R, '14b');
  },
  s15: async (R) => {
    const s = { grup: g2(AUTO, DAFTAR) }; await hal(R, s, blok(1, 'Nama Grup'), 330); await R.segmen('15');
    await R.sorot([blok(1, 'Nama Grup'), blok(1, 'Diskon$|^Diskon ')], { k: 148, w: 'isi', w2: -0.05, nama: 'nama dan diskon', tepi: 4 });
    await rina(R, 'Agen · 15%'); await R.diam({ k: 149, w: 0.1, label: 'Daftar Pelanggan' });
    await R.sorot({ css: '#lvrina' }, { k: 149, w: 'pelanggan', w2: -0.05, nama: 'level pelanggan', tepi: 4 });
    await hal(R, s, { css: 'label', t: /^Auto Naik/i, dalam: bag(2, AN) }, 330); await R.diam({ k: 150, w: 0.1, label: 'Grup Pelanggan' });
    await R.sorot({ css: 'label', t: /^Auto Naik/i, dalam: bag(2, AN) }, { k: 150, w: 'Naik', w2: 'dan', nama: AN, tepi: 4 });
    await letak(R, { css: 'span', t: PM, dalam: bag(2, PM) }, 330); await R.diam({ k: 150, w: 'dan', ...T }); await R.sorot({ css: 'span', t: PM, dalam: bag(2, PM) }, { k: 150, w: 'mandiri', w2: -0.02, nama: PM, tepi: 5 });
    await letak(R, null); await R.diam({ k: 151, w: 0.2, ...T });
    await R.sorot(judul('Level & Diskon Pelanggan'), { k: 151, w: 'halaman', w2: 'pelanggan.', nama: 'Grup Pelanggan', tepi: 5 });
  },
};
