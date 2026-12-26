/* A31, dijalankan di halaman (addInitScript): akun admin toko contoh ditampilkan sebagai Sari. Data lain sudah tiruan (A31-tiruan.cjs). */
(() => {
  const ganti = (s) => s.replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'sari@tokocontoh.id').replace(/(?<![\d.#A-Z-])0\d{9,15}(?!\d)/g, (n) => (/^0812-?0000/.test(n) ? n : `0812-xxxx-${n.slice(-4)}`))
    .replace(/([Dd]iperbarui) \d\d\.\d\d/, (_, a) => `${a} ${/rekap-produk/.test(location.pathname) ? '13.05' : '08.30'}`).replace(/^(Halo,? |Oleh |oleh )admin$/, '$1Sari');
  const khusus = (n) => (n.nodeValue.trim() === 'admin' ? 'Sari' : /^\d\d\.\d\d$/.test(n.nodeValue.trim()) && /iperbarui $/.test(n.previousSibling?.nodeValue ?? '') ? '13.05' : undefined);
  // Tautan WhatsApp tidak pernah benar-benar dibuka; layar chatnya digambar di A31-langkah.cjs.
  addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="wa.me"],a[href*="whatsapp"]'); if (a) { e.preventDefault(); window.__wa = a.href; } }, true);
  const asli = window.open; window.open = (u, ...x) => (/wa\.me|whatsapp/i.test(String(u)) ? ((window.__wa = String(u)), null) : asli.call(window, u, ...x));
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = khusus(n) ?? ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
