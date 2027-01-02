/* A41 (sama dengan A20 baru; jamnya dari A41-jam.js yang dipasang A41-langkah.cjs), dijalankan di halaman (addInitScript): resi, alamat, nomor HP, dan surel ditampilkan titik (SOP 5ah), akun admin tampil sebagai Sari. */
(() => {
  const T = '••••••••', ganti = (s) => s.replace(/SPXID\d+/g, `SPXID${T}`).replace(/\bJX\d{6,}/g, `JX${T}`).replace(/Jl\. [A-Z]\w+ No\. \d+/g, 'Jl. ••••••').replace(/[\w.+-]+@[\w-]+\.\w+/g, 's•••••').replace(/(?<![\d.#A-Z-])0\d{9,15}(?!\d)/g, '0899•••••••').replace(/^(Halo,? |Oleh |oleh )admin$/, '$1Sari');
  const khusus = (n) => (n.nodeValue.trim() === 'admin' ? 'Sari' : undefined);
  const bukaTab = window.open; window.open = (u, ...x) => { window.__buka = String(u); return window.__bukaTab === 'asli' ? bukaTab.call(window, u, ...x) : { closed: false, close() {}, focus() {}, opener: null, location: { href: '', replace() {} }, document: { write() {}, close() {}, open() {}, title: '' }, print() {}, addEventListener() {} }; };
  addEventListener('click', (e) => { const a = e.target.closest?.('a[target="_blank"],a[href*="shipping/label/file"]'); if (a) { e.preventDefault(); window.__buka = a.href; } }, true);
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = khusus(n) ?? ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
