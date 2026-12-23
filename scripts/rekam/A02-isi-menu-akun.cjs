/**
 * Rekam A02 "Isi menu Akun" di toko contoh, HANYA MELIHAT. Mesinnya sama dengan A01; adegan di A02-bab.cjs.
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/A02-isi-menu-akun.cjs --bab=1,2   (lalu --gabung)
 */
process.env.EPISODE = 'A02-isi-menu-akun';
require('./A01-kenalan-halaman-admin.cjs');
