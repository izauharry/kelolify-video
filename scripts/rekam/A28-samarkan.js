/* A28: sama dengan A01-samarkan.js, tetapi nomor contoh 0812000… dibiarkan utuh, tombol pilih berkas berbahasa Indonesia, dan putaran diam.
   Dijalankan di halaman (addInitScript): data uji toko contoh ditampilkan dengan nama yang wajar, nomor HP disamarkan.
   Hanya teks di browser perekam; data toko tidak berubah. */
(() => {
  const DEPAN = ['Rina', 'Dewi', 'Laras', 'Nabila', 'Wulan', 'Tia', 'Maya', 'Ayu', 'Intan', 'Sinta', 'Putri', 'Fitri'];
  const BELAKANG = ['Amalia', 'Lestari', 'Rahma', 'Safitri', 'Permata', 'Handayani', 'Kartika', 'Anggraini', 'Maharani', 'Puspita', 'Wardani', 'Utami', 'Pratiwi', 'Azzahra', 'Oktavia'];
  const BUKAN_NAMA = /^(Umum|Reseller|Agen|Pembeli|Dua|Satu|Tiga|Tamu|Perwakilan|Customer|Toko|Pelanggan|Mitra|Grosir|Banyak|Kosong|Baru|Lama)$/;
  const BARANG = /^(Gamis|Sarimbit|Kaos|Kemeja|Jas|Tunik|Bag|Tas|Pouch|Hijab|Mukena|Scarf|Setelan|Set|Dress|Koko|Rok|Celana|Blouse|Jaket|Produk|Madanapala|Sepatu|Daster|Outer|Cardigan|Piyama|Abaya|Khimar|Pashmina|Bergo|Legging|Varian)$/;
  const MODEL = ['Gamis Naura', 'Gamis Alesha', 'Sarimbit Kirana', 'Tunik Safa', 'Kemeja Arka'];
  const cincang = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const ganti = (s) => s
    .replace(/“\s*UJI[^”]*”/g, '“Titip saldo untuk belanja”')
    .replace(/UJI [^”]*(?:pending|topup)[^”]*/gi, 'Titip saldo untuk belanja')
    .replace(/a\.n\. UJI[^·\n]*/g, 'a.n. Toko Contoh')
    .replace(/UJI (?:[A-Z0-9]+ )*?(BRI|BCA|BNI|Mandiri)(?: \d{5,})/g, '$1 1234567890')
    .replace(/UJI (?:[A-Z0-9]+ )*?(BRI|BCA|BNI|BSI|Mandiri|QRIS)\b/g, '$1')
    .replace(/UJI (?:[A-Z0-9]+ )?(?:Brand|BRAND)\b/g, 'Zameera')
    .replace(/UJI DUP\d+[A-Z]? /g, '')
    .replace(/UJI((?: (?:[A-Z]+\d*[A-Z]?|\d+[A-Z]?)(?= |$))+)(?: ([A-Z][a-z]+)(?: ([A-Z][a-z]+)(?= |$))?)?/g, (_, kode, kata, ekor) => {
      const h = cincang(kode + (kata || ''));
      if (!kata && /\/(payment-accounts|saldo-bank|dana-masuk)/.test(location.pathname)) return 'Toko Contoh';
      if (!kata || (BUKAN_NAMA.test(kata) && /\/(preorder|products)/.test(location.pathname))) return MODEL[h % MODEL.length];
      if (BARANG.test(kata) || /\/(voucher|bundling|hadiah|diskon-grosir|promo|categories|loyalty)/.test(location.pathname)) return ekor ? `${kata} ${ekor}` : kata;
      return `${BUKAN_NAMA.test(kata) ? DEPAN[h % DEPAN.length] : kata} ${BELAKANG[(h >>> 4) % BELAKANG.length]}`;
    })
    .replace(/Jl\. Uji Coba No\. \d+[^·]*?\([^)]*\)/g, 'Jl. Melati No. 12')
    .replace(/Jl\. Uji Coba/g, 'Jl. Melati')
    .replace(/ ?\((?:data )?uji[^)]*\)/gi, '')
    .replace(/\bUJI\b ?/g, '')
    .replace(/Gamis Menyusul/g, 'Gamis Naura')
    .replace(/admin@kelolify\.com/g, 'admin@tokocontoh.id')
    .replace(/(?<![\d.#])0(?!812000)\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62(?!812000)\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.,#])(?!12345)\d{7,16}(?!\d)/g, (n) => (/\/(payment-accounts|saldo-bank|dana-masuk|pengeluaran)/.test(location.pathname) ? `12345${String(cincang(n)).slice(-5).padStart(5, '0')}` : n))
    .replace(/[\w.]+@mitrahub\.\w+/g, (e) => `${e.split('@')[0]}@tokocontoh.id`)
    .replace(/\bMitrahub\b/g, 'Toko Contoh')
    .replace(/Google sdk_\w+/g, 'HP Toko')
    .replace(/0\d{3}\*+(\d{4})/g, '08xx****$1');
  const sapu = (akar) => {
    if (!akar) return;
    const w = document.createTreeWalker(akar, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, v = n.nodeValue;
      if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue;
      const g = ganti(v);
      if (g !== v) n.nodeValue = g;
      if (v.trim() === 'U' && n.parentNode.children.length === 0) { // huruf awal di lingkaran profil
        let p = n.parentNode;
        for (let i = 0; i < 3 && p.parentElement; i++) { p = p.parentElement; const t = p.textContent.replace(/^\s*U/, '').trim(); if (t) { const a = ganti(t)[0]; if (a !== 'U') n.nodeValue = v.replace('U', a); break; } }
      }
    }
    for (const e of akar.querySelectorAll?.('input,textarea') ?? []) if (/UJI|0899\d|admin@kelolify|08(?!12000)\d{8,}|mitrahub/i.test(e.value)) e.value = ganti(e.value);
  };
  window.__ganti = ganti;
  const pasang = () => { sapu(document.body); new MutationObserver(() => sapu(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();

(() => {
  const css = `.animate-spin{animation:none!important} input[type=file]{color:transparent!important;font-size:0!important;position:relative;min-height:38px} input[type=file]::file-selector-button{display:none}
    input[type=file]::before{content:'Pilih file';display:inline-block;font:700 12px Inter,sans-serif;color:#222126;border:1px solid #d5d5da;border-radius:6px;padding:4px 10px;background:#fff} input[type=file]::after{content:'Belum ada file';font:600 12px Inter,sans-serif;color:#6b6b73;margin-left:8px}`;
  const pasang = () => { if (document.getElementById('a28')) return; const s = document.createElement('style'); s.id = 'a28'; s.textContent = css; document.head.appendChild(s); };
  if (document.head) pasang(); document.addEventListener('DOMContentLoaded', pasang);
})();
