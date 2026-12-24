import { memo } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna, FONT_MEREK } from "../../brand";
import { Baju } from "./Barang";
import { Cap } from "./Tanda";
import type { WarnaKain } from "./warnaBarang";

/** Ukuran buku terbuka. Punggung buku di x = 450; tertutup, sampulnya menutupi halaman kanan. */
export const UKURAN_BUKU = { w: 900, h: 620, hal: 436 } as const;

export type BarisBuku = {
  nama: string;
  varian: string;
  pcs: string;
  /** 0..1 kemajuan ditulis (nama → varian → pcs). Kosong = sudah tertulis. */
  tulis?: number;
  /** Jumlah lama yang dicoret lalu diganti `pcs`. */
  ralat?: { lama: string; coret: number; ganti: number };
  /** Penanda di tepi halaman: berapa pcs yang sudah datang (`p` 0..1 = kemajuan ditempel). */
  ready?: { pcs: string; p: number };
};

const KOLOM = { nama: 30, varian: 168, pcs: 366 } as const;
const BARIS_AWAL = 196;
const TINGGI_BARIS = 88;
const HURUF = 40;
/** Lebar tulisan kira-kira; cukup untuk menaruh mata pena di ujung huruf yang sedang ditulis. */
const lebarTulisan = (s: string) => s.length * HURUF * 0.55;
const bagian = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

const tulisan: React.CSSProperties = { fontFamily: FONT_MEREK, fontWeight: 700, fontSize: HURUF, lineHeight: 1, letterSpacing: "-0.02em", color: warna.navy, whiteSpace: "nowrap", position: "absolute", top: 0 };
const terbuka = (p: number): React.CSSProperties => ({ clipPath: `inset(-20% ${(1 - p) * 100}% -30% 0)` });

/** Letak mata pena (koordinat buku 900 × 620) saat menulis baris ke-`i` dengan kemajuan `p`. */
export const mataPena = (baris: BarisBuku, i: number, p: number) => {
  const y = BARIS_AWAL + i * TINGGI_BARIS + 34;
  const goyang = Math.sin(p * 90) * 5;
  const x0 = 450;
  if (p < 0.36) return { x: x0 + KOLOM.nama + lebarTulisan(baris.nama) * bagian(p, 0, 0.36), y: y + goyang };
  if (p < 0.42) {
    const u = bagian(p, 0.36, 0.42);
    return { x: x0 + KOLOM.nama + lebarTulisan(baris.nama) * (1 - u) + (KOLOM.varian - KOLOM.nama) * u, y: y - 14 * Math.sin(u * Math.PI) };
  }
  if (p < 0.84) return { x: x0 + KOLOM.varian + lebarTulisan(baris.varian) * bagian(p, 0.42, 0.84), y: y + goyang };
  if (p < 0.9) {
    const u = bagian(p, 0.84, 0.9);
    const dari = KOLOM.varian + lebarTulisan(baris.varian);
    return { x: x0 + dari + (KOLOM.pcs - dari) * u, y: y - 14 * Math.sin(u * Math.PI) };
  }
  return { x: x0 + KOLOM.pcs + 22 * bagian(p, 0.9, 1), y: y + goyang };
};

/** Letak kolom pcs baris ke-`i`, untuk pena yang mencoret lalu mengganti jumlah. */
export const matApcs = (i: number) => ({ x: 450 + KOLOM.pcs + 14, y: BARIS_AWAL + i * TINGGI_BARIS + 26 });

const HalamanKiri: React.FC<{ produk: string; warnaKain: WarnaKain; tutup: string }> = memo(({ produk, warnaKain, tutup }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas, borderRadius: "10px 2px 2px 10px", padding: "30px 34px", boxSizing: "border-box" }}>
    <div style={{ ...gayaBadan, fontSize: 31, color: tintaPudar(0.65) }}>Buku pesanan PO</div>
    <div style={{ ...gayaJudul, fontSize: 50, color: warna.navy, marginTop: 6 }}>{produk}</div>
    <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}>
      <div style={{ width: 300, height: 300, borderRadius: 6, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: "scale(1.45)" }}>
          <Baju warnaKain={warnaKain} />
        </div>
      </div>
    </div>
    <div style={{ ...gayaSemiPadat, fontSize: 32, color: warna.tinta, textAlign: "center", marginTop: 26 }}>Tutup PO {tutup}</div>
  </div>
));
HalamanKiri.displayName = "HalamanKiri";

const HalamanKanan: React.FC<{ baris: BarisBuku[] }> = ({ baris }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas, borderRadius: "2px 10px 10px 2px", overflow: "hidden" }}>
    <div style={{ ...gayaJudul, fontSize: 40, color: warna.tinta, position: "absolute", left: KOLOM.nama, top: 36 }}>Daftar pesanan</div>
    <div style={{ ...gayaBadan, fontSize: 31, color: tintaPudar(0.65), position: "absolute", left: 0, top: 106, width: "100%", height: 38 }}>
      <span style={{ position: "absolute", left: KOLOM.nama }}>Nama</span>
      <span style={{ position: "absolute", left: KOLOM.varian }}>Varian</span>
      <span style={{ position: "absolute", left: KOLOM.pcs - 8 }}>Pcs</span>
    </div>
    {/* garis buku */}
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 156 + i * TINGGI_BARIS, height: 3, backgroundColor: i === 0 ? warna.mailerTua : warna.navyLembut }} />
    ))}
    {baris.map((b, i) => {
      const p = b.tulis ?? 1;
      return (
        <div key={b.nama} style={{ position: "absolute", left: 0, top: BARIS_AWAL + i * TINGGI_BARIS, width: "100%", height: HURUF }}>
          <span style={{ ...tulisan, left: KOLOM.nama, ...terbuka(bagian(p, 0, 0.36)) }}>{b.nama}</span>
          <span style={{ ...tulisan, left: KOLOM.varian, ...terbuka(bagian(p, 0.42, 0.84)) }}>{b.varian}</span>
          {b.ralat ? (
            <>
              <span style={{ ...tulisan, left: KOLOM.pcs, color: tintaPudar(b.ralat.coret > 0 ? 0.55 : 1), ...(b.ralat.coret > 0 ? {} : { color: warna.navy }), ...terbuka(bagian(p, 0.9, 1)) }}>{b.ralat.lama}</span>
              <span style={{ position: "absolute", left: KOLOM.pcs - 5, top: 19, width: 36 * b.ralat.coret, height: 5, borderRadius: 3, backgroundColor: warna.navy, transform: "rotate(-14deg)", transformOrigin: "0 50%" }} />
              <span style={{ ...tulisan, left: KOLOM.pcs + 36, ...terbuka(b.ralat.ganti) }}>{b.pcs}</span>
            </>
          ) : (
            <span style={{ ...tulisan, left: KOLOM.pcs, ...terbuka(bagian(p, 0.9, 1)) }}>{b.pcs}</span>
          )}
        </div>
      );
    })}
  </div>
);

/** Penanda "Ready 2" yang menjulur keluar dari tepi halaman, sejajar dengan baris pemesannya. */
const TandaReady: React.FC<{ i: number; pcs: string; p: number }> = ({ i, pcs, p }) => (
  <div
    style={{
      ...gayaSemiPadat,
      fontWeight: 700,
      position: "absolute",
      left: 850,
      top: 199 + i * TINGGI_BARIS,
      height: 60,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      padding: "0 18px 2px 16px",
      fontSize: 36,
      color: warna.kertas,
      backgroundColor: warna.navy,
      border: `3px solid ${warna.kertas}`,
      borderRadius: 6,
      whiteSpace: "nowrap",
      boxShadow: "0 8px 16px -4px rgba(8, 6, 40, 0.5)",
      opacity: Math.min(1, p * 2.5),
      transform: `translateX(${(1 - p) * 90}px) scale(${1.35 - 0.35 * p})`,
      transformOrigin: "0 50%",
    }}
  >
    Ready {pcs}
  </div>
);

const Sampul: React.FC<{ produk: string; cap?: { teks: string; p: number }; mini?: boolean }> = ({ produk, cap, mini }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: warna.navyTerang, borderRadius: "6px 16px 16px 6px", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 46, backgroundColor: "#574FCB" }} />
    <div style={{ position: "absolute", left: 46, top: 0, bottom: 0, width: 4, backgroundColor: "rgba(255,255,255,0.25)" }} />
    <div style={{ position: "absolute", left: 84, right: 34, top: 74, backgroundColor: warna.kertas, borderRadius: 4, padding: "26px 28px 30px" }}>
      {mini ? null : <div style={{ ...gayaBadan, fontSize: 30, color: tintaPudar(0.7), marginBottom: 8 }}>Buku pesanan PO</div>}
      <div style={{ ...gayaJudul, fontSize: mini ? 72 : 54, lineHeight: mini ? 1.05 : undefined, color: warna.navy }}>{produk}</div>
    </div>
    {/* tali penutup buku */}
    <div style={{ position: "absolute", right: 58, top: 0, bottom: 0, width: 16, backgroundColor: warna.navyGelap, opacity: 0.55 }} />
    {cap && cap.p > 0 ? (
      <div style={{ position: "absolute", left: 60, right: 12, top: 372, display: "flex", justifyContent: "center" }}>
        <Cap p={cap.p} ukuran={62} terang miring={-8}>
          {cap.teks}
        </Cap>
      </div>
    ) : null}
  </div>
);

/**
 * Buku pesanan PO = satu produk PO di menu PreOrder. `buka` 0..1: tertutup → terbuka (sampul berputar di
 * punggung buku, digambar 2D). `cap` = stempel di sampul (mis. CLOSED PO), ikut tersembunyi saat dibuka.
 * `mini` = sampulnya cukup nama produk besar, untuk buku yang tampil di bawah 0,6 ukuran (huruf kecilnya tak terbaca).
 */
export const BukuPO: React.FC<{
  produk: string;
  warnaKain?: WarnaKain;
  tutup?: string;
  buka: number;
  baris: BarisBuku[];
  cap?: { teks: string; p: number };
  mini?: boolean;
}> = ({ produk, warnaKain = "olive", tutup = "31 Des", buka, baris, cap, mini }) => {
  const c = Math.cos(Math.min(1, Math.max(0, buka)) * Math.PI);
  const gelap = Math.sin(Math.min(1, Math.max(0, buka)) * Math.PI) * 0.28;
  const { h, hal } = UKURAN_BUKU;
  return (
    <div style={{ position: "relative", width: UKURAN_BUKU.w, height: h, transform: `translateX(${(buka - 1) * 225}px)` }}>
      {/* bayangan di meja */}
      <div style={{ position: "absolute", left: 450 - 440 * Math.max(0, -c), right: 10, bottom: -14, height: 26, borderRadius: "50%", backgroundColor: "rgba(8,6,40,0.35)" }} />
      {/* sampul belakang dan tumpukan halaman */}
      <div style={{ position: "absolute", left: 450, top: 0, width: hal + 12, height: h, backgroundColor: "#574FCB", borderRadius: "4px 16px 16px 4px" }} />
      <div style={{ position: "absolute", left: 450, top: 12, width: hal + 2, height: h - 20, backgroundColor: warna.mailerTua, borderRadius: "2px 10px 10px 2px" }} />
      <div style={{ position: "absolute", left: 450, top: 10, width: hal - 4, height: h - 22 }}>
        <HalamanKanan baris={baris} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 26, background: "linear-gradient(90deg, rgba(20,18,60,0.20), rgba(20,18,60,0))" }} />
      </div>
      {baris.map((b, i) => (b.ready && b.ready.p > 0 ? <TandaReady key={b.nama} i={i} pcs={b.ready.pcs} p={b.ready.p} /> : null))}
      {c >= 0 ? (
        <div style={{ position: "absolute", left: 450, top: 0, width: hal + 12, height: h, transform: `scaleX(${Math.max(0.001, c)}) skewY(${gelap * -14}deg)`, transformOrigin: "0 50%" }}>
          <Sampul produk={produk} cap={cap} mini={mini} />
          <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(12,10,50,${gelap})`, borderRadius: "6px 16px 16px 6px" }} />
        </div>
      ) : (
        <div style={{ position: "absolute", left: 450 - hal - 12, top: 0, width: hal + 12, height: h, transform: `scaleX(${-c}) skewY(${gelap * 14}deg)`, transformOrigin: "100% 50%" }}>
          <div style={{ position: "absolute", inset: 0, backgroundColor: "#574FCB", borderRadius: "16px 4px 4px 16px" }} />
          <div style={{ position: "absolute", left: 10, top: 12, right: 0, height: h - 20, backgroundColor: warna.mailerTua, borderRadius: "10px 2px 2px 10px" }} />
          <div style={{ position: "absolute", left: 16, top: 10, right: 0, height: h - 22 }}>
            <HalamanKiri produk={produk} warnaKain={warnaKain} tutup={tutup} />
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 26, background: "linear-gradient(270deg, rgba(20,18,60,0.20), rgba(20,18,60,0))" }} />
          </div>
          <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(12,10,50,${gelap})`, borderRadius: "16px 4px 4px 16px" }} />
        </div>
      )}
    </div>
  );
};

/** Titik tengah angka pcs baris ke-`i` (koordinat buku 900 × 620), asal angka yang dijumlahkan. */
export const titikPcs = (i: number) => ({ x: 450 + KOLOM.pcs + 14, y: 10 + BARIS_AWAL + i * TINGGI_BARIS + 20 });

/** Buku PO mungil tertutup, 130 × 164: cukup judulnya yang terbaca. */
export const UKURAN_BUKU_KECIL = { w: 130, h: 164 } as const;
export const BukuKecil: React.FC<{ judul: string }> = memo(({ judul }) => (
  <div style={{ position: "relative", width: 130, height: 164, backgroundColor: warna.navyTerang, borderRadius: "4px 9px 9px 4px", boxShadow: "0 16px 26px -12px rgba(8, 6, 40, 0.7)" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 15, backgroundColor: "#574FCB", borderRadius: "4px 0 0 4px" }} />
    <div style={{ position: "absolute", right: 16, top: 0, bottom: 0, width: 6, backgroundColor: warna.navyGelap, opacity: 0.55 }} />
    <div style={{ ...gayaJudul, position: "absolute", left: 26, width: 78, top: 34, textAlign: "center", fontSize: 36, lineHeight: 1.05, padding: "10px 0 13px", backgroundColor: warna.kertas, borderRadius: 3, color: warna.navy }}>{judul}</div>
  </div>
));
BukuKecil.displayName = "BukuKecil";
