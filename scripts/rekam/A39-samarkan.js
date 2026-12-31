/* A39 (pelanggan contoh UJI …: awalannya dibuang), dijalankan di halaman (addInitScript): nomor resi, HP, dan contoh isian ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah). Datanya sudah tiruan. */
(() => {
  const ganti = (s) => s.replace(/UJI \w+ \d{4} /g, '').replace(/\b(SPX)ID\d{8,}(\d\d)\b/g, '$1••••••••$2').replace(/(?<!\d)(08\d\d)\d{6,10}(?!\d)/g, '$1•••••••').replace(/\b(BCA|BRI|BNI|BSI|Mandiri) \d{8,}/g, '$1 ••••••••••').replace(/Jl\. [A-Z][a-z]+ No\. \d+/g, 'Jl. ••••••••').replace(/Kec\. [A-Z][a-z]+/g, 'Kec. ••••••').replace(/^(Coblong|Ngaliyan|Gubeng)(, )/, 'Kec. ••••••$2').replace(/· (Coblong|Ngaliyan|Gubeng)\b/g, '· Kec. ••••••');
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
  /** Isian (nilai input) tidak bisa diganti tanpa mengubah datanya, jadi tulisannya dibuat bening dan ditimpa salinan yang bertitik. */
  const isian = () => {
    for (const e of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]), textarea')) {
      const g = /^08\d{3,}$/.test(e.value) ? e.value.slice(0, 4) + '•'.repeat(Math.min(7, e.value.length - 4)) : ganti(e.value); let l = e.__lapis;
      if (g === e.value) { if (l) { l.remove(); e.__lapis = null; e.style.webkitTextFillColor = ''; } continue; }
      if (!l || !l.isConnected) { l = document.createElement('div'); l.setAttribute('aria-hidden', 'true'); e.parentElement.appendChild(l); e.__lapis = l; if (getComputedStyle(e.parentElement).position === 'static') e.parentElement.style.position = 'relative'; e.style.webkitTextFillColor = 'transparent'; }
      const c = getComputedStyle(e), a = e.getBoundingClientRect(), b = e.parentElement.getBoundingClientRect();
      Object.assign(l.style, { margin: '0', position: 'absolute', left: `${a.left - b.left}px`, top: `${a.top - b.top}px`, width: `${a.width}px`, height: `${a.height}px`, boxSizing: 'border-box', padding: c.padding, border: `${c.borderTopWidth} solid transparent`, font: c.font, letterSpacing: c.letterSpacing, color: c.color, display: e.tagName === 'TEXTAREA' ? 'block' : 'flex', alignItems: 'center', whiteSpace: e.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre', overflow: 'hidden', pointerEvents: 'none', overflowWrap: 'break-word', lineHeight: c.lineHeight });
      if (l.dataset.g !== g) { l.textContent = g; l.dataset.g = g; }
      l.scrollTop = e.scrollTop;
    }
    requestAnimationFrame(isian);
  };
  const pasang = () => { isian(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
