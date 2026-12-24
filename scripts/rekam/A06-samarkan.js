/* A06 (halaman laptop), dijalankan di halaman (addInitScript): di layar rekaman hanya tampil barang contoh serial admin. Barang uji lain disembunyikan, nama
   merek lain di daftar pilihan diganti nama fiktif, nomor HP disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const BARANG = /^(Tunik Alesha|Gamis Nadira|Gamis Nayra|Gamis Zahira|Gamis Aisyah|Hijab Voal)$/, MEREK = ['Aleyna', 'Kirana Style', 'Lashira', 'Maheera', 'Safiyya', 'Zameera'];
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const daun = (a, re) => [...a.querySelectorAll('*')].some((e) => e.children.length === 0 && re.test(isi(e)));
  const saring = () => {
    const l = location.pathname;
    if (/^\/admin\/(preorder|products)$/.test(l)) {
      let ada = 0;
      for (const h of document.querySelectorAll('main a, main article, main li, main div')) {
        if (h.dataset.tutup) continue;
        if (h.dataset.lihat) { ada++; continue; }
        const s = getComputedStyle(h); if (parseFloat(s.borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340) continue;
        if (!h.querySelector('h2,h3,.font-extrabold') || !/Tutup PO:|Duplikat/.test(h.innerText)) continue;
        if (daun(h, BARANG)) { h.dataset.lihat = '1'; ada++; } else tutup(h);
      }
      // Angka di tab daftar Produk ikut jumlah kartu yang tampil (Arsip tidak dibuka di episode ini).
      if (l === '/admin/products') for (const b of document.querySelectorAll('main button')) { const m = /^(Pre-order|Ready Stock|Arsip)\s*\d+$/.exec(isi(b)); if (!m) continue; const n = { 'Pre-order': '1', 'Ready Stock': '2', Arsip: '3' }[m[1]]; for (const e of b.querySelectorAll('span')) if (e.children.length === 0 && /^\d+$/.test(isi(e)) && isi(e) !== n) e.textContent = n; }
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
    // Dialog "Salin aturan dari produk lain": hanya barang contoh serial.
    const dlg = document.querySelector('[aria-label="Salin aturan dari produk lain"]');
    if (dlg) for (const b of dlg.querySelectorAll('li, button')) { if (/Tutup|Batal|Salin aturan$/.test(isi(b)) || !isi(b) || b.closest('header')) continue; if (b.querySelector('p,span') && !daun(b, BARANG)) tutup(b); }
    // Beranda toko: barang uji tidak tampil.
    if (!l.startsWith('/admin')) for (const a of document.querySelectorAll('a[href*="/p"]')) if (/UJI/.test(a.innerText)) tutup(a);
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    saring(); lencana();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Latar dialog tabel v2 kena jarak antar kartu (margin atas 16 px), jadi menyisakan garis putih di atas layar; di rekaman menutup penuh.
  // Bulatan saklar (Toggle di ProductForm) tidak punya `left`, jadi tampil keluar dari jalurnya di Chrome; di rekaman ditaruh di tempatnya.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; } .fixed.inset-0 { margin: 0 !important; }'; document.head.appendChild(s); };
  // Lencana hitungan di menu kiri dan lonceng berasal dari data uji: disamakan dengan toko kecil.
  const lencana = () => { for (const e of document.querySelectorAll('aside span, nav span, header span')) if (e.children.length === 0 && /^99\+$/.test(isi(e))) e.textContent = '3'; };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
