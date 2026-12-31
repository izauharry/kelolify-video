/* Ep16 (dan pelanggan contoh bernama UJI …: awalannya dibuang), dijalankan di halaman (addInitScript): nomor resi, HP, dan contoh isian ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah). Datanya sudah tiruan. */
(() => {
  const ganti = (s) => s.replace(/UJI \w+ \d{4} /g, '').replace(/\b(SPX)ID\d{8,}(\d\d)\b/g, '$1••••••••$2').replace(/(?<!\d)(08\d\d)\d{6,10}(?!\d)/g, '$1•••••••').replace(/\b(BCA|BRI|BNI|BSI|Mandiri) \d{8,}/g, '$1 ••••••••••').replace(/Jl\. Melati No\. 5, Kec\. Coblong/g, 'Jl. ••••••••');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      // Pelanggan contoh Rani lama (UJI S75) disembunyikan dari daftar supaya hanya ada satu Rani.
      if (/^\/admin\/invoices\/?$/.test(location.pathname)) for (const e of document.querySelectorAll('main *')) if (!e.children.length && /^UJI S75/.test(e.textContent)) { let c = e; while (c.parentElement && c.offsetHeight < 110) c = c.parentElement; c.style.display = 'none'; }
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
      for (const e of document.querySelectorAll('[placeholder]')) { const g = ganti(e.placeholder); if (g !== e.placeholder) e.placeholder = g; }
    } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
