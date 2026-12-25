/* A19, dijalankan di halaman (addInitScript): hanya barang, sesi, dan riwayat milik episode ini yang tampil. Data toko tidak berubah.
   Riwayat opname yang boleh tampil: dibuat 25 Des 2026 mulai 01.00 WIB (sebelumnya = percobaan dan uji lama). */
(() => {
  const BARANG = /^(Khimar Hanum|Khimar Salma|Gamis Aisyah|Gamis Safira|Gamis Aruna|Hijab Voal|Tunik Alesha|Rok Laila)$/, WAKTU = /25 Des 2026,? (0[1-9]|1\d|2[0-3])\./, SESI = /^Rak Khimar$/;
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const teks = (e, t) => { if (e && isi(e) !== t) e.textContent = t; };
  const saring = () => {
    const l = location.pathname;
    if (l === '/admin/stok') for (const a of document.querySelectorAll('article[data-list-anchor]')) { const n = a.querySelector('span.truncate'); if (n) a.style.display = BARANG.test(n.textContent.trim()) ? '' : 'none'; }
    if (l === '/admin/stok/opname') for (const e of document.querySelectorAll('main article, main li, main div')) {
      if (e.dataset.tutup || !/^(Import|Export|Scan Opname|Opname|Shopee|TikTok)\b/.test(isi(e)) || !/varian/.test(isi(e)) || !/\d{4}, \d\d\.\d\d/.test(isi(e)) || isi(e).length > 330) continue;
      if (parseFloat(getComputedStyle(e).borderTopLeftRadius) >= 6 && !WAKTU.test(isi(e))) tutup(e);
    }
    if (l === '/admin/stok/opname/scan') {
      for (const b of document.querySelectorAll('main button')) if (/ \d+ varian( nonaktif)?$/.test(isi(b)) && !/^(Khimar (Hanum|Salma)|Gamis (Aisyah|Safira|Aruna)|Hijab Voal|Tunik Alesha|Rok Laila) /.test(isi(b))) tutup(b);
      for (const a of document.querySelectorAll('main section')) {
        const h = a.querySelector('h3'); if (!h) continue;
        if (/^riwayat sesi/i.test(isi(h))) tutup(a);
        if (/^sesi berjalan/i.test(isi(h))) { let n = 0; for (const k of a.querySelectorAll('article')) if (SESI.test(isi(k.querySelector('p')))) n++; else tutup(k); teks(h, `SESI BERJALAN (${n})`); }
      }
    }
    if (l === '/admin/laporan/stok-opname') {
      for (const e of document.querySelectorAll('main article, main li, main a, main div')) {
        if (e.dataset.tutup || !/^(Import Excel|Scan|Halaman Stok)\b/.test(isi(e)) || !/varian/.test(isi(e)) || !/\d{4} \d\d\.\d\d/.test(isi(e)) || isi(e).length > 260) continue;
        if (parseFloat(getComputedStyle(e).borderTopLeftRadius) >= 6 && !WAKTU.test(isi(e))) tutup(e);
      }
      // Dua percobaan sebelum episode (00.16 dan 00.17) tidak ditampilkan, jadi jumlahnya ikut disesuaikan.
      const G = [[/^4 pcs$/, '2 pcs'], [/^(−?Rp\s)200\.000$/, '$1100.000'], [/3 sesi dibatalkan/, '1 sesi dibatalkan']];
      for (const p of document.querySelectorAll('main p, main h2, main h3')) if (/^6 sesi opname$/i.test(isi(p))) teks(p, '3 sesi opname');
      const w = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; for (const [a, b] of G) if (a.test(n.nodeValue.trim())) n.nodeValue = n.nodeValue.replace(new RegExp(a.source.replace(/^\^|\$$/g, ''), a.flags), b); }
    }
    if (l === '/admin/laporan') for (const p of document.querySelectorAll('main p, main h2, main h3')) if (/^terakhir dibuka$/i.test(isi(p))) tutup(p.parentElement.children.length <= 3 ? p.parentElement : p);
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    saring(); window.__lagi?.();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Bug aplikasi: kolom cari di halaman Stok tidak mau mengecil, jadi halamannya melebar 444 px di HP.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'main input[placeholder^="Cari produk"]{min-width:0;width:100%}'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
