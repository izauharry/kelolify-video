/* A16, dijalankan di halaman (addInitScript): di Pengiriman hanya tampil paket pelanggan contoh episode ini (Salwa, Intan, Fira, Bella) dan beberapa paket uji
   lama yang namanya diganti; sisanya disembunyikan. Nomor HP disamarkan. Hanya tampilan di browser perekam, data toko tidak berubah. */
(() => {
  const WA = /wa\.me|whatsapp/i;
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && WA.test(a.href)) { e.preventDefault(); window.__wa = a.href; } }, true);
  const buka = window.open; window.open = (u, ...x) => { if (WA.test(String(u))) { window.__wa = String(u); return null; } return buka.call(window, u, ...x); };
  const HP_KITA = /(?:0899000012|62899000012|08xx-xxxx-)(?:243[2-5]|2914)(?!\d)/;
  // Paket uji lama yang ikut tampil supaya tiap label punya contoh; hanya dilihat.
  const LAMA = { '8BBDED62': 'Nita', EFD6E65C: 'Yuli', CE499EAE: 'Nita', CB4B5894: 'Yuli', A84B9C3C: 'Wina', '5DCAEADB': 'Desi', '543E443B': 'Mega', '2B500AC6': 'Rika', '2F90DD81': 'Yanti', E7158FCC: 'Rina' };
  const KHUSUS = ['8BBDED62', 'EFD6E65C']; // COD dan Resi Sendiri: hanya tampil di langkah Paket khusus
  const LAGI = ['Vina', 'Gita', 'Winda', 'Eka', 'Novi'], peta = {}; let ke = 0;
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const tulis = (e, s) => { if (isi(e) !== s) e.textContent = s; };
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  const kartuDari = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  const daun = (akar) => [...akar.querySelectorAll('*')].filter((e) => !e.children.length && !/^(SCRIPT|STYLE|OPTION)$/.test(e.nodeName));
  const saring = () => {
    const l = location.pathname; if (!l.startsWith('/admin')) return;
    if (l === '/admin/orders') {
      let ada = 0;
      for (const e of document.querySelectorAll('main *')) {
        if (e.children.length > 2) continue; const m = /^No\. Kirim: ?#([0-9A-F]{8})/.exec(isi(e)); if (!m) continue;
        const k = kartuDari(e); if (!k || k.dataset.tutup) continue;
        const n = LAMA[m[1]] ?? (localStorage.a16tampil === m[1] ? 'Tiara' : undefined), khusus = KHUSUS.includes(m[1]) && !localStorage.a16khusus; if (khusus || !n && !HP_KITA.test(isi(k))) { tutup(k); continue; } ada++;
        if (n) for (const d of daun(k)) { if (/^UJI [A-Z]/.test(isi(d)) && !/×|—/.test(isi(d))) tulis(d, n); else if (/^Tujuan: ?(UJI|Jl\. ?Uji|—)/.test(isi(d))) tulis(d, isi(d).replace(/^(Tujuan: ?).*?( · .*)?$/, `$1${n}$2`)); }
      }
      if (ada) for (const e of document.querySelectorAll('main *')) if (!e.children.length && /^Memuat/.test(isi(e))) tutup(e);
    }
    // Rekap Produk: satu paket uji lama (2 SKU, 3 pcs, sudah di dus) disembunyikan, jumlah di ringkasannya ikut dikurangi.
    if (/rekap-produk/.test(l)) {
      for (const e of daun(document.body)) if (/^UJSKM\d$/.test(isi(e))) tutup(kartuDari(e));
      for (const b of document.querySelectorAll('main b')) {
        const m = /^(\d+) (paket|produk|SKU|pcs isi paket)$/.exec(isi(b.parentElement)); if (!m || b.dataset.hasil === isi(b)) continue;
        b.dataset.hasil = String(m[1] - { paket: 1, produk: 1, SKU: 2, 'pcs isi paket': 3 }[m[2]]); b.textContent = b.dataset.hasil;
      }
      for (const e of daun(document.body)) if (/^3 pcs sudah di dus, tidak/.test(isi(e))) e.style.setProperty('display', 'none', 'important');
    }
    // Pemilih dan ringkasan lain: nama uji yang tersisa.
    if (l === '/admin/orders' && !window.__tg && /belum masuk paket mana pun/.test(document.body.textContent)) { window.__tg = 1; ke = 0; for (const x in peta) delete peta[x]; } // Tertinggal selalu Vina, Gita, Winda
    for (const e of daun(document.body)) if (/^UJI [A-Z]/.test(isi(e)) && !/×|—/.test(isi(e))) { const id = /pengiriman\/([0-9a-f]{8})/.exec(l)?.[1].toUpperCase(); tulis(e, (id && LAMA[id]) || (peta[isi(e)] ??= LAGI[ke++ % LAGI.length])); }
  };
  const ganti = (s) => s
    .replace(/\bUJI(?:RESI|T)?(?=[0-9A-Z]{6,}\b)/g, 'JX00').replace(/UJI [A-Z]+\d* ?\d{4} /g, '').replace(/\bPO ×/g, 'Gamis Aisyah ×').replace(/\[WL\] /g, '').replace(/UJI A16 Coba/g, 'Nita')
    .replace(/(?<![\d.#A-Z])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`).replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/Jl\. Uji Coba No\. 1 RT 01 RW 02( \(data uji, bukan alamat sungguhan\))?/g, 'Jl. Melati Raya No. 8 RT 01 RW 02, Kelurahan Sukamaju').replace(/ ?\(data uji, bukan alamat sungguhan\)/g, '')
    .replace(/SPXID\d+?(\d{2})\b/g, 'SPX••••••••$1').replace(/(BCA )\d{6,}/g, '$1••••••••').replace(/Jl\. (Kenanga|Cempaka|Anggrek) No\. \d+, Kec\. \w+/g, 'Jl. ••••••••, Kec. ••••••')
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try { saring(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; } } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
