/** Benda bersama episode 10–15 serial konten Reels: gamis di gantungan, lengan yang menarik, kartu angka. */
import { memo } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { Kertas } from "../../komponen";
import { bahan, kain, type WarnaKain } from "../../komponen/analogi";

/** Gamis panjang di gantungan (kotak 300 × 340), tanpa latar. `gantung` = false: gantungannya saja. */
export const Gamis = memo<{ w?: number; warnaKain?: WarnaKain; baju?: boolean }>(({ w = 300, warnaKain = "dusty", baju = true }) => {
  const k = kain[warnaKain];
  return (
    <svg width={w} height={(w * 340) / 300} viewBox="0 0 300 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M150 44 C150 20 172 24 166 38 C162 48 150 48 150 58 L98 86 L202 86 Z" fill="none" stroke={bahan.logam} strokeWidth="7" strokeLinejoin="round" />
      {baju ? (
        <>
          <path d="M112 74 Q150 96 188 74 L214 88 L244 178 L216 188 L198 142 L222 308 Q150 324 78 308 L102 142 L84 188 L56 178 L86 88 Z" fill={k.utama} />
          <path d="M150 88 L150 316 M118 168 Q112 250 100 310 M182 168 Q188 250 200 310" fill="none" stroke={k.gelap} strokeWidth="4" opacity="0.55" />
          <path d="M112 74 Q150 96 188 74 L180 92 Q150 108 120 92 Z" fill={k.terang} />
          <path d="M102 142 Q150 158 198 142" fill="none" stroke={k.gelap} strokeWidth="7" />
        </>
      ) : null}
    </svg>
  );
});
Gamis.displayName = "Gamis";

/** Lengan mendatar yang menggenggam ke kanan, 560 × 130; genggamannya di ujung kanan. Cermin lewat `kiri`. */
export const Lengan = memo<{ baju: WarnaKain; kiri?: boolean }>(({ baju, kiri = false }) => {
  const b = kain[baju];
  return (
    <svg width="560" height="130" viewBox="0 0 560 130" style={{ display: "block", overflow: "visible", transform: kiri ? "scaleX(-1)" : undefined }} aria-hidden>
      <path d="M-300 14 L430 26 L430 104 L-300 124 Z" fill={b.utama} />
      <path d="M-300 92 L430 82 L430 104 L-300 124 Z" fill={b.gelap} opacity="0.6" />
      <rect x="418" y="18" width="30" height="94" rx="10" fill={b.terang} />
      <rect x="440" y="28" width="86" height="76" rx="30" fill={bahan.kulit} />
      {[24, 44, 64, 84].map((y) => <rect key={y} x="488" y={y} width="62" height="22" rx="11" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2" />)}
      <rect x="456" y="12" width="70" height="24" rx="12" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2" transform="rotate(12 470 24)" />
    </svg>
  );
});
Lengan.displayName = "Lengan";

/** Kartu putih: keterangan kecil di atas, angka besar di bawah. */
export const KartuAngka: React.FC<{ judul: string; angka: string | number; w: number; h?: number; ukuran?: number; ukuranJudul?: number; sorot?: boolean; merah?: boolean }> = ({ judul, angka, w, h = 220, ukuran = 130, ukuranJudul = 42, sorot, merah }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", borderRadius: 16, backgroundColor: sorot ? warna.stabilo : warna.kertas, boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuranJudul, lineHeight: 1.15, whiteSpace: "nowrap", color: warna.tinta }}>{judul}</div>
    <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.05, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", color: merah ? MERAH : sorot ? warna.tinta : warna.navy }}>{angka}</div>
  </div>
);

/** Merah peringatan yang sama dengan episode 8. */
export const MERAH = "#A33A2C";


/** Sakelar layar HP, 132 × 76. `nyala` 0..1. */
export const Sakelar: React.FC<{ nyala: number }> = ({ nyala }) => (
  <div style={{ position: "relative", width: 132, height: 76, borderRadius: 38, flexShrink: 0, backgroundColor: nyala > 0.5 ? warna.navy : warna.mailerTua }}>
    <div style={{ position: "absolute", top: 8, left: 8 + 56 * nyala, width: 60, height: 60, borderRadius: 30, backgroundColor: warna.kertas, boxShadow: "0 4px 10px rgba(8,6,40,0.35)" }} />
  </div>
);

/** Uang logam stabilo. */
export const Koin = memo<{ s?: number }>(({ s = 62 }) => (
  <svg width={s} height={s} viewBox="0 0 62 62" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <circle cx="31" cy="33" r="28" fill="#B59A00" />
    <circle cx="31" cy="30" r="28" fill={warna.stabilo} />
    <circle cx="31" cy="30" r="20" fill="none" stroke="#C9B000" strokeWidth="4" />
    <text x="31" y="38" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="22" fill="#6E5E00">Rp</text>
  </svg>
));
Koin.displayName = "Koin";

/** Pelat keterangan satu baris; warnanya putih, stabilo (`sorot`), atau navy (`navy`). */
export const Plakat: React.FC<{ w: number; h?: number; ukuran?: number; sorot?: boolean; navy?: boolean; merah?: boolean; children: React.ReactNode }> = ({ w, h = 110, ukuran = 52, sorot, navy, merah, children }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: w, height: h, borderRadius: 16, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, whiteSpace: "nowrap", fontSize: ukuran, color: navy ? warna.kertas : merah ? MERAH : warna.tinta, backgroundColor: sorot ? warna.stabilo : navy ? warna.navyTerang : warna.kertas, boxShadow: "0 22px 36px -16px rgba(8,6,40,0.85)" }}>{children}</div>
);

/** Centang bulat hijau. */
export const Centang: React.FC<{ s?: number }> = ({ s = 66 }) => (
  <svg width={s} height={s} viewBox="0 0 66 66" style={{ display: "block", flexShrink: 0 }} aria-hidden><circle cx="33" cy="33" r="33" fill="#33723F" /><path d="M18 34 L29 45 L49 23" stroke={warna.kertas} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Meja rendah serial Reels, tepi atasnya di `y`. `lebar` memanjang ke kiri dan kanan layar. */
export const MejaRendah: React.FC<{ y?: number }> = ({ y = 1300 }) => (
  <div style={{ position: "absolute", left: -500, width: 2100, top: y, height: 900, backgroundColor: "#120E4A" }}>
    <div style={{ height: 12, backgroundColor: warna.navyTerang }} />
    <div style={{ height: 32, backgroundColor: "#1D1870" }} />
  </div>
);

/** Tumpukan gamis terlipat dilihat dari samping, `w` × `n * tebal`. Lapis terbawah di dasar kotak. */
export const Lipatan = memo<{ n: number; w?: number; tebal?: number; warnaKain?: WarnaKain }>(({ n, w = 300, tebal = 24, warnaKain = "dusty" }) => {
  const k = kain[warnaKain];
  return (
    <svg width={w} height={n * tebal} viewBox={`0 0 ${w} ${n * tebal}`} style={{ display: "block", overflow: "visible" }} aria-hidden>
      {Array.from({ length: n }, (_, i) => <rect key={i} x={i % 2 ? w * 0.025 : 0} y={(n - i - 1) * tebal} width={w * 0.975} height={tebal} rx={tebal * 0.42} fill={i % 2 ? k.utama : k.terang} stroke={k.gelap} strokeWidth="2.5" />)}
    </svg>
  );
});
Lipatan.displayName = "Lipatan";

/** Lembar Rekap Per Varian, 620 × 560. Angka baris ke-`i` naik mengikuti `isi[i]` 0..1; total menyala saat `total` 0..1. */
export const RekapVarian: React.FC<{ baris: { varian: string; pcs: number; warnaKain: WarnaKain }[]; isi: number[]; total: number; produk?: string }> = ({ baris, isi, total, produk = "Gamis Raya" }) => (
  <Kertas style={{ position: "relative", width: 620, height: 560, boxSizing: "border-box", padding: "26px 34px" }}>
    <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.1, color: warna.navy, whiteSpace: "nowrap" }}>Rekap Per Varian</div>
    <div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.75), marginBottom: 10 }}>{produk}</div>
    {baris.map((b, i) => (
      <div key={b.varian} style={{ ...gayaSemiPadat, height: 72, display: "flex", alignItems: "center", gap: 18, fontSize: 44, color: warna.tinta, borderTop: `3px solid ${warna.mailerTua}`, whiteSpace: "nowrap" }}>
        <span style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: kain[b.warnaKain].utama }} />
        <span style={{ flex: 1 }}>{b.varian}</span>
        <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums", opacity: isi[i] > 0 ? 1 : 0 }}>{Math.round(b.pcs * isi[i])} pcs</span>
      </div>
    ))}
    <div style={{ ...gayaJudul, height: 92, marginTop: 4, borderTop: `6px solid ${warna.navy}`, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 60, color: warna.navy, whiteSpace: "nowrap" }}>
      <span>Total</span>
      <span style={{ padding: "0 14px", borderRadius: 8, backgroundColor: total > 0.9 ? warna.stabilo : undefined, color: warna.tinta, transform: `scale(${1 + 0.16 * Math.sin(Math.min(1, total) * Math.PI)})`, fontVariantNumeric: "tabular-nums" }}>{baris.reduce((n, b, i) => n + Math.round(b.pcs * isi[i]), 0)} pcs</span>
    </div>
  </Kertas>
);

/** Tagihan DP satu pemesan, 440 × 186; `cek` 0..1 = centangnya. */
export const TagihanDp: React.FC<{ nama: string; nominal: string; cek?: number }> = ({ nama, nominal, cek = 0 }) => (
  <Kertas style={{ position: "relative", width: 440, height: 186, boxSizing: "border-box", padding: "18px 26px", borderLeft: `12px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}>
    <div style={{ ...gayaSemiPadat, fontSize: 32, color: tintaPudar(0.7) }}>Tagihan DP</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: warna.tinta }}>{nama}</div>
    <div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.15, color: warna.navy }}>{nominal}</div>
    {cek > 0 ? <div style={{ position: "absolute", right: 18, top: 16, transform: `scale(${cek})` }}><Centang s={66} /></div> : null}
  </Kertas>
);
