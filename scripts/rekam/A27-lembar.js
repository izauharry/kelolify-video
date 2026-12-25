/* A27: tiruan lembar Excel template Pembelian Stok, digambar di atas halaman. Urutan kolom dari template asli (Tanggal dan Catatan di kanan, di luar layar). */
window.__lembar = (isi) => {
  document.getElementById('lembar')?.remove(); if (!isi) return;
  const lebar = [68, 54, 66, 78, 64, 60], kolom = ['SKU', 'Jumlah', 'Harga Beli', 'Supplier (Merek)', 'Sumber Dana', 'Update HPP'];
  const d = document.createElement('div'); d.id = 'lembar'; d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;font:600 12px/1.25 Inter,Arial,sans-serif;color:#222126';
  const sel = (t, i, tebal) => `<div data-k="${i}" style="width:${lebar[i]}px;padding:0 5px;box-sizing:border-box;border-right:1px solid #d5d8dc;display:flex;align-items:center;justify-content:${i === 1 || i === 2 ? 'flex-end' : 'flex-start'};${tebal ? 'font-size:11.5px;' : 'white-space:nowrap;'}">${t}</div>`;
  d.innerHTML = `<div style="height:96px;background:#1f6f43;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 14px"><div style="font-size:12px;opacity:.85">Excel</div><div style="font-size:16px;font-weight:800">pembelian-stok.xlsx</div></div>
  <div style="display:flex;height:26px;align-items:center;background:#eef0f2;color:#5d6066;border-bottom:1px solid #d5d8dc">${'ABCDEF'.split('').map((h, i) => `<div style="width:${lebar[i]}px;text-align:center;border-right:1px solid #d5d8dc;box-sizing:border-box">${h}</div>`).join('')}</div>
  <div class="kepala" style="display:flex;height:50px;background:#f6e7e3;font-weight:800;border-bottom:1px solid #d5d8dc">${kolom.map((k, i) => sel(k, i, 1)).join('')}</div>
  ${isi.map((b, n) => `<div data-b="${n}" style="display:flex;height:48px;border-bottom:1px solid #d5d8dc">${b.map((t, i) => sel(t, i)).join('')}</div>`).join('')}`;
  document.body.append(d);
};
