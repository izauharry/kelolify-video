import { AbsoluteFill } from "remotion";
import { zonaAman } from "../../brand";
import { Latar } from "../../komponen";
import { LabelKelolify, maju01, Meja, useDetik } from "../../komponen/analogi";
import { BarLangkah, SubtitleKalimat } from "../../komponen/tutorial/TeksTutorial";
import type { Kalimat, Langkah } from "../../komponen/tutorial/rekaman";
import { halus } from "./analogi/bersama";
import { ADEGAN, MULAI } from "./analogi/daftar";

/**
 * Analogi alur order untuk episode A03: buku pesanan PO, kresek pesanan, kresek kirim. Latar, meja, bar judul,
 * nama layar Kelolify, dan subtitle diam; isi panggungnya bergeser ke kiri tiap ganti adegan, jadi terasa satu
 * meja kerja yang sama dari awal sampai akhir.
 */
const LANGKAH: Langkah[] = ADEGAN.flatMap((a, i) => (a.judul ? [{ nomor: i, judul: a.judul, mulai: MULAI[i] }] : []));
const KALIMAT: Kalimat[] = ADEGAN.flatMap((a, i) => a.kalimat.map((k) => ({ teks: k.teks, mulai: MULAI[i] + k.mulai, selesai: MULAI[i] + k.selesai })));

const GESER = 0.5;

export const AnalogiAlurOrder: React.FC = () => {
  const detik = useDetik();
  let i = 0;
  while (i < ADEGAN.length - 1 && detik >= MULAI[i + 1]) i++;
  const t = detik - MULAI[i];
  const u = i === 0 ? 1 : maju01(t, 0, GESER, halus);
  const ini = ADEGAN[i];
  const lama = i > 0 && u < 1 ? ADEGAN[i - 1] : null;
  const layar = ini.layar?.filter((l) => t >= l.mulai).at(-1);
  const masukLayar = layar ? maju01(t, layar.mulai, 0.35) : 0;
  return (
    <Latar varian="navy">
      <div style={{ opacity: ini.tanpaMeja ? 1 - u : 1 }}>
        <Meja />
      </div>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {lama ? (
          <AbsoluteFill style={{ transform: `translateX(${-1080 * u}px)` }}>
            <lama.Isi t={t + lama.lama} />
          </AbsoluteFill>
        ) : null}
        <AbsoluteFill style={{ transform: u < 1 ? `translateX(${1080 * (1 - u)}px)` : undefined }}>
          <ini.Isi t={t} />
        </AbsoluteFill>
      </AbsoluteFill>
      {ini.judul ? <BarLangkah langkah={LANGKAH} /> : null}
      {layar ? (
        <div style={{ position: "absolute", left: zonaAman.kiri, top: 370, opacity: masukLayar, transform: `translateX(${(1 - masukLayar) * -40}px)` }}>
          <LabelKelolify layar={layar.teks} />
        </div>
      ) : null}
      {/* text-wrap diwariskan: dua baris subtitle seimbang, tidak menyisakan satu kata di baris bawah */}
      <div style={{ textWrap: "balance" }}>
        <SubtitleKalimat kalimat={KALIMAT} />
      </div>
    </Latar>
  );
};
