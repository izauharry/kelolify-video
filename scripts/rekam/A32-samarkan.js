/* A32, dijalankan di halaman (addInitScript): surel admin, nomor HP, dan nama uji toko contoh ditampilkan dengan data contoh. Paket episode lain
   sudah disaring di A32-tiruan.cjs. Hanya tampilan di peramban perekam, data toko tidak berubah. */
(() => {
  const NAMA = ['Salma', 'Nadia', 'Farah', 'Winda', 'Mira', 'Tari', 'Yuni', 'Dian', 'Hana', 'Lilis'], peta = {}; let ke = 0;
  const ganti = (s) => s.replace('Rani Amelia', 'Bayu Saputra')
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/0?8990000122(57\d)/g, (_, a) => `081200001${a}`)
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => (/^0812-?0000/.test(n) ? n : `0812-xxxx-${n.slice(-4)}`))
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `62812-xxxx-${n.slice(-4)}`)
    .replace(/^(Diperbarui) \d\d\.\d\d/, '$1 13.05').replace(/(Siap Kirim sejak \d+ \w+) \d\d\.\d\d/, '$1 11.30')
    .replace(/^\d+( pengiriman · \w+ 2026)$/, '3$1').replace(/^(Isi Resi \()\d+\)$/, '$13)')
    .replace(/^UJI [A-Z]+\d* ?\d{4} ?\S*$/, (x) => (peta[x] ??= NAMA[ke++ % NAMA.length])).replace(/UJI [A-Z]+\d* ?\d{4} /g, '').replace(/\[WL\] /g, '');
  /** Nama "admin" (akun toko contoh) jadi nama orang; jam rekam malam jadi jam kerja sesuai cerita. */
  const khusus = (n) => { const t = n.nodeValue.trim(), o = n.parentElement;
    if (t === 'admin') return location.pathname !== '/admin/account' ? 'Sari' : getComputedStyle(o).textTransform === 'uppercase' ? 'Admin' : 'Bayu';
    if (/^(Diperbarui )?\d\d\.\d\d( ·)?$/.test(t) && /^Diperbarui/.test(o.textContent.trim())) return n.nodeValue.replace(/\d\d\.\d\d/, '13.05');
    if (/^(Siap Kirim sejak|Ditandai Siap Kirim)/.test(o.textContent.trim())) return n.nodeValue.replace(/\d\d\.\d\d/, '11.30').replace(/admin$/, 'Sari'); };
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = khusus(n) ?? ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
