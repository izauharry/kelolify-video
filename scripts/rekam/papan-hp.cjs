/** Layar HP tiruan (pesanan, catatan, file) untuk langkah yang tidak ada di toko contoh. Dipakai ep14 dan ep15. */
const { GAYA } = require('./14-resi.cjs');
const CSS = `*{box-sizing:border-box}body{margin:0;background:#ECEBEF;font-family:Inter,Roboto,sans-serif;color:#222126}
.atas{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #2221261f;padding:46px 20px 16px}.atas b{display:block;font-size:22px;font-weight:800}.atas small{font-size:14px;color:#222126b0}
.isi{padding:18px 16px 420px}.psn{display:flex;gap:14px;align-items:center;background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:14px;margin-bottom:14px}.psn img{width:64px;height:64px;border-radius:4px}
.psn b{display:block;font-size:18px}.psn p{margin:3px 0 0;font-size:15px;color:#222126c0}.psn i{font-style:normal;font-size:13px;font-weight:700;color:#27228F;background:#27228F14;padding:3px 8px;border-radius:4px;display:inline-block;margin-top:6px}
.f{background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:18px}.f label{display:block;font-size:14px;font-weight:600;color:#222126b0;margin:0 0 6px}.f div{border:1.5px solid #22212633;border-radius:6px;padding:13px 14px;font-size:17px;margin-bottom:16px;min-height:50px}
.f div:last-child{margin-bottom:0}.coret div{background:linear-gradient(#B3261E,#B3261E) center/92% 2.5px no-repeat #f6f5f8;color:#22212680}
.lembar{margin:0 auto 18px;width:358px;zoom:1;box-shadow:4px 5px 0 rgba(39,34,143,.12)}.lembar .resi{width:358px;height:540px}
.brk{display:flex;align-items:center;gap:14px;background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:16px;margin-bottom:14px}.brk u{text-decoration:none;width:46px;height:56px;border-radius:4px;background:#B3261E;color:#fff;font-weight:800;font-size:14px;display:grid;place-items:center}.brk b{display:block;font-size:17px}.brk small{font-size:14px;color:#222126b0}${GAYA}`;
const papan = async (R, isi) => { R.jawabDialog = true; if (R.page.url() !== 'about:blank') await R.page.goto('about:blank'); await R.page.evaluate(([c, h]) => { document.head.innerHTML = `<meta name="viewport" content="width=390"><style>${c}</style>`; document.body.innerHTML = h; scrollTo(0, 0); }, [CSS, isi]); await R.jeda(150); };
const kepala = (t, s) => `<div class="atas"><b>${t}</b><small>${s}</small></div>`;
module.exports = { CSS, papan, kepala };
