import { warna } from "../../../brand";
import {
  Benda,
  Kresek,
  lintasan,
  masukWadah,
  Orang,
  UKURAN_BAJU,
  UKURAN_HIJAB,
  type BarisBuku,
  type Pose,
  type TitikLintasan,
  type Wadah,
  type WarnaKain,
} from "../../../komponen/analogi";

/**
 * Bahan bersama adegan analogi episode A03 "Fundamental alur order": toko online tanpa website, dengan
 * buku pesanan PO, kresek pesanan, dan kresek kirim. Tiap adegan menerima `t` = detik sejak kalimat pertamanya
 * mulai (sedikit di bawah 0 dan sedikit lewat akhirnya selama layar bergeser). Angka detik di adegan diambil
 * dari waktu kata di suara jadinya (`scripts/rekam/A03-waktu-kata.json`), jadi geraknya jatuh di kata yang disebut.
 *
 * Data fiktif, sama dari awal sampai akhir supaya ceritanya nyambung:
 * PO Gamis Aisyah: Rina 2 Olive M, Sari 1 Mocca M, Dewi 2 Mocca M (5 pcs), yang datang baru 4 pcs.
 * Harga Rp185.000, DP Rp50.000 per pcs, Hijab Voal ready stock Rp65.000.
 */
export type Adegan = React.FC<{ t: number }>;

/** Alas benda di atas meja (px panggung). */
export const LANTAI = 1172;
export const PRODUK = "Gamis Aisyah";

export const RINA: BarisBuku = { nama: "Rina", varian: "Olive M", pcs: "2" };
export const SARI: BarisBuku = { nama: "Sari", varian: "Mocca M", pcs: "1" };
export const DEWI: BarisBuku = { nama: "Dewi", varian: "Mocca M", pcs: "2" };

/** Hijab dan baju tiap pelanggan, supaya orangnya sama di semua adegan. */
export const RUPA: Record<"Rina" | "Sari" | "Dewi" | "Nabila", { warnaKain: WarnaKain; baju: WarnaKain }> = {
  Rina: { warnaKain: "dusty", baju: "krem" },
  Sari: { warnaKain: "sage", baju: "mocca" },
  Dewi: { warnaKain: "krem", baju: "olive" },
  Nabila: { warnaKain: "navy", baju: "dusty" },
};

export const halus = (n: number) => n * n * (3 - 2 * n);

/** Sekali 0 → 1 → 0: benda yang sedang disebut membesar sebentar. */
export const denyut = (t: number, mulai: number, lama = 0.6) => (t <= mulai || t >= mulai + lama ? 0 : Math.sin((Math.PI * (t - mulai)) / lama));

/** Goyang kecil dua kali: "barang ini yang dimaksud". */
export const goyang = (t: number, mulai: number, lama = 1) => (t < mulai || t > mulai + lama ? 0 : Math.sin(((t - mulai) / lama) * Math.PI * 4) * 4 * (1 - (t - mulai) / lama));

/** Foto profil bundar pelanggan di chat. */
export const Foto: React.FC<{ siapa: keyof typeof RUPA }> = ({ siapa }) => (
  <div style={{ width: 96, height: 96, borderRadius: 48, overflow: "hidden", backgroundColor: warna.navyLembut, flexShrink: 0 }}>
    <div style={{ transform: "scale(0.5) translate(-112px, -118px)", width: 220 }}>
      <Orang {...RUPA[siapa]} />
    </div>
  </div>
);

/** Panah yang digambar bertahap di panggung. `ujung` = letak dan arah kepala panah (derajat, 0 = kanan). */
export const Panah: React.FC<{ d: string; panjang: number; p: number; ujung: { x: number; y: number; arah: number }; isi?: string }> = ({ d, panjang, p, ujung, isi = warna.stabilo }) =>
  p <= 0 ? null : (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
      <path d={d} fill="none" stroke={isi} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={panjang} strokeDashoffset={panjang * (1 - p)} />
      <path d="M-20 -18 L4 0 L-20 18" transform={`translate(${ujung.x} ${ujung.y}) rotate(${ujung.arah})`} fill="none" stroke={isi} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </svg>
  );

/** Buku tertutup berskala `s`: tengahnya di `cx`, alasnya di `alas`. */
export const letakBuku = (cx: number, alas: number, s: number): Pose => ({ x: cx - 450, y: alas - 310 - 310 * s, s });

/** Kresek berdiri di meja: pojok kiri `x`, skala `s`. */
export const kresekDiMeja = (x: number, s: number): Wadah => ({ x, y: LANTAI + 6 - 410 * s, s });

/** Tempat barang di dalam kresek (koordinat lokal kresek). */
export const TEMPAT = {
  kiri: { x: 22, y: 150, r: -6 },
  kanan: { x: 128, y: 158, r: 6 },
  depan: { x: 75, y: 226, r: 2 },
  tengah: { x: 75, y: 160, r: -3 },
  duaKiri: { x: 34, y: 150, r: -5 },
  duaDepan: { x: 124, y: 218, r: 5 },
} satisfies Record<string, Pose>;

export const UKURAN_BARANG = { baju: UKURAN_BAJU, hijab: UKURAN_HIJAB } as const;

/** Barang yang berpindah. Lintasannya satu (koordinat panggung), jadi ia tidak meloncat waktu ganti lapis. */
export type Pindah = { jenis: "baju" | "hijab"; jalan: TitikLintasan[] };

/** Digambar langsung di panggung (di depan benda lain). */
export const DiPanggung: React.FC<{ t: number; b: Pindah; children: React.ReactNode }> = ({ t, b, children }) => {
  const { w, h } = UKURAN_BARANG[b.jenis];
  return (
    <Benda p={lintasan(t, b.jalan)} w={w} h={h}>
      {children}
    </Benda>
  );
};

/** Digambar di dalam wadah `k`: di antara sisi belakang dan sisi depannya. */
export const DiWadah: React.FC<{ t: number; b: Pindah; k: Wadah; children: React.ReactNode }> = ({ t, b, k, children }) => {
  const { w, h } = UKURAN_BARANG[b.jenis];
  return (
    <Benda p={masukWadah(k, lintasan(t, b.jalan), w, h)} w={w} h={h}>
      {children}
    </Benda>
  );
};

/** Kresek pesanan di panggung, skalanya dari pojok kiri-atas (sama dengan hitungan `Wadah`). */
export const KresekDi: React.FC<{ k: Wadah; nama?: string; geser?: number; sorot?: number; children?: React.ReactNode }> = ({ k, nama, geser = 0, sorot, children }) => (
  <Benda p={{ x: k.x + geser, y: k.y, s: k.s }} w={300} h={410} asal="0 0">
    <Kresek nama={nama} sorot={sorot}>
      {children}
    </Kresek>
  </Benda>
);
