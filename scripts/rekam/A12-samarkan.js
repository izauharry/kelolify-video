/* A12, dijalankan di halaman (addInitScript): nama uji, admin uji, email, dan nomor HP lama diganti nama fiktif di layar rekaman. Data daftar pelanggan
   diganti lewat A12-data.cjs. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const NAMA = ['Ratna Dewanti', 'Bella Amira', 'Hana Pertiwi', 'Citra Maharani', 'Yuni Astuti', 'Laila Fitri', 'Dina Oktavia', 'Intan Permata', 'Wina Lestari', 'Aulia Rahma', 'Nadia Safira', 'Tiara Anggun', 'Mega Puspita', 'Rani Kusuma', 'Sinta Amalia', 'Fira Nabila'];
  const peta = {}; let n = 0;
  const nama = (s) => (peta[s] ??= NAMA[n++ % NAMA.length]);
  const LAMA = /^(Dewi|Budi|Rina|Sari|Maya|Lina|Putri|Wulan|Lestari|Andi|Rima|Nina Kartika|Bu Sinta|Dewi Anggraini)$/;
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const LENCANA = /^(admin|Admin Contoh|Contoh Admin)$/;
  const saring = () => {
    const l = location.pathname;
    // Manajemen Admin: hanya Dewi (yang login) dan Siska.
    if (/admin-management/.test(l)) {
      for (const h of document.querySelectorAll('main article, main section, main div')) {
        if (h.dataset.lihat || parseFloat(getComputedStyle(h).borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340 || !/Pelanggan di-handle/.test(h.innerText)) continue;
        if ((h.innerText.match(/Pelanggan di-handle/g) || []).length > 1) continue;
        const t = h.innerText; h.dataset.lihat = '1';
        if (!/admin@(kelolify\.com|tokocontoh)|^\s*Siska/m.test(t)) h.style.setProperty('display', 'none', 'important');
      }
    }
  };
  const ganti = (s, p) => {
    const t = s.trim();
    if (LENCANA.test(t) && getComputedStyle(p).textTransform !== 'uppercase') {
      if (/rounded-full/.test(p.className)) p.style.setProperty('background', '#4c1d95', 'important'); // warna lencana Dewi, sama dengan di Daftar Pelanggan
      return s.replace(t, 'Dewi');
    }
    if (/^UJI\b/.test(t)) return s.replace(t, nama(t));
    if (/^\/admin\/(orders|invoices|pusat-tindakan)/.test(location.pathname) && LAMA.test(t) && !p.closest('[class*="rounded-full"]')) return s.replace(t, nama(t + p.closest('a')?.getAttribute('href')));
    return s
      .replace(/Orderan dari \d+ pelanggan( dan \d+ merek)?/, 'Orderan dari 46 pelanggan')
      .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => (/^(08990000122601|089900001288|0899000010\d{4})$/.test(n) ? n : `08xx-xxxx-${n.slice(-4)}`))
      .replace(/[\w.]+@kelolify\.com/g, 'dewi@tokocontoh.id').replace(/([\w.]+)@mitrahub\.\w+/g, '$1@tokocontoh.id');
  };
  /** Hitungan di saklar Orderan Saya dan "n reseller" ikut jumlah pelanggan contoh. */
  const hitung = () => { if (/^\/admin\/orders/.test(location.pathname)) for (const b of document.querySelectorAll('main button, button')) if (/^Orderan Saya/.test(isi(b))) for (const e of b.querySelectorAll('span')) { const n = e.firstChild; if (n?.nodeType === 3 && /^\d+$/.test(n.nodeValue.trim()) && n.nodeValue !== '38') n.nodeValue = '38'; } };
  const sapu = () => {
    if (!document.body) return; saring(); hitung();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode, p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || p.closest('#lapis')) continue; const g = ganti(n.nodeValue, p); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
