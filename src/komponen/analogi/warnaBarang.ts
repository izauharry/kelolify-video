/**
 * Warna BENDA di adegan analogi (kain, kardus, lakban, kulit), setara warna di foto produk.
 * Bukan warna merek: teks, latar, label, dan stempel tetap dari `src/brand/warna.ts`.
 */
export const kain = {
  olive: { utama: "#7F8C58", gelap: "#65713F", terang: "#97A371" },
  mocca: { utama: "#B48D6C", gelap: "#957051", terang: "#C9A687" },
  dusty: { utama: "#D79DA8", gelap: "#BC7F8C", terang: "#E7B9C1" },
  sage: { utama: "#A9B8A0", gelap: "#8A9B81", terang: "#C2CEBB" },
  krem: { utama: "#E8D9C3", gelap: "#CDBB9F", terang: "#F4EADB" },
  /** Varian "Navy", "Maroon", dan "Black" di label barang; dibuat cukup beda walau sama-sama gelap. */
  navy: { utama: "#3A5BA8", gelap: "#27427F", terang: "#5C7CC6" },
  maroon: { utama: "#93384A", gelap: "#712636", terang: "#B15567" },
  hitam: { utama: "#35343C", gelap: "#1D1C22", terang: "#54535E" },
} as const;

export type WarnaKain = keyof typeof kain;

export const bahan = {
  kardus: "#CB9C64",
  kardusGelap: "#AC7F49",
  kardusTerang: "#DFBA88",
  kardusDalam: "#7E5A31",
  tulisanKardus: "#5E411F",
  lakban: "#B78446",
  lakbanTerang: "#D3A567",
  logam: "#B7BACA",
  logamGelap: "#8B8FA3",
  kulit: "#EBC29C",
  kulitGelap: "#D6A67C",
} as const;
