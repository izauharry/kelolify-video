/* A37, dijalankan di halaman (addInitScript): nomor rekening, nomor HP, dan email ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah). Nomornya sudah tiruan;
   hanya tampilan di peramban perekam yang berubah. Data uji toko contoh di halaman lain memakai A01-samarkan.js (dipasang di A36-langkah.cjs). */
(() => {
  const ganti = (s) => s.replace(/\b(BCA|BRI|BNI|Mandiri)(\s+)\d{8,16}\b/g, (_, b, j) => `${b}${j}••••••••••`).replace(/\b([a-z])[\w.-]*@[\w.-]+/gi, '$1•••••').replace(/\b2099001\b/g, '•••••••').replace(/https:\/\/[\w.-]+\/api\/[\w/-]+/g, 'https://••••••••••').replace(/^contoh\.mitrahub\.id$/, '••••••••••').replace(/(?<!\d)(08\d\d)\d{6,10}(?!\d)/g, '$1•••••••');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } for (const t of document.querySelectorAll('textarea[placeholder]')) { const g = t.placeholder.replace(/\d{12,}/g, (x) => x.slice(0, 4) + '•'.repeat(8)); if (g !== t.placeholder) t.placeholder = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
