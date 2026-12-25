/* A27, dijalankan di halaman (addInitScript): hanya data milik episode ini yang tampil. Data toko tidak berubah.
   Pembelian percobaan (dibuat sebelum episode, semuanya Dibatalkan) disembunyikan; mutasi lama di Saldo Bank ditutup. */
(() => {
  const COBA = /^purchase:(2fbe5c76|79ab0692|616cdd73|e04aed61)/, BARANG = /^(Khimar (Medina|Hanum|Salma)|Gamis (Aisyah|Safira|Aruna|Zahra)|Hijab Voal|Tunik (Alesha|Salma)|Rok Laila|Pashmina Kaira)$/;
  const saring = () => {
    const l = location.pathname;
    if (l === '/admin/pembelian') for (const a of document.querySelectorAll('a[data-list-anchor]')) if (COBA.test(a.dataset.listAnchor)) a.style.display = 'none';
    if (l === '/admin/stok') for (const a of document.querySelectorAll('article[data-list-anchor]')) { const n = a.querySelector('span.truncate'); if (n) a.style.display = BARANG.test(n.textContent.trim()) ? '' : 'none'; }
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    saring(); window.__lagi?.();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Bug aplikasi: kolom cari di halaman Stok tidak mau mengecil, jadi halamannya melebar 444 px di HP.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'main input[placeholder^="Cari produk"]{min-width:0;width:100%}'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
