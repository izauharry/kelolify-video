/**
 * Resi tiruan ep14 (satu sumber untuk PDF yang diunggah dan gambar di langkah 1). Tanpa logo kurir atau marketplace, nama karangan,
 * nomor HP, jalan, dan nomor resi tampil sebagai titik (SOP 5ah). Nomor resi utuh hanya ada di teks PDF berwarna kertas supaya aplikasi bisa membacanya.
 *   node scripts/rekam/14-resi.cjs <keluar.pdf>
 */
const RESI = [['SPXID061229014001', 'Nadia', 'Bandung', 'Gamis Navy × 1'], ['SPXID061229014002', 'Fitri', 'Semarang', 'Gamis Navy × 1'], ['SPXID061229014003', 'Laila', 'Surabaya', 'Tunik Kanaya × 1']];
const garis = (n) => { let x = 0, s = '', a = n * 7919 + 17; while (x < 300) { a = (a * 1103515245 + 12345) % 2147483648; const w = 2 + (a >> 8) % 4, j = 2 + (a >> 12) % 4; s += `<rect x="${x}" y="0" width="${w}" height="60"/>`; x += w + j; } return `<svg viewBox="0 0 300 60" preserveAspectRatio="none" class="bar">${s}</svg>`; };
const samar = (n) => `${n.slice(0, 3)}••••••••${n.slice(-2)}`;
const GAYA = `.resi{box-sizing:border-box;width:378px;height:567px;padding:16px;background:#fff;color:#222126;font-family:Inter,Arial,sans-serif;position:relative}
.resi *{box-sizing:border-box}.resi .bk{border:2px solid #222126;height:100%;display:flex;flex-direction:column}.resi .bk>div{border-bottom:1.5px solid #222126;padding:12px 14px}.resi .bk>div:last-child{border:0;flex:1}
.resi .kp{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:21px}.resi .kp span{font-size:13px;font-weight:700;border:1.5px solid #222126;padding:4px 8px}
.resi .bar{display:block;width:100%;height:62px;margin-bottom:8px}.resi .no{text-align:center;font-size:18px;font-weight:700}.resi small{display:block;font-size:13px;color:#222126b0;margin-bottom:3px}.resi b{display:block;font-size:20px;line-height:1.25}.resi p{margin:3px 0 0;font-size:15px;line-height:1.4}
.resi .utuh{position:absolute;left:18px;bottom:3px;font-size:5px;color:#fff}`;
const resi = (i, utuh) => { const [n, nama, kota, isi] = RESI[i]; return `<div class="resi"><div class="bk"><div class="kp">Resi contoh${RESI.length > 1 ? `<span>${i + 1} dari ${RESI.length}</span>` : ''}</div><div>${garis(i + 1)}<div class="no">${samar(n)}</div></div>
<div class="tuju"><small>Penerima</small><b>${nama}</b><p>Jl. ••••••••, ${kota}<br>0899•••••••</p></div><div class="kirim"><small>Pengirim</small><b>Rani Hijab</b></div><div class="pickup"><small>Alamat pickup</small><b>Toko Contoh</b><p>Jl. ••••••••, Jakarta</p></div><div><small>Isi paket</small><b>${isi}</b></div></div>${utuh ? `<span class="utuh">No. Resi: ${n}</span>` : ''}</div>`; };
if (process.env.SERI) for (const r of RESI) r[0] = `SPXID0612290${process.env.SERI}0${r[0].slice(-2)}`; // seri lain (3 angka) supaya tidak muncul peringatan resi sudah dipakai
// Satu halaman saja (resi pengganti A39, simulasi ep16): SATU='nomor|nama|kota|isi'.
if (process.env.SATU) RESI.splice(0, RESI.length, process.env.SATU.split('|'));
module.exports = { RESI, GAYA, resi, samar };
if (require.main === module) (async () => {
  const b = await require('playwright').chromium.launch(), p = await b.newPage();
  await p.setContent(`<style>body{margin:0}${GAYA}.resi{page-break-after:always;height:566px}.resi:last-child{page-break-after:auto}</style>${RESI.map((_, i) => resi(i, true)).join('')}`);
  await p.pdf({ path: process.argv[2], width: '378px', height: '567px', printBackground: true }); await b.close();
})();
