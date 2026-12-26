/* A34, dijalankan di halaman (addInitScript): surel admin, nomor HP, dan nama uji toko contoh ditampilkan dengan data contoh.
   Hanya tampilan di peramban perekam, data toko tidak berubah. */
(() => {
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) e.preventDefault(); }, true);
  const NAMA = ['Salma', 'Nadia', 'Farah', 'Winda', 'Mira', 'Tari', 'Yuni', 'Dian', 'Hana', 'Lilis'], peta = {}; let ke = 0;
  const ganti = (s) => s
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/0?8990000123401/g, '081200003401')
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => (/^08120000/.test(n) ? n : `0812-xxxx-${n.slice(-4)}`))
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `62812-xxxx-${n.slice(-4)}`)
    .replace(/^UJI [A-Za-z]+\d*( .*)?$/, (x) => (peta[x] ??= NAMA[ke++ % NAMA.length]));
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    // Kartu Voucher Produk di Buat Tagihan berisi voucher uji episode lain: tidak ditampilkan.
    try { for (const e of document.querySelectorAll('main p, main h2, main h3, main span')) if (/^Voucher Produk/.test(e.textContent.trim())) { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; if (k && k !== document.body && !/Baris tagihan/.test(k.textContent)) k.style.setProperty('display', 'none', 'important'); }
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
