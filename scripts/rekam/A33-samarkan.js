/* A33, dijalankan di halaman (addInitScript): di layar rekaman hanya tampil barang contoh serial admin, merek lain di daftar pilihan
   disembunyikan, nomor HP dan email akun asli ditutup. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const BARANG = /^(Sarimbit Kinanti|Gamis Kinanti|Tunik Kinanti|Gamis Nadira|Rok Laila|Gamis Nayra|Tunik Alena|Tunik Salwa|Rok Amira)$/;
  // Bagian 1 direkam sesudah produknya ada, padahal di cerita belum dibuat: disembunyikan dari daftar selama penanda ini menyala.
  const belum = () => localStorage.getItem('a33-belum') === '1';
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const daun = (a, re) => [...a.querySelectorAll('*')].some((e) => e.children.length === 0 && re.test(isi(e)));
  const saring = () => {
    const l = location.pathname;
    // Pusat Tindakan: daftar pelanggan disembunyikan; Harga Belum Diisi menyisakan satu barang coba yang namanya diganti Khimar Kinanti.
    if (l === '/admin/pusat-tindakan') { for (const e of document.querySelectorAll('main *')) if (e.children.length === 0 && isi(e) === 'Kerjakan Dulu') { let k = e; while (k && parseFloat(getComputedStyle(k).borderTopLeftRadius) < 12) k = k.parentElement; tutup(k); } }
    if (l === '/admin/pusat-tindakan/harga-belum-diisi') for (const a of document.querySelectorAll('main article')) if (!/Khimar Kinanti|UJI T4 1207/.test(a.innerText)) tutup(a);
    if (/^\/admin\/pusat-tindakan/.test(l)) for (const e of document.querySelectorAll('main *')) if (e.children.length === 0) { if (/^3 produk · 8 pcs/.test(isi(e))) e.textContent = '1 produk · 2 pcs menunggu harga'; if (isi(e) === 'terlama 42 hari') e.textContent = 'terlama 19 hari'; }
    if (/^\/admin\/(preorder|products)$/.test(l)) {
      let ada = 0;
      for (const h of document.querySelectorAll('main a, main article, main li, main div')) {
        if (h.dataset.tutup) continue;
        if (h.dataset.lihat) { ada++; continue; }
        const s = getComputedStyle(h); if (parseFloat(s.borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340) continue;
        if (!h.querySelector('h2,h3,.font-extrabold') || !(/Tutup PO:|Duplikat/.test(h.innerText) || h.dataset.listAnchor)) continue;
        if (daun(h, BARANG) && !(belum() && daun(h, /Kinanti$/))) { h.dataset.lihat = '1'; ada++; } else tutup(h);
      }
      if (l === '/admin/preorder') for (const e of document.querySelectorAll('main span, main label')) if (/^\(\d+\)$/.test(isi(e)) && e.children.length === 0 && isi(e) !== `(${ada})`) e.textContent = `(${ada})`;
      if (l === '/admin/products') for (const b of document.querySelectorAll('main button')) if (/^Pre-order ?\d+$/.test(isi(b))) for (const e of b.querySelectorAll('span')) if (e.children.length === 0 && /^\d+$/.test(isi(e)) && isi(e) !== String(ada)) e.textContent = String(ada);
    }
  };
  const ganti = (s) => s
    .replace(/UJI T4 1207 Gamis PO/g, 'Khimar Kinanti')
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    saring();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; }'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
