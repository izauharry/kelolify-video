/* A13, dijalankan di halaman (addInitScript): di layar rekaman hanya tampil barang dan aturan contoh. Data uji lain disembunyikan, nomor HP
   disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const BARANG = /^(Tunik Kirana|Kerudung Kirana|Tunik Alesha|Gamis Zahira|Gamis Nadira|Gamis Safira)$/;
  const ATURAN = /^(Cuci Gudang Kirana|Hemat 10 Persen|Potong Ongkir|Paket Kirana|Beli 2 Gratis Kerudung|Grosir Tunik Kirana)$/;
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const daun = (a, re) => [...a.querySelectorAll('*')].some((e) => e.children.length === 0 && re.test(isi(e)));
  const saring = () => {
    const l = location.pathname;
    // Daftar aturan: kartu lain disembunyikan, hitungannya ikut yang tampil.
    if (/^\/admin\/(promo|voucher|bundling|hadiah|diskon-grosir)$/.test(l)) {
      let aktif = 0;
      for (const b of document.querySelectorAll('main a, main button')) {
        if (isi(b) !== 'Edit') continue;
        let k = b; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 10 && k.getBoundingClientRect().width >= 300)) k = k.parentElement;
        if (!k || k === document.body || k.dataset.tutup) continue;
        if (!daun(k, ATURAN)) tutup(k); else if (daun(k, /^(Aktif|Berjalan)$/i)) aktif++;
      }
      for (const e of document.querySelectorAll('main *')) if (e.children.length === 0) { const m = /^(\d+)( (kampanye|voucher|bundling|aturan hadiah|aturan) sedang (berjalan|aktif))$/.exec(isi(e)); if (m && m[1] !== String(aktif)) e.textContent = aktif + m[2]; }
    }
    // Pemilih produk satu layar: hanya barang contoh.
    const p = [...document.querySelectorAll('div.fixed.inset-0')].find((d) => /Pilih Produk/.test(d.innerText));
    if (p) {
      let n = 0;
      for (const c of p.querySelectorAll('input[type=checkbox], label, li, button')) {
        const k = c.closest('li, label') || c; if (k.dataset.tutup || !/Rp|—/.test(k.innerText) || !k.querySelector('img,svg')) continue;
        if (!daun(k, BARANG) && k.getBoundingClientRect().height > 60 && k.getBoundingClientRect().height < 200) tutup(k); else if (daun(k, BARANG)) k.dataset.lihat = '1';
      }
      n = p.querySelectorAll('[data-lihat]').length;
      for (const e of p.querySelectorAll('*')) if (e.children.length === 0 && /^\d+ tampil$/.test(isi(e)) && isi(e) !== `${n} tampil`) e.textContent = `${n} tampil`;
    }
    if (!l.startsWith('/admin')) for (const a of document.querySelectorAll('a[href*="/p"]')) if (/UJI/.test(a.innerText)) tutup(a);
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
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; }'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
