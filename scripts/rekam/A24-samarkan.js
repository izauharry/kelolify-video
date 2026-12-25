/* A24 (Kasir di laptop), dijalankan di halaman (addInitScript). Hanya tampilan di browser perekam, data toko tidak berubah: nomor HP dan email disamarkan, lencana
   data uji dikecilkan, kolom kanan Kasir tidak menggencet Catatan dan Bayar di layar pendek (temuan aplikasi), struk dibuka di jendela kecil yang ikut terpotret. */
(() => {
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const ganti = (s) => s.replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`).replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    for (const e of document.querySelectorAll('aside span, nav span, header span')) if (e.children.length === 0 && /^(99\+|1?\d\d)$/.test(isi(e))) e.textContent = '3';
    if (!location.pathname.startsWith('/admin')) for (const a of document.querySelectorAll('a[href*="/p"]')) if (/UJI/.test(a.innerText)) a.style.setProperty('display', 'none', 'important');
    if (location.pathname === '/admin') for (const e of document.querySelectorAll('main *')) if (e.children.length === 0 && /update di website Anda$/.test(isi(e))) { const k = e.closest('[class*=rounded]'); if (k) k.style.setProperty('display', 'none', 'important'); }
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  const gaya = () => {
    const s = document.createElement('style');
    s.textContent = `[class*="grid-cols-[1fr_400px]"] > div:last-child > * { flex-shrink: 0; } [class*="grid-cols-[1fr_400px]"] > div:last-child .bg-shell p.truncate, [class*="92px"] p.text-rose-600.truncate { white-space: normal; }
      ::-webkit-scrollbar { width: 0; height: 0; }
      #struk { position: fixed; z-index: 2147483000; left: 350px; top: 26px; width: 420px; height: 588px; background: #fff; border-radius: 10px; box-shadow: 0 0 0 1px rgba(0,0,0,.18), 0 24px 60px rgba(0,0,0,.45); overflow: hidden; display: flex; flex-direction: column; }
      #struk header { height: 34px; background: #e9e9ee; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; font: 600 13px Inter, sans-serif; color: #222126; } #struk header button { border: 0; background: none; font-size: 18px; } #struk iframe { flex: 1; border: 0; }
      #pilihan { position: fixed; z-index: 2147483000; background: #fff; border: 1px solid #b9b8c2; border-radius: 6px; box-shadow: 0 10px 28px rgba(0,0,0,.22); padding: 4px 0; font: 600 14px Inter, sans-serif; color: #222126; } #pilihan div { padding: 7px 12px; } #pilihan div.ya { background: #2F6BDE; color: #fff; }
      #label { position: fixed; z-index: 2147483000; left: 196px; top: 372px; width: 310px; background: #fff; border: 1px solid #c9c8d0; border-radius: 10px; box-shadow: 0 14px 34px rgba(0,0,0,.2); padding: 16px 20px 14px; text-align: center; font: 700 16px Inter, sans-serif; color: #222126; } #label small { display: block; font-weight: 600; font-size: 13px; } #label svg { display: block; margin: 10px auto 6px; } #label i { position: absolute; left: 12px; right: 12px; top: 92px; height: 3px; background: #ff2a2a; box-shadow: 0 0 10px 2px rgba(255,42,42,.65); }`;
    document.head.appendChild(s);
  };
  // Tombol Cetak membuka jendela baru; di rekaman jendelanya digambar di atas halaman, isinya struk aslinya.
  const buka = window.open.bind(window);
  window.open = (u, n, f) => {
    if (!/width=420/.test(f || '')) return buka(u, n, f);
    document.getElementById('struk')?.remove();
    const d = document.createElement('div'); d.id = 'struk'; d.innerHTML = '<header><span></span><button type="button" aria-label="Tutup struk">×</button></header><iframe></iframe>'; document.body.appendChild(d);
    const tutup = () => d.remove(); d.querySelector('button').addEventListener('click', tutup);
    const doc = d.querySelector('iframe').contentDocument;
    return { closed: false, focus() {}, print() {}, close: tutup, document: { open: () => doc.open(), write: (h) => { doc.write(h); d.querySelector('span').textContent = doc.title; }, close: () => doc.close() } };
  };
  // Pencari elemen: { struk: true } = isi jendela struk.
  const cari = window.__cari;
  window.__cari = (d) => (d.struk ? document.querySelector('#struk iframe')?.contentDocument.body ?? null : cari(d));
  /** Daftar pilihan <select> tidak ikut terpotret, jadi digambar di bawahnya. */
  window.__pilihan = (e) => {
    const b = e.getBoundingClientRect(), d = document.createElement('div'); d.id = 'pilihan'; document.getElementById('pilihan')?.remove();
    for (const o of e.options) { const x = document.createElement('div'); x.textContent = o.textContent; if (o.selected) x.className = 'ya'; d.appendChild(x); }
    document.body.appendChild(d); const t = d.getBoundingClientRect().height; d.style.cssText = `left:${b.left}px;min-width:${b.width}px;top:${b.bottom + t + 4 > innerHeight ? b.top - t - 2 : b.bottom + 2}px`;
  };
  /** Label barang yang sedang di-scan (ilustrasi). */
  window.__label = (nama, varian, sku, polos) => {
    document.getElementById('label')?.remove(); if (!nama) return;
    const d = document.createElement('div'); d.id = 'label'; let x = 0, g = '', a = 7;
    while (x < 250) { a = (a * 73 + 41) % 101; const w = 1.6 + (a % 3) * 1.5; g += `<rect x="${x}" width="${w}" height="54"/>`; x += w + 1.8 + (a % 4) * 1.1; }
    d.innerHTML = `<span></span><small></small><svg width="256" height="54" viewBox="0 0 256 54" fill="#222126">${g}</svg><small></small>${polos ? '' : '<i></i>'}`;
    d.querySelector('span').textContent = nama; const s = d.querySelectorAll('small'); s[0].textContent = varian; s[1].textContent = sku; document.body.appendChild(d);
  };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
