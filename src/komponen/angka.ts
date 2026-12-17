/** Rupiah gaya Kelolify: "Rp250.137" (titik ribuan, tanpa spasi, tanpa ,00). */
export const rupiah = (n: number) => `Rp${Math.round(n).toLocaleString("id-ID")}`;

/** Pisahkan nominal jadi bagian depan + `digit` angka terakhir (untuk menyorot kode unik). */
export const pecahKodeUnik = (n: number, digit = 3) => {
  const teks = rupiah(n);
  return { depan: teks.slice(0, -digit), belakang: teks.slice(-digit) };
};
