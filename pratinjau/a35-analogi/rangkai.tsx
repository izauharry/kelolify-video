import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import naskah from "../../naskah/tutorial/A35-penomoran-dokumen.json";
import { BarLangkah, Latar, SubtitleKalimat, type Kalimat } from "../../src/komponen";
import { Meja } from "../../src/komponen/analogi";
import { ADEGAN as SEMUA } from "../../src/video/tutorial/analogi/daftar";
import { bagianEpisode } from "../../src/video/tutorial/Bergantian";
import type { DataEpisode } from "../../src/video/tutorial/episode";

/** Hanya bagian analoginya, disambung langsung; waktunya dari naskah (masih perkiraan, suara belum ada). */
const ep = naskah as unknown as DataEpisode;
const AKHIR = 0.45;
export const ADEGAN = bagianEpisode(ep).filter((b) => b.jenis === "analogi").map((b) => {
  const nomor = [...ep.langkah].reverse().find((l) => l.mulai <= b.awal + 0.01);
  const kalimat = ep.kalimat.filter((k) => k.adegan === b.adegan && k.tampilan === "analogi") as Kalimat[];
  return { id: b.adegan, judul: nomor?.judul ?? "Pembuka", awal: b.awal, lama: kalimat[kalimat.length - 1].selesai - b.awal + AKHIR, kalimat };
});
export const MULAI = ADEGAN.map((_, i) => ADEGAN.slice(0, i).reduce((s, a) => s + a.lama, 0));
export const TOTAL = ADEGAN.reduce((s, a) => s + a.lama, 0);

const Satu: React.FC<{ i: number }> = ({ i }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const a = ADEGAN[i];
  const { Isi } = SEMUA[a.id];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Meja />
      <Isi t={t} />
      <BarLangkah langkah={ep.langkah} geser={a.awal} />
      <div style={{ textWrap: "balance" }}><SubtitleKalimat kalimat={a.kalimat} geser={a.awal} /></div>
    </AbsoluteFill>
  );
};

export const Rangkai: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (d: number) => Math.round(d * fps);
  return (
    <AbsoluteFill>
      <Latar varian="navy" />
      {ADEGAN.map((a, i) => (
        <Sequence key={a.id} from={f(MULAI[i])} durationInFrames={f(MULAI[i] + a.lama) - f(MULAI[i])}><Satu i={i} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
