import { memo } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { bahan } from "./warnaBarang";

/** Ukuran dasar kresek pesanan dan letak mulutnya (barang masuk dari atas mulut). */
export const UKURAN_KRESEK = { w: 300, h: 410, mulut: 122 } as const;

/** Siluet kresek bergagang dua (T-shirt bag). */
const BENTUK =
  "M24 150 C32 108 42 60 50 26 Q53 8 70 8 Q88 8 91 26 C95 60 101 98 116 120 Q150 142 184 120 C199 98 205 60 209 26 Q212 8 230 8 Q247 8 250 26 C258 60 268 108 276 150 C288 230 294 306 290 376 Q288 400 262 402 Q150 412 38 402 Q12 400 10 376 C6 306 12 230 24 150 Z";
/** Sisi belakang: mulutnya sedikit lebih tinggi supaya kreseknya terlihat terbuka. */
const BELAKANG =
  "M24 150 C32 108 42 60 50 26 Q53 8 70 8 Q88 8 91 26 C94 52 99 82 110 100 Q150 116 190 100 C201 82 206 52 209 26 Q212 8 230 8 Q247 8 250 26 C258 60 268 108 276 150 C288 230 294 306 290 376 Q288 400 262 402 Q150 412 38 402 Q12 400 10 376 C6 306 12 230 24 150 Z";

const LapisBelakang: React.FC = memo(() => (
  <svg width={300} height={410} viewBox="0 0 300 410" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
    <ellipse cx="150" cy="404" rx="132" ry="12" fill="rgba(8,6,40,0.35)" />
    <path d={BELAKANG} fill="rgba(214,218,232,0.30)" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
  </svg>
));
LapisBelakang.displayName = "LapisBelakang";

const LapisDepan: React.FC = memo(() => (
  <svg width={300} height={410} viewBox="0 0 300 410" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
    <path d={BENTUK} fill="rgba(255,255,255,0.11)" stroke="rgba(255,255,255,0.92)" strokeWidth="4" strokeLinejoin="round" />
    {/* kerut plastik */}
    <g fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round">
      <path d="M40 176 C36 230 34 290 40 350" />
      <path d="M262 180 C268 240 268 300 258 358" />
      <path d="M62 160 C58 186 58 208 62 228" />
      <path d="M238 158 C243 184 243 204 238 224" />
      <path d="M66 388 Q110 380 150 388 T236 384" />
    </g>
    {/* kilau */}
    <path d="M52 190 C46 246 46 300 52 344 L70 344 C64 300 64 246 72 188 Z" fill="rgba(255,255,255,0.16)" />
    <path d="M70 26 C72 60 78 100 92 128" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M230 26 C228 60 222 100 208 128" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
));
LapisDepan.displayName = "LapisDepan";

/** Kartu nama kertas yang diikat di gagang kresek. */
export const KartuNama: React.FC<{ nama: string; ukuran?: number }> = memo(({ nama, ukuran = 44 }) => (
  <div
    style={{
      ...gayaJudul,
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      fontSize: ukuran,
      lineHeight: 1,
      color: warna.tinta,
      backgroundColor: warna.kertas,
      borderRadius: 4,
      padding: "12px 20px 14px 14px",
      boxShadow: "0 6px 14px rgba(8, 6, 40, 0.4)",
      whiteSpace: "nowrap",
    }}
  >
    <span style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: warna.navyGelap, flexShrink: 0 }} />
    {nama}
  </div>
));
KartuNama.displayName = "KartuNama";

/**
 * Kresek pesanan = Keep satu pelanggan. Plastiknya bening supaya isinya kelihatan. `children` digambar
 * di antara sisi belakang dan depan (koordinat lokal 300 × 410), jadi barang benar-benar berada di dalam.
 */
export const Kresek: React.FC<{
  nama?: string;
  /** 0..1: kartu namanya membesar sebentar (disebut narasi). */
  sorot?: number;
  children?: React.ReactNode;
  luar?: React.ReactNode;
}> = ({ nama, sorot = 0, children, luar }) => (
  <div style={{ position: "relative", width: UKURAN_KRESEK.w, height: UKURAN_KRESEK.h }}>
    <LapisBelakang />
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    <LapisDepan />
    {nama ? (
      <div style={{ position: "absolute", left: 150, top: 330, transform: `translateX(-50%) rotate(-3deg) scale(${1 + 0.28 * sorot})` }}>
        <KartuNama nama={nama} />
      </div>
    ) : null}
    {luar}
  </div>
);

/** Ukuran dasar kresek kirim (plastik packing abu yang tidak tembus pandang). */
export const UKURAN_KIRIM = { w: 330, h: 470, mulut: 96 } as const;

const KirimBelakang: React.FC = memo(() => (
  <svg width={330} height={470} viewBox="0 0 330 470" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
    <ellipse cx="165" cy="462" rx="152" ry="12" fill="rgba(8,6,40,0.4)" />
    <path d="M18 78 Q165 62 312 78 L312 130 L18 130 Z" fill="#A9AEBD" />
  </svg>
));
KirimBelakang.displayName = "KirimBelakang";

const KirimDepan: React.FC = memo(() => (
  <svg width={330} height={470} viewBox="0 0 330 470" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
    <path d="M18 96 Q165 116 312 96 L320 438 Q320 458 300 459 Q165 466 30 459 Q10 458 10 438 Z" fill={warna.mailer} />
    <path d="M312 96 L320 438 Q320 458 300 459 L276 461 L284 101 Z" fill={warna.mailerTua} />
    <g fill="none" stroke="rgba(120,126,150,0.45)" strokeWidth="3" strokeLinecap="round">
      <path d="M34 140 C40 190 36 240 30 290" />
      <path d="M58 128 C62 146 62 160 58 176" />
      <path d="M30 442 Q100 432 160 442" />
    </g>
    <path d="M18 96 Q165 116 312 96" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="4" />
  </svg>
));
KirimDepan.displayName = "KirimDepan";

/** Label alamat di kresek kirim. `mini` = nama dan garis resi saja, untuk paket yang tampil di bawah ukuran aslinya. */
export const LabelAlamat: React.FC<{ nama: string; alamat: string; resi?: number; mini?: boolean }> = memo(({ nama, alamat, resi = 0, mini = false }) => (
  <div style={{ width: 256, backgroundColor: warna.kertas, borderRadius: 4, padding: mini ? "16px 16px 20px" : "10px 16px 12px", boxSizing: "border-box", boxShadow: "0 4px 10px rgba(8,6,40,0.25)", color: warna.tinta }}>
    {mini ? null : <div style={{ ...gayaBadan, fontSize: 24, color: tintaPudar(0.65), lineHeight: 1.1 }}>Kepada</div>}
    <div style={{ ...gayaJudul, fontSize: mini ? 66 : 42, lineHeight: 1.1 }}>{nama}</div>
    {mini ? null : <div style={{ ...gayaBadan, fontSize: 24, lineHeight: 1.2, marginTop: 2 }}>{alamat}</div>}
    {resi > 0 ? (
      <div style={{ opacity: resi, marginTop: 8, borderTop: `2px dashed ${tintaPudar(0.4)}`, paddingTop: 8 }}>
        <svg width="224" height={mini ? 58 : 32} viewBox="0 0 214 34" preserveAspectRatio="none" aria-hidden style={{ display: "block" }}>
          {[0, 7, 11, 18, 26, 30, 38, 47, 51, 58, 66, 73, 77, 86, 92, 99, 104, 112, 120, 124, 131, 140, 146, 150, 159, 166, 171, 180, 186, 193, 199, 207].map((x, i) => (
            <rect key={x} x={x} y="0" width={i % 3 === 0 ? 4.5 : 2.5} height="34" fill={warna.tinta} />
          ))}
        </svg>
        {mini ? null : <div style={{ ...gayaSemiPadat, fontSize: 24, marginTop: 4 }}>Resi JP1234567890</div>}
      </div>
    ) : null}
  </div>
));
LabelAlamat.displayName = "LabelAlamat";

/** Sepotong lakban cokelat dengan ujung bergerigi. `p` = 0..1 kemajuan ditarik dari kiri. */
export const Lakban: React.FC<{ p: number; lebar: number; tinggi?: number }> = ({ p, lebar, tinggi = 54 }) => {
  if (p <= 0) return null;
  const w = Math.max(16, lebar * p);
  const gigi = 6;
  const kiri = Array.from({ length: gigi }, (_, i) => `L0 ${tinggi - (i * tinggi) / gigi} L9 ${tinggi - ((i + 0.5) * tinggi) / gigi}`).join(" ");
  const kanan = Array.from({ length: gigi }, (_, i) => `L${w} ${(i * tinggi) / gigi} L${w - 9} ${((i + 0.5) * tinggi) / gigi}`).join(" ");
  const digulung = p < 1;
  return (
    <svg width={lebar + 80} height={tinggi + 90} viewBox={`0 -45 ${lebar + 80} ${tinggi + 90}`} style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d={`M0 0 ${kanan} L${w} ${tinggi} ${kiri} Z`} fill={bahan.lakban} opacity="0.94" />
      <path d={`M8 7 L${Math.max(8, w - 10)} 7 L${Math.max(8, w - 10)} 15 L8 15 Z`} fill={bahan.lakbanTerang} opacity="0.75" />
      {digulung ? (
        <g transform={`translate(${w} ${tinggi / 2 - 8}) rotate(${p * 540})`}>
          <circle r="46" fill={bahan.lakban} />
          <circle r="46" fill="none" stroke={bahan.lakbanTerang} strokeWidth="5" />
          <circle r="36" fill="none" stroke={bahan.kardusGelap} strokeWidth="2" />
          <circle r="25" fill={warna.kertas} />
          <circle r="18" fill={warna.navyGelap} />
          <path d="M25 0 L45 0" stroke={bahan.lakbanTerang} strokeWidth="5" />
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Kresek kirim = satu paket di menu Pengiriman. `tutup` 0..1 = lipatan atas ditutup (0,5 lipatannya tepat
 * mendatar), `lakban` 0..1 = lakban ditarik. `children` = barang yang masuk (di belakang sisi depan).
 */
export const KresekKirim: React.FC<{
  tutup?: number;
  lakban?: number;
  label?: React.ReactNode;
  children?: React.ReactNode;
  luar?: React.ReactNode;
}> = ({ tutup = 0, lakban = 0, label, children, luar }) => {
  // Lipatan: berdiri di atas mulut (tutup 0) → rebah menutup mulut (tutup 1).
  const buka = Math.cos(Math.min(1, Math.max(0, tutup)) * Math.PI);
  return (
    <div style={{ position: "relative", width: UKURAN_KIRIM.w, height: UKURAN_KIRIM.h }}>
      <KirimBelakang />
      {buka > 0 ? (
        <svg width={330} height={90} viewBox="0 0 330 90" style={{ position: "absolute", left: 0, top: -8, overflow: "visible", transform: `scaleY(${buka})`, transformOrigin: "50% 88px" }} aria-hidden>
          <path d="M18 88 L34 8 Q36 0 46 0 L284 0 Q294 0 296 8 L312 88 Q165 72 18 88 Z" fill={warna.mailerTua} />
          <path d="M40 14 L290 14" stroke="rgba(255,255,255,0.8)" strokeWidth="6" strokeDasharray="10 8" />
        </svg>
      ) : null}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <KirimDepan />
      {label ? <div style={{ position: "absolute", left: 28, top: 216 }}>{label}</div> : null}
      {buka < 0 ? (
        <svg width={330} height={96} viewBox="0 0 330 96" style={{ position: "absolute", left: 0, top: 80, overflow: "visible", transform: `scaleY(${-buka})`, transformOrigin: "50% 0px" }} aria-hidden>
          <path d="M18 2 Q165 -12 312 2 L300 82 Q298 92 288 92 L42 92 Q32 92 30 82 Z" fill="#F3F4F8" />
          <path d="M30 82 Q32 92 42 92 L288 92 Q298 92 300 82 L301 74 Q165 86 29 74 Z" fill={warna.mailerTua} />
        </svg>
      ) : null}
      {lakban > 0 ? (
        <div style={{ position: "absolute", left: -6, top: 148 - 45, transform: "rotate(-1deg)", transformOrigin: "0 50%" }}>
          <Lakban p={lakban} lebar={342} />
        </div>
      ) : null}
      {luar}
    </div>
  );
};
