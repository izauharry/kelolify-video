/* Pengganti layar kirim ep3, ep7, A08: nomor, alamat, kecamatan jadi titik (SOP 5ah) dan angka keranjang disamakan dengan rekaman lama yang disambung. localStorage.__p2 = '3' | '7' | '8' | '9'. */
(() => {
  const EP = () => { try { return localStorage.__p2; } catch { return ''; } };
  const T = '•'.repeat(11);
  const samar = (s) => s.replace(/\b(SPX)ID\d{8,}(\d\d)\b/g, '$1••••••••$2').replace(/(?<!\d)(08\d\d)\d{6,11}(?!\d)/g, '$1•••••••').replace(/Jl\. [A-Z][a-z]+ No\. \d+(, RT \d+\/RW \d+)?/g, 'Jl. ••••••••').replace(/Kec\. (?!•)[A-Z][a-z]+/g, 'Kec. ••••••')
    .replace(/^(Coblong|Sukajadi|Cicendo|Lowokwaru|Ngaliyan|Gubeng|Cibeunying \w+|[A-Z][a-z]+)(, )(Bandung|Malang|Kota \w+|Semarang|Surabaya)(, Jawa \w+)?( \d{5})?$/, (_, a, b, k, p = '', z = '') => `${T} ${k}${p}${z ? ' ••••••' : ''}`).replace(/^(Lowokwaru|Coblong|Sukajadi)$/, 'Kec. ••••••');
  const GANTI = {
    3: [[/^Rima Hijab Store$/, 'Rima'], [/\d item · 5 pcs/, '4 item · 5 pcs'], [/276\.250/, '918.850'], [/300\.250/, '942.850'], [/4 alamat/, '2 alamat'], [/^4$/, '2', 'ALAMAT TERSIMPAN'], [/^3$/, '1', 'DROPSHIP'], [/DROPSHIP · 3/i, (m) => m.replace('3', '1')], [/^1,\d+ kg$/, '1,8 kg']],
    7: [[/\d item · 5 pcs/, '1 item · 5 pcs'], [/4 alamat/, '3 alamat'], [/^4$/, '3', 'ALAMAT TERSIMPAN'], [/^3$/, '2', 'DROPSHIP'], [/DROPSHIP · 3/i, (m) => m.replace('3', '2')], [/^1,\d+ kg$/, '1,3 kg'], [/^Rumah$/, 'Rumah Baru'], [/^Rumah — Rima/, 'Rumah Baru — Rima'], [/^Bu Wati/, 'Rumah'], [/Wati Rahayu/, 'Rima'], [/Semarang, Jawa Tengah/, 'Bandung, Jawa Barat']],
    8: [[/1 item · 1 pcs/, '2 item · 2 pcs'], [/200\.000/, '410.000'], [/248\.000/, '458.000'], [/^Berat produk 500 g\.?$/, 'Terisi dari berat produk (1,1 kg). Boleh diubah.']], 9: [],
  };
  const SEMBUNYI = { 3: /^(Bu Wati|Mbak Dewi) — /, 7: /^Mbak Dewi — / };
  const TOMBOL = () => { if (EP() === '8') for (const e of document.querySelectorAll('button')) if (/^Pakai \d+ g$/.test(e.innerText.trim())) e.style.display = 'none'; };
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), ep = EP();
      while (w.nextNode()) {
        const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; let g = n.nodeValue;
        const sudah = n.__p2 === g; if (!sudah) { for (const [a, b, dekat] of GANTI[ep] || []) if (!dekat || (n.parentElement.textContent || '').toUpperCase().includes(dekat)) g = g.replace(a, b); }
        g = samar(g); if (g !== n.nodeValue) { n.nodeValue = g; } n.__p2 = g;
        if (SEMBUNYI[ep]?.test(n.parentElement?.innerText || '')) n.parentElement.closest('div.relative')?.style.setProperty('display', 'none');
      }
      TOMBOL();
      for (const e of document.querySelectorAll('[placeholder]')) { const g = samar(e.placeholder); if (g !== e.placeholder) e.placeholder = g; }
    } finally { jalan = false; }
  };
  const isian = () => {
    for (const e of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]), textarea')) {
      const g = /^08\d{3,}$/.test(e.value) ? e.value.slice(0, 4) + '•'.repeat(Math.min(7, e.value.length - 4)) : samar(e.value); let l = e.__lapis;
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
