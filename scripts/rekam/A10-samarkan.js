/* A10, dijalankan di halaman (addInitScript): pelanggan video ini hanya Lina, Tari, Wati, Putri (nomor berakhiran 2461–2464). Nama uji lain diganti
   nama fiktif, nomor HP disamarkan, satu pengajuan uji lama disembunyikan dan hitungannya ikut dikurangi. Hanya tampilan di browser perekam. */
(() => {
  const HP = /(?<![\d.#])(?:0\d{9,15}|62\d{9,13}|08xx-xxxx-\d{4})(?!\d)/, KITA = /(?:089900001224|08xx-xxxx-24)6[1-4](?!\d)/;
  const NAMA = ['Nabila', 'Hana', 'Rara', 'Fitri', 'Aulia', 'Intan', 'Maya', 'Citra', 'Yuni', 'Ratna', 'Salma', 'Winda', 'Desi', 'Gita', 'Vina', 'Mega', 'Novi', 'Rani', 'Eka', 'Tika', 'Ayu', 'Bella', 'Dian', 'Elsa', 'Farah', 'Ghina', 'Indah', 'Jihan'];
  const LAMA = { 'UJI T4F 1208 Mira': 'Nabila', Budi: 'Hana', Hari: 'Rara', Sari: 'Fitri', Dewi: 'Aulia', Rima: 'Intan', Rina: 'Maya' };
  const peta = {}; let ke = 7;
  const nama = (n) => LAMA[n] ?? (peta[n] ??= NAMA[ke++ % NAMA.length]);
  const isi = (e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const tulis = (e, s) => { if (isi(e) !== s) e.textContent = s; };
  const tutup = (k) => { if (k && !k.dataset.tutup) { k.dataset.tutup = '1'; k.style.setProperty('display', 'none', 'important'); } };
  /** Angka asli dikurangi n; angka yang sudah dikurangi ditandai spasi selebar nol. */
  const kurang = (e, n, re, bentuk) => { const s = isi(e); if (s.includes('\u200b')) return; const m = re.exec(s); if (!m) return; const v = bentuk(Number(m[1].replace(/\./g, '')) - n); e.textContent = v.replace(/(\d)(?!.*\d)/, '$1\u200b'); };
  const kartuDari = (e) => { let k = e; while (k && k !== document.body && !(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; return k === document.body ? null : k; };
  const saring = () => {
    if (!location.pathname.startsWith('/admin')) return;
    const saldo = location.pathname === '/admin/saldo';
    // Riwayat Top-up: catatan uji lama tidak ditampilkan.
    if (saldo && [...document.querySelectorAll('main button')].some((b) => isi(b) === 'Ditolak')) for (const e of document.querySelectorAll('main p, main span')) if (!e.children.length && /cek transfer|dibersihkan|uji selesai|UJI TP1|UJI KU|UJI CP1|UJI BCA\d? 1127/i.test(isi(e))) tutup(kartuDari(e));
    // Baris bernomor lain (termasuk pelanggan utas lain yang namanya sama): di hasil cari disembunyikan, di daftar namanya diganti.
    if (saldo) {
      const mencari = [...document.querySelectorAll('main h3')].some((h) => /Hasil pencarian/i.test(isi(h)));
      for (const e of document.querySelectorAll('main p, main span, .fixed p, .fixed span')) {
        if (e.children.length) continue; const s = isi(e);
        if (/^Mencari/.test(s)) { e.style.visibility = 'hidden'; continue; }
        if (!HP.test(s) || KITA.test(s) || e.closest('[data-tutup]')) continue;
        const b = e.closest('button'); if (!b) continue;
        if (mencari || e.closest('.fixed')) { tutup(e.closest('li') ?? b); continue; }
        const n = [...b.querySelectorAll('p')][0]; if (n && !NAMA.includes(isi(n)) && !/^UJI/.test(isi(n))) { const x = nama(isi(n)); tulis(n, x); const av = [...b.querySelectorAll('span,div')].find((x) => !x.children.length && /^[A-Z]$/.test(isi(x))); if (av) tulis(av, x[0]); }
      }
    }
    // Pilihan "Cara mencatat" hanya ada di toko yang memakai Cek Transfer; tidak dibahas di episode ini.
    for (const e of document.querySelectorAll('.fixed *')) if (!e.children.length && /^Cara mencatat$/i.test(isi(e))) { let k = e; while (k.parentElement && !/Tunggu cek otomatis/.test(isi(k))) k = k.parentElement; if (!/Uang masuk ke/.test(isi(k))) tutup(k); }
    // Modal barang tidak dibahas di episode ini (tampil sama seperti admin tanpa izin HPP).
    for (const e of document.querySelectorAll('main *')) if (!e.children.length) { if (/^HPP belum diisi/i.test(isi(e))) tutup(e); if (/^Cek HPP$/i.test(isi(e))) tutup(e.closest('section') || e.parentElement); }
    // Sesaat sebelum hasil cari tampil, aplikasi menulis "Pelanggan tidak ditemukan." (jeda ketik); tidak ikut direkam.
    for (const e of document.querySelectorAll('main *')) if (!e.children.length && /^Pelanggan tidak ditemukan\.$/.test(isi(e))) tutup(e);
    // Inisial admin mengikuti nama samarannya.
    if (/admin-management/.test(location.pathname)) for (const e of document.querySelectorAll('span,div')) if (!e.children.length && isi(e) === 'UR') e.textContent = 'C';
    // Baris orang lain: nama diganti, huruf avatar ikut.
    for (const e of document.querySelectorAll('main p, main span, main h2, main h3, .fixed p, .fixed span')) {
      if (e.children.length || !e.isConnected) continue; const s = isi(e); if (!s) continue;
      if (/^UJI\b/.test(s) || s in LAMA) {
        const b = e.closest('button,a,li,article') ?? kartuDari(e); if (b && KITA.test(b.textContent)) continue;
        // Hasil cari hanya menampilkan pelanggan video ini.
        if (saldo && b && (e.closest('.fixed') || [...document.querySelectorAll('main h3')].some((h) => /Hasil pencarian/i.test(isi(h))))) { tutup(e.closest('li') ?? b); continue; }
        if (/BRI|BCA|Mandiri|BSI|BNI/.test(s) && /\d{6}/.test(s)) tulis(e, 'BCA 1234567890 a.n. Toko Contoh');
        else if (/^UJI/.test(s) && /[A-Z]/.test(s)) { const n = nama(s); tulis(e, n); const av = b && [...b.querySelectorAll('span,div')].find((x) => !x.children.length && /^[A-Z]$/.test(isi(x))); if (av) tulis(av, n[0]); }
        else { const n = nama(s); tulis(e, n); const av = b && [...b.querySelectorAll('span,div')].find((x) => !x.children.length && /^[A-Z]$/.test(isi(x))); if (av) tulis(av, n[0]); }
      }
    }
    for (const e of document.querySelectorAll('nav span')) if (!e.children.length && /^\d+$/.test(isi(e)) && /Saldo/.test(isi(e.closest('a,button') ?? e))) kurang(e, 1, /^(\d+)$/, String);
    if (!saldo) return;
    // Antrean Perlu Dicek: satu pengajuan uji lama disembunyikan; kartu Pendaftaran Mitra ditaruh paling bawah.
    for (const e of document.querySelectorAll('main p')) if (/UJI KU2 1126 FIX/.test(isi(e))) tutup(kartuDari(e.parentElement) ?? kartuDari(e));
    for (const e of document.querySelectorAll('main *')) {
      if (e.children.length) continue; const s = isi(e);
      if (/^\d+ pengajuan$/.test(s)) kurang(e, 1, /^(\d+) pengajuan$/, (n) => `${n} pengajuan`);
      else if (/^Total Rp [\d.]+$/.test(s)) kurang(e, 30000, /^Total Rp ([\d.]+)$/, (n) => `Total Rp ${n.toLocaleString('id-ID')}`);
      else if (/^\d+$/.test(s) && /^Perlu Dicek/.test(isi(e.closest('button') ?? e))) kurang(e, 1, /^(\d+)$/, String);
    }
    for (const e of document.querySelectorAll('main p')) if (/Pendaftaran Mitra: /.test(isi(e))) {
      const k = kartuDari(e.parentElement) ?? kartuDari(e), w = k?.closest('.space-y-3, .space-y-2, .space-y-2\\.5') ; let a = k; while (a?.parentElement && a.parentElement.children.length < 3) a = a.parentElement;
      if (a && !a.dataset.pindah) { a.dataset.pindah = '1'; Object.assign(a.parentElement.style, { display: 'flex', flexDirection: 'column' }); a.style.order = 99; a.style.marginTop = '12px'; }
      for (const g of k?.querySelectorAll('img') ?? []) g.style.filter = 'blur(5px)';
    }
  };
  const ganti = (s) => s
    .replace(/(?:UJI [\w ]*?)?(?:BCA|BRI|Mandiri) \d{6,} a\.n\. (?:UJI [\w ]+|Toko Contoh)/g, 'BCA 1234567890 a.n. Toko Contoh')
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, (n) => `08xx-xxxx-${n.slice(-4)}`)
    .replace(/(?<![\d.#])62\d{9,13}(?!\d)/g, (n) => `628xx-xxxx-${n.slice(-4)}`)
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  let jalan = false;
  const sapu = () => {
    if (!document.body || jalan) return; jalan = true;
    try {
      saring();
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
    } finally { jalan = false; }
  };
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
