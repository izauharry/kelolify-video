'use strict';
/**
 * Persiapan rekam episode T11 di toko contoh (di luar kamera). Env: ADMIN_EMAIL, ADMIN_PASS (admin toko contoh).
 *   node scripts/rekam/11-siapkan.cjs --saklar=nyala    nyalakan Dropship Shopee dan Dropship TikTok Shop
 *   node scripts/rekam/11-siapkan.cjs --saklar=mati     matikan lagi (WAJIB sesudah rekam)
 *   node scripts/rekam/11-siapkan.cjs --masuk           simpan sesi Rima ("Login sebagai Pelanggan")
 */
const { chromium } = require('playwright');
const os = require('os');
const path = require('path');
const URL_TOKO = 'https://contoh.kelolify.com';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351';
const SESI = path.join(os.tmpdir(), 'kelolify-video-T11-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const saklar = (p, nama) => p.locator('label').filter({ hasText: `Aktifkan ${nama}` }).locator('input[type=checkbox], [role=switch]').first();
const nyala = (s) => s.evaluate((e) => (e.type === 'checkbox' ? e.checked : e.getAttribute('aria-checked') === 'true'));
(async () => {
  const { ADMIN_EMAIL, ADMIN_PASS } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASS) throw new Error('Isi env ADMIN_EMAIL dan ADMIN_PASS (admin toko contoh)');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(`${URL_TOKO}/admin/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau admin@email.com').fill(ADMIN_EMAIL);
  await p.locator('input[type=password]').first().fill(ADMIN_PASS);
  await p.getByRole('button', { name: /Masuk/ }).first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/admin/login'), { timeout: 60000, waitUntil: 'commit' });
  if (arg('saklar')) {
    const mau = arg('saklar').endsWith('=nyala');
    await p.goto(`${URL_TOKO}/admin/settings/website`, { waitUntil: 'networkidle' });
    for (const nama of ['Dropship Shopee', 'Dropship TikTok Shop']) {
      const s = saklar(p, nama);
      await s.waitFor({ state: 'attached', timeout: 15000 });
      if (((await nyala(s))) !== mau) await p.locator('label').filter({ hasText: `Aktifkan ${nama}` }).click();
      console.log(nama, await nyala(s));
    }
    await p.getByRole('button', { name: 'Simpan Setelan' }).click();
    await p.waitForTimeout(6000);
    await p.screenshot({ path: path.join(os.tmpdir(), 'T11-saklar.png') });
    await p.reload({ waitUntil: 'networkidle' });
    for (const nama of ['Dropship Shopee', 'Dropship TikTok Shop']) {
      const s = saklar(p, nama);
      console.log('tersimpan', nama, await nyala(s));
    }
  }
  if (arg('masuk')) {
    const tautan = await p.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, RIMA);
    if (!tautan) throw new Error('Tautan Login sebagai Pelanggan gagal dibuat');
    const ctx = await b.newContext({ viewport: { width: 600, height: 600 } });
    const q = await ctx.newPage();
    await q.goto(tautan, { waitUntil: 'networkidle' });
    await q.waitForTimeout(2500);
    await ctx.storageState({ path: SESI });
    console.log('sesi', q.url());
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
