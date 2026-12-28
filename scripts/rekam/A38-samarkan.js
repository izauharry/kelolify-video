/* A38, dijalankan di halaman (addInitScript): nomor HP dan email ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah). Nomornya sudah tiruan. Data uji toko contoh di halaman lain
   memakai A01-samarkan.js (dipasang di A38-langkah.cjs). Saklar Kedaluwarsa Poin di aplikasi tergencet di layar 390 px; di rekaman lebarnya dikembalikan ke ukuran saklar lain. */
(() => {
  const ganti = (s) => s.replace(/\b([a-z])[\w.-]*@[\w.-]+/gi, '$1•••••').replace(/(?<!\d)(08\d\d)\d{6,10}(?!\d)/g, '$1•••••••');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { const c = document.createElement('style'); c.textContent = 'button[aria-pressed][aria-label].w-11{flex-shrink:0}'; document.head.appendChild(c); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
