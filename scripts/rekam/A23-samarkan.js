/* A23, dijalankan di halaman (addInitScript): nomor rekening, HP, email, dan nomor pesanan panjang ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah).
   Hanya tampilan di peramban perekam yang berubah. Nama uji toko contoh diganti oleh A01-samarkan.js (dipasang di A23-langkah.cjs). */
(() => {
  const ganti = (s) => s.replace(/\b([a-zA-Z])[\w.-]*@[\w.-]+/g, '$1•••••').replace(/(?<![\d.,#])\+?(08\d\d|628\d)[\dx-]{5,12}(?!\d)/g, '$1•••••••').replace(/08xx[x\d*-]+/g, '08•••••••••').replace(/(?<![\d.,#])\d{9,20}(?!\d)/g, '••••••••••');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
      for (const t of document.querySelectorAll('textarea[placeholder]')) { const g = t.placeholder.replace(/\b(?=\w*\d{5})\w{11,}\b/g, (x) => x.slice(0, 3) + '•'.repeat(8)); if (g !== t.placeholder) t.placeholder = g; }
    } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
