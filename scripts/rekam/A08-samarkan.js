/* A08, dijalankan di halaman (addInitScript): daftar Keep, Aktivitas Pesanan, pemilih produk, dan Pengiriman hanya memperlihatkan pelanggan dan barang
   contoh serial admin; angka saringan dihitung dari kartu yang tampil. Nomor HP selain nomor contoh disamarkan. Data toko tidak berubah.
   Awas: kartu yang disembunyikan tetap ada di halaman, jadi jangan menjalankan aksi massal dari daftar. */
(() => {
  // Tautan WhatsApp tidak pernah benar-benar dibuka: alamatnya disimpan di window.__wa, lalu langkah rekam menggambar tiruan layar chatnya.
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) { e.preventDefault(); window.__wa = a.href; } }, true);
  const buka = window.open; window.open = (u, ...x) => { if (WA.test(String(u))) { window.__wa = String(u); return { closed: false, close() {}, focus() {}, location: { set href(v) { window.__wa = String(v); } } }; } return buka.call(window, u, ...x); };
  const NAMA = /^(Tika|Nisa|Maya|Lina|Putri) Customer admin |^Lestari Reseller admin |^Rima Agen Siska /;
  const PRODUK = /^(Khimar Salma|Gamis (Aruna|Safira|Nadira|Zahira)|Rok (Laila|Nabila)|Tunik Alesha)( |$)/;
  const isi = (e) => (e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim();
  const tutup = (e) => { e.dataset.tutup = '1'; e.style.setProperty('display', 'none', 'important'); };
  const setel = (e, t) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = []; while (w.nextNode()) if (w.currentNode.nodeValue.trim()) n.push(w.currentNode); if (n.map((x) => x.nodeValue).join('') !== t && n.length) { n[0].nodeValue = t; n.slice(1).forEach((x) => { x.nodeValue = ''; }); } };
  const saring = () => {
    if (sessionStorage.a08M) for (const e of document.querySelectorAll('main p, main span')) if (!e.dataset.tutup && /^Catatan: titipan Bu Rani$/.test(isi(e))) tutup(e);
    if (location.pathname === '/admin/orders') {
      const lihat = [];
      for (const k of document.querySelectorAll('a[data-list-anchor^="cart:"]')) { if (k.dataset.tutup) continue; const nm = isi(k).split(' ')[0]; if (NAMA.test(isi(k) + ' ') && !lihat.some((x) => isi(x).split(' ')[0] === nm)) lihat.push(k); else tutup(k); }
      const n = (k, l) => Number(new RegExp(`${l} (\\d+) ?pcs`).exec(isi(k))?.[1] ?? 0);
      const semua = lihat.map((k) => ({ r: n(k, 'Sudah Ready'), b: n(k, 'Belum Ready'), l: n(k, 'Lunas'), t: n(k, 'Belum ditagihkan') }));
      if (semua.length > (window.__kartu?.length ?? 0)) window.__kartu = semua;
      const K = window.__kartu ?? [], jml = (f) => { const v = K.map(f).filter((x) => x > 0); return [v.length, v.reduce((a, b) => a + b, 0)]; };
      const ANGKA = { 'Lunas, belum dikirim': jml((k) => Math.min(k.r, k.l)), 'Ready, belum lunas': jml((k) => k.r - Math.min(k.r, k.l)), 'Ready, belum ditagih': jml((k) => Math.min(k.t, k.r - Math.min(k.r, k.l))), 'Belum ready, belum lunas': jml((k) => k.b) };
      for (const p of document.querySelectorAll('button, label, li')) {
        const t = isi(p); if (!/\d+ pembeli/.test(t) || t.length > 140) continue;
        const nama = Object.keys(ANGKA).find((x) => t.startsWith(x)) ?? (t.startsWith('Semua pembeli') ? 'semua' : null); if (!nama) continue;
        for (const e of p.querySelectorAll('*')) if (e.children.length === 0) { if (/^\d+ pembeli$/.test(isi(e))) setel(e, `${nama === 'semua' ? K.length : ANGKA[nama][0]} pembeli`); else if (nama !== 'semua' && /^\d+ pcs$/.test(isi(e))) setel(e, `${ANGKA[nama][1]} pcs`); }
      }
      for (const e of document.querySelectorAll('p, span, div')) if (/^Ready, belum ditagih · \d+ pembeli$/.test(isi(e)) && window.__kartu) setel(e, `Ready, belum ditagih · ${window.__kartu.filter((k) => Math.min(k.t, k.r - Math.min(k.r, k.l)) > 0).length} pembeli`);
    for (const b of document.querySelectorAll('button')) if (/^Orderan Saya ?\d+/.test(isi(b))) for (const e of b.querySelectorAll('span')) if (e.children.length === 0 && /^\d+\+?$/.test(isi(e))) setel(e, String(Math.max(6, window.__kartu?.length ?? 6)));
      for (const k of document.querySelectorAll('[data-list-anchor^="ship"]')) if (!k.dataset.tutup && !/^(Nisa|Tika)/.test(isi(k))) tutup(k);
      if (/pengiriman/.test(location.search)) for (const e of document.querySelectorAll('p, .animate-spin')) if (!e.dataset.tutup && (e.matches('.animate-spin') ? document.querySelector('[data-list-anchor^="ship"]') : /^\d+ pembeli punya lebih dari satu paket/.test(isi(e)))) { let r = e; while (r.matches('p, div') && r.parentElement && isi(r.parentElement) === isi(e) && isi(e)) r = r.parentElement; tutup(r); }
    }
    if (location.pathname === '/admin/orders/aktivitas') for (const e of document.querySelectorAll('p, span, div')) {
      const m = /^\S+ (?:memasukkan .* ke pesanan(nya)$|mengubah isi (pesanan) )/.exec(isi(e)) || /^\S+ .* ke pesanan ([^\n]+)$/.exec(isi(e)); if (!m || !/ ×\d+( |$)/.test(isi(e)) || isi(e).length > 160 || / (Ready|PO|PO-\w+)( |$)/.test(m[1])) continue;
      let r = e; while (r.parentElement && (r.parentElement.innerText.match(/(ke pesanan( .*|nya)|mengubah isi pesanan .*) *$/gm) || []).length < 2 && r.parentElement !== document.body) r = r.parentElement;
      if (!r.dataset.tutup && !/^(Tika|Nisa|Lina|Putri)$/.test(m[1])) tutup(r);
    }
    for (const b of document.querySelectorAll('button')) if (!b.dataset.tutup && /(OPEN PO|CLOSED PO|READY LENGKAP|READY SEBAGIAN|PROSES PRODUKSI|COMING SOON)/i.test(isi(b)) && !PRODUK.test(isi(b))) tutup(b);
    for (const b of document.querySelectorAll('button')) if (!b.dataset.tutup && /\d{4} · (Customer|Reseller|Agen|Distributor)/.test(isi(b)) && !/^(Tika|Nisa) (0899000012|08xx)/.test(isi(b))) tutup(b);
    if (/tagihan-|kirim/.test(location.pathname)) for (const e of document.querySelectorAll('section, div')) if (!e.dataset.tutup && /^Voucher Produk/.test(isi(e)) && !/Baris tagihan|Subtotal/.test(isi(e))) { tutup(e); break; }
  };
  const ganti = (s) => s.replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => (/^0899000012/.test(n) ? n : `08xx-xxxx-${n.slice(-4)}`)).replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => (/^62899000012/.test(n) ? n : `628xx-xxxx-${n.slice(-4)}`))
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/^Black \/ L$/, (n) => (sessionStorage.a08M ? 'Black / M' : n)).replace(/^Black \/ L ×1$/, (n) => (sessionStorage.a08M ? 'Black / M ×1' : n));
  const sapu = () => {
    if (!document.body) return; saring();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
