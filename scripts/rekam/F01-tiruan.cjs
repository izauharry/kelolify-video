/**
 * Data tiruan F01 (program affiliate). Akun Maya, teman, saldo, dan pendaftaran toko hidup di memori sini; semua tulisan dijawab di peramban dan tidak pernah
 * sampai ke server. Angka dan tanggalnya = naskah/F01-affiliate-ajak-teman.md. Pelacak pihak ketiga diblokir.
 */
const WA = '081277001234';
const toko = (name, status, detail, tone, payments = []) => ({ name, status, detail, tone, total: payments.reduce((a, p) => a + p.amount, 0), payments });
const FEE = (tgl) => ({ paidOn: tgl, amount: 200000, detail: 'Fee awal', counted: true }), PERSEN = (tgl) => ({ paidOn: tgl, amount: 12980, detail: 'Fee bulanan', counted: true });
const CALON = 'Rekomendasi Anda berlaku sampai 2 Apr 2027.';
const calon = (n) => toko(n, 'Belum membuka toko', CALON, 'wait');
const coba = (n, tgl) => toko(n, 'Uji coba', `Sampai ${tgl}. Rp 200.000 masuk saldo Anda kalau ia lanjut berlangganan.`, 'wait');
const langganan = (n, tgl, p) => toko(n, 'Berlangganan', `Sampai ${tgl}.`, 'good', p);
const R0 = 'Gamis Ratih', S0 = 'Sari Hijab';
const orang = (o = {}) => {
  const m = { name: 'Maya', whatsapp: WA, code: 'MAYA01', active: true, account: null, balance: { available: 0, processing: 0, transferred: 0, held: 0 }, minWithdraw: 100000, reach: { clicks: 0, recorded: 0, opened: 0, subscribed: 0 }, stores: [], withdrawals: [], withdrawing: false, needsBank: false, ...o };
  m.needsBank = !m.account && m.balance.available >= m.minWithdraw; return m;
};
const saldo = (available, processing = 0) => ({ available, processing, transferred: 0, held: 0 }), capai = (clicks, recorded, opened, subscribed) => ({ clicks, recorded, opened, subscribed });
/** Keadaan akun Maya menurut jalan ceritanya. */
const AKUN = {
  baru: () => orang(),
  dibagikan: () => orang({ reach: capai(3, 1, 0, 0), stores: [calon(R0)] }),
  tercatat: () => orang({ reach: capai(3, 2, 0, 0), stores: [calon(S0), calon(R0)] }),
  coba: () => orang({ reach: capai(4, 2, 1, 0), stores: [calon(S0), coba(R0, '6 Feb 2027')] }),
  cobaDua: () => orang({ reach: capai(4, 2, 2, 0), stores: [coba(S0, '9 Feb 2027'), coba(R0, '6 Feb 2027')] }),
  ratih: () => orang({ balance: saldo(200000), reach: capai(4, 2, 2, 1), stores: [coba(S0, '9 Feb 2027'), langganan(R0, '6 Mar 2027', [FEE('6 Feb 2027')])] }),
  berdua: () => orang({ balance: saldo(400000), reach: capai(4, 2, 2, 2), stores: [langganan(S0, '9 Mar 2027', [FEE('9 Feb 2027')]), langganan(R0, '6 Mar 2027', [FEE('6 Feb 2027')])] }),
  bulan2: () => orang({ balance: saldo(425960), reach: capai(4, 2, 2, 2), stores: [langganan(S0, '9 Apr 2027', [PERSEN('9 Mar 2027'), FEE('9 Feb 2027')]), langganan(R0, '6 Apr 2027', [PERSEN('6 Mar 2027'), FEE('6 Feb 2027')])] }),
  bulan3: () => orang({ balance: saldo(451920), reach: capai(4, 2, 2, 2), stores: [langganan(S0, '9 Mei 2027', [PERSEN('9 Apr 2027'), PERSEN('9 Mar 2027'), FEE('9 Feb 2027')]), langganan(R0, '6 Mei 2027', [PERSEN('6 Apr 2027'), PERSEN('6 Mar 2027'), FEE('6 Feb 2027')])] }),
};
module.exports = async (page, awal = 'baru') => {
  const D = { akun: AKUN[awal](), log: [], AKUN }; const c = page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' });
  const balas = (r, b, status = 200) => r.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) }), tunda = (ms) => new Promise((ok) => setTimeout(ok, ms));
  await c.route('**/*', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method();
    if (/^(data|blob|about):/.test(q.url())) return r.continue();
    const p = u.pathname, a = p.match(/^\/api\/platform\/affiliate\/(\w+)$/)?.[1];
    if (a) {
      const b = q.postDataJSON?.() ?? {}; D.log.push(a); await tunda(250);
      if (a === 'daftar') { D.akun.name = b.name; return balas(r, { registered: true, member: D.akun }); }
      if (a === 'kenalkan') { D.akun = AKUN.tercatat(); return balas(r, { message: 'Teman Anda sudah tercatat. Kelolify akan menghubunginya lewat WhatsApp.' }); }
      if (a === 'rekening') { D.akun = { ...D.akun, account: { bank: b.bank, number: b.number, name: b.name, updatedOn: '10 Apr 2027' }, needsBank: false }; return balas(r, { member: D.akun }); }
      if (a === 'tarik') { const n = Number(b.amount); D.akun = { ...D.akun, balance: saldo(D.akun.balance.available - n, n), withdrawing: true, withdrawals: [{ amount: n, status: 'Sedang diproses', tone: 'wait', detail: 'Diminta 10 Apr 2027. Ditransfer paling lambat 17 Apr 2027.' }] }; return balas(r, { member: D.akun }); }
      return balas(r, { member: D.akun });
    }
    if (p === '/api/platform/lead') return balas(r, { token: 'f'.repeat(64) });
    if (p === '/api/platform/lead/alamat') { await tunda(200); return balas(r, { ok: true }); }
    if (p === '/api/platform/lead/toko') return balas(r, { ok: true });
    if (m !== 'GET' && m !== 'HEAD') { D.log.push(`BLOK ${m} ${u.host}${p}`); return balas(r, {}); }
    if (!/^(kelolify\.com|contoh\.kelolify\.com|vybsrousbwmvfwmdmuwg\.supabase\.co|gambar\.lokal)$/.test(u.host)) return r.abort();
    return r.continue();
  });
  return D;
};
Object.assign(module.exports, { WA, AKUN });
