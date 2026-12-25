/* Dijalankan di halaman (addInitScript). A25: ajakan pasang aplikasi, hitung mundur, dan pesan "Memuat" sekejap tidak tampil; merek uji disaring. */
(() => {
  // Tanpa service worker: halaman yang diambilnya melewati jawaban tiruan.
  if (navigator.serviceWorker) { navigator.serviceWorker.getRegistrations().then((r) => r.forEach((x) => x.unregister())).catch(() => {}); navigator.serviceWorker.register = () => new Promise(() => {}); }
  // Pesan berhasil di Tampilan Website hilang sesudah 3,5 detik: ditahan sampai perekam selesai memotretnya.
  const asli = window.setTimeout.bind(window), tahan = [];
  window.setTimeout = (f, ms, ...a) => { if (ms === 3500 && /settings\/tampilan/.test(location.pathname)) { tahan.push(f); return 0; } return asli(f, ms, ...a); };
  window.__lepasPesan = () => tahan.splice(0).forEach((f) => f());
  const TIPE = /^(SCRIPT|STYLE)$/;
  const ganti = (s) => s.replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, '081200001111').replace(/(?<![\d.#])\+?62\d{8,13}(?!\d)/g, '6281200001111').replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    // Ajakan memasang aplikasi (HP) dan barang uji di daftar merek.
    for (const e of document.querySelectorAll('.fixed')) if (!e.dataset.tutup && /^Pasang .*(Layar Utama|aplikasi|Android|iPhone)/is.test(e.innerText.trim())) { e.dataset.tutup = '1'; e.style.setProperty('display', 'none', 'important'); }
    for (const e of document.querySelectorAll('button, a, option')) if (!e.dataset.tutup && /\bUJI\b/.test(e.textContent) && e.textContent.length < 60) { e.dataset.tutup = '1'; e.style.setProperty('display', 'none', 'important'); }
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (TIPE.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
