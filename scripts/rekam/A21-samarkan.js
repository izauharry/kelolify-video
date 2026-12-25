/* A21, dijalankan di halaman (addInitScript): surel admin, nomor HP, dan nama uji toko contoh ditampilkan dengan data contoh. Di Scan Packing dan
   Pengiriman hanya tampil paket Ratih dan beberapa paket uji lama yang namanya diganti. Hanya tampilan di peramban perekam, data toko tidak berubah. */
(() => {
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const NAMA = ['Salma', 'Nadia', 'Farah', 'Winda', 'Mira', 'Tari', 'Yuni', 'Dian', 'Hana', 'Lilis'], peta = {}; let ke = 0;
  const ganti = (s) => s
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => (/^0812-?0000/.test(n) || n === '081234567890' ? n : `08xx-xxxx-${n.slice(-4)}`))
    .replace(/UJI [A-Z]+\d* ?\d{4} /g, '').replace(/\[WL\] /g, '').replace(/Jl\. Uji Coba No\. 1 RT 01 RW 02( \(data uji, bukan alamat sungguhan\))?/g, 'Jl. Melati Raya No. 8 RT 01 RW 02').replace(/ ?\(data uji, bukan alamat sungguhan\)/g, '')
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`);
  window.__a21nama = (s) => (peta[s] ??= NAMA[ke++ % NAMA.length]);
  // Daftar Pengiriman: paket Ratih + paket uji lama yang diberi nama contoh; sisanya disembunyikan. Nama uji di layar lain diganti nama contoh.
  const LAMA = { E6FD96A2: 'Salma', CE499EAE: 'Nita', CB4B5894: 'Yuli', A84B9C3C: 'Wina', '5DCAEADB': 'Desi', '543E443B': 'Mega', '2B500AC6': 'Rika', '2F90DD81': 'Yanti', E7158FCC: 'Rina' };
  const tulis = (e, s) => { if (isi(e) !== s) e.textContent = s; }, daun = (a) => [...a.querySelectorAll('*')].filter((e) => !e.children.length && !/^(SCRIPT|STYLE|OPTION)$/.test(e.nodeName));
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const kartuDari = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  window.__a21saring = () => {
    if (!location.pathname.startsWith('/admin')) return;
    if (location.pathname === '/admin/orders') for (const e of document.querySelectorAll('main *')) {
      if (e.children.length > 2) continue; const m = /^No\. Kirim: ?#([0-9A-F]{8})/i.exec(isi(e)); if (!m) continue;
      const k = kartuDari(e), n = LAMA[m[1].toUpperCase()]; if (!k || k.dataset.tutup) continue; if (!n && !/2522(?!\d)|Ratih/.test(isi(k))) { tutup(k); continue; }
      if (n) for (const d of daun(k)) { if (isi(d) === 'Ratih') tulis(d, n); if (/^UJI [A-Z]/.test(isi(d)) && !/×|—/.test(isi(d))) tulis(d, n); else if (/^Tujuan: ?(UJI|Jl\. ?Uji|—)/.test(isi(d))) tulis(d, isi(d).replace(/^(Tujuan: ?).*?( · .*)?$/, `$1${n}$2`)); }
    }
    for (const e of daun(document.body)) if (/^UJI [A-Z]/.test(isi(e)) && !/×|—/.test(isi(e))) tulis(e, window.__a21nama(isi(e)));
  };
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { window.__a21saring?.(isi); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
