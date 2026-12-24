/* A07, dijalankan di halaman (addInitScript): di daftar PreOrder dan Produksi hanya tampil barang contoh serial admin; barang uji lain disembunyikan,
   angka jumlah dan angka saringan ikut kartu yang tampil, nomor HP disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah.
   Awas: barang yang disembunyikan tetap ada di halaman, jadi jangan pernah menekan Pilih Semua di daftar lalu menjalankan aksinya. */
(() => {
  // Tautan WhatsApp tidak pernah benar-benar dibuka: alamatnya disimpan di window.__wa, lalu langkah rekam menggambar tiruan layar chatnya.
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) { e.preventDefault(); window.__wa = a.href; } }, true);
  const buka = window.open; window.open = (u, ...x) => { if (WA.test(String(u))) { window.__wa = String(u); return null; } return buka.call(window, u, ...x); };
  const BARANG = /^(Gamis Safira( \(Ready\))?|Rok Nabila|Gamis Nadira|Tunik Salwa|Rok Amira|Gamis Aisyah)$/;
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const daun = (a, re) => [...a.querySelectorAll('*')].some((e) => e.children.length === 0 && re.test(isi(e)));
  const LABEL = { Lunas: /^Lunas$/, 'Belum Lunas': /^Belum Lunas$/, 'HPP Belum Diisi': /^HPP Belum Diisi$/, 'Harga Jual Belum Diisi': /^Harga Belum Ditentukan$/ };
  const angkaTerakhir = (b, v) => { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let x; while (w.nextNode()) if (/^\(?\d+\)?$/.test(w.currentNode.nodeValue.trim())) x = w.currentNode; if (x && x.nodeValue.replace(/\D/g, '') !== String(v)) x.nodeValue = x.nodeValue.replace(/\d+/, v); };
  const saring = () => {
    if (!/^\/admin\/(preorder|production|products)$/.test(location.pathname)) return;
    const lihat = [];
    for (const h of document.querySelectorAll('main a, main article, main li, main div')) {
      if (h.dataset.tutup) continue;
      if (h.dataset.lihat) { lihat.push(h); continue; }
      const s = getComputedStyle(h); if (parseFloat(s.borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340) continue;
      if (!h.querySelector('h2,h3,.font-extrabold') || !(/Tutup PO:|Duplikat/.test(h.innerText) || h.dataset.listAnchor)) continue;
      if (daun(h, BARANG)) { h.dataset.lihat = '1'; lihat.push(h); } else { h.dataset.tutup = '1'; h.style.setProperty('display', 'none', 'important'); }
    }
    for (const e of document.querySelectorAll('main span')) if (e.children.length === 0 && /^\(\d+\)$/.test(isi(e)) && isi(e) !== `(${lihat.length})`) e.textContent = `(${lihat.length})`;
    if (location.pathname === '/admin/products') {
      for (const b of document.querySelectorAll('main button')) { const m = /^(Pre-order|Ready Stock|Arsip)\s*\d+$/.exec(isi(b)); if (m) angkaTerakhir(b, { 'Pre-order': 3, 'Ready Stock': 2, Arsip: 3 }[m[1]]); }
      return;
    }
    const kunci = location.pathname + (new URLSearchParams(location.search).get('sub') ?? ''); window.__semua ??= {};
    if (lihat.length >= (window.__semua[kunci]?.Semua ?? 0)) window.__semua[kunci] = { Semua: lihat.length, ...Object.fromEntries(Object.entries(LABEL).map(([n, re]) => [n, lihat.filter((k) => daun(k, re)).length])) };
    for (const b of document.querySelectorAll('main button')) { const m = /^(Semua|Lunas|Belum Lunas|HPP Belum Diisi|Harga Jual Belum Diisi) ?\(?\d+\)?$/.exec(isi(b)); if (m) angkaTerakhir(b, window.__semua[kunci][m[1]]); }
  };
  const ganti = (s) => s.replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`).replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return; saring();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Bulatan saklar (Toggle di ProductForm) tidak punya `left`, jadi tampil keluar dari jalurnya di Chrome; di rekaman ditaruh di tempatnya.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; }'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
