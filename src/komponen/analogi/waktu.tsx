import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PRESET_GERAK } from "../gerak";

/**
 * Pembantu gerak adegan analogi (buku PO, kresek pesanan, kresek kirim). Semua waktu dalam DETIK
 * sejak awal adegan, jadi aman untuk 30 maupun 60 fps dan mudah digeser mengikuti narasi.
 */
export const useDetik = () => useCurrentFrame() / useVideoConfig().fps;

const jepit = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 mulai `mulai` selama `lama` detik, berhenti lembut. */
export const maju01 = (t: number, mulai: number, lama = 0.4, ease: (n: number) => number = Easing.out(Easing.cubic)) =>
  interpolate(t, [mulai, mulai + lama], [0, 1], { ...jepit, easing: ease });

/** 0 → 1 dengan sedikit lewat di ujung: benda ditaruh atau ditempel. */
export const taruh = (t: number, mulai: number, lama = 0.42) => maju01(t, mulai, lama, Easing.out(Easing.back(1.5)));

/** 1 selama [mulai, selesai], memudar di kedua ujung. */
export const tampilSelama = (t: number, mulai: number, selesai: number, pudar = 0.2) =>
  Math.min(maju01(t, mulai, pudar), 1 - maju01(t, selesai - pudar, pudar));

/** Letak benda: pojok kiri-atas kotaknya, putaran (derajat), skala, dan opasitas. */
export type Pose = { x: number; y: number; r?: number; s?: number; o?: number };

/** Titik lintasan: detik tiba, letaknya, dan tinggi busur (px) dari titik sebelumnya. */
export type TitikLintasan = [detik: number, pose: Pose, busur?: number];

const lengkap = (p: Pose): Required<Pose> => ({ r: 0, s: 1, o: 1, ...p });

/** Letak benda pada detik `t` di sepanjang lintasan, dengan kurva kamera Kelolify antar titik. */
export const lintasan = (t: number, titik: TitikLintasan[]): Required<Pose> => {
  if (t <= titik[0][0]) return lengkap(titik[0][1]);
  for (let i = 1; i < titik.length; i++) {
    const [tiba, tujuan, busur = 0] = titik[i];
    if (t > tiba) continue;
    const [berangkat, asal] = titik[i - 1];
    const u = PRESET_GERAK.kamera((t - berangkat) / (tiba - berangkat));
    const a = lengkap(asal);
    const b = lengkap(tujuan);
    const antara = (k: keyof Pose) => a[k] + (b[k] - a[k]) * u;
    return { x: antara("x"), y: antara("y") - busur * 4 * u * (1 - u), r: antara("r"), s: antara("s"), o: antara("o") };
  }
  return lengkap(titik[titik.length - 1][1]);
};

/** Wadah satu benda di panggung 1080 × 1920. */
export const Benda: React.FC<{
  p: Pose;
  w: number;
  h: number;
  /** Titik tumpu putaran dan skala. */
  asal?: string;
  z?: number;
  children: React.ReactNode;
}> = ({ p, w, h, asal = "center", z, children }) =>
  p.o === 0 ? null : (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        transform: `translate(${p.x}px, ${p.y}px) rotate(${p.r ?? 0}deg) scale(${p.s ?? 1})`,
        transformOrigin: asal,
        opacity: p.o ?? 1,
        zIndex: z,
      }}
    >
      {children}
    </div>
  );

/** Letak wadah (kresek) di panggung: pojok kiri-atas dan skalanya, titik tumpu di pojok kiri-atas. */
export type Wadah = { x: number; y: number; s: number };

/** Letak lokal barang di dalam wadah → letak panggung (titik tumpu barang = tengahnya). */
export const keluarWadah = (k: Wadah, p: Pose, w: number, h: number): Pose => ({
  ...p,
  x: k.x + k.s * (p.x + w / 2) - w / 2,
  y: k.y + k.s * (p.y + h / 2) - h / 2,
  s: (p.s ?? 1) * k.s,
});

/** Kebalikannya: letak panggung → letak lokal, supaya barang yang sudah masuk digambar di dalam kresek. */
export const masukWadah = (k: Wadah, p: Pose, w: number, h: number): Pose => ({
  ...p,
  x: (p.x + w / 2 - k.x) / k.s - w / 2,
  y: (p.y + h / 2 - k.y) / k.s - h / 2,
  s: (p.s ?? 1) / k.s,
});
