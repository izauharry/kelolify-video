/**
 * R22 · Semua admin bisa lihat keuangan? — naskah: `naskah/R22-semua-admin-lihat-keuangan.md`. Episode 22 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: lorong berisi pintu yang menutup beruntun, dan pintu
 * Laporan menutup tepat di depan hidung Dewi.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, kain, Kardus, lintasan, maju01, Rak, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Lengan, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R22-semua-admin-lihat-keuangan-narasi-laras.mp3` (39,58 dtk). */
const A = { akhir: 40.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SEMUA_ADMIN = durasiDenganOutro(DURASI_ISI);

/** Kerudung dan baju tiap tokoh, sama di semua adegan. */
const DEWI = { kerudung: "sage", atasan: "olive" } as const;
const PEMILIK = { kerudung: "krem", atasan: "mocca" } as const;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Buku keuangan terbuka 860 × 470, isinya angka fiktif. */
const BukuKeuangan = memo(() => {
  const baris = (isi: readonly (readonly [string, string])[]) =>
    isi.map(([l, n]) => (
      <div key={l} style={{ display: "flex", flexDirection: "column", borderBottom: `4px solid ${warna.mailerTua}`, padding: "10px 0 12px" }}>
        <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>{l}</span>
        <span style={{ ...gayaJudul, fontSize: 50, lineHeight: 1.2, letterSpacing: "-0.03em", whiteSpace: "nowrap", color: warna.navy }}>{n}</span>
      </div>
    ));
  return (
    <div style={{ position: "relative", width: 860, height: 470 }}>
      <div style={{ position: "absolute", inset: "14px -18px -20px", borderRadius: 16, backgroundColor: warna.navyTerang, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }} />
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: i * 430, width: 430, height: 470, boxSizing: "border-box", padding: "26px 34px", backgroundColor: warna.kertas, borderRadius: i ? "4px 12px 12px 4px" : "12px 4px 4px 12px", backgroundImage: `linear-gradient(${i ? 90 : 270}deg, rgba(20,18,60,0.2), transparent 13%)`, color: warna.tinta }}>
          <div style={{ ...gayaJudul, fontSize: 44, marginBottom: 8 }}>{i ? "Bulan ini" : "Keuangan"}</div>
          {baris(i ? [["Biaya", "Rp31.200.000"], ["Untung", "Rp17.200.000"]] : [["Omzet", "Rp48.400.000"], ["Pesanan", "326 pcs"]])}
        </div>
      ))}
    </div>
  );
});
BukuKeuangan.displayName = "BukuKeuangan";

/** Kunci mendatar 400 × 170: kepala di kiri, gigi di kanan, nama di pelat gantungannya. */
const Kunci: React.FC<{ nama: string; emas?: boolean; w?: number; ukuran?: number }> = ({ nama, emas = false, w = 400, ukuran = 44 }) => {
  const isi = emas ? warna.stabilo : bahan.logam;
  const gelap = emas ? "#C9B000" : bahan.logamGelap;
  return (
    <div style={{ position: "relative", width: w, height: w * 0.72 }}>
      <svg width={w} height={w * 0.425} viewBox="0 0 400 170" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 18px 18px rgba(8,6,40,0.55))" }} aria-hidden>
        <path d="M150 68 L384 68 L384 102 L366 102 L366 142 L338 142 L338 102 L318 102 L318 128 L290 128 L290 102 L150 102 Z" fill={isi} />
        <path d="M150 92 L384 92 L384 102 L366 102 L366 142 L338 142 L338 102 L318 102 L318 128 L290 128 L290 102 L150 102 Z" fill={gelap} opacity="0.7" />
        <circle cx="84" cy="85" r="60" fill="none" stroke={isi} strokeWidth="40" />
        <path d="M84 165 A80 80 0 0 0 164 85" fill="none" stroke={gelap} strokeWidth="8" opacity="0.7" />
      </svg>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: "50%", top: w * 0.42, transform: "translateX(-50%)", padding: `${ukuran * 0.24}px ${ukuran * 0.5}px`, borderRadius: 12, whiteSpace: "nowrap", fontSize: ukuran, lineHeight: 1.1, color: warna.tinta, backgroundColor: warna.kertas, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.8)" }}>{nama}</div>
    </div>
  );
};

/** Papan catatan 210 × 270: `isi` 0..4 baris yang sudah tercentang. */
const PapanCatatan: React.FC<{ isi: number }> = ({ isi }) => (
  <svg width="210" height="270" viewBox="0 0 210 270" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="0" y="14" width="210" height="256" rx="14" fill={bahan.kardusGelap} /><rect x="16" y="36" width="178" height="218" rx="4" fill={warna.kertas} />
    <rect x="62" y="0" width="86" height="40" rx="10" fill={bahan.logam} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(32 ${66 + i * 46})`}><rect width="28" height="28" rx="5" fill="none" stroke={warna.navyTerang} strokeWidth="4" /><rect x="44" y="8" width={i % 2 ? 70 : 96} height="12" rx="6" fill={warna.mailerTua} />{isi > i ? <path d="M5 14 L12 22 L26 2" fill="none" stroke={warna.navy} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /> : null}</g>
    ))}
  </svg>
);

/** Dewi dari belakang, ukuran dan letak badannya sama dengan `<Sari>`. */
const DewiBelakang = memo(() => {
  const k = kain[DEWI.kerudung];
  const b = kain[DEWI.atasan];
  return (
    <svg width="260" height="340" viewBox="0 0 260 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M10 640 L10 300 Q16 216 82 196 L178 196 Q244 216 250 300 L250 640 Z" fill={b.utama} />
      <path d="M178 196 Q244 216 250 300 L250 640 L206 640 L206 300 Q206 236 166 206 Z" fill={b.gelap} />
      <path d="M130 8 C68 8 48 60 50 114 C50 154 42 190 26 232 C74 282 186 282 234 232 C218 190 210 154 210 114 C212 60 192 8 130 8 Z" fill={k.utama} />
      <path d="M130 8 C192 8 212 60 210 114 C210 154 218 190 234 232 C216 252 192 262 166 267 C190 200 192 152 186 108 C184 60 166 24 130 8 Z" fill={k.gelap} opacity="0.55" />
      <path d="M130 60 C126 130 128 200 132 268 M92 90 C84 150 76 200 66 250" stroke={k.gelap} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
});
DewiBelakang.displayName = "DewiBelakang";

// ───────────────────────── Lorong: enam pintu di dinding, Laporan di ujung ─────────────────────────

const LEBAR_L = 1.6; // jarak dinding dari tengah
const LANTAI = 1.55;
const ATAS_PINTU = -0.8;
const UJUNG = 8.7;
const FOKUS = 865;
const PUSAT = { x: 510, y: 975 };
/** Pintu samping: nama, dinding, tepi dekat. Urutannya dipakai `buka[i]`; yang ke-6 = Laporan. */
const PINTU = [["Stok", -1, 2.95], ["Pengiriman", 1, 2.95], ["Tagihan", -1, 4.65], ["Pelanggan", 1, 4.65], ["Rekening", -1, 6.35], ["Promo", 1, 6.35]] as const;
const PANJANG = 1.25;

/** `buka(i)` 0..1 untuk tiap pintu, `kamera` = maju ke dalam lorong. */
const Lorong: React.FC<{ kamera: number; buka: (i: number) => number }> = ({ kamera, buka }) => {
  const proyeksi = (X: number, Y: number, Z: number) => {
    const s = FOKUS / Math.max(0.3, Z - kamera);
    return [PUSAT.x + X * s, PUSAT.y + Y * s] as const;
  };
  const bidang = (p: (readonly [number, number, number])[]) => p.map(([X, Y, Z]) => proyeksi(X, Y, Z).map((n) => n.toFixed(1)).join(",")).join(" ");
  const dekat = kamera + 0.3;
  const sUjung = FOKUS / (UJUNG - kamera);
  const urut = PINTU.map((p, i) => ({ p, i })).sort((a, b) => b.p[2] - a.p[2]);
  const laporan = buka(6);
  const sudutL = (laporan * 105 * Math.PI) / 180;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
      <polygon points={bidang([[-LEBAR_L, LANTAI, dekat], [LEBAR_L, LANTAI, dekat], [LEBAR_L, LANTAI, UJUNG], [-LEBAR_L, LANTAI, UJUNG]])} fill="#120E4A" />
      {[-1, 1].map((d) => <polygon key={d} points={bidang([[d * LEBAR_L, LANTAI, dekat], [d * LEBAR_L, -1.35, dekat], [d * LEBAR_L, -1.35, UJUNG], [d * LEBAR_L, LANTAI, UJUNG]])} fill={d < 0 ? "#3A34A8" : "#322C99"} />)}
      <polygon points={bidang([[-LEBAR_L, LANTAI, UJUNG], [-LEBAR_L, -1.35, UJUNG], [LEBAR_L, -1.35, UJUNG], [LEBAR_L, LANTAI, UJUNG]])} fill="#443DBA" />
      {/* pintu Laporan di ujung */}
      <clipPath id="ambangLaporan"><polygon points={bidang([[-0.75, LANTAI, UJUNG], [-0.75, ATAS_PINTU, UJUNG], [0.75, ATAS_PINTU, UJUNG], [0.75, LANTAI, UJUNG]])} /></clipPath>
      <polygon points={bidang([[-0.85, LANTAI, UJUNG], [-0.85, ATAS_PINTU - 0.1, UJUNG], [0.85, ATAS_PINTU - 0.1, UJUNG], [0.85, LANTAI, UJUNG]])} fill={warna.kertas} />
      <g clipPath="url(#ambangLaporan)">
        <polygon points={bidang([[-0.75, LANTAI, UJUNG], [-0.75, ATAS_PINTU, UJUNG], [0.75, ATAS_PINTU, UJUNG], [0.75, LANTAI, UJUNG]])} fill="#FFF3A0" />
        <polygon points={bidang([[-0.75, LANTAI, UJUNG], [-0.75, ATAS_PINTU, UJUNG], [-0.75 + 1.5 * Math.cos(sudutL), ATAS_PINTU, UJUNG + 1.5 * Math.sin(sudutL)], [-0.75 + 1.5 * Math.cos(sudutL), LANTAI, UJUNG + 1.5 * Math.sin(sudutL)]])} fill={warna.navyTerang} stroke={warna.navyGelap} strokeWidth="4" />
        {laporan < 0.1 ? <circle cx={PUSAT.x + 0.55 * sUjung} cy={PUSAT.y + 0.4 * sUjung} r={0.07 * sUjung} fill={warna.stabilo} /> : null}
      </g>
      {laporan > 0.05 ? <polygon points={bidang([[-0.75, LANTAI, UJUNG], [0.75, LANTAI, UJUNG], [1.1, LANTAI, UJUNG - 2.2 * laporan], [-1.1, LANTAI, UJUNG - 2.2 * laporan]])} fill="#FFF3A0" opacity="0.28" /> : null}
      <Papan x={PUSAT.x - 0.85 * sUjung} y={PUSAT.y - 1.32 * sUjung} s={sUjung} w={1.7} teks="Laporan" sorot />
      {/* pintu samping, yang jauh lebih dulu */}
      {urut.map(({ p: [nama, d, z1], i }) => {
        const z2 = z1 + PANJANG;
        if (z2 - kamera < 0.35) return null;
        const u = buka(i);
        const a = (u * 100 * Math.PI) / 180;
        const X = d * LEBAR_L;
        const zU = z2 - PANJANG * Math.cos(a);
        const xU = X + d * PANJANG * Math.sin(a);
        const s = FOKUS / Math.max(0.3, z1 - kamera);
        const ambang = bidang([[X, LANTAI, z1], [X, ATAS_PINTU, z1], [X, ATAS_PINTU, z2], [X, LANTAI, z2]]);
        const gagang = proyeksi(X, 0.4, z1 + 0.2);
        return (
          <g key={nama}>
            <polygon points={bidang([[X, LANTAI, z1 - 0.1], [X, ATAS_PINTU - 0.1, z1 - 0.1], [X, ATAS_PINTU - 0.1, z2 + 0.1], [X, LANTAI, z2 + 0.1]])} fill={warna.mailer} />
            <clipPath id={`ambang${i}`}><polygon points={ambang} /></clipPath>
            <g clipPath={`url(#ambang${i})`}>
              <polygon points={ambang} fill="#FFF3A0" />
              <polygon points={bidang([[X, LANTAI, z2], [X, ATAS_PINTU, z2], [xU, ATAS_PINTU, zU], [xU, LANTAI, zU]])} fill={warna.navyTerang} stroke={warna.navyGelap} strokeWidth="4" />
              {u < 0.1 ? <circle cx={gagang[0]} cy={gagang[1]} r={0.06 * s} fill={warna.stabilo} /> : null}
            </g>
            {u > 0.05 ? <polygon points={bidang([[X, LANTAI, z1], [X, LANTAI, z2], [X - d * 1.3 * u, LANTAI, z2 - 0.3], [X - d * 1.3 * u, LANTAI, z1 - 0.3]])} fill="#FFF3A0" opacity="0.28" /> : null}
            {z1 - kamera > 1.7 ? <Papan o={Math.min(1, (z1 - kamera - 1.7) / 0.6)} x={d < 0 ? PUSAT.x + X * s : PUSAT.x + (X - 1.12) * s} y={PUSAT.y - 1.28 * s} s={s} w={1.12} teks={nama} /> : null}
          </g>
        );
      })}
    </svg>
  );
};
/** Papan nama ruangan yang menghadap kamera; `s` = px per satuan. */
const Papan: React.FC<{ x: number; y: number; s: number; w: number; teks: string; sorot?: boolean; o?: number }> = ({ x, y, s, w, teks, sorot, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect width={w * s} height={0.36 * s} rx={0.05 * s} fill={sorot ? warna.stabilo : warna.kertas} stroke={warna.navyGelap} strokeWidth={0.02 * s} />
    <text x={(w * s) / 2} y={0.255 * s} textAnchor="middle" style={{ ...gayaJudul, fontSize: (sorot ? 0.27 : 0.19) * s }} fill={warna.tinta}>{teks}</text>
  </g>
);

// ───────────────────────── Hook: tiga admin mengintip buku keuangan ─────────────────────────

const INTIP: readonly { x: number; kerudung: WarnaKain; atasan?: WarnaKain; d: number }[] = [
  { x: 330, kerudung: "dusty", d: -1 },
  { x: 50, kerudung: "sage", atasan: "olive", d: 0.35 },
  { x: 620, kerudung: "navy", atasan: "hitam", d: 0.75 },
];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3) return null;
  const pergi = maju01(t, 2.3, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      {INTIP.map(({ x, d, ...baju }, i) => (
        <SariPanggung key={i} t={t + i * 0.9} p={{ x, y: 600 + 330 * (1 - taruh(t, d, 0.35)) + (i ? 40 : 0), s: 1.35 }} raut={i === 0 && t < 1.2 ? "biasa" : "kaget"} lirik={Math.sin(t * 5 + i * 2)} lirikY={1} miring={i === 1 ? 7 : i === 2 ? -7 : 0} {...baju} />
      ))}
      <Benda z={3} p={{ x: 80, y: 920 }} w={860} h={470}><BukuKeuangan /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: "translateY(260px)" }}><Meja /></div>
    </div>
  );
};

// ───────────────────────── Gudang Dewi: dipakai di awal dan sesudah pintunya tertutup ─────────────────────────

const Gudang: React.FC<{ t: number; masuk: number; hitung: number; paket: readonly number[]; senang?: boolean; lirik: number }> = ({ t, masuk, hitung, paket, senang, lirik }) => {
  const m = maju01(t, masuk, 0.45);
  const n = Math.round(24 * maju01(t, hitung, 0.75, lurus));
  return (
    <>
      <Benda p={{ x: 60 - 700 * (1 - m), y: 560, s: 0.88 }} w={420} h={640} asal="0 0"><Rak stok={n} lapisDusty={4} sorot={maju01(t, hitung, 0.2) * (1 - maju01(t, hitung + 0.8, 0.25))} /></Benda>
      <SariPanggung t={t} p={{ x: 400, y: 700 + 700 * (1 - maju01(t, masuk + 0.15, 0.45)), s: 1.37 }} raut={senang ? "senang" : "biasa"} lirik={lirik} {...DEWI} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}><Meja /></div>
      <Benda z={3} p={{ x: 470, y: 1040 + 700 * (1 - maju01(t, masuk + 0.3, 0.45)), r: -5 }} w={210} h={270}><PapanCatatan isi={maju01(t, hitung, 1.8, lurus) * 4.2} /></Benda>
      {paket.map((d, i) => {
        const p = lintasan(t, [[d - 0.1, { x: 1150, y: 820 - i * 190, s: 0.62, r: 12 }], [d + 0.3, { x: 700, y: 985 - i * 188, s: 0.62 }, 60]]);
        return t > d - 0.1 ? <Benda key={d} z={2} p={p} w={440} h={360} asal="0 0"><Kardus buka={0} judul={["AISYAH", "NIA", "SEKAR"][i]} isi="" /></Benda> : null;
      })}
    </>
  );
};
const AdminBaru: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.3 || t > 9.2) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * maju01(t, 8.55, 0.4, cepat)}px)` }}>
      <Gudang t={t} masuk={2.55} hitung={6.55} paket={[7.4, 7.7, 8.0]} lirik={t > 6.4 && t < 7.4 ? -1 : t > 7.4 ? 1 : 0} />
      <Benda z={5} p={{ x: 415, y: 1360, s: taruh(t, 5.1, 0.35) }} w={330} h={110}><Plakat w={330} h={110} ukuran={66} sorot>Dewi</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: satu kunci besar berpindah tangan ─────────────────────────

const Dipinjami: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.5 || t >= 11.6) return null;
  const ulur = maju01(t, 9.35, 0.75, halus);
  const lepas = maju01(t, 10.95, 0.35, cepat);
  const kunci = lintasan(t, [[9.3, { x: -620, y: 830, r: -5 }], [10.1, { x: 210, y: 850, r: 0 }], [10.6, { x: 210, y: 850 }], [11.0, { x: 330, y: 960, s: 1.12, r: -4 }, 40]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 2.6 * maju01(t, 11.27, 0.33, cepat)})`, transformOrigin: "600px 1080px" }}>
      <SariPanggung t={t} p={{ x: 560 + 700 * (1 - maju01(t, 8.85, 0.45)), y: 690, s: 1.45 }} raut={t > 10.6 ? "senang" : "biasa"} lirik={-1} lirikY={0.8} {...DEWI} />
      <Meja />
      <Benda z={4} p={{ x: -960 + 640 * ulur - 900 * lepas, y: 880 }} w={560} h={130}><Lengan baju={PEMILIK.atasan} /></Benda>
      <Benda z={5} p={kunci} w={520} h={374}><Kunci emas nama="Akun pemilik toko" w={520} ukuran={56} /></Benda>
    </div>
  );
};

// ───────────────────────── Puncak masalah: semua pintu terbuka ─────────────────────────

const TERBUKA = [11.62, 11.7, 11.8, 11.88, 11.96, 12.02, 12.15] as const;
const KERTAS = Array.from({ length: 16 }, (_, i) => ({ d: 12.2 + i * 0.13, x: [-0.9, 0.7, -0.2, 1.1, -1.2, 0.3][i % 6], y: [-0.9, -0.3, 0.5, -0.6, 0.2, -1.1, 0.7][i % 7], untung: i % 2 === 1 }));
const SemuaTerbuka: React.FC<{ t: number }> = ({ t }) => {
  if (t < 11.6 || t > 15.2) return null;
  const pergi = maju01(t, 14.6, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <Lorong kamera={-0.1 + 0.15 * maju01(t, 11.6, 2.8, lurus)} buka={(i) => maju01(t, TERBUKA[i], 0.3)} />
      {KERTAS.map(({ d, x, y, untung }, i) => {
        const u = (t - d) / 1.15;
        if (u < 0 || u > 1) return null;
        const z = UJUNG - 0.2 - 7.1 * u * u;
        const s = FOKUS / z;
        return (
          <Benda key={i} z={5} p={{ x: PUSAT.x + x * u * s * 0.9 - 150, y: PUSAT.y + (0.3 + (y - 0.3) * u) * s - 90, s: s / 470, r: Math.sin(t * 5 + i) * 24, o: Math.min(1, (1 - u) * 8) }} w={300} h={180}>
            <Kertas style={{ width: 300, height: 180, boxSizing: "border-box", padding: "24px 26px" }}><div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.1, color: warna.navy }}>{untung ? "Untung" : "Omzet"}</div><div style={{ height: 18, width: 220, borderRadius: 9, backgroundColor: warna.mailerTua, marginTop: 24 }} /></Kertas>
          </Benda>
        );
      })}
      <SariPanggung t={t} p={{ x: 330, y: 1290 + 700 * (1 - maju01(t, 12.35, 0.4)), s: 1.35 }} raut="kaget" lirik={Math.sin(t * 6)} lirikY={-1} {...DEWI} />
    </div>
  );
};

// ───────────────────────── Balik arah: kunci besar jadi kunci bernama ─────────────────────────

const NAMA = ["Pemilik", "Sari", "Dewi"] as const;
const PECAH = 16.0;
const KunciSendiri: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.7 || t > 18.2) return null;
  const naik = maju01(t, 17.45, 0.4, cepat);
  const getar = t > 15.5 && t < PECAH ? Math.sin(t * 80) * 8 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1500 * naik}px)` }}>
      {t < PECAH + 0.05 ? <Benda p={{ x: 230 + getar, y: 850 + 1200 * (1 - maju01(t, 14.95, 0.45)), s: 1.15 }} w={560} h={403}><Kunci emas nama="Satu akun" w={560} ukuran={60} /></Benda> : null}
      {NAMA.map((n, i) => {
        const p = lintasan(t, [[PECAH, { x: 300, y: 870, s: 0.5, r: 0 }], [PECAH + 0.4, { x: i % 2 ? 480 : 100, y: 540 + i * 300, s: 1, r: i % 2 ? 5 : -5 }, 80]]);
        return t >= PECAH ? <Benda key={n} z={3} p={{ ...p, r: p.r + Math.sin(t * 3 + i) * 2 }} w={430} h={310}><Kunci nama={n} w={430} ukuran={62} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: Perizinan Admin ─────────────────────────

const GANTI = 21.3;
const SIMPAN = 26.35;
/** Izin: label asli di Perizinan Admin, detik tercentang untuk Sari, dan perubahan untuk Dewi. */
const IZIN = [["Edit stok & opname", 18.75, 22.65], ["Kelola pengiriman", 18.98, 23.1], ["Kelola tagihan", 19.21, 0], ["Laporan penjualan & operasional", 19.44, -24.85]] as const;
const Perizinan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 17.4 || t >= 26.95) return null;
  const p = lintasan(t, [[17.55, { x: 180, y: 2000, r: 4 }], [18.15, { x: 180, y: 520 }]]);
  const dewi = t > GANTI;
  const putar = maju01(t, GANTI - 0.15, 0.15, cepat) - maju01(t, GANTI, 0.2);
  const lapor = maju01(t, 24.1, 0.25) * (dewi ? 1 : 0);
  const masukLorong = maju01(t, 26.65, 0.3, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 1.5 * masukLorong})`, transformOrigin: "510px 1000px" }}>
      <Benda p={p} w={660} h={1360} asal="0 0">
        <LayarHP jam="09.10" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul="Perizinan Admin" />
            <div style={{ margin: "20px 24px 0", height: 124, borderRadius: 16, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 24, padding: "0 26px", transform: `scaleY(${1 - putar})` }}>
              <div style={{ ...gayaJudul, width: 84, height: 84, borderRadius: 42, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: warna.tinta, backgroundColor: kain[dewi ? "sage" : "dusty"].utama }}>{dewi ? "D" : "S"}</div>
              <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.1 }}>{dewi ? "Dewi" : "Sari"}</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34 }}>{dewi ? "Admin gudang" : "Admin PO"}</div></div>
            </div>
            <div style={{ margin: "18px 24px 0", borderRadius: 16, backgroundColor: warna.kertas, padding: "6px 0" }}>
              {IZIN.map(([l, sari, d], i) => {
                const u = dewi ? (d > 0 ? maju01(t, d, 0.2) : d < 0 ? 1 - maju01(t, -d, 0.2) : 0) : maju01(t, sari, 0.2);
                const sorot = dewi ? (d > 0 ? u : d < 0 ? lapor : 0) : 0;
                return (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 24, height: i === 3 ? 132 : 104, padding: "0 26px", borderBottom: i < 3 ? `3px solid ${warna.mailer}` : undefined, backgroundColor: sorot > 0.5 && d < 0 ? "#FFF3A0" : sorot > 0.5 ? warna.navyLembut : undefined }}>
                    <div style={{ width: 60, height: 60, flexShrink: 0, borderRadius: 12, boxSizing: "border-box", border: `5px solid ${u > 0.5 ? warna.navy : warna.mailerTua}`, backgroundColor: u > 0.5 ? warna.navy : warna.kertas, transform: `scale(${1 + 0.25 * Math.sin(u * Math.PI)})` }}>{u > 0.5 ? <svg width="50" height="50" viewBox="0 0 50 50" aria-hidden><path d="M11 26 L21 36 L39 14" fill="none" stroke={warna.kertas} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</div>
                    <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.15 }}>{l}</span>
                  </div>
                );
              })}
            </div>
            <TombolHP style={{ margin: "20px 24px 0", transform: `scale(${1 - 0.06 * maju01(t, SIMPAN - 0.06, 0.08) * (1 - maju01(t, SIMPAN + 0.06, 0.12))})` }}>Simpan Perizinan</TombolHP>
          </div>
        </LayarHP>
      </Benda>
      <Benda z={6} p={{ x: 300 + 210 * maju01(t, SIMPAN - 0.5, 0.4), y: 1700 - 270 * maju01(t, SIMPAN - 0.5, 0.4) }} w={0} h={0}><TitikKlik t={t} klik={SIMPAN} /></Benda>
      <Benda z={6} p={{ x: 252, y: 1300 }} w={0} h={0}><TitikKlik t={t} klik={24.85} /></Benda>
    </div>
  );
};

// ───────────────────────── Kejutan: pintunya menutup beruntun ─────────────────────────

const TUTUP: Record<number, number> = { 2: 27.12, 3: 27.34, 4: 27.56, 5: 27.78, 6: 29.28 };
const BALIK = 31.25;
const Tertutup: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.95 || t > 31.75) return null;
  const jalan = maju01(t, 27.95, 1.35, halus);
  const langkah = jalan > 0 && jalan < 1 ? Math.abs(Math.sin((t - 27.95) * 8)) * 18 : 0;
  const mundur = 60 * maju01(t, 29.3, 0.2) - 30 * maju01(t, 29.6, 0.4);
  const depan = t > BALIK;
  const putar = 1 - maju01(t, BALIK - 0.14, 0.14, cepat) + maju01(t, BALIK, 0.16);
  const kartu = taruh(t, 30.05, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * maju01(t, 31.38, 0.34, cepat)}px)` }}>
      <Lorong kamera={-0.1 + 5.2 * jalan} buka={(i) => 1 - maju01(t, TUTUP[i] ?? 99, 0.16, cepat)} />
      <Benda z={3} p={{ x: 380, y: 1960 - 830 * maju01(t, 27.7, 0.45) - langkah + mundur, s: 1.6 }} w={260} h={340} asal="0 0">
        <div style={{ transform: `scaleX(${Math.max(0.02, putar)})`, transformOrigin: "130px 0" }}>{depan ? <SariPanggung t={t} p={{ x: 0, y: 0 }} raut="biasa" {...DEWI} /> : <DewiBelakang />}</div>
      </Benda>
      {kartu > 0 ? <Benda z={5} p={{ x: 180, y: 890, s: kartu }} w={660} h={150}><Plakat w={660} h={150} ukuran={74}><Gembok />Akses dibatasi</Plakat></Benda> : null}
    </div>
  );
};
const Gembok: React.FC = () => (
  <svg width="66" height="80" viewBox="0 0 66 80" style={{ flexShrink: 0 }} aria-hidden><path d="M15 38 L15 24 Q15 6 33 6 Q51 6 51 24 L51 38" fill="none" stroke={warna.navy} strokeWidth="10" /><rect x="3" y="34" width="60" height="44" rx="9" fill={warna.navy} /><circle cx="33" cy="54" r="7" fill={warna.kertas} /></svg>
);

const TetapKerja: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.6 || t > 34.9) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1650 * maju01(t, 34.1, 0.36, cepat)}px)` }}>
      <Gudang t={t} masuk={31.6} hitung={31.95} paket={[32.3, 32.6, 32.9]} senang lirik={t < 32.4 ? -1 : t < 33.2 ? 1 : 0} />
      {["Stok", "Pengiriman"].map((n, i) => {
        const p = taruh(t, 32.05 + i * 0.4, 0.3);
        return p > 0 ? <Benda key={n} z={5} p={{ x: i ? 500 : 60, y: 1355, s: p }} w={i ? 460 : 410} h={120}><Plakat w={i ? 460 : 410} h={120} ukuran={56}>{n}<Centang s={62} /></Plakat></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Ajakan: kunci masing-masing, buku keuangan ke laci ─────────────────────────

const Beres: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.47) return null;
  const orang = [{ x: 50, nama: "Sari", d: 34.62 }, { x: 640, nama: "Dewi", d: 34.7, ...DEWI }, { x: 330, nama: "Pemilik", d: 34.52, ...PEMILIK }] as const;
  const turun = maju01(t, 36.75, 0.6, halus);
  const buka = maju01(t, 36.35, 0.3) * (1 - maju01(t, 37.4, 0.3, cepat));
  const meja = 900 * (1 - maju01(t, 34.42, 0.33));
  return (
    <>
      {orang.map(({ x, nama, d, ...baju }, i) => <SariPanggung key={nama} t={t + i} p={{ x, y: (i === 2 ? 640 : 740) + 900 * (1 - maju01(t, d, 0.45)), s: i === 2 ? 1.4 : 1.25 }} raut={t > 36 ? "senang" : "biasa"} lirik={t < 36.2 && i < 2 ? (i ? -1 : 1) : 0} lirikY={i === 2 && t > 36.3 && t < 37.6 ? 1 : 0} {...baju} />)}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${meja}px)` }}>
        <Meja />
        <div style={{ position: "absolute", left: 270, top: 1330, width: 480, height: 150, borderRadius: 14, backgroundColor: "#0A0833" }} />
      </div>
      <div style={{ position: "absolute", left: 270, width: 480, top: 800, height: 680, overflow: "hidden", zIndex: 4 }}>
        {t < 37.65 ? <Benda p={{ x: 85, y: 230 + 900 * (1 - maju01(t, 35.6, 0.4)) * -1 + 330 * turun, s: 1 - 0.08 * turun }} w={310} h={230}><div style={{ width: 310, height: 230, borderRadius: "8px 14px 14px 8px", backgroundColor: warna.navyTerang, borderLeft: `26px solid ${warna.navyGelap}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 30px -12px rgba(8,6,40,0.8)" }}><span style={{ ...gayaJudul, fontSize: 42, color: warna.tinta, backgroundColor: warna.kertas, padding: "12px 16px", borderRadius: 6 }}>Keuangan</span></div></Benda> : null}
      </div>
      <div style={{ position: "absolute", left: 260, top: 1330 + 90 * buka + meja, width: 500, height: 160, borderRadius: 14, zIndex: 5, backgroundColor: "#2B2597", borderTop: `10px solid ${warna.navyTerang}`, boxSizing: "border-box" }}><div style={{ margin: "54px auto 0", width: 160, height: 24, borderRadius: 12, backgroundColor: warna.mailerTua }} /></div>
      {orang.map(({ nama }, i) => {
        const p = taruh(t, 35.0 + i * 0.16, 0.35);
        return p > 0 && i < 2 ? <Benda key={nama} z={6} p={{ x: [62, 708][i], y: 1140, s: p, r: i ? 3 : -3 }} w={250} h={180}><Kunci nama={nama} w={250} ukuran={46} /></Benda> : null;
      })}
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.0, 1.6, halus);
  const getar = Object.values(TUTUP).reduce((j, d) => j + sentakan(t, d + 0.14, d > 29 ? 20 : 9), 0) + sentakan(t, 37.68, 7) + sentakan(t, PECAH, 10) + TERBUKA.reduce((j, d) => j + sentakan(t, d, 4), 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <AdminBaru t={t} />
      <Dipinjami t={t} />
      <SemuaTerbuka t={t} />
      <KunciSendiri t={t} />
      <Tertutup t={t} />
      <Perizinan t={t} />
      <TetapKerja t={t} />
      <Beres t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.05, 0.36], ["sedot", 0.38, 0.22, 1.2], ["sedot", 0.78, 0.22, 1.35], ["sedot", 2.3, 0.16],
  ["langkah", 2.75, 0.26], ["cap", 5.15, 0.34], ...[0, 1, 2, 3].map((i) => ["ketuk", 6.6 + i * 0.18, 0.24, 1.2 + i * 0.06] as EfekSuara), ...[7.65, 7.95, 8.25].map((d, i) => ["jatuh", d, 0.32, 1 + i * 0.08] as EfekSuara), ["sedot", 8.6, 0.16],
  ["sedot", 9.4, 0.18, 0.8], ["saklar", 10.95, 0.42], ...TERBUKA.map((d, i) => ["saklar", d, 0.3, 0.85 + i * 0.05] as EfekSuara), ...[0, 2, 4, 6, 8, 10].map((i) => ["kertas", 12.25 + i * 0.16, 0.3, 0.9 + (i % 4) * 0.08] as EfekSuara), ["salah", 12.4, 0.22],
  ["sedot", 14.65, 0.18], ["cap", PECAH, 0.5], ...[0, 1, 2].map((i) => ["saklar", PECAH + 0.25 + i * 0.09, 0.28, 1.1 + i * 0.1] as EfekSuara), ["sedot", 17.55, 0.18],
  ...IZIN.map(([, d], i) => ["ketuk", d, 0.3, 1.1 + i * 0.08] as EfekSuara), ["kertas", GANTI - 0.1, 0.34], ["ketuk", 22.65, 0.42, 1.2], ["ketuk", 23.1, 0.42, 1.3], ["ketuk", 24.85, 0.46, 0.85], ["bip", SIMPAN, 0.36],
  ...[2, 3, 4, 5].map((i) => ["jatuh", TUTUP[i] + 0.12, 0.46, 0.95 + i * 0.05] as EfekSuara), ...[0, 1, 2, 3].map((i) => ["langkah", 28.0 + i * 0.36, 0.28] as EfekSuara), ["jatuh", TUTUP[6] + 0.12, 0.75, 0.75], ["cap", TUTUP[6] + 0.14, 0.5, 0.8], ["cap", 30.15, 0.36], ["kertas", BALIK, 0.3],
  ["sedot", 31.55, 0.18], ["ketuk", 32.1, 0.3, 1.2], ["ketuk", 32.5, 0.3, 1.3], ...[32.55, 32.85, 33.15].map((d, i) => ["jatuh", d, 0.28, 1 + i * 0.08] as EfekSuara),
  ["sedot", 34.25, 0.16], ["langkah", 34.7, 0.24], ["saklar", 35.1, 0.3, 1.1], ["saklar", 35.26, 0.3, 1.2], ["saklar", 36.4, 0.3], ["jatuh", 37.15, 0.32], ["cap", 37.68, 0.44],
];

export const SemuaAdminLihatKeuangan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["Semua admin bisa", "lihat keuangan?"]} stabilo="keuangan?" ukuran={100} />
      <Judul t={t} dari={2.7} sampai={6.1} baris={["Dewi, admin", "gudang baru"]} ukuran={106} />
      <Judul t={t} dari={6.3} sampai={8.55} baris={["Hitung stok,", "siapkan paket"]} ukuran={104} />
      <Judul t={t} dari={9.05} sampai={11.4} baris={["Dipinjami akun", "pemilik toko"]} ukuran={104} />
      <Judul t={t} dari={11.95} sampai={14.6} baris={["Omzet dan untung", "ikut kelihatan"]} stabilo="untung" ukuran={98} />
      <Judul t={t} dari={15.1} sampai={15.95} baris={["Di Kelolify,"]} ukuran={112} />
      <Judul t={t} dari={16.0} sampai={17.5} baris={["Tiap admin,", "akunnya sendiri"]} ukuran={102} />
      <Judul t={t} dari={17.85} sampai={21.2} baris={["Pemilik mencentang", "siapa buka apa"]} ukuran={92} />
      <Judul t={t} dari={21.4} sampai={26.75} baris={["Dewi: stok dan", "pengiriman saja"]} ukuran={102} />
      <Judul t={t} dari={27.0} sampai={31.5} baris={["Pintu Laporan", "tertutup untuk Dewi"]} stabilo="Laporan" ukuran={90} />
      <Judul t={t} dari={31.7} sampai={34.1} baris={["Kerjaannya", "tetap jalan"]} ukuran={106} />
      <Judul t={t} dari={34.6} sampai={A.akhir + 1} baris={["Di toko Anda, siapa", "bisa lihat omzet?"]} stabilo="omzet?" ukuran={92} />
      <BarisAjakan t={t} pada={37.5} />
      <Audio src={staticFile("suara/konten/R22-semua-admin-lihat-keuangan-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
