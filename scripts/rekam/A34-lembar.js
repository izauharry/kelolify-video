/* A34: tiruan catatan pesanan lama, digambar di atas halaman: lembar Excel (`excel`), buku tulis (`buku`), dan template impor (`template`). */
window.__catatan = (jenis, isi) => {
  document.getElementById('catatan')?.remove(); if (!jenis) return;
  const d = document.createElement('div'); d.id = 'catatan'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:#fff;font:600 13px/1.3 Inter,Arial,sans-serif;color:#222126';
  if (jenis === 'buku') {
    d.style.background = '#7a5a3c';
    d.innerHTML = `<div style="position:absolute;left:14px;right:14px;top:132px;height:560px;background:#fffdf4 repeating-linear-gradient(#fffdf4 0 43px,#b9cfe4 43px 44px);border-radius:4px 14px 14px 4px;box-shadow:0 18px 30px rgba(0,0,0,.35)"><div style="position:absolute;left:34px;top:0;bottom:0;border-left:2px solid #e79a9a"></div>
      <div style="position:absolute;left:46px;top:0;right:8px;font:700 17px/44px 'Jakarta A34',Inter,sans-serif;color:#27228F;white-space:nowrap">${isi.map((t, i) => `<div data-b="${i}">${t || '&nbsp;'}</div>`).join('')}</div></div>`;
  } else {
    const T = jenis === 'template', lebar = T ? [104, 110, 56, 60, 60] : [58, 152, 40, 140], kolom = T ? ['No WhatsApp', 'Nama Produk', 'Harga', 'Jumlah', 'Jenis'] : ['Nama', 'Barang', 'Pcs', 'Keterangan'];
    const sel = (t, i, tebal) => `<div data-k="${i}" style="width:${lebar[i]}px;padding:0 6px;box-sizing:border-box;border-right:1px solid #d5d8dc;display:flex;align-items:center;${tebal ? 'font-size:12px;' : ''}${T ? 'font-size:12px;' : ''}">${t}</div>`;
    const kosong = Array.from({ length: 13 }, () => `<div style="display:flex;height:52px;border-bottom:1px solid #e4e6e9">${lebar.map((_, i) => sel('', i)).join('')}</div>`).join('');
    d.innerHTML = `<div style="height:112px;background:#1f6f43;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 14px"><div style="font-size:12px;opacity:.85">Excel</div><div data-judul style="font-size:17px;font-weight:800">${T ? 'template-import-produk-manual.xlsx' : 'catatan-pesanan.xlsx'}</div></div>
      <div style="display:flex;height:26px;align-items:center;background:#eef0f2;color:#5d6066;border-bottom:1px solid #d5d8dc">${lebar.map((l, i) => `<div style="width:${l}px;text-align:center;border-right:1px solid #d5d8dc;box-sizing:border-box">${T ? 'ACEFG'[i] : 'ABCD'[i]}</div>`).join('')}</div>
      <div class="kepala" style="display:flex;height:46px;background:#e6f1ea;font-weight:800;border-bottom:1px solid #d5d8dc">${kolom.map((k, i) => sel(k, i, 1)).join('')}</div>
      ${isi.map((b, n) => `<div data-b="${n}" style="display:flex;height:52px;border-bottom:1px solid #d5d8dc">${b.map((t, i) => sel(t, i)).join('')}</div>`).join('')}${kosong}`;
    d.style.overflow = 'hidden';
  }
  document.body.append(d);
};
