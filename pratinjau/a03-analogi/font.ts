/**
 * Pengganti `loadFont` dari @remotion/fonts untuk halaman pratinjau. Versi aslinya mengambil berkas font
 * lewat fetch(), yang ditolak bingkai artifact untuk alamat data:. FontFace memuatnya langsung.
 */
type Pilihan = { family: string; url: string; weight?: string; stretch?: string; format?: string };

export const loadFont = async ({ family, url, weight, stretch, format }: Pilihan) => {
  const huruf = new FontFace(family, `url(${url})${format ? ` format("${format}")` : ""}`, { weight, stretch });
  document.fonts.add(huruf);
  await huruf.load();
};
