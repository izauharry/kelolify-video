/* A03, dijalankan di halaman (addInitScript): di layar rekaman hanya tampil data contoh episode ini. Pelanggan dan barang uji lain
   disembunyikan, akun lama yang namanya sama (Rina, Sari, Dewi) juga, nomor HP disamarkan. Hanya tampilan di browser perekam. */
(() => {
  // Daftar putih: baris pelanggan bernomor HP selain tiga pelanggan contoh (akhiran 2401, 2402, 2403) selalu disembunyikan.
  const HP = /(?<![\d.#])(?:0\d{9,15}|62\d{9,13}|08xx-xxxx-\d{4})(?!\d)/, HP_KITA = /(?:0899000012|62899000012|08xx-xxxx-)240[123](?!\d)/;
  const ID_LAMA = /6909bf62-b457|9ffbddd6-feb6|588c885d-41fe|af844a0c-5b8a/;
  const ID_KITA = /fa65358e-68f7-412e|7d329ad7-7a08-429e|0b6e7998-25ed-4417/;
  const BARANG_KITA = /^(Gamis Aisyah|Hijab Voal)$/;
  const isi = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
  const kartuDari = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  /** Daftar pelanggan/barang: baris yang bukan milik episode ini disembunyikan. */
  const saring = () => {
    const l = location.pathname;
    // Daftar PO dan produksi: hanya barang episode ini.
    if (/^\/admin\/(preorder|production|produksi|products)$/.test(l)) {
      for (const h of document.querySelectorAll('main a, main article, main li, main div')) {
        if (h.dataset.tutup || h.dataset.lihat) continue;
        const s = getComputedStyle(h); if (parseFloat(s.borderTopLeftRadius) < 10 || h.getBoundingClientRect().width < 340) continue;
        const nama = h.querySelector('h2,h3,p.font-extrabold,.font-extrabold'); if (!nama || !/Tutup PO:|pcs|Duplikat/.test(h.innerText)) continue;
        if (![...h.querySelectorAll('*')].some((e) => e.children.length === 0 && BARANG_KITA.test(isi(e)))) tutup(h); else h.dataset.lihat = '1';
      }
    }
    // Chip hitungan di Produksi ikut kartu yang tampil.
    if (/^\/admin\/(preorder|production)$/.test(l)) {
      const kartu = [...document.querySelectorAll('[data-lihat]')].filter((k) => k.getClientRects().length && !k.parentElement.closest('[data-lihat]'));
      if (kartu.length) for (const b of document.querySelectorAll('main button')) {
        const m = /^(Semua|Lunas|Belum Lunas|HPP Belum Diisi|Harga Jual Belum Diisi)\s*\d+$/.exec(isi(b)); if (!m) continue;
        const n = String(m[1] === 'Semua' ? kartu.length : kartu.filter((k) => [...k.querySelectorAll('span')].some((e) => isi(e) === m[1])).length);
        for (const e of b.querySelectorAll('span')) if (e.children.length === 0 && /^\d+$/.test(isi(e)) && isi(e) !== n) e.textContent = n;
      }
    }
    // Angka "Pilih Semua (n)" ikut jumlah kartu yang tampil.
    if (l === '/admin/preorder') for (const e of document.querySelectorAll('main span')) if (/^\(\d+\)$/.test(isi(e))) { const n = `(${document.querySelectorAll('[data-lihat] input[type=checkbox]').length})`; if (isi(e) !== n) e.textContent = n; }
    // Daftar per pelanggan (Tagihan, Keep & Kirim, Saldo): hanya Rina, Sari, Dewi; angka "n reseller" ikut jumlah yang tampil.
    if (/^\/admin\/(invoices|orders|saldo)$/.test(l)) {
      let ada = 0;
      for (const a of document.querySelectorAll('main a[href]')) {
        const h = a.getAttribute('href');
        if (/dana-kembali/.test(h)) { tutup(a); continue; }
        if (!/[0-9a-f]{8}-[0-9a-f]{4}/.test(h) || a.getBoundingClientRect().width < 300 && !a.dataset.tutup) continue;
        if (ID_KITA.test(h)) ada++; else tutup(a);
      }
      if (ada) for (const e of document.querySelectorAll('main span, main p')) if (e.children.length === 0 && /^\d+ (reseller|pelanggan)$/.test(isi(e))) { const n = isi(e).replace(/^\d+/, ada); if (isi(e) !== n) e.textContent = n; }
      if (ada) for (const b of document.querySelectorAll('button')) if (/^(Orderan Saya|Semua Orderan)/.test(isi(b))) for (const e of b.querySelectorAll('span')) { const n = e.firstChild; if (n?.nodeType === 3 && /^\d+$/.test(n.nodeValue.trim()) && n.nodeValue !== String(ada)) n.nodeValue = ada; }
    }
    // Papan Pengiriman: hitungan di chip ikut jumlah paket yang tampil, keterangan gabung paket orang lain disembunyikan.
    if (l === '/admin/orders' && /tab=pengiriman/.test(location.search)) {
      const paket = [...document.querySelectorAll('main p, main span')].filter((e) => e.children.length === 0 && /^08xx-xxxx-240[123]$/.test(isi(e)) && !e.closest('[data-tutup]') && e.getClientRects().length).length;
      for (const p of document.querySelectorAll('main p')) if (/^\d+ pembeli punya lebih dari satu paket/.test(isi(p))) tutup(p);
      if (paket) for (const b of document.querySelectorAll('main button')) if (/^(Orderan Saya|Ready Lengkap)\b/.test(isi(b))) for (const e of b.querySelectorAll('span')) { const n = e.firstChild; if (n?.nodeType === 3 && /^\d+$/.test(n.nodeValue.trim()) && n.nodeValue !== String(paket)) n.nodeValue = paket; }
    }
    // Pemilih produk (Tambah Produk / Pesanan): hanya barang episode ini.
    for (const b of document.querySelectorAll('.fixed button')) if (!b.dataset.tutup && b.getBoundingClientRect().width >= 300 && /(READY LENGKAP|READY SEBAGIAN|OPEN PO|CLOSED PO|DALAM PRODUKSI|SEDANG PRODUKSI|HABIS|Wajib DP)$/i.test(isi(b)) && ![...b.querySelectorAll('*')].some((e) => e.children.length === 0 && BARANG_KITA.test(isi(e)))) tutup(b);
    // Pemilih pelanggan (Pesanan Manual) dan daftar pelanggan: baris orang lain.
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const kena = [];
    while (w.nextNode()) { const v = w.currentNode.nodeValue; if (/^\s*UJI\b/.test(v) || (HP.test(v) && !HP_KITA.test(v))) kena.push(w.currentNode.parentElement); }
    if (/^\/admin\/(orders|customers|invoices|saldo)/.test(l)) for (const e of kena) { if (e.closest('[data-tutup]')) continue; const b = e.closest('button,a'); const k = kartuDari(e); tutup(b && b.getBoundingClientRect().width >= 300 ? b : k); }
    for (const a of document.querySelectorAll('a[href]')) if (ID_LAMA.test(a.getAttribute('href'))) tutup(a.getBoundingClientRect().width >= 300 ? a : kartuDari(a));
  };
  const ganti = (s) => s
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/0\d{3}\*+(\d{4})/g, '08xx****$1')
    .replace(/[\w.]+@kelolify\.com/g, 'admin@tokocontoh.id')
    .replace(/[\w.]+@mitrahub\.\w+/g, (e) => `${e.split('@')[0]}@tokocontoh.id`);
  const sapu = () => {
    if (!document.body) return;
    saring();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, v = n.nodeValue;
      if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue;
      const g = ganti(v); if (g !== v) { if (!n.parentNode.dataset.asli) n.parentNode.dataset.asli = v; n.nodeValue = g; }
    }
  };
  window.__sapu = sapu;
  // Bulatan saklar (Toggle di ProductForm) tidak punya `left`, jadi tampil keluar dari jalurnya di Chrome; di rekaman ditaruh di tempatnya.
  const gaya = () => { const s = document.createElement('style'); s.textContent = 'button[role=switch] > span.absolute[style*=translateX] { left: 0; }'; document.head.appendChild(s); };
  const pasang = () => { gaya(); sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
