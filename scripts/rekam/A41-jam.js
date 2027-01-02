/* Jam tiruan A41: selalu Sabtu 2 Januari 2027 pukul 09.10 WIB (dipakai di Node dan di halaman), supaya batas kirim, jadwal kurir, dan waktu notifikasi tetap nyambung kapan pun direkam. */
(() => {
  const g = globalThis; if (g.__jam41) return; g.__jam41 = true;
  const A = g.Date, geser = A.UTC(2027, 0, 2, 2, 10) - A.now();
  g.Date = class extends A { constructor(...x) { if (x.length) super(...x); else super(A.now() + geser); } static now() { return A.now() + geser; } };
})();
