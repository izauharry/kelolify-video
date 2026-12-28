/** Potongan bersama serial konten Reels "Sehari Jadi Admin PO" (R01…): judul adegan, meja, isi layar HP, efek suara. */
import { memo } from "react";
import { Audio, Easing, Sequence, staticFile } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { TeksHook } from "../../komponen";
import { Benda, maju01, type Pose, type RautSari, Sari, UKURAN_SARI, type WarnaKain } from "../../komponen/analogi";

/** Tepi atas meja di panggung 1080 × 1920. */
export const MEJA_Y = 1120;
export const cepat = Easing.in(Easing.cubic);
export const halus = Easing.inOut(Easing.cubic);
export const lurus = (n: number) => n;

export const Judul: React.FC<{ t: number; dari: number; sampai: number; baris: string[]; stabilo?: string; ukuran?: number }> = ({
  t,
  dari,
  sampai,
  baris,
  stabilo,
  ukuran = 92,
}) => {
  if (t < dari - 0.4 || t > sampai) return null;
  const keluar = maju01(t, sampai - 0.18, 0.18, cepat);
  return (
    <div style={{ position: "absolute", left: 60, width: 900, top: 236, opacity: 1 - keluar, transform: `translateY(${-24 * keluar}px)` }}>
      <TeksHook gelap rata="center" baris={baris} stabilo={stabilo} ukuran={ukuran} mulai={Math.round(dari * FPS)} jeda={2} />
    </div>
  );
};

/** Baris ajakan di bawah judul adegan terakhir. */
export const BarisAjakan: React.FC<{ t: number; pada: number }> = ({ t, pada }) => {
  const p = maju01(t, pada, 0.35);
  return (
    <div style={{ ...gayaSemiPadat, position: "absolute", left: 60, width: 900, top: 500, textAlign: "center", fontSize: 58, color: warna.kertas, opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
      Chat kami, demonya gratis.
    </div>
  );
};

/** `kanan` = panjang meja melewati tepi kanan layar; perbesar bila adegannya keluar ke kiri tanpa meja pengganti. */
export const Meja = memo<{ kanan?: number }>(({ kanan = 400 }) => (
  <div style={{ position: "absolute", left: -400, right: -kanan, top: MEJA_Y, height: 1400, backgroundColor: "#120E4A" }}>
    <div style={{ height: 12, backgroundColor: warna.navyTerang }} />
    <div style={{ height: 36, backgroundColor: "#1D1870" }} />
  </div>
));
Meja.displayName = "Meja";

export const Pilihan: React.FC<{ dipilih: number; warnaTitik?: string; children: React.ReactNode; w: number }> = ({ dipilih, warnaTitik, children, w }) => (
  <div
    style={{
      ...gayaSemiPadat,
      width: w,
      height: 82,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      fontSize: 38,
      color: dipilih > 0.5 ? warna.kertas : warna.tinta,
      backgroundColor: dipilih > 0.5 ? warna.navy : warna.kertas,
      border: `3px solid ${dipilih > 0.5 ? warna.navy : warna.mailerTua}`,
      borderRadius: 12,
    }}
  >
    {warnaTitik ? <span style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: warnaTitik, border: `3px solid ${warna.kertas}` }} /> : null}
    {children}
  </div>
);

export const JudulKecil: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ ...gayaSemiPadat, fontSize: 34, color: tintaPudar(0.65), margin: "26px 0 14px" }}>{children}</div>
);

export const KepalaToko: React.FC<{ judul: string }> = ({ judul }) => (
  <div style={{ ...gayaJudul, height: 98, display: "flex", alignItems: "center", padding: "0 34px", fontSize: 46, color: warna.kertas, backgroundColor: warna.navy }}>{judul}</div>
);

/** Tombol lebar di layar HP (koordinat asli 660 × 1360). */
export const TombolHP: React.FC<{ aktif?: boolean; tinggi?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ aktif = true, tinggi = 100, style, children }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, height: tinggi, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: aktif ? warna.kertas : tintaPudar(0.5), backgroundColor: aktif ? warna.navy : warna.mailer, ...style }}>{children}</div>
);

/** Gelembung chat besar: nama pengirim opsional, satu baris pesan. */
export const ChatBesar: React.FC<{ nama?: string; pesan: string; w: number; ukuran?: number }> = memo(({ nama, pesan, w, ukuran = 56 }) => (
  <div style={{ width: w, boxSizing: "border-box", backgroundColor: warna.kertas, borderRadius: "34px 34px 34px 8px", padding: "22px 34px 26px", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>
    {nama ? <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34, color: warna.navy, marginBottom: 8 }}>{nama}</div> : null}
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran, color: warna.tinta, whiteSpace: "nowrap" }}>{pesan}</div>
  </div>
));
ChatBesar.displayName = "ChatBesar";

export type EfekSuara = [berkas: string, pada: number, volume: number, laju?: number];
const Efek: React.FC<{ berkas: string; pada: number; volume: number; laju?: number }> = ({ berkas, pada, volume, laju = 1 }) => (
  <Sequence from={detik(pada)} durationInFrames={detik(1.6)} layout="none">
    <Audio src={staticFile(`sfx/${berkas}.wav`)} volume={volume} playbackRate={laju} />
  </Sequence>
);

export const DaftarEfek: React.FC<{ daftar: EfekSuara[] }> = ({ daftar }) => (
  <>
    {daftar.map(([berkas, pada, volume, laju], i) => (
      <Efek key={i} berkas={berkas} pada={pada} volume={volume} laju={laju} />
    ))}
  </>
);

/** Rupiah tanpa spasi, seperti di layar toko. */
export const rp = (n: number) => `Rp${Math.round(n).toLocaleString("id-ID")}`;

/** Sari di panggung: bernapas dan berkedip sendiri. `p.s` 1.35 = ukuran lazim di belakang meja. */
export const SariPanggung: React.FC<{ t: number; p: Pose; raut: RautSari; lirik?: number; lirikY?: number; tepuk?: number; miring?: number; kerudung?: WarnaKain; atasan?: WarnaKain }> = ({ t, p, raut, lirik, lirikY, tepuk, miring, kerudung, atasan }) => (
  <Benda p={{ ...p, y: p.y + Math.sin(t * 1.7) * 3 }} w={UKURAN_SARI.w} h={UKURAN_SARI.h} asal="0 0">
    <Sari raut={raut} lirik={lirik} lirikY={lirikY} tepuk={tepuk} miring={miring} kerudung={kerudung} atasan={atasan} kedip={Math.max(0, 1 - Math.abs((t % 2.8) - 1.9) / 0.08)} />
  </Benda>
);

/** Getar layar sebentar saat benda mendarat keras pada detik `pada`. */
export const sentakan = (t: number, pada: number, kuat: number) =>
  t > pada && t < pada + 0.35 ? Math.sin((t - pada) * 75) * kuat * (1 - (t - pada) / 0.35) : 0;

/** Lonceng notifikasi toko, `goyang` derajat. */
export const Lonceng: React.FC<{ ukuran: number; warnaIsi?: string; goyang?: number }> = ({ ukuran, warnaIsi = warna.kertas, goyang = 0 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 48 48" style={{ display: "block", overflow: "visible", flexShrink: 0 }} aria-hidden>
    <g transform={`rotate(${goyang} 24 6)`} fill={warnaIsi}>
      <path d="M24 5 C15 5 11 12 11 20 C11 29 8 32 6 35 L42 35 C40 32 37 29 37 20 C37 12 33 5 24 5 Z" />
      <circle cx="24" cy="40" r="5" />
    </g>
  </svg>
);
