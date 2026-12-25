/* A22, dijalankan di halaman (addInitScript): hanya pelanggan, paket, retur, dan merek milik episode ini yang tampil; data uji lama disembunyikan, nomor HP
   disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) e.preventDefault(); }, true);
  const buka = window.open; window.open = (u, ...x) => (WA.test(String(u)) ? null : buka.call(window, u, ...x));
  const isi = (e) => (e?.textContent ?? '').replace(/\s+/g, ' ').trim();
  const tulis = (e, s) => { if (e && isi(e) !== s) e.textContent = s; };
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const buka1 = (k) => { if (k?.dataset.tutup) { delete k.dataset.tutup; k.style.removeProperty('display'); } };
  const saringKartu = (k, tampil) => (tampil ? buka1(k) : tutup(k));
  const kartu = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.offsetWidth >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  const kotak = (s) => [...document.querySelectorAll(`main ${s}.rounded-lg.border.shadow-sm`)];
  const UJI = /\bUJI\b/, TAMU = /UJI S44 Tamu 01/;
  const NAMA = ['Nita', 'Yuli', 'Desi', 'Mega', 'Rika', 'Yanti', 'Rina', 'Novi'];
  const saring = () => {
    const l = location.pathname; if (!l.startsWith('/admin')) return;
    // Dikemas: delapan paket teratas tampil dengan nama contoh (daftar yang kosong memicu "Memuat" terus); sisanya disembunyikan.
    if (l === '/admin/orders' && /sub=dikemas|tab=pengiriman$/.test(location.search)) {
      let ke = 0;
      for (const e of document.querySelectorAll('main *')) {
        if (e.children.length > 2 || !/^No\. Kirim: ?#[0-9A-F]{8}/.test(isi(e))) continue; const k = e.closest('[data-tutup]') ?? kartu(e); if (!k) continue; if (k.dataset.no === undefined) k.dataset.no = ke; const no = +k.dataset.no; ke = Math.max(ke, no + 1); saringKartu(k, no < 8);
        if (no < 8 && /\bUJI\b|\bCoba\b/.test(isi(k))) for (const d of k.querySelectorAll('*')) { if (d.children.length || !/\bUJI\b|^Coba$/.test(isi(d))) continue; tulis(d, /×|—/.test(isi(d)) ? isi(d).replace(/UJI \S+ (\d{4} )?/g, '') : NAMA[no]); }
      }
    } else if (l === '/admin/orders') {
      const tampil = new Set();
      for (const e of document.querySelectorAll('main *')) { if (e.children.length > 2 || !/^No\. Kirim: ?#[0-9A-F]{8}/.test(isi(e))) continue; const k = e.closest('[data-tutup]') ?? kartu(e); if (!k) continue; const t = /Tujuan: ?(Winda|Vina)\b/.test(isi(k)); saringKartu(k, t); if (t) tampil.add(k); }
      for (const e of document.querySelectorAll('main *')) { if (e.children.length || !UJI.test(isi(e))) continue; tutup(kartu(e)); }
      if (tampil.size) for (const e of document.querySelectorAll('main *')) if (!e.children.length && /^\d+ pengiriman · /.test(isi(e))) tulis(e, isi(e).replace(/^\d+/, tampil.size));
    }
    // Pilih produk di Tambah Produk: hanya produk contoh.
    if (/keranjang/.test(l)) for (const b of document.querySelectorAll('.fixed button')) if (/(OPEN PO|CLOSED PO|READY LENGKAP|READY SEBAGIAN|READY|Wajib DP|HABIS)$/i.test(isi(b)) && b.querySelector('img')) saringKartu(b, /^(Gamis|Khimar|Tunik|Hijab) (?!.*\bUJI\b)/.test(isi(b)));
    if (l === '/admin/retur') {
      for (const b of kotak('button')) saringKartu(b, !UJI.test(isi(b))); // pilihan pelanggan
      for (const k of kotak('div')) {
        const t = isi(k); if (!/ pcs/.test(t)) continue;
        if (/refund saldo|Dana Perlu Dikembalikan$/.test(t)) saringKartu(k, /(Winda|Vina)/.test(t)); // riwayat retur pelanggan
        else if (/ pcs × Rp/.test(t) && /Merek /.test(t)) saringKartu(k, /^Gamis Sabrina/.test(t) && !/Dibatalkan/.test(t)); // riwayat retur produksi
        else if (/Merek .*HPP /.test(t)) saringKartu(k, /^(Gamis|Khimar) Sabrina|^Khimar Hanum|^Gamis Aisyah/.test(t)); // stok yang bisa diretur
      }
    }
    if (l === '/admin/saldo-merek') {
      for (const b of kotak('button')) if (/Rp [\d.]+$/.test(isi(b))) saringKartu(b, /^Naura Daily/.test(isi(b)));
      for (const k of kotak('div')) if (/· Saldo Rp/.test(isi(k))) saringKartu(k, !UJI.test(isi(k)) && !/25 Des 2026, 07\./.test(isi(k)));
    }
    if (l === '/admin/invoices/dana-kembali') {
      for (const e of document.querySelectorAll('main *')) { if (e.children.length || !/^PU-\w+/.test(isi(e))) continue; const k = kartu(e); if (k) saringKartu(k, TAMU.test(isi(k)) || /Rahma/.test(isi(k))); }
      for (const e of document.querySelectorAll('*')) { if (e.children.length) continue; const t = isi(e); if (/^Belum \(\d+\)$/.test(t)) tulis(e, 'Belum (1)'); if (/^\d+ dana · total Rp/.test(t)) tulis(e, t.replace(/^\d+ dana · total Rp\s?[\d.]+\. /, '1 dana · total Rp 100.000. ')); }
    }
    if (l === '/admin/saldo') for (const e of document.querySelectorAll('main *')) if (!e.children.length && UJI.test(isi(e))) tutup(kartu(e));
  };
  const ganti = (s) => s
    .replace(/UJI S44 Tamu 01/g, 'Rahma').replace(/UJI S44 1119 Kaos/g, 'Kaos Basic')
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`).replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { saring(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
