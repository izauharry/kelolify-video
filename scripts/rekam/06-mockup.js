/* Isi dan gerak mockup episode 6. window.siap(ikon, jadwal) lalu window.gambar(t) → kunci keadaan (deterministik per t). */
const P = '../../public/rekaman/06-potret/';
const IKON = 'aset/06-ikon-toko.png';
const $ = (s) => document.querySelector(s);
const jepit = (v) => Math.min(1, Math.max(0, v));
const halus = (v) => { v = jepit(v); return v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2; };
const keluar = (v) => 1 - (1 - jepit(v)) ** 3;
let J, SV;
const ic = (n, s = 22, c = '#222126', w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${SV[n]}</svg>`;

window.siap = async (svg, jadwal) => {
  SV = svg; J = jadwal;
  const apps = [['Kamera', 'camera', '#5B6475'], ['Galeri', 'image', '#C2557A'], ['Jam', 'clock', '#2B2F3A'], ['Kalender', 'calendar-days', '#D0563F'], ['Cuaca', 'cloud-sun', '#3E8FC9'], ['Peta', 'map-pin', '#3C9A63'], ['Catatan', 'notebook-pen', '#B98A12'], ['Musik', 'music', '#8354B8'], ['Kalkulator', 'calculator', '#4A4F5C'], ['Setelan', 'settings', '#767D8C'], ['Dompet', 'wallet', '#2E7F86']];
  const dok = [['phone', '#3C9A63'], ['message-circle', '#3E8FC9'], ['globe', '#27228F'], ['mail', '#D0563F']];
  const ap = (a) => `<div class="ap"><div class="ik" style="background:${a[2]}">${ic(a[1], 29, '#fff')}</div>${a[0]}</div>`;
  const home = (id, x) => `<div class="l hm" id="${id}">${x === 'a' ? '<div class="wd"><b>Rabu, 23 Des</b><small>Cerah, 30°</small></div>' : ''}<div class="gr">${apps.map(ap).join('')}<div class="ap toko"><div class="ik" style="background:#fff"><img src="${IKON}"></div>Contoh</div></div>${x === 'a' ? '' : `<div class="cari">${ic('search', 14, '#fff', 2.6)} Cari</div>`}<div class="dk">${dok.map((d) => `<div class="ik" style="background:${d[1]}">${ic(d[0], 29, '#fff')}</div>`).join('')}</div>${x === 'a' ? `<div class="sb">${ic('search', 21, '#5B6475')}<span>Telusuri</span>${ic('mic', 21, '#5B6475')}</div>` : ''}<div class="gb" style="background:#fff"></div></div>`;
  const mi = (n, t, id) => `<div class="mi" ${id ? `id="${id}"` : ''}>${ic(n, 21, '#444')}<span>${t}</span></div>`;
  const si = (n, t, id) => `<div class="si" ${id ? `id="${id}"` : ''}><span>${t}</span>${ic(n, 21)}</div>`;
  const idn = (s) => `<div class="id"><img src="${IKON}" width="${s}" height="${s}"><div><b>Contoh</b><small>contoh.kelolify.com</small></div></div>`;
  const foto = (x, y) => `<div class="ft" style="background-image:url(${P}ready-40.jpg);background-size:430px auto;background-position:${x}px ${y}px"></div>`;
  const bb = (n, t, f = '') => `<div class="bb"><i>${n}</i>${f}${t}</div>`;
  const chat = [
    '<div class="hr">Senin</div>', bb('Admin', 'Kak, Scarf Samastha ready lagi ya', foto(-14, -381)), bb('Bu Sinta', 'Yang hitam masih ada?'), '<div class="bb aku">Aku mau 3 ya kak</div>', bb('Admin', 'Masih, kak. Silakan diorder'),
    bb('Bu Rina', 'Ukuran XL ready?'), bb('Admin', 'Ready kak, tinggal 4 pcs'), '<div class="hr">Kemarin</div>', bb('Admin', 'Syahreena Homedress restock', foto(-218, -381)), bb('Bu Dewi', 'Harganya masih sama?'), bb('Admin', 'Sama kak'), '<div class="bb aku">Oke, nanti aku order</div>',
    bb('Bu Sinta', 'PO kemarin sudah datang?'), bb('Admin', 'Sudah kak, hari ini dikirim'), bb('Bu Rina', 'Alhamdulillah'), '<div class="hr">Hari ini</div>', bb('Admin', 'Selamat pagi semua'), bb('Bu Dewi', 'Pagi kak'), bb('Bu Rina', 'Hari ini ada yang baru?'), bb('Admin', 'Ada kak, langsung cek di website ya'), '<div class="bb aku">Kak, link order yang mana ya?</div>',
  ].join('');
  document.body.innerHTML = `
<div class="l" id="chat"><div class="kp">${ic('arrow-left', 23)}<div class="av">${ic('users', 21, '#fff')}</div><div><b>Info Produk Reseller</b><small>Admin, Bu Dewi, Bu Rina, Bu Sinta</small></div></div><div id="isi">${chat}</div><div id="tls"><div>Ketik pesan</div><u>${ic('send', 20, '#fff')}</u></div></div>
${home('homeA', 'a')}
<div class="l" id="chrome"><div class="ub"><div class="ur">${ic('lock', 15, '#555', 2.3)}<span class="al1"></span><span class="ket" id="ketA"></span></div><div class="tt" id="titikA">${ic('ellipsis-vertical', 23, '#222', 2.6)}</div></div>
 <div class="baru" id="baruA" style="top:52px;bottom:0"><div class="sar">${ic('globe', 22, '#27228F')}<div>contoh.kelolify.com<small>Link dari admin toko</small></div></div></div>
 <img class="pg" style="top:52px" src="${P}chrome.jpg"><div id="popup"><img src="${P}chrome-popup.jpg"></div><div id="ppA" style="position:absolute;left:12px;top:607px;width:366px;height:135px"></div><div id="pasang" style="position:absolute;left:25px;top:693px;width:340px;height:36px"></div>
 <div style="position:absolute;bottom:0;left:0;right:0;height:22px;background:#fff"><div class="gb"></div></div>
 <div class="mn" id="menu">${mi('plus', 'Tab baru')}${mi('history', 'Histori')}${mi('download', 'Download')}${mi('star', 'Bookmark')}${mi('share-2', 'Bagikan...')}${mi('search', 'Cari di halaman')}<div style="position:relative">${mi('smartphone', 'Instal dan buat pintasan', 'mi1')}<div style="position:absolute;inset:0;background:#fff" id="ganti">${mi('smartphone', 'Tambahkan ke layar utama', 'mi2')}</div></div>${mi('monitor', 'Situs desktop')}${mi('settings', 'Setelan')}</div>
 <div class="tag" id="tagA" style="right:284px;top:334px">HP lain</div>
 <div class="redup" id="redupA" style="z-index:5"></div>
 <div id="dlg"><h3>Instal aplikasi</h3>${idn(52)}<div class="bt"><span>Batal</span><span id="instal">Instal</span></div></div>
</div>
<div class="l" id="appA"><img class="pg" id="grA"><div style="position:absolute;bottom:0;left:0;right:0;height:22px;background:#fff"><div class="gb"></div></div><div class="spl" id="splA"><img src="${IKON}"></div></div>
<div class="l" id="saf"><img class="pg" src="${P}safari-asli.jpg"><div class="baru" id="baruB" style="top:0;bottom:74px;padding-top:24px"><div class="sar">${ic('globe', 22, '#27228F')}<div>contoh.kelolify.com<small>Link dari admin toko</small></div></div></div>
 <div class="sbw"><div class="bul">${ic('chevron-left', 23)}</div><div class="pil">${ic('lock', 14, '#555', 2.4)}<span class="al2"></span></div><div class="bul" id="titikB">${ic('ellipsis', 24, '#222', 2.6)}</div></div>
 <div class="mn" id="msaf">${mi('share', 'Bagikan', 'bagiB')}${mi('bookmark', 'Tambah Penanda')}${mi('layers', 'Semua Tab')}${mi('plus', 'Tab Baru')}</div></div>
<div class="l" id="lama"><img class="pg" src="${P}safari-lama.jpg"><div class="al"><div class="pil">${ic('lock', 14, '#555', 2.4)}contoh.kelolify.com</div><div class="tb"><div>${ic('chevron-left', 26, '#1667D9')}</div><div>${ic('chevron-right', 26, '#1667D966')}</div><div id="bagiL">${ic('share', 25, '#1667D9')}</div><div>${ic('book-open', 25, '#1667D9')}</div><div>${ic('copy', 24, '#1667D9')}</div></div><div class="gb"></div></div><div class="tag" id="tagB" style="left:50%;top:640px;transform:translateX(-50%);white-space:nowrap">iPhone lain</div></div>
<div class="redup" id="redupB" style="z-index:40"></div>
<div class="sh" id="bagi" style="z-index:41"><div class="hd">${idn(46)}${ic('x', 23, '#555')}</div><div id="gul"><div class="or">${[['message-circle', 'Pesan', '#3C9A63'], ['mail', 'Mail', '#3E8FC9'], ['notebook-pen', 'Catatan', '#B98A12'], ['file-text', 'Berkas', '#5B6475'], ['send', 'Kirim', '#8354B8']].map((a) => `<div><div class="ik" style="background:${a[2]}">${ic(a[0], 27, '#fff')}</div>${a[1]}</div>`).join('')}</div><div class="ka">${si('copy', 'Salin')}${si('glasses', 'Tambah ke Daftar Bacaan')}${si('bookmark', 'Tambah Penanda')}${si('star', 'Tambah ke Favorit')}</div><div class="ka">${si('search', 'Cari di Halaman')}${si('square-plus', 'Tambah ke Layar Utama', 'tlu')}${si('printer', 'Cetak')}</div></div></div>
<div class="sh" id="tmb" style="z-index:42"><div class="hj"><span>${ic('x', 24)}</span><b>Tambah ke Layar Utama</b><span class="t" id="tambah">Tambah</span></div><div class="ka" style="margin:0 16px 16px;padding:16px">${idn(58)}</div><div class="ka" style="margin:0 16px" id="appweb"><div class="si"><span>Buka sebagai App Web</span><em></em></div></div></div>
${home('homeB', 'b')}
<div class="l" id="appB"><img class="pg" id="grB"><img class="pg" id="msk" src="${P}masuk.jpg"><div style="position:absolute;bottom:0;left:0;right:0;height:22px;background:#fff"><div class="gb"></div></div><div id="form" style="position:absolute;left:20px;top:275px;width:350px;height:273px"></div><div class="spl" id="splB"><img src="${IKON}"></div></div>`;
  // Semua bingkai gulir dimuat dulu supaya tidak ada kedipan kosong.
  window.gb = [];
  for (let i = 0; i <= 40; i++) { const im = new Image(); im.src = `${P}ready-${String(i).padStart(2, '0')}.jpg`; await im.decode(); window.gb.push(im); }
  await Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode()));
  await document.fonts.ready;
};

window.gambar = (t) => {
  const E = J.e, kunci = [];
  const set = (s, o) => { const el = typeof s === 'string' ? $(s) : s; for (const k in o) { const v = String(o[k]); if (el.style[k] !== v) el.style[k] = v; kunci.push(v); } };
  const r = (v) => Math.round(v * 1000) / 1000;
  // Adegan: lapis baru masuk di atas lapis sebelumnya.
  const A = J.adegan; let i = A.length - 1; while (i > 0 && A[i].t > t) i--;
  for (const id of new Set(A.map((a) => a.id))) set('#' + id, { visibility: A[i].id === id || (i > 0 && A[i - 1].id === id && t < A[i].t + 0.5) ? 'visible' : 'hidden', zIndex: A[i].id === id ? 20 : 10 });
  const cur = '#' + A[i].id, u = (t - A[i].t) / (A[i].cara === 'buka' ? 0.42 : 0.28);
  set(cur, { opacity: A[i].cara === 'buka' || i === 0 ? 1 : r(halus(u)), clipPath: 'none', transform: 'none' });
  if (A[i].cara === 'buka' && u < 1) {
    const b = J.kotakIkon[A[i].id], k = halus(u);
    set(cur, { clipPath: `inset(${r(b.y * (1 - k))}px ${r((390 - b.x - b.w) * (1 - k))}px ${r((844 - b.y - b.h) * (1 - k))}px ${r(b.x * (1 - k))}px round ${r(30 - 26 * k)}px)`, opacity: r(jepit(u * 4)) });
  }
  // Chat digulir ke atas mencari link.
  const maks = window.tinggiChat ??= $('#isi').offsetHeight - 684;
  set('#isi', { transform: `translateY(${r(maks * (0.5 * halus((t - 0.3) / 1.1) + 0.5 * halus((t - 1.45) / 1.2)))}px)` });
  // Aplikasi muncul di layar utama.
  const muncul = (sel, daftar) => { let tp = null; for (const p of daftar) if (t >= p.adegan) tp = p.t; const v = tp === null ? 0 : (t - tp) / 0.34; const s = v <= 0 ? 0 : 0.5 + 0.5 * keluar(v); set(sel, { opacity: r(jepit(v * 2)), transform: `scale(${r(s)})` }); };
  muncul('#homeA .toko', E.munculA); muncul('#homeB .toko', E.munculB);
  // Chrome
  const ketik = (sel, a) => { const s = 'contoh.kelolify.com', n = Math.floor(jepit((t - a) / 0.9) * s.length); const x = $(sel), v = s.slice(0, n); if (x.textContent !== v) x.textContent = v; kunci.push(n); };
  ketik('.al1', E.ketikA); ketik('.al2', E.ketikB);
  set('#ketA', { visibility: t < E.halA ? 'visible' : 'hidden' });
  set('#baruA', { opacity: r(1 - halus((t - E.halA) / 0.25)) }); set('#baruB', { opacity: r(1 - halus((t - E.halB) / 0.25)) });
  const pp = t < E.tutupPopup ? keluar((t - E.popup) / 0.4) : 0;
  set('#popup', { opacity: r(pp) });
  const menu = halus((t - E.menuA) / 0.2) * (1 - halus((t - E.dlg2) / 0.18));
  set('#menu', { opacity: r(menu), transform: `scale(${r(0.9 + 0.1 * menu)})`, visibility: menu > 0 ? 'visible' : 'hidden' });
  const g = halus((t - E.ganti) / 0.3); set('#ganti', { opacity: r(g) }); set('#tagA', { opacity: r(g * (1 - halus((t - E.dlg2) / 0.18))) });
  const d = Math.max(halus((t - E.dlg1) / 0.22) * (1 - halus((t - E.tutupDlg1) / 0.15)), halus((t - E.dlg2 - 0.08) / 0.22) * (1 - halus((t - E.tutupDlg2) / 0.15)));
  set('#dlg', { opacity: r(d), transform: `scale(${r(0.93 + 0.07 * d)})`, visibility: d > 0 ? 'visible' : 'hidden' }); set('#redupA', { opacity: r(d * 0.45) });
  // Aplikasi: layar pembuka lalu beranda bergulir
  const gulir = (sel, a, l, dari, ke) => { const n = Math.round(dari + (ke - dari) * halus((t - a) / l)); const s = window.gb[n].src, el = $(sel); if (el.src !== s) el.src = s; kunci.push(n); };
  gulir('#grA', E.gulirA, 1.5, 0, 40); gulir('#grB', E.gulirB, 1.9, 18, 40);
  set('#splA', { opacity: r(1 - halus((t - E.splA) / 0.22)) }); set('#splB', { opacity: r(1 - halus((t - E.splB) / 0.22)) });
  set('#msk', { opacity: r(1 - halus((t - E.selesaiMasuk) / 0.3)) });
  // Safari
  const ms = halus((t - E.menuB) / 0.2) * (1 - halus((t - E.bagi1) / 0.18));
  set('#msaf', { opacity: r(ms), transform: `scale(${r(0.9 + 0.1 * ms)})`, visibility: ms > 0 ? 'visible' : 'hidden' });
  const naik = (a, z) => keluar((t - a) / 0.4) * (1 - halus((t - z) / 0.25));
  const s1 = Math.max(naik(E.bagi1, E.tutupBagi1), naik(E.bagi2, E.tutupBagi2)), s2 = naik(E.tmb, E.tutupTmb);
  set('#bagi', { transform: `translateY(${r((1 - s1) * 105)}%)`, visibility: s1 > 0 ? 'visible' : 'hidden' });
  set('#gul', { transform: `translateY(${r(-185 * halus((t - E.gulirBagi) / 0.95))}px)` });
  set('#tmb', { transform: `translateY(${r((1 - s2) * 105)}%)`, visibility: s2 > 0 ? 'visible' : 'hidden' });
  set('#tagB', { opacity: r(1 - halus((t - E.bagi2) / 0.2)) });
  const redup = 0.4 * Math.max(s1, s2); set('#redupB', { opacity: r(redup) });
  // Umpan balik tekan
  for (const k of J.ketukan) if (k.sel && !k.sorot) { const v = t >= k.t && t < k.t + 0.22 ? 1 : 0; const el = $(k.sel); if (k.sel.startsWith('#mi') || /bagiB|tlu/.test(k.sel)) set(el, { backgroundColor: v ? '#0000001c' : 'transparent' }); else if (!/pasang/.test(k.sel)) set(el, { filter: v ? 'brightness(.86)' : 'none' }); }
  return kunci.join('|');
};
window.kotak = (sel) => { const b = $(sel).getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
