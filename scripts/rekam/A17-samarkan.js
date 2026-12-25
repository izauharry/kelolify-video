/* A17, dijalankan di halaman (addInitScript): keterangan teknis "(tanpa store_id)" di kartu katalog tidak ikut terekam. Hanya di browser perekam. */
(() => {
  const sapu = () => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/ ?\(tanpa store_id\)/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/ ?\(tanpa store_id\)/g, ''); } };
  // Panel "Mencari kecamatan…" (tampil sekejap saat mengetik) tidak ikut terekam (cek-sop 4d).
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'div:has(> p[role=status] > .animate-spin), p[role=status]:has(> .animate-spin) { visibility: hidden !important; }'; document.head.append(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
