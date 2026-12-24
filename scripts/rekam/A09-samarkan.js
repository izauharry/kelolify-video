/* A09, dijalankan di halaman (addInitScript): di daftar Tagihan hanya tampil pelanggan contoh episode ini (Maya, Wulan, Ratna) dan beberapa kartu uji lama
   yang namanya diganti; sisanya disembunyikan dan hitungannya ikut. Nomor HP disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) { e.preventDefault(); window.__wa = a.href; } }, true);
  const buka = window.open; window.open = (u, ...x) => { if (WA.test(String(u))) { window.__wa = String(u); return null; } return buka.call(window, u, ...x); };
  const KITA = /a0588998-eab0|ba9b9e1c-d0ab|c436676e-d6a3/, HP = /(?<![\d.#])(?:0\d{9,15}|62\d{9,13}|08xx-xxxx-\d{4})(?!\d)/, HP_KITA = /(?:0899000012|62899000012|08xx-xxxx-)251[1-4](?!\d)/;
  // Kartu lama yang ikut tampil supaya daftarnya punya contoh Lewat tempo, Saldo, dan Lunas semua; hanya dilihat.
  const LAMA = { '7e8788de-18d7': 'Citra', '1745f5b4-821c': 'Hana', '0b6e7998-25ed': 'Dewi', '82801e8a-2c80': 'Nadia', '9c5d68c0-f1d3': 'Intan' };
  const NAMA = { 'UJI S12 1123 Dina': 'Citra', 'UJI S31 1105 Agen': 'Hana', Budi: 'Rani', Hari: 'Nadia', 'UJI S40 1112 Tamu DP Tutup': 'Lia Amalia', 'UJI S39 1112 Tamu Tiga': 'Desi Ratri', 'UJI S39 1112 Tamu Banyak': 'Vina Aulia' };
  const CAD = ['Yuni Sari', 'Mega Putri', 'Novi Rahayu', 'Gita Lestari', 'Winda Ayu', 'Eka Sari'], peta = {}; let ke = 0;
  const nama = (n) => NAMA[n] ?? (peta[n] ??= CAD[ke++ % CAD.length]);
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const tulis = (e, s) => { if (isi(e) !== s) e.textContent = s; };
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const kartuDari = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  const saring = () => {
    const l = location.pathname; if (!l.startsWith('/admin')) return;
    if (l === '/admin/invoices') {
      let ada = 0;
      for (const a of document.querySelectorAll('main a[href*="/admin/invoices/reseller/"]')) {
        const h = a.getAttribute('href'), lama = Object.keys(LAMA).find((i) => h.includes(i));
        if (KITA.test(h) || lama) ada++; else if (/bukti bayar menunggu/.test(isi(kartuDari(a) ?? a))) continue; else tutup(a);
      }
      for (const e of document.querySelectorAll('main p, main span, main div')) if (isi(e).length < 90 && /^\d+ bukti bayar menunggu konfirmasi di luar Orderan Saya\./.test(isi(e))) tutup(isi(e.parentElement).length < 90 ? e.parentElement : e);
      // Penanda muat halaman berikutnya di dasar daftar tidak ikut terekam.
      if (ada) for (const e of document.querySelectorAll('main *')) if (isi(e) === 'Memuat tagihan…') { tutup(e); for (const p of [e, ...e.querySelectorAll('.animate-spin')]) p.classList.remove('animate-spin'); }
      if (ada) for (const e of document.querySelectorAll('main span, main p')) if (!e.children.length && /^\d+ (reseller|pelanggan)$/.test(isi(e))) tulis(e, isi(e).replace(/^\d+/, ada));
    }
    if (l === '/admin/invoices/aktivitas') for (const e of document.querySelectorAll('main [data-list-anchor^="act:"]')) if (/UJI|Asisten/.test(isi(e))) tutup(e);
    // Pemilih pelanggan di Buat Tagihan: nama yang sama milik episode lain disembunyikan.
    for (const e of document.querySelectorAll('.fixed button')) if (HP.test(isi(e)) && !HP_KITA.test(isi(e)) && isi(e).length < 90) tutup(e.closest('li') ?? e);
    for (const e of document.querySelectorAll('main p, main span, main h1, main h2, main h3, main div, header *, .fixed p, .fixed span')) if (!e.children.length && (/^UJI\b/.test(isi(e)) || (/^(Budi|Hari)$/.test(isi(e)) && l === '/admin/invoices'))) tulis(e, nama(isi(e)));
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`).replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { saring(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
