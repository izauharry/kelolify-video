import { memo } from "react";
import { kain, type WarnaKain } from "./warnaBarang";

/** Satu set baju sarimbit (ayah, ibu, anak) di gantungan, 480 × 300: gambar produk di toko online fiktif. */
export const Sarimbit: React.FC<{ warnaKain: WarnaKain }> = memo(({ warnaKain }) => {
  const k = kain[warnaKain];
  const gantungan = (x: number, y: number) => (
    <path d={`M${x} ${y} q0 -14 10 -14 q10 0 8 10 q-2 7 -18 14 M${x - 34} ${y + 22} L${x} ${y + 8} L${x + 34} ${y + 22}`} stroke="#8B8FA3" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <svg width="480" height="300" viewBox="0 0 480 300" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {gantungan(96, 36)}
      {/* kemeja ayah */}
      <path d="M62 56 L82 50 L96 64 L110 50 L130 56 L172 106 L146 128 L132 112 L132 226 L60 226 L60 112 L46 128 L20 106 Z" fill={k.utama} />
      <path d="M96 64 L96 226" stroke={k.gelap} strokeWidth="4" />
      <path d="M82 50 L96 72 L110 50" fill={k.terang} stroke={k.gelap} strokeWidth="3" strokeLinejoin="round" />
      {/* gamis ibu */}
      {gantungan(250, 26)}
      <path d="M220 46 Q250 60 280 46 L322 124 L298 136 L280 104 L278 138 L316 284 L184 284 L222 138 L220 104 L202 136 L178 124 Z" fill={k.utama} />
      <path d="M222 138 L278 138 L282 154 L218 154 Z" fill={k.terang} />
      <path d="M250 156 L250 284 M226 166 L212 284 M274 166 L288 284" stroke={k.gelap} strokeWidth="3.5" opacity="0.8" />
      {/* baju anak */}
      {gantungan(396, 100)}
      <path d="M372 118 L386 114 L396 124 L406 114 L420 118 L450 152 L430 168 L420 158 L420 240 L372 240 L372 158 L362 168 L342 152 Z" fill={k.utama} />
      <path d="M396 124 L396 240" stroke={k.gelap} strokeWidth="4" />
    </svg>
  );
});
Sarimbit.displayName = "Sarimbit";
