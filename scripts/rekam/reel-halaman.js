/* Dijalankan di halaman (addInitScript) oleh reel.cjs: pencari elemen dan gulir yang posisinya diatur per bingkai. */
(() => {
  window.__cari = (d) => {
    const pola = d.re ? new RegExp(d.re, d.f || '') : null;
    let akar = document.body;
    if (d.dalam) { akar = window.__cari({ ...d.dalam }); if (!akar) return null; }
    const tampak = (e) => { const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
    const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
    const cocok = (e) => { const t = isi(e); return pola ? pola.test(t) : t === d.t; };
    let h;
    if (d.css) h = [...akar.querySelectorAll(d.css)].filter((e) => tampak(e) && ((!d.t && !pola) || cocok(e)));
    else { h = [...akar.querySelectorAll('*')].filter((e) => tampak(e) && cocok(e)); h = h.filter((e) => ![...e.children].some((c) => h.includes(c))); }
    let e = h.at(d.n ?? 0);
    if (!e) return null;
    if (d.naik === 'tombol') e = e.closest('button,a,label,[role=tab],[role=button]') || e;
    else if (d.naik === 'kartu') { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= (d.lebar ?? 300))) k = k.parentElement; if (k && k !== document.body) e = k; }
    else if (typeof d.naik === 'number') for (let i = 0; i < d.naik; i++) e = e.parentElement;
    return e;
  };
  const halus = (u) => (u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2);
  let T = [];
  window.__posisi = (u) => { const k = halus(u); for (const [p, a, x, z] of T) p[a] = x + (z - x) * k; };
  window.__siapKe = (y) => { const h = document.scrollingElement, ke = Math.max(0, Math.min(h.scrollHeight - innerHeight, y)); T = [[h, 'scrollTop', scrollY, ke]]; return Math.abs(ke - scrollY) > 2 ? Math.round(ke - scrollY) : 0; };
  /** Siapkan gulir (wadah terdekat, baris menyamping, atau halaman) supaya pusat elemen berada di y. */
  window.__siapGeser = (e, y) => {
    T = []; let vertikal = false;
    for (let p = e.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 2) { const b = e.getBoundingClientRect(), q = p.getBoundingClientRect(); const ke = Math.max(0, Math.min(p.scrollWidth - p.clientWidth, p.scrollLeft + b.left + b.width / 2 - q.left - q.width / 2)); if (Math.abs(ke - p.scrollLeft) > 2) T.push([p, 'scrollLeft', p.scrollLeft, ke]); }
      if (!vertikal && /(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2 && p !== document.body && p !== document.documentElement) { vertikal = true; const b = e.getBoundingClientRect(); const ke = Math.max(0, Math.min(p.scrollHeight - p.clientHeight, p.scrollTop + b.top + b.height / 2 - y)); if (Math.abs(ke - p.scrollTop) > 2) T.push([p, 'scrollTop', p.scrollTop, ke]); }
      if (s.position === 'fixed') vertikal = true;
    }
    if (getComputedStyle(e).position === 'fixed') vertikal = true;
    const h = document.scrollingElement;
    if (!vertikal && y >= 0) { const b = e.getBoundingClientRect(); const ke = Math.max(0, Math.min(h.scrollHeight - innerHeight, scrollY + b.top + b.height / 2 - y)); if (Math.abs(ke - scrollY) > 2) T.push([h, 'scrollTop', scrollY, ke]); }
    return T.length ? Math.round(T.at(-1)[3] - T.at(-1)[2]) : 0;
  };
})();
