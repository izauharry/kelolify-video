import { interpolate, useCurrentFrame } from "remotion";
import { Easing } from "remotion";

/** Angka yang naik dari `dari` ke `ke` antara frame `mulai` dan `mulai + durasi`. */
export const Penghitung: React.FC<{
  dari?: number;
  ke: number;
  mulai?: number;
  durasi?: number;
}> = ({ dari = 0, ke, mulai = 0, durasi = 30 }) => {
  const frame = useCurrentFrame();
  const n = interpolate(frame, [mulai, mulai + durasi], [dari, ke], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.round(n).toLocaleString("id-ID")}</span>;
};
