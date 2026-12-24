/* A11, dijalankan di halaman (addInitScript). (1) PAGAR: semua tulisan ke server toko contoh dicegat dan dijawab tiruan, jadi setelan toko
   tidak berubah walaupun Simpan Setelan diklik. (2) Nomor HP, email, dan nama toko contoh diganti yang fiktif. Hanya di browser perekam. */
(() => {
  const asli = window.fetch, BACA = /\/rpc\/(\w*(get|preview|list|count|status|fetch|read|check|is_|my_|can_|has_|resolve|current|gate|subscription_self)\w*)/i;
  window.__dicegat = [];
  window.fetch = async (a, o = {}) => {
    const u = String(a?.url ?? a), m = (o.method ?? a?.method ?? 'GET').toUpperCase();
    const tulis = !/^(GET|HEAD|OPTIONS)$/.test(m) && !/\/auth\/v1\/token/.test(u) && (/\/storage\//.test(u) || /\/rest\/v1\/(?!rpc\/)/.test(u) || (/\/rpc\//.test(u) && !BACA.test(u)) || /\/api\//.test(u));
    if (!tulis) return asli(a, o);
    window.__dicegat.push(`${m} ${u}`);
    return new Response(/\/rest\/v1\/(?!rpc\/)/.test(u) ? '[]' : 'null', { status: 200, headers: { 'content-type': 'application/json' } });
  };
  const TIPE = /^(SCRIPT|STYLE)$/;
  const ganti = (s) => s
      .replace(/[A-Z][a-z ]+, [A-Z][A-Za-z ]+, [A-Z][A-Za-z ]+\. \d{5}/g, 'Coblong, Bandung, Jawa Barat. 40132')
    .replace(/(?<![\d.#])0\d{9,15}(?!\d)/g, '081200001111')
    .replace(/(?<![\d.#])\+?62\d{8,13}(?!\d)/g, '6281200001111')
    .replace(/[\w.]+@(kelolify\.com|mitrahub\.\w+)/g, 'admin@tokocontoh.id');
  const sapu = () => {
    if (!document.body) return;
    const l = location.pathname;
    // Daftar pelanggan uji dan barang uji tidak tampil; di episode ini hanya tab dan tombolnya yang dibahas.
    const pend = [...document.querySelectorAll('main button[class*="bg-shopee"], main [aria-pressed=true], main [aria-selected=true]')].some((e) => /^Pending/.test(e.innerText));
    if (l === '/admin/customers' && pend) document.querySelectorAll('[data-tutup]').forEach((e) => e.style.removeProperty('visibility'));
    else if (l === '/admin/customers') for (const e of document.querySelectorAll('main article, main li, main a, main div')) if (!e.dataset.tutup && e.getBoundingClientRect().width >= 320 && /belanja/.test(e.innerText) && !/Tambah Pelanggan|Pending/.test(e.innerText)) { e.dataset.tutup = '1'; e.style.setProperty('visibility', 'hidden', 'important'); }
    // Tujuan pengiriman toko contoh diganti kecamatan contoh.
    if (l === '/admin/settings/expeditions') for (const i of document.querySelectorAll('input')) if (/\. \d{5}$/.test(i.value) && !/^Coblong/.test(i.value)) i.value = 'Coblong, Bandung, Jawa Barat. 40132';
    // Halaman toko memakai nama toko contoh di naskah.
    if (!l.startsWith('/admin')) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (n.parentNode?.nodeName !== 'SCRIPT' && /\bContoh\b/.test(n.nodeValue) && !/Contoh:/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\bContoh\b/g, 'Rumah Naura'); } }
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (TIPE.test(n.parentNode?.nodeName)) continue; const g = ganti(n.nodeValue); if (g !== n.nodeValue) n.nodeValue = g; }
  };
  // Tautan WhatsApp tidak benar-benar dibuka: alamatnya dicatat, chat-nya digambar sebagai lapisan.
  window.open = (u) => { window.__buka = String(u); return null; };
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="wa.me"]'); if (a) { e.preventDefault(); window.__buka = a.href; } }, true);
  // Isian nomor WhatsApp toko tidak pernah tampil dengan nomor aslinya (nilai isian tidak memicu MutationObserver, jadi disapu berkala).
  setInterval(() => {
    const no = document.getElementById('wa-number'); if (no && no.value.length > 9 && no.value !== '081200001111') no.value = '081200001111';
  }, 40);
  const pasang = () => { sapu(); new MutationObserver(sapu).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
