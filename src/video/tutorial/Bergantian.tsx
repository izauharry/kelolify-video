import { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { LayarRekaman, PRESET_GERAK, type DataRekaman, type Kalimat } from "../../komponen";
import { ChatMasuk, maju01, Meja, tampilSelama, taruh } from "../../komponen/analogi";
import { Foto, RUPA } from "./analogi/bersama";
import { ADEGAN } from "./analogi/daftar";
import type { DataEpisode } from "./episode";

/**
 * Episode yang tiap langkahnya bergantian: adegan analogi, lalu cara mengerjakannya di layar Kelolify (A03, pilihan
 * pemilik 24 Des 2026). Pembagiannya ditulis di naskah: tiap kalimat membawa `tampilan` ("analogi" atau "layar") dan
 * `adegan`; kalimat beruntun yang keduanya sama = satu bagian. Tiap ganti bagian, isinya bergeser ke kiri seperti
 * satu meja panjang. Bar langkah, subtitle, narasi, dan musik ditaruh di atasnya oleh `EpisodeTutorial`.
 */
export type Bagian = {
  jenis: "analogi" | "layar";
  adegan: string;
  /** Detik kalimat pertamanya mulai (= detik 0 di adegan analogi). */
  awal: number;
  /** Rentang tampilnya, detik rekaman. */
  mulai: number;
  selesai: number;
};

/** Bagian episode dari naskahnya; kosong = episode biasa (satu rekaman layar penuh). */
export const bagianEpisode = (ep: DataEpisode): Bagian[] => {
  if (!ep.kalimat.some((k) => k.tampilan === "analogi")) return [];
  const hasil: Bagian[] = [];
  for (const k of ep.kalimat) {
    const jenis = k.tampilan ?? "layar";
    const adegan = k.adegan ?? "";
    const prev = hasil[hasil.length - 1];
    if (prev?.jenis === jenis && prev.adegan === adegan) continue;
    if (prev) prev.selesai = k.mulai;
    hasil.push({ jenis, adegan, awal: k.mulai, mulai: prev ? k.mulai : ep.potong.mulai, selesai: ep.potong.selesai });
  }
  return hasil;
};

/** Geseran ganti bagian: mulai sebelum batasnya, selesai sesudahnya, supaya jatuh di jeda antar kalimat. */
const GESER = { sebelum: 0.3, sesudah: 0.25 } as const;

const LayarChat: React.FC<{ kalimat: Kalimat; detik: number }> = ({ kalimat: k, detik }) => {
  if (!k.chat) return null;
  const { nama, pesan, jam, mulai, lama } = k.chat;
  const t = detik - k.mulai;
  if (t < mulai || t > mulai + lama) return null;
  const pergi = maju01(t, mulai + lama - 0.3, 0.3);
  return (
    <AbsoluteFill>
      {/* layar HP meredup supaya chatnya yang terbaca */}
      <AbsoluteFill style={{ backgroundColor: "rgba(12, 9, 58, 0.62)", opacity: tampilSelama(t, mulai, mulai + lama, 0.3) }} />
      <div style={{ position: "absolute", left: 60, top: 600, opacity: 1 - pergi, transform: `translateX(${pergi * -260}px)` }}>
        <ChatMasuk nama={nama} pesan={pesan} jam={jam} p={taruh(t, mulai + 0.1, 0.45)} foto={nama in RUPA ? <Foto siapa={nama as keyof typeof RUPA} /> : undefined} />
      </div>
    </AbsoluteFill>
  );
};

const IsiBagian: React.FC<{ b: Bagian; pertama: boolean; terakhir: boolean; awalFrame: number; geser: number; src: string; data: DataRekaman; kalimat: Kalimat[]; blurGerak: boolean }> = ({
  b,
  pertama,
  terakhir,
  awalFrame,
  geser,
  src,
  data,
  kalimat,
  blurGerak,
}) => {
  const { fps } = useVideoConfig();
  const detik = (useCurrentFrame() + awalFrame) / fps + geser;
  // Kamera hanya mengenal ketukan bagian ini: mulai dari layar utuh, dan tidak menjauh tepat sebelum bergeser.
  const dataBagian = useMemo(() => ({ ...data, akhir: b.selesai, ketukan: data.ketukan.filter((k) => k.t >= b.mulai && k.t < b.selesai) }), [data, b.mulai, b.selesai]);
  const lama = GESER.sebelum + GESER.sesudah;
  const masuk = pertama ? 1 : maju01(detik, b.mulai - GESER.sebelum, lama, PRESET_GERAK.kamera);
  const keluar = terakhir ? 0 : maju01(detik, b.selesai - GESER.sebelum, lama, PRESET_GERAK.kamera);
  const x = Math.round(1080 * (1 - masuk - keluar));
  const adegan = b.jenis === "analogi" ? ADEGAN[b.adegan] : null;
  if (b.jenis === "analogi" && !adegan) throw new Error(`Adegan analogi "${b.adegan}" belum ada di analogi/daftar.ts`);
  const t = detik - b.awal;
  return (
    <AbsoluteFill style={{ transform: x ? `translateX(${x}px)` : undefined, overflow: "hidden" }}>
      {adegan ? (
        <>
          <div style={{ opacity: adegan.meja ? adegan.meja(t) : 1 }}>
            <Meja />
          </div>
          <adegan.Isi t={t} />
        </>
      ) : (
        <>
          <LayarRekaman src={src} data={dataBagian} geser={awalFrame / fps + geser} blurGerak={blurGerak} />
          {kalimat.map((k) => (k.chat && k.mulai >= b.mulai && k.mulai < b.selesai ? <LayarChat key={k.mulai} kalimat={k} detik={detik} /> : null))}
        </>
      )}
    </AbsoluteFill>
  );
};

export const LayarBergantian: React.FC<{ episode: DataEpisode; bagian: Bagian[]; data: DataRekaman; blurGerak: boolean }> = ({ episode: ep, bagian, data, blurGerak }) => {
  const { fps } = useVideoConfig();
  const geser = ep.potong.mulai;
  return (
    <>
      {bagian.map((b, i) => {
        const pertama = i === 0;
        const terakhir = i === bagian.length - 1;
        const dari = pertama ? 0 : Math.round((b.mulai - geser - GESER.sebelum) * fps);
        const sampai = Math.round((b.selesai - geser + (terakhir ? 0 : GESER.sesudah)) * fps);
        return (
          <Sequence key={b.mulai} from={dari} durationInFrames={sampai - dari} name={`${b.jenis === "analogi" ? "Analogi" : "Layar"}: ${b.adegan}`}>
            <IsiBagian b={b} pertama={pertama} terakhir={terakhir} awalFrame={dari} geser={geser} src={`${ep.rekaman}.mp4`} data={data} kalimat={ep.kalimat} blurGerak={blurGerak} />
          </Sequence>
        );
      })}
    </>
  );
};
