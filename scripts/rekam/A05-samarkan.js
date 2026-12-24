/* A05, dijalankan di halaman (addInitScript): di layar rekaman hanya tampil barang contoh serial admin. Barang uji lain disembunyikan, nama
   merek lain di daftar pilihan diganti nama fiktif, nomor HP disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const BARANG = /^(Gamis Nadira|Tunik Salwa|Rok Amira|Khimar Hanum|Tunik Alesha|Gamis Nayra|Gamis Aisyah|Hijab Voal)$/, MEREK = ['Aleyna', 'Kirana Style', 'Lashira', 'Maheera', 'Safiyya', 'Zameera'];
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const daun = (a, re) => [...a.querySelectorAll('*')].some((e) => e.children.length === 0 && re.test(isi(e)));
  const saring = () => {
    const l = location.pathname;
    if (l === '/') for (const e of document.querySelectorAll('main a, main button')) if (/^(Setelan Anak Laki-laki|Tas)$/.test(isi(e))) tutup(e);
    if (l === '/') for (const h of document.querySelectorAll('h2,h3')) if (/^(Merek|Terakhir Dilihat|Produk Terbaru|Rekomendasi)$/.test(isi(h))) tutup(h.closest('section') || h.parentElement?.parentElement);
    if (/^\/admin\/(preorder|products|production)$/.test(l)) {
      let ada = 0;
      for (const h of document.querySelectorAll('main a, main article, main li, main div')) {
        if (h.dataset.tutup) continue;
        if (h.dataset.lihat) { ada++; continue; }
        const s = getComputedStyle(h); if (parseFloat(s.borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340) continue;
        if (!h.querySelector('h2,h3,.font-extrabold') || !(/Tutup PO:|Duplikat/.test(h.innerText) || h.dataset.listAnchor)) continue;
        if (daun(h, BARANG) && !(localStorage.getItem('tanpaSalwa') && daun(h, /^(Tunik Salwa|Rok Amira)$/))) { h.dataset.lihat = '1'; ada++; } else tutup(h);
      }
      for (const e of document.querySelectorAll('main span')) if (e.children.length === 0 && /^\(\d+\)$/.test(isi(e)) && isi(e) !== `(${ada})`) e.textContent = `(${ada})`;
      // Angka saringan Produksi ikut kartu contoh yang tampil (satu produk uji lama harganya juga kosong, tidak dihitung).
      if (/tab=produksi/.test(location.search)) for (const b of document.querySelectorAll('main button')) {
        const m = /^(Semua|Lunas|Belum Lunas|HPP Belum Diisi|Harga Jual Belum Diisi) ?(\d+)$/.exec(isi(b)); if (!m) continue; const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let x; while (w.nextNode()) if (/^\d+$/.test(w.currentNode.nodeValue.trim())) x = w.currentNode;
        if (x && x.nodeValue !== x.__kita) { const v = m[1].startsWith('Harga') ? Math.max(0, +m[2] - 1) : { Semua: 2, Lunas: 0, 'Belum Lunas': 2, 'HPP Belum Diisi': 2 }[m[1]]; x.nodeValue = x.__kita = String(v); }
      }
      // Angka di tab daftar Produk ikut jumlah kartu yang tampil (Arsip tidak dibuka di episode ini).
      if (l === '/admin/products') for (const b of document.querySelectorAll('main button')) { const m = /^(Pre-order|Ready Stock|Arsip)\s*\d+$/.exec(isi(b)); if (!m) continue; const n = ((localStorage.getItem('tanpaSalwa') ? { 'Pre-order': '2', 'Ready Stock': '2', Arsip: '3' } : 0) || (localStorage.getItem('nadiraTutup') ? { 'Pre-order': '1', 'Ready Stock': '2', Arsip: '4' } : { 'Pre-order': '2', 'Ready Stock': '2', Arsip: '3' }))[m[1]]; for (const e of b.querySelectorAll('span')) if (e.children.length === 0 && /^\d+$/.test(isi(e)) && isi(e) !== n) e.textContent = n; }
    }
    // Daftar pilihan Brand: nama merek lain diganti nama fiktif.
    if (/^\/admin\/products\/(new|[0-9a-f-]+\/edit)/.test(l)) {
      const kolom = document.querySelector('input[placeholder="Cari brand…"]'), kartu = kolom?.closest('.rounded-2xl');
      if (kartu) {
        let i = 0;
        for (const b of kartu.querySelectorAll('button')) {
          const e = [...b.querySelectorAll('span,p')].concat(b).find((x) => x.children.length === 0 && isi(x).length > 1); if (!e || /Buat brand|Naura Daily/.test(isi(b))) continue;
          const n = MEREK[i++]; if (!n) tutup(b); else if (isi(e) !== n) e.textContent = n;
        }
      }
    }
    // Beranda toko: barang uji tidak tampil.
    if (!l.startsWith('/admin')) for (const a of document.querySelectorAll('a[href*="/product/"]')) if (a.querySelector('img') && !daun(a, BARANG)) tutup(a);
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    saring();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Bulatan saklar (Toggle di ProductForm) tidak punya `left`, jadi tampil keluar dari jalurnya di Chrome; di rekaman ditaruh di tempatnya.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; }'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();

/* Hitung mundur berhenti saat window.__beku, lonceng tidak berkedip, foto geser langsung dimuat: potret cepat diam. */
(() => {
  const asli = window.setInterval; window.setInterval = (f, ms, ...a) => asli(typeof f === 'function' && ms === 1000 ? (...x) => { if (!window.__beku) f(...x); } : f, ms, ...a);
  asli(() => { if (location.pathname.startsWith('/admin')) return; for (const e of document.querySelectorAll('svg.animate-pulse')) e.classList.remove('animate-pulse'); for (const i of document.querySelectorAll('img[loading=lazy]')) i.loading = 'eager'; if (performance.now() > 3500) window.__beku = true; }, 150);
})();
