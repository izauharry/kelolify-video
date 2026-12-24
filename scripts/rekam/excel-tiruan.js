/* Lembar kerja tiruan (tanpa logo) yang menutupi halaman, untuk adegan salin/tempel Excel di A06. Dijalankan di halaman lewat evaluate. */
window.__xl = {
  buka(data, o = {}) {
    this.tutup(); this.d = data; this.o = { lebar: [92, 72, 92, 82, 128, 116, 98, 84, 116, 180], ...o }; this.p = [0, 0, 0, 0]; this.semut = false;
    this.e = document.createElement('div'); this.e.id = 'lembar'; document.body.appendChild(this.e); this.gambar();
  },
  tutup() { document.getElementById('lembar')?.remove(); this.e = null; },
  isi(r, c, v) { (this.d[r] ??= [])[c] = v; this.gambar(); },
  pilih(r, c, r2 = r, c2 = c, semut = false) { this.p = [r, c, r2, c2]; this.semut = semut; this.gambar(); },
  gambar() {
    const H = 'ABCDEFGHIJ', W = this.o.lebar, [r1, c1, r2, c2] = this.p, blok = r1 !== r2 || c1 !== c2, esc = (s) => String(s ?? '').replace(/[&<>]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[x]);
    let t = '<tr><th class="u"></th>' + W.map((w, c) => `<th class="${c >= c1 && c <= c2 ? 'ya' : ''}" style="width:${w}px">${H[c]}</th>`).join('') + '</tr>';
    for (let r = 0; r < 23; r++) {
      t += `<tr><th class="${r >= r1 && r <= r2 ? 'ya' : ''}">${r + 1}</th>` + W.map((_, c) => {
        const v = this.d[r]?.[c] ?? '', di = r >= r1 && r <= r2 && c >= c1 && c <= c2, k = [];
        if (v !== '' && !isNaN(v)) k.push('n'); if (di && blok && !(r === r1 && c === c1)) k.push('b');
        if (di) { if (r === r1) k.push('at'); if (r === r2) k.push('bw'); if (c === c1) k.push('ki'); if (c === c2) k.push('ka'); }
        return `<td data-s="${H[c]}${r + 1}" class="${k.join(' ')}">${esc(v)}</td>`;
      }).join('') + '</tr>';
    }
    const G = this.semut ? 'dashed' : 'solid';
    this.e.innerHTML = `<style>#lembar{position:fixed;inset:0;z-index:2147483646;background:#fff;font-family:Inter,Roboto,sans-serif;color:#222126;overflow:hidden}
      #lembar .atas{height:34px;display:flex;align-items:center;gap:26px;padding:0 18px;background:#1F6B45;color:#fff;font-size:13px;font-weight:600}#lembar .atas b{margin-right:18px;font-size:14px}
      #lembar .rumus{height:28px;display:flex;align-items:center;border-bottom:1px solid #d5d4da;font-size:13px}#lembar .rumus span{width:92px;text-align:center;border-right:1px solid #d5d4da;font-weight:600}#lembar .rumus i{padding:0 14px;color:#777;font-family:Georgia,serif}
      #lembar table{border-collapse:collapse;table-layout:fixed;font-size:13.5px}#lembar th{background:#F1F1F3;border:1px solid #d5d4da;font-weight:500;color:#5b5a62;height:24px;padding:0;font-size:12px}#lembar th.u,#lembar tr>th:first-child{width:38px}#lembar th.ya{background:#CFE6DA;color:#14563A;font-weight:700}
      #lembar td{border:1px solid #E1E0E5;height:24px;padding:0 7px;white-space:nowrap;overflow:hidden;box-sizing:border-box}#lembar td.n{text-align:right}#lembar td.b{background:#E2F0E9}
      #lembar td.at{border-top:2px ${G} #1F7A4D}#lembar td.bw{border-bottom:2px ${G} #1F7A4D}#lembar td.ki{border-left:2px ${G} #1F7A4D}#lembar td.ka{border-right:2px ${G} #1F7A4D}</style>
      <div class="atas"><b>${esc(this.o.nama || 'Stok gudang')}</b><span>File</span><span>Beranda</span><span>Sisipkan</span><span>Rumus</span><span>Data</span></div>
      <div class="rumus"><span>${H[c1]}${r1 + 1}</span><i>fx</i>${esc(this.d[r1]?.[c1])}</div><table>${t}</table>`;
  },
};
