/* A35, dijalankan di halaman (addInitScript): nama uji, surel admin, nomor HP, alamat, dan resi tampil dengan data contoh/titik (SOP 5ah).
   Hanya tampilan di peramban perekam, data toko tidak berubah. */
(() => {
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) e.preventDefault(); }, true);
  window.open = () => null;
  const NAMA = ['Salma', 'Nadia', 'Farah', 'Mira', 'Tari', 'Dian', 'Hana', 'Lilis', 'Putri', 'Aulia', 'Laila', 'Intan'], peta = {}; let ke = 0;
  const titik = '•'; const ganti = (s) => s
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id')
    .replace(/(?<![\d.#A-Z•])(08\d{2})\d{5,11}(?!\d)/g, (n, a) => a + titik.repeat(7))
    .replace(/(?<![\d.#])62(8\d{2})\d{6,11}(?!\d)/g, (n, a) => `62${a}` + titik.repeat(7))
    .replace(/\bJ[XPO]\d{6,}\b/g, 'JX' + titik.repeat(7))
    .replace(/\bJl\.? [^,\n]+/g, 'Jl. ' + titik.repeat(6))
    .replace(/Coblong/g, titik.repeat(6)).replace(/\b40131\b/g, titik.repeat(5))
    .replace(/UJI [A-Z0-9]+( [A-Z0-9]*\d+)?( [A-Za-z]+\d*)?/g, (x) => (peta[x] ??= NAMA[ke++ % NAMA.length]));
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
