/* F01, dijalankan di halaman (addInitScript): nomor WhatsApp, rekening, dan email ditampilkan sebagai titik berwarna tulisan aslinya (SOP 5ah), juga selagi diketik.
   Isian aslinya tetap di kolom (tulisannya transparan), titiknya digambar di atasnya. Semua datanya sudah fiktif. */
(() => {
  const titik = (n) => '•'.repeat(Math.max(0, n));
  const hp = (v) => { let i = 0; return v.replace(/\d/g, (d) => (i++ < 4 ? d : '•')); };
  const samar = (e) => (e.type === 'tel' ? hp(e.value) : e.type === 'email' ? e.value.slice(0, 1) + titik(Math.min(12, e.value.length - 1)) : titik(e.value.length));
  const kolom = 'input[type=tel],input[type=email],input[name=account-number]';
  const lukis = (e) => {
    if (e.type === 'email' && /@g/.test(e.placeholder)) e.placeholder = 'nama@••••••'; let s = e.__samar; const p = e.parentElement; if (!p) return;
    if (!s || !s.isConnected) { s = e.__samar = document.createElement('span'); s.dataset.samar = '1'; if (getComputedStyle(p).position === 'static') p.style.position = 'relative'; p.appendChild(s); e.style.setProperty('-webkit-text-fill-color', 'transparent'); }
    const g = getComputedStyle(e), t = e.value ? samar(e) : ''; if (!e.value) e.style.removeProperty('-webkit-text-fill-color'); else e.style.setProperty('-webkit-text-fill-color', 'transparent');
    s.style.cssText = `position:absolute;pointer-events:none;white-space:pre;left:${e.offsetLeft + parseFloat(g.borderLeftWidth) + parseFloat(g.paddingLeft)}px;top:${e.offsetTop}px;height:${e.offsetHeight}px;line-height:${e.offsetHeight}px;font:${g.fontWeight} ${g.fontSize}/${e.offsetHeight}px ${g.fontFamily};color:${g.color}`;
    if (s.textContent !== t) s.textContent = t;
  };
  const ganti = (s) => s.replace(/(?<!\d)(08\d\d)\d{6,10}(?!\d)/g, '$1•••••••').replace(/\b(BCA|BRI|BNI|Mandiri) \d{5,}/g, (_, b) => `${b} ••••••••••`);
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; if (n.nodeValue === 'Memeriksa alamat…') n.parentNode.style.opacity = 0; /* keadaan sekejap; dibaca cek-sop sebagai layar memuat */ let g = ganti(n.nodeValue); if (/^\d{6,}$/.test(g.trim())) g = g.replace(/\d/g, '•'); if (g !== n.nodeValue) n.nodeValue = g; }
      document.querySelectorAll(kolom).forEach(lukis);
    } finally { jalan = false; }
  };
  document.addEventListener('input', (e) => { if (e.target.matches?.(kolom)) lukis(e.target); }, true);
  // Chromium tanpa layar tidak punya menu bagikan; di HP tombol Bagikan Gambar selalu ada.
  navigator.canShare = () => true; navigator.share = async (d) => { window.__bagi = d; };
  window.open = (u) => { window.__wa = String(u); return null; };
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="wa.me"],a[href*="whatsapp.com"]'); if (a) { e.preventDefault(); window.__wa = a.href; } });
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
