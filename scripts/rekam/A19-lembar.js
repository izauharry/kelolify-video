/* A19: tiruan lembar Excel hasil Export Stok, digambar di atas halaman. Kolom dan isinya dari berkas export asli toko contoh, dipilih beberapa baris saja. */
window.__lembar = (isi) => {
  document.getElementById('lembar')?.remove(); if (!isi) return;
  const lebar = [56, 86, 62, 40, 48, 48, 32], kolom = ['SKU', 'Produk', 'Varian', 'Stok Bebas', 'Sudah Dipesan', 'Stok Total Sistem', 'Stok Fisik'];
  lebar[6] = 390 - lebar.slice(0, 6).reduce((a, b) => a + b, 0) - 1;
  const d = document.createElement('div'); d.id = 'lembar';
  d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;font:600 10.5px/1.25 Inter,Arial,sans-serif;color:#222126';
  const sel = (t, i, g) => `<div class="${g}" data-k="${i}" style="width:${lebar[i]}px;padding:0 4px;box-sizing:border-box;border-right:1px solid #d5d8dc;display:flex;align-items:center;justify-content:${i > 2 ? 'center' : 'flex-start'};text-align:${i > 2 ? 'center' : 'left'};${g === 'kepala' ? '' : 'white-space:nowrap;'}${g === 'fisik' ? 'background:#fffbe6;font-weight:800;font-size:14px;' : ''}">${t}</div>`;
  const huruf = 'ABCDEFG'.split('').map((h, i) => `<div style="width:${lebar[i]}px;text-align:center;border-right:1px solid #d5d8dc">${h}</div>`).join('');
  d.innerHTML = `<div style="height:96px;background:#1f6f43;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 14px"><div style="font-size:12px;opacity:.85">Excel</div><div style="font-size:16px;font-weight:800">stok-opname-2026-12-24.xlsx</div></div>
  <div style="display:flex;height:24px;align-items:center;background:#eef0f2;color:#5d6066;border-bottom:1px solid #d5d8dc">${huruf}</div>
  <div class="baris-kepala" style="display:flex;height:46px;background:#f6e7e3;font-weight:800;border-bottom:1px solid #d5d8dc">${kolom.map((k, i) => sel(k, i, 'kepala')).join('')}</div>
  ${isi.map((b) => `<div class="baris" data-sku="${b[0]}" style="display:flex;height:42px;border-bottom:1px solid #d5d8dc">${b.map((t, i) => sel(t, i, i === 6 ? 'fisik' : 'sel')).join('')}</div>`).join('')}`;
  document.body.append(d);
};
