/**
 * F01 versi promosi pendek (Reels/TikTok) · Ajak teman, dapat fee: naskah `naskah/F01-affiliate-ajak-teman.md`, kalimat 1–9 + 93.
 * Adegannya sama dengan pembuka versi lengkap (`tutorial/analogi/affiliate.tsx`), diturunkan supaya judulnya muat di atas.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS } from "../brand";
import { durasiDenganOutro, Latar, SisipOutro } from "../komponen";
import { DaftarEfek, type EfekSuara, Judul } from "./reels/bersama";
import { AffAjak, AffAlamat } from "./tutorial/analogi/affiliate";

/** Kalimat 1–9: detik mulainya di narasi pendek, dan di adegan versi lengkap. */
const KALIMAT = [[0.3, 0], [4.73, 4.39], [8.52, 8.14], [13.21, 12.79], [17.09, 16.64], [21.96, 21.47], [25.57, 25.05], [30.6, 30.04], [34.45, 33.85], [39.6, 38.6]] as const;
const AJAKAN = 39.65;
const DURASI_ISI = detik(45.0);
export const DURASI_AJAK_TEMAN = durasiDenganOutro(DURASI_ISI);

/** Detik narasi pendek → detik adegan versi lengkap; selisih jedanya ditahan di ujung kalimat. */
const keAdegan = (t: number) => {
  const i = Math.max(0, KALIMAT.filter(([mulai]) => mulai <= t).length - 1);
  const [mulai, adegan] = KALIMAT[i];
  return Math.min(adegan + t - mulai, KALIMAT[i + 1]?.[1] ?? 38.6);
};

const EFEK: EfekSuara[] = [
  ["bip", 1.95, 0.3], ["bip", 3.65, 0.3, 1.1], ["bip", 5.1, 0.4], ["bip", 6.2, 0.4, 1.1], ["bip", 7.1, 0.4, 1.2],
  ["sedot", 9.35, 0.2], ["ketuk", 10.45, 0.3], ["cap", 11.0, 0.5], ["ketuk", 12.4, 0.4], ["kertas", 13.4, 0.34], ["cap", 14.7, 0.4],
  ["ketuk", 15.4, 0.26], ["ketuk", 15.6, 0.26, 1.1], ["ketuk", 15.85, 0.26, 1.2], ["kertas", 18.65, 0.34],
  ...[19.7, 20.3, 20.9, 22.4, 23.1, 23.8].map((d, i) => ["ketuk", d, 0.26, 1 + i * 0.05] as EfekSuara),
  ...[26.4, 26.6, 26.8, 27.0, 27.2].map((d, i) => ["ketuk", d, 0.24, 1 + i * 0.06] as EfekSuara), ["cap", 29.7, 0.5],
  ["kertas", 30.65, 0.3], ["cap", 31.2, 0.5], ["kertas", 36.2, 0.3], ["ketuk", 37.2, 0.3], ["ketuk", 38.05, 0.3, 1.1], ["cap", 40.8, 0.45],
];

export const AjakTemanDapatFee: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <AbsoluteFill style={{ transform: "translateY(215px)" }}>
        {t < AJAKAN - 0.05 ? <AffAjak t={keAdegan(t)} /> : <AffAlamat t={t - AJAKAN} pada={1.12} tanpaJudul />}
      </AbsoluteFill>
      <Judul t={t} dari={-1} sampai={4.6} baris={["Punya teman", "yang jualan?"]} stabilo="jualan?" ukuran={112} />
      <Judul t={t} dari={4.75} sampai={8.4} baris={["Pesanannya masih", "dicatat dari chat?"]} ukuran={96} />
      <Judul t={t} dari={8.55} sampai={13.05} baris={["Kenalkan Kelolify,", "Anda dapat fee"]} stabilo="fee" ukuran={96} />
      <Judul t={t} dari={13.2} sampai={16.95} baris={["Fee awal dari", "setiap toko"]} stabilo="setiap" ukuran={106} />
      <Judul t={t} dari={17.1} sampai={21.8} baris={["Lalu dari tiap", "bayar langganan"]} stabilo="tiap" ukuran={102} />
      <Judul t={t} dari={21.95} sampai={25.4} baris={["Terus masuk", "tiap bulan"]} stabilo="Terus" ukuran={110} />
      <Judul t={t} dari={25.6} sampai={30.4} baris={["Misalnya 5 toko", "berlangganan"]} ukuran={102} />
      <Judul t={t} dari={30.6} sampai={34.3} baris={["Daftarnya gratis,", "siapa saja bisa"]} ukuran={102} />
      <Judul t={t} dari={34.45} sampai={39.45} baris={["Anda cukup", "mengenalkan"]} stabilo="mengenalkan" ukuran={106} />
      <Judul t={t} dari={39.65} sampai={46} baris={["Daftar gratis", "sekarang"]} ukuran={112} />
      <Audio src={staticFile("suara/konten/F01-ajak-teman-dapat-fee-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
