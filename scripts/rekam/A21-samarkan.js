/* A21, dijalankan di halaman (addInitScript): surel admin, nomor HP, dan nama uji toko contoh ditampilkan dengan data contoh. Di Scan Packing dan
   Pengiriman hanya tampil paket Ratih dan beberapa paket uji lama yang namanya diganti. Hanya tampilan di peramban perekam, data toko tidak berubah. */
(() => {
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const NAMA = ['Salma', 'Nadia', 'Farah', 'Winda', 'Mira', 'Tari', 'Yuni', 'Dian', 'Hana', 'Lilis'], peta = {}; let ke = 0;
  const ganti = (s) => s
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => (/^0812-?0000/.test(n) || n === '081234567890' ? n : `08xx-xxxx-${n.slice(-4)}`))
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`);
  window.__a21nama = (s) => (peta[s] ??= NAMA[ke++ % NAMA.length]);
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { window.__a21saring?.(isi); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
