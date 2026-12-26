/* A30, dijalankan di halaman (addInitScript): akun admin toko contoh tampil sebagai Maya, nomor HP dan email akun asli ditutup.
   Produk uji lain disaring dari jawaban server oleh siap() di A30-langkah.cjs. Data toko tidak berubah. */
(() => {
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/2 merek( yang)? Anda/g, '1 merek$1 Anda')
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'maya@tokocontoh.id')
    .replace(/oleh admin \(admin\)/g, 'oleh Maya')
    .replace(/^(\s*(?:.*(?:·|—|[Oo]leh) )?)admin(\s*| \(Anda\).*| ·.*)$/, '$1Maya$2');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
