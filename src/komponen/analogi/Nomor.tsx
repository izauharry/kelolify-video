import { memo } from "react";
import { gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { Kertas } from "../Kertas";
import { bahan } from "./warnaBarang";

/** Benda bernomor untuk adegan analogi Penomoran Dokumen (A35): buku pesanan, nota, struk, label kresek, dan stempelnya. */

/** Nomor dokumen dipisah menurut bagiannya: huruf depan, tengah (tanggal), nomor urut. */
export type NomorDokumen = { huruf: string; tengah?: string; urut: string };

const angka: React.CSSProperties = { ...gayaSemiPadat, fontWeight: 700, lineHeight: 1, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", letterSpacing: "0" };

/** Teks nomornya. `sorot` 0..1 = sapuan stabilo; `besarHuruf` 0..1 = huruf depannya jadi putih di atas navy. */
export const TeksNomor: React.FC<{ n: NomorDokumen; ukuran: number; sorot?: number; besarHuruf?: number }> = ({ n, ukuran, sorot = 0, besarHuruf = 0 }) => (
  <span style={{ ...angka, position: "relative", display: "inline-block", fontSize: ukuran, color: warna.tinta }}>
    {sorot > 0 ? <span style={{ position: "absolute", left: -ukuran * 0.16, right: -ukuran * 0.16, top: -ukuran * 0.12, bottom: -ukuran * 0.14, backgroundColor: warna.stabilo, transform: `scaleX(${sorot})`, transformOrigin: "0 50%" }} /> : null}
    <span style={{ position: "relative", fontWeight: 800, color: warna.navy }}>
      {n.huruf}
      {/* Blok navy membawa huruf putihnya sendiri dan dibuka dari kiri, jadi hurufnya terbaca sepanjang sapuan. */}
      {besarHuruf > 0 ? (
        <span style={{ position: "absolute", left: -ukuran * 0.14, right: -ukuran * 0.05, top: -ukuran * 0.16, bottom: -ukuran * 0.18, borderRadius: 4, backgroundColor: warna.navy, color: warna.kertas, clipPath: `inset(0 ${(1 - besarHuruf) * 100}% 0 0)` }}>
          <span style={{ position: "absolute", left: ukuran * 0.14, top: ukuran * 0.16, lineHeight: "normal" }}>{n.huruf}</span>
        </span>
      ) : null}
    </span>
    <span style={{ position: "relative" }}>{n.tengah}{n.urut}</span>
  </span>
);

/** Label nomor yang ditempel di benda, berpusat di (0, 0). `p` 0..1 = kemajuan mendarat; 0 = labelnya masih kosong. */
export const TagNomor: React.FC<{ n: NomorDokumen; p?: number; ukuran?: number; sorot?: number; besarHuruf?: number; kosong?: boolean }> = ({ n, p = 1, ukuran = 38, sorot, besarHuruf, kosong = false }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transform: "translate(-50%, -50%)" }}>
    {kosong && p < 1 ? (
      <div style={{ ...angka, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ukuran, color: warna.kertas, border: `4px dashed ${warna.kertas}`, borderRadius: 6, boxSizing: "border-box", backgroundColor: warna.navyGelap }}>No. ?</div>
    ) : null}
    <div style={{ backgroundColor: warna.kertas, borderRadius: 6, padding: `${ukuran * 0.34}px ${ukuran * 0.42}px ${ukuran * 0.36}px`, boxShadow: "0 8px 18px rgba(8, 6, 40, 0.45)", opacity: Math.min(1, p * 2.5), transform: `scale(${1.6 - 0.6 * p})` }}>
      <TeksNomor n={n} ukuran={ukuran} sorot={sorot} besarHuruf={besarHuruf} />
    </div>
  </div>
);

export type BarisNomor = {
  nomor: NomorDokumen;
  nama: string;
  barang: string;
  /** 0..1 kemajuan ditulis (nama → barang). */
  tulis?: number;
  /** 0..1 nomornya dicap di kolom paling kiri. */
  cap?: number;
};

export const UKURAN_BUKU_NOMOR = { w: 900, h: 560 } as const;
const KOLOM = { nomor: 74, nama: 420, barang: 610 } as const;
const BARIS = { awal: 180, tinggi: 88 } as const;
const potong = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/** Mata pena (koordinat buku) saat menulis baris ke-`i`. */
export const penaBukuNomor = (b: BarisNomor, i: number, p: number) => {
  const y = BARIS.awal + i * BARIS.tinggi + 58 + Math.sin(p * 80) * 5;
  return p < 0.42 ? { x: KOLOM.nama + b.nama.length * 21 * potong(p, 0, 0.42), y } : { x: KOLOM.barang + b.barang.length * 21 * potong(p, 0.48, 1), y };
};

/** Buku pesanan satu halaman lebar: No. pesanan, nama, barang. `sorotKolom` 0..1 = judul kolom nomornya disapu. */
export const BukuNomor: React.FC<{ baris: BarisNomor[]; sorotKolom?: number }> = ({ baris, sorotKolom = 0 }) => (
  <div style={{ position: "relative", width: 900, height: 560, backgroundColor: warna.navyTerang, borderRadius: 16, boxShadow: "0 26px 40px -20px rgba(8, 6, 40, 0.8)" }}>
    <div style={{ position: "absolute", inset: "12px 14px 16px 14px", backgroundColor: warna.kertas, borderRadius: 8, overflow: "hidden" }}>
      <div style={{ ...gayaJudul, position: "absolute", left: 60, top: 30, fontSize: 46, color: warna.navy }}>Buku pesanan</div>
      {[["No. pesanan", KOLOM.nomor], ["Nama", KOLOM.nama], ["Barang", KOLOM.barang]].map(([isi, x], i) => (
        <span key={isi} style={{ ...gayaBadan, fontWeight: 600, position: "absolute", left: Number(x) - 14, top: 108, fontSize: 32, color: tintaPudar(0.75) }}>
          {i === 0 ? <span style={{ position: "absolute", left: -10, right: -10, top: 0, bottom: -2, backgroundColor: warna.stabilo, transform: `scaleX(${sorotKolom})`, transformOrigin: "0 50%" }} /> : null}
          <span style={{ position: "relative" }}>{isi}</span>
        </span>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 160 + i * BARIS.tinggi, height: 3, backgroundColor: i ? warna.navyLembut : warna.mailerTua }} />
      ))}
      <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, width: 3, backgroundColor: warna.mailerTua }} />
      {baris.map((b, i) => {
        const p = b.tulis ?? 1;
        const cap = b.cap ?? 1;
        const huruf: React.CSSProperties = { ...gayaJudul, fontWeight: 700, position: "absolute", fontSize: 38, lineHeight: 1.1, color: warna.navy, whiteSpace: "nowrap" };
        return (
          <div key={b.nomor.tengah + b.nomor.urut} style={{ position: "absolute", left: -14, right: 0, top: BARIS.awal - 12 + i * BARIS.tinggi + 12, height: 44 }}>
            <span style={{ position: "absolute", left: KOLOM.nomor, top: 0, opacity: Math.min(1, cap * 2), transform: `scale(${1.7 - 0.7 * cap})`, transformOrigin: "40% 50%" }}>
              <TeksNomor n={b.nomor} ukuran={38} />
            </span>
            <span style={{ ...huruf, left: KOLOM.nama, clipPath: `inset(-20% ${(1 - potong(p, 0, 0.42)) * 100}% -30% 0)` }}>{b.nama}</span>
            <span style={{ ...huruf, left: KOLOM.barang, clipPath: `inset(-20% ${(1 - potong(p, 0.48, 1)) * 100}% -30% 0)` }}>{b.barang}</span>
          </div>
        );
      })}
    </div>
  </div>
);

/** Nota bernomor. `tampak` = berapa baris barang yang sudah masuk (boleh pecahan). `kepala` = judul di pojok kiri. */
export const NotaNomor: React.FC<{
  n: NomorDokumen;
  nama: string;
  baris: { isi: string; nilai: string }[];
  total: string;
  tampak?: number;
  lebar?: number;
  sorot?: number;
  denyutNomor?: number;
  pNomor?: number;
  kepala?: string;
}> = ({ n, nama, baris, total, tampak = baris.length, lebar = 470, sorot = 0, denyutNomor = 0, pNomor = 1, kepala = "NOTA" }) => (
  <Kertas style={{ width: lebar, boxSizing: "border-box", position: "relative" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: warna.tinta, color: warna.kertas, padding: "16px 26px 14px", borderRadius: "4px 4px 0 0" }}>
      <span style={{ ...gayaPadat, fontSize: 46, letterSpacing: "0.05em" }}>{kepala}</span>
      <span style={{ ...gayaSemiPadat, fontSize: 36 }}>{nama}</span>
    </div>
    <div style={{ padding: "24px 26px 26px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, height: 56, transform: `scale(${1 + 0.1 * denyutNomor})`, transformOrigin: "30% 50%" }}>
        <span style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.7) }}>No.</span>
        <span style={{ opacity: Math.min(1, pNomor * 2) }}><TeksNomor n={n} ukuran={42} sorot={sorot} /></span>
      </div>
      <div style={{ height: 3, backgroundColor: warna.mailerTua, margin: "16px 0 10px" }} />
      {baris.map((b, i) => (
        <div key={b.isi} style={{ display: "flex", justifyContent: "space-between", ...gayaBadan, fontSize: 34, lineHeight: 1.2, padding: "9px 0", opacity: Math.min(1, Math.max(0, tampak - i)) }}>
          <span>{b.isi}</span>
          <span style={{ fontWeight: 600 }}>{b.nilai}</span>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `3px solid ${warna.tinta}`, marginTop: 12, paddingTop: 14, opacity: Math.min(1, Math.max(0, tampak - baris.length + 1)) }}>
        <span style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.7) }}>Total</span>
        <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>{total}</span>
      </div>
    </div>
  </Kertas>
);

/** Garis-garis tulisan di dokumen mungil (isinya tidak perlu terbaca). */
const Garis: React.FC<{ lebar: number[] }> = ({ lebar }) => (
  <>
    {lebar.map((w, i) => (
      <div key={i} style={{ width: `${w}%`, height: 10, borderRadius: 5, backgroundColor: warna.mailerTua, marginTop: 16 }} />
    ))}
  </>
);

/** Buku pesanan mungil tertutup, 200 × 250. */
export const UKURAN_BUKU_MUNGIL = { w: 200, h: 250 } as const;
export const BukuPesananMungil: React.FC = memo(() => (
  <div style={{ position: "relative", width: 200, height: 250, backgroundColor: warna.navyTerang, borderRadius: "5px 13px 13px 5px", boxShadow: "0 16px 26px -12px rgba(8, 6, 40, 0.7)" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, backgroundColor: "#574FCB", borderRadius: "5px 0 0 5px" }} />
    <div style={{ ...gayaJudul, position: "absolute", left: 32, right: 10, top: 52, textAlign: "center", fontSize: 36, lineHeight: 1.1, padding: "16px 0 20px", backgroundColor: warna.kertas, borderRadius: 4, color: warna.navy }}>Buku<br />pesanan</div>
  </div>
));
BukuPesananMungil.displayName = "BukuPesananMungil";

/** Nota mungil 200 × 240, judulnya saja yang terbaca. */
export const UKURAN_NOTA_MUNGIL = { w: 200, h: 240 } as const;
export const NotaMungil: React.FC = memo(() => (
  <Kertas style={{ width: 200, height: 240, overflow: "hidden" }}>
    <div style={{ ...gayaPadat, backgroundColor: warna.tinta, color: warna.kertas, padding: "14px 18px 12px", fontSize: 46, letterSpacing: "0.05em" }}>NOTA</div>
    <div style={{ padding: "4px 18px" }}><Garis lebar={[90, 70, 84, 48]} /></div>
  </Kertas>
));
NotaMungil.displayName = "NotaMungil";

const gerigi = (w: number, h: number) => `M0 0 L${w} 0 L${w} ${h} ${Array.from({ length: 12 }, (_, i) => `L${w - ((i + 0.5) * w) / 12} ${h - 14} L${w - ((i + 1) * w) / 12} ${h}`).join(" ")} Z`;

/** Struk mungil 190 × 270 bertepi gerigi. */
export const UKURAN_STRUK_MUNGIL = { w: 190, h: 270 } as const;
export const StrukMungil: React.FC = memo(() => (
  <div style={{ position: "relative", width: 190, height: 270 }}>
    <svg width="190" height="270" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><path d={gerigi(190, 270)} fill={warna.kertas} /></svg>
    <div style={{ position: "relative", padding: "20px 18px", textAlign: "center" }}>
      <div style={{ ...gayaPadat, fontSize: 46, letterSpacing: "0.05em", color: warna.tinta }}>STRUK</div>
      <Garis lebar={[100, 78, 90, 100, 60]} />
    </div>
  </div>
));
StrukMungil.displayName = "StrukMungil";

/** Struk kasir 380 × 440 dengan nomornya. */
export const UKURAN_STRUK = { w: 380, h: 440 } as const;
export const Struk: React.FC<{ n: NomorDokumen; sorot?: number }> = ({ n, sorot }) => (
  <div style={{ position: "relative", width: 380, height: 440 }}>
    <svg width="380" height="440" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><path d={gerigi(380, 440)} fill={warna.kertas} /></svg>
    <div style={{ position: "relative", padding: "28px 30px", color: warna.tinta }}>
      <div style={{ ...gayaPadat, fontSize: 48, letterSpacing: "0.05em", textAlign: "center" }}>STRUK</div>
      <div style={{ textAlign: "center", margin: "18px 0 20px" }}><TeksNomor n={n} ukuran={37} sorot={sorot} /></div>
      <div style={{ borderTop: `3px dashed ${tintaPudar(0.4)}` }} />
      {[["Gamis Navy", "185.000"], ["Bayar tunai", "200.000"], ["Kembali", "15.000"]].map(([a, b]) => (
        <div key={a} style={{ display: "flex", justifyContent: "space-between", ...gayaBadan, fontSize: 31, marginTop: 16 }}><span>{a}</span><span style={{ fontWeight: 600 }}>{b}</span></div>
      ))}
    </div>
  </div>
);

/** Label di kresek kirim: nama, nomor kirim, lalu stiker resi dari kurir (`resi` 0..1). Resinya disamarkan titik (SOP 5ah). */
export const LabelKresek: React.FC<{ nama: string; n?: NomorDokumen; resi?: number; sorot?: number; besar?: number }> = ({ nama, n, resi = 0, sorot, besar = 0 }) => (
  <div style={{ width: 274, position: "relative" }}>
    <div style={{ backgroundColor: warna.kertas, borderRadius: 4, padding: "14px 10px 18px 14px", boxShadow: "0 4px 10px rgba(8,6,40,0.25)", color: warna.tinta }}>
      <div style={{ ...gayaJudul, fontSize: n ? 48 : 60, lineHeight: 1.1 }}>{nama}</div>
      {n ? <div style={{ marginTop: 10, transform: `scale(${1 + 0.16 * besar})` }}><TeksNomor n={n} ukuran={29} sorot={sorot} /></div> : null}
    </div>
    {resi > 0 ? <div style={{ position: "absolute", left: 10, top: 142, opacity: Math.min(1, resi * 2), transform: `rotate(-2deg) scale(${1.5 - 0.5 * resi})` }}><StikerResi /></div> : null}
  </div>
);

/** Stiker resi kurir 250 × 88. */
export const StikerResi: React.FC = memo(() => (
  <div style={{ width: 250, height: 88, boxSizing: "border-box", backgroundColor: bahan.kardusTerang, borderRadius: 4, padding: "10px 14px", color: warna.tinta, boxShadow: "0 5px 12px rgba(8,6,40,0.35)" }}>
    <svg width="222" height="26" viewBox="0 0 214 34" preserveAspectRatio="none" style={{ display: "block" }} aria-hidden>
      {[0, 7, 11, 18, 26, 30, 38, 47, 51, 58, 66, 73, 77, 86, 92, 99, 104, 112, 120, 124, 131, 140, 146, 150, 159, 166, 171, 180, 186, 193, 199, 207].map((x, i) => <rect key={x} x={x} y="0" width={i % 3 === 0 ? 4.5 : 2.5} height="34" fill={warna.tinta} />)}
    </svg>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, lineHeight: 1, marginTop: 9, whiteSpace: "nowrap" }}>Resi JX•••••••</div>
  </div>
));
StikerResi.displayName = "StikerResi";

/** Buku nota tertutup, 300 × 380. */
export const UKURAN_BUKU_NOTA = { w: 300, h: 380 } as const;
export const BukuNota: React.FC<{ judul: string; sub: string }> = memo(({ judul, sub }) => (
  <div style={{ position: "relative", width: 300, height: 380, backgroundColor: warna.navyTerang, borderRadius: "6px 16px 16px 6px", boxShadow: "0 24px 36px -16px rgba(8, 6, 40, 0.75)" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 34, backgroundColor: "#574FCB", borderRadius: "6px 0 0 6px" }} />
    <div style={{ position: "absolute", left: 56, right: 22, top: 50, backgroundColor: warna.kertas, borderRadius: 4, padding: "20px 16px 24px", textAlign: "center" }}>
      <div style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.75) }}>{sub}</div>
      <div style={{ ...gayaJudul, fontSize: 37, color: warna.navy, marginTop: 6 }}>{judul}</div>
    </div>
  </div>
));
BukuNota.displayName = "BukuNota";

/** Stempel nomor (numbering stamp) 260 × 300: gagang, badan, dan jendela angka. Alasnya di y = 300. */
export const UKURAN_STEMPEL = { w: 260, h: 300 } as const;
export const StempelNomor: React.FC<{ tekan: number; angka: string }> = ({ tekan, angka: isi }) => (
  <svg width="260" height="300" viewBox="0 0 260 300" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <g transform={`translate(0 ${tekan * 22})`}>
      <rect x="112" y="60" width="36" height="90" fill={bahan.logam} />
      <rect x="66" y="14" width="128" height="62" rx="31" fill={warna.stabilo} />
      <rect x="66" y="48" width="128" height="28" rx="14" fill="#E6CC00" />
    </g>
    <path d="M-44 130 L304 130 Q320 130 320 146 L320 262 L-60 262 L-60 146 Q-60 130 -44 130 Z" fill={warna.navyTerang} />
    <path d="M276 130 L304 130 Q320 130 320 146 L320 262 L276 262 Z" fill="#574FCB" />
    <rect x="-20" y="160" width="272" height="66" rx="8" fill={warna.kertas} />
    <text x="116" y="208" textAnchor="middle" style={{ ...angka, fontSize: 46 }} fill={warna.tinta}>{isi}</text>
    <rect x="-140" y="262" width="540" height="38" rx="4" fill={warna.tinta} />
  </svg>
);

/** Balasan admin di chat, rata kanan. `p` 0..1 = kemajuan masuk dari kanan. */
export const ChatAnda: React.FC<{ pesan: string; p: number }> = ({ pesan, p }) =>
  p <= 0 ? null : (
    <div style={{ display: "inline-block", backgroundColor: warna.navyLembut, borderRadius: "28px 28px 6px 28px", padding: "18px 28px 20px", boxShadow: "0 20px 40px -16px rgba(8, 6, 40, 0.65)", opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * 160}px)` }}>
      <div style={{ ...gayaSemiPadat, fontSize: 32, color: warna.navy }}>Anda</div>
      <div style={{ ...gayaBadan, fontSize: 40, lineHeight: 1.22, color: warna.tinta, marginTop: 6, whiteSpace: "nowrap" }}>{pesan}</div>
    </div>
  );
