/**
 * R36 · DP ke konveksi sudah berapa? — naskah: `naskah/R36-dp-ke-konveksi-sudah-berapa.md`. Episode 36 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: meteran jahit yang kusut melilit Sari tertarik lurus.
 * Panjangnya = total biaya (100 px = 1 juta), dua bagiannya terwarnai DP, sisanya kelihatan jelas.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, Hijab, kain, lintasan, maju01, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R36-dp-ke-konveksi-sudah-berapa-narasi-laras.mp3` selesai di 37,9 dtk. */
const A = { akhir: 38.4 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_DP_KONVEKSI = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const PCS = 100;
const TOTAL = PCS * 90000;
const DP = [["DP 1", 3000000, "2 Des"], ["DP 2", 2500000, "18 Des"]] as const;
const DIBAYAR = DP[0][1] + DP[1][1];
const KURANG = TOTAL - DIBAYAR;
const WG = "dusty" as const;

// ───────────────────────── Meteran: satu pita, bentuknya berubah ─────────────────────────

type Titik = { x: number; y: number };
const alur = (p: Titik[]) => p.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ");

const Pita: React.FC<{ d: string; tebal?: number }> = ({ d, tebal = 44 }) => (
  <g fill="none" strokeLinejoin="round">
    <path d={d} stroke="#6E5E00" strokeWidth={tebal + 8} strokeLinecap="round" />
    <path d={d} stroke={warna.stabilo} strokeWidth={tebal} strokeLinecap="round" />
    <path d={d} stroke={warna.tinta} strokeWidth={tebal * 0.5} strokeDasharray="3 21" opacity="0.75" />
    <path d={d} stroke={warna.tinta} strokeWidth={tebal} strokeDasharray="5 115" opacity="0.85" />
  </g>
);
const Bidang: React.FC<{ z?: number; children: React.ReactNode }> = ({ z, children }) => (
  <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible", zIndex: z }} aria-hidden>{children}</svg>
);

/** Pita yang terjuntai dari `a` ke `b` dengan `n` lingkaran kusut berjari-jari `r`. */
const kusut = (a: Titik, b: Titik, n: number, r: number, goyang: number): Titik[] =>
  Array.from({ length: 161 }, (_, i) => {
    const u = i / 160;
    const k = Math.min(1, Math.sin(u * Math.PI) * 1.8);
    const s = u * n * Math.PI * 2;
    const jari = r * (0.65 + 0.35 * Math.sin(u * 23));
    return { x: a.x + (b.x - a.x) * u + Math.sin(s + goyang) * jari * k * 1.25, y: a.y + (b.y - a.y) * u + (Math.cos(s + goyang * 0.7) - 0.4) * jari * k + 60 * Math.sin(u * Math.PI) };
  });

/** Lilitan di badan Sari: `u` 0 = bawah, 1 = bahu. `depan` bila lewat di depan badannya. */
const LILIT = 4.5;
const lilit = (u: number, cx: number, bawah: number, s: number) => {
  const sudut = u * LILIT * Math.PI * 2 + Math.PI;
  return { x: cx + Math.cos(sudut) * (184 - 36 * u) * s, y: bawah - 250 * u * s + Math.sin(sudut) * 26 * s, depan: Math.sin(sudut) >= -0.05 };
};
const Lilitan: React.FC<{ cx: number; bawah: number; s: number; sampai: number; sisi: "depan" | "belakang"; z?: number }> = ({ cx, bawah, s, sampai, sisi, z }) => {
  const potong: Titik[][] = [];
  let kini: Titik[] | null = null;
  const n = Math.floor(sampai * 240);
  for (let i = 0; i <= n; i++) {
    const p = lilit(i / 240, cx, bawah, s);
    if (p.depan === (sisi === "depan")) { if (!kini) { kini = []; potong.push(kini); } kini.push(p); } else kini = null;
  }
  return <Bidang z={z}>{potong.filter((p) => p.length > 1).map((p, i) => <Pita key={i} d={alur(p)} tebal={40 * s} />)}</Bidang>;
};

/** Gulungan meteran rapi, garis tengah `d`. */
const Gulungan: React.FC<{ d: number; putar?: number }> = ({ d, putar = 0 }) => (
  <svg width={d} height={d} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible", transform: `rotate(${putar}deg)` }} aria-hidden>
    <circle cx="100" cy="100" r="98" fill={warna.stabilo} stroke="#6E5E00" strokeWidth="5" />
    {[80, 62, 44].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#6E5E00" strokeWidth="5" />)}
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x="98" y="5" width="4" height={i % 4 ? 10 : 16} fill={warna.tinta} transform={`rotate(${i * 15} 100 100)`} />)}
    <circle cx="100" cy="100" r="26" fill={warna.navyTerang} stroke={warna.tinta} strokeWidth="5" />
  </svg>
);

// ───────────────────────── Benda ─────────────────────────

/** Tumpukan kain gulung konveksi, 420 × 230. */
const TumpukKain = memo(() => (
  <svg width="420" height="230" viewBox="0 0 420 230" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {([["sage", 0, 156, 420], ["dusty", 18, 84, 384], ["mocca", 6, 12, 400]] as const).map(([k, x, y, w]) => (
      <g key={k}>
        <rect x={x} y={y} width={w} height="72" rx="34" fill={kain[k].utama} stroke={kain[k].gelap} strokeWidth="4" />
        <path d={`M${x + 60} ${y + 22} L${x + w - 40} ${y + 22}`} stroke={kain[k].terang} strokeWidth="9" strokeLinecap="round" />
        <ellipse cx={x + 34} cy={y + 36} rx="24" ry="33" fill={kain[k].terang} stroke={kain[k].gelap} strokeWidth="4" />
        <ellipse cx={x + 34} cy={y + 36} rx="10" ry="14" fill="none" stroke={kain[k].gelap} strokeWidth="4" />
      </g>
    ))}
  </svg>
));
TumpukKain.displayName = "TumpukKain";

/** Karung gamis dari konveksi, 400 × 380. */
const Karung = memo(() => (
  <div style={{ position: "relative", width: 400, height: 380 }}>
    {([[-4, -8], [196, 8]] as const).map(([x, r]) => <div key={x} style={{ position: "absolute", left: x + 10, top: -66, transform: `rotate(${r}deg)` }}><Gamis w={190} warnaKain={WG} /></div>)}
    <svg width="400" height="380" viewBox="0 0 400 380" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="200" cy="376" rx="206" ry="13" fill="rgba(8,6,40,0.5)" />
      <path d="M22 70 Q60 96 108 76 Q160 100 204 78 Q254 100 300 76 Q344 96 380 70 L396 350 Q398 378 366 378 L34 378 Q2 378 4 350 Z" fill={warna.kertas} />
      <path d="M322 88 Q350 92 380 70 L396 350 Q398 378 366 378 L300 378 Z" fill={warna.mailerTua} />
      <path d="M12 110 Q200 140 388 110" fill="none" stroke={warna.navyTerang} strokeWidth="9" strokeDasharray="22 14" />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 158, textAlign: "center", color: warna.navy, whiteSpace: "nowrap" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>Gamis Raya</div>
      <div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.1 }}>{PCS} pcs</div>
    </div>
  </div>
));
Karung.displayName = "Karung";

/** Bukti transfer 230 × 250 (foto di galeri), tulisannya tetap terbaca di HP yang diperkecil. */
const Bukti: React.FC<{ nominal?: string; w?: number }> = ({ nominal, w = 230 }) => (
  <svg width={w} height={(w * 250) / 230} viewBox="0 0 230 250" style={{ display: "block" }} aria-hidden>
    <rect width="230" height="250" rx="12" fill={warna.kertas} stroke={warna.mailerTua} strokeWidth="4" />
    <rect width="230" height="52" rx="12" fill={warna.navyTerang} />
    <circle cx="115" cy="104" r="30" fill="#33723F" /><path d="M100 105 L111 116 L132 93" fill="none" stroke={warna.kertas} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {nominal ? <text x="115" y="186" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="44" fill={warna.tinta}>{nominal}</text> : <rect x="44" y="160" width="142" height="22" rx="8" fill={warna.mailerTua} />}
    <rect x="58" y="210" width="114" height="14" rx="7" fill={warna.mailerTua} />
  </svg>
);

// ───────────────────────── Hook: meteran ditarik, keluar terus ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.85) return null;
  const pergi = maju01(t, 2.25, 0.4, cepat);
  const keluar = 0.35 + 0.65 * maju01(t, 0, 2.2, lurus);
  const tarik = Math.sin(t * 6.5);
  const tangan = { x: 356 + 26 * tarik, y: 930 - 26 * tarik };
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 60, y: 760, s: 1.5, r: 2.5 * tarik }} raut={t > 1.2 ? "kaget" : "biasa"} lirik={0.9} lirikY={0.8} />
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: 530, y: 1072 }} w={420} h={230}><TumpukKain /></Benda>
      <Bidang z={4}><Pita d={alur(kusut({ x: 760, y: 1090 }, tangan, 1 + 2 * keluar, 70 + 110 * keluar, t * 2.4))} tebal={38} /></Bidang>
      <div style={{ position: "absolute", zIndex: 5, left: tangan.x - 42, top: tangan.y - 42, width: 84, height: 84, borderRadius: 38, backgroundColor: bahan.kulit, border: `4px solid ${bahan.kulitGelap}`, boxSizing: "border-box" }} />
    </div>
  );
};

// ───────────────────────── Awal dan masalah: karung datang, bukti dicari, meteran melilit ─────────────────────────

const KETEMU = 9.75;
const GALERI: readonly (WarnaKain | "bukti" | "foto")[] = Array.from({ length: 60 }, (_, i) => (i === 31 ? "bukti" : (["dusty", "foto", "olive", "krem", "foto", "navy", "sage", "mocca"] as const)[Math.floor(random(`g${i}`) * 8)]));

const HpGaleri: React.FC<{ t: number }> = ({ t }) => {
  const gulir = 2060 * maju01(t, 7.9, KETEMU - 7.95, halus) + 1040 * maju01(t, 11.25, 1.9, halus);
  return (
    <LayarHP jam="16.45" latarLayar={warna.kertas}>
      <div style={{ position: "relative", zIndex: 2 }}><KepalaToko judul="Galeri" /></div>
      <div style={{ position: "absolute", top: 168, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, padding: 8, transform: `translateY(${-gulir}px)` }}>
          {GALERI.map((g, i) => (
            <div key={i} style={{ height: 212, borderRadius: 8, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: g === "foto" ? warna.mailerTua : g === "bukti" ? warna.navyLembut : warna.mailer, boxShadow: g === "bukti" && t > KETEMU - 0.1 ? `inset 0 0 0 9px ${warna.stabilo}` : undefined }}>
              {g === "bukti" ? <Bukti nominal="3 juta" w={170} /> : g === "foto" ? <svg width="120" height="90" viewBox="0 0 120 90" aria-hidden><circle cx="88" cy="22" r="14" fill={warna.kertas} /><path d="M4 86 L42 30 L70 66 L86 48 L116 86 Z" fill={warna.kertas} /></svg> : i % 2 ? <Gamis w={150} warnaKain={g} /> : <Hijab warnaKain={g} />}
            </div>
          ))}
        </div>
      </div>
    </LayarHP>
  );
};

const S_CARI = { x: 70, s: 1.45 } as const;
const Cari: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.3 || t > 14.9) return null;
  const m = maju01(t, 2.42, 0.42);
  const pergi = maju01(t, 14.2, 0.38, cepat);
  const jatuh = 430 * (1 - maju01(t, 2.75, 0.32, cepat));
  const keluarKarung = maju01(t, 7.25, 0.35, cepat);
  const hp = maju01(t, 7.35, 0.42);
  const naik = maju01(t, 7.7, 5.9, lurus);
  const slip = taruh(t, KETEMU + 0.1, 0.35) * (1 - maju01(t, 11.15, 0.25, cepat));
  const cx = S_CARI.x + 130 * S_CARI.s;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <Lilitan cx={cx} bawah={1296} s={1.12} sampai={naik} sisi="belakang" z={0} />
      <SariPanggung t={t} p={{ x: S_CARI.x, y: 770, s: S_CARI.s }} raut={t < 4.9 ? "senang" : t < 9.7 ? "biasa" : t < 11.2 ? "senang" : t < 12.3 ? "lelah" : "kaget"} lirik={t > 7.5 || t < 4.7 ? 0.9 : 0.5} lirikY={t > 4.8 && t < 7.2 ? -1.6 : 0.3} miring={t > 12.3 ? 5 * Math.sin(t * 7) : 0} />
      <Lilitan cx={cx} bawah={1296} s={1.12} sampai={naik} sisi="depan" z={2} />
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><MejaRendah y={1300} /></div>
      {keluarKarung < 1 ? <Benda z={4} p={{ x: 550 + 700 * keluarKarung, y: 922 - jatuh }} w={400} h={380}><Karung /></Benda> : null}
      {t > 4.7 && t < 7.7 ? <Benda z={6} p={{ x: 90 + 1100 * (1 - maju01(t, 4.8, 0.36)) - 1200 * maju01(t, 7.2, 0.35, cepat), y: 510 }} w={860} h={190}><ChatBesar nama="Konveksi" pesan="Kak, sisanya dilunasi ya" w={840} ukuran={62} /></Benda> : null}
      {hp > 0 ? <Benda z={5} p={{ x: 530, y: 520 + 1300 * (1 - hp), s: 0.65, r: 3 * (1 - hp) }} w={660} h={1360} asal="0 0"><HpGaleri t={t} /></Benda> : null}
      {slip > 0 ? (
        <Benda z={8} p={{ x: 420, y: 800, s: slip, r: -4 }} w={540} h={200}>
          <div style={{ width: 540, height: 190, boxSizing: "border-box", borderRadius: 14, padding: "0 30px", display: "flex", alignItems: "center", gap: 26, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.95)", color: warna.tinta, whiteSpace: "nowrap" }}>
            <Centang s={92} />
            <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>DP 1 ketemu</div><div style={{ ...gayaJudul, fontSize: 54, color: warna.navy }}>{rp(DP[0][1])}</div></div>
          </div>
        </Benda>
      ) : null}
      {(["DP 2?", "Rekening toko?", "Rekening pribadi?"] as const).map((s, i) => {
        const d = [11.65, 12.75, 13.2][i];
        return t > d ? <Benda key={s} z={9} p={{ x: [560, 520, 470][i], y: 640 + i * 150, s: taruh(t, d, 0.3), r: [-5, 4, -3][i] + 1.5 * Math.sin(t * 6 + i) }} w={[360, 440, 490][i]} h={116}><Plakat w={[360, 440, 490][i]} h={116} ukuran={i ? 52 : 74} sorot={i === 0}>{s}</Plakat></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: tiap bayar dicatat di produknya ─────────────────────────

const S_HP = 0.93;
const HP = { x: 346, y: 510 } as const;
const CATAT = [18.05, 19.1] as const;
const S_LILIT = { x: 60, y: 940, s: 1.05 } as const;
const barisY = (i: number) => 18 + 168 + 24 + 150 + 26 + 58 + 14 + i * 236;

const HpBiaya: React.FC<{ t: number }> = ({ t }) => {
  const klip = [taruh(t, 21.15, 0.35), taruh(t, 21.35, 0.35)];
  const tgl = [maju01(t, 20.65, 0.3), maju01(t, 20.8, 0.3)];
  return (
    <LayarHP jam="17.10" latarLayar={warna.mailer}>
      <KepalaToko judul="Produksi" />
      <div style={{ padding: "24px 24px 0", color: warna.tinta }}>
        <div style={{ height: 150, borderRadius: 16, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", backgroundColor: warna.kertas, transform: `scale(${1 + 0.05 * Math.sin(maju01(t, 17.1, 0.5) * Math.PI)})` }}>
          <div style={{ width: 110, height: 118, borderRadius: 12, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={94} warnaKain={WG} /></div>
          <div style={{ whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>Gamis Raya</div><div style={{ ...gayaBadan, fontSize: 40, color: tintaPudar(0.75) }}>{PCS} pcs</div></div>
        </div>
        <div style={{ ...gayaJudul, fontSize: 48, lineHeight: "58px", margin: "26px 0 14px" }}>Biaya Produksi</div>
        {DP.map(([nama, n, tanggal], i) => {
          const p = taruh(t, CATAT[i] + 0.1, 0.32);
          return (
            <div key={nama} style={{ position: "relative", height: 218, marginBottom: 18 }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", inset: 0, borderRadius: 16, border: `5px dashed ${warna.navyTerang}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: warna.navy, opacity: p > 0 ? 0 : 1 }}>+ Tambah {nama}</div>
              {p > 0 ? (
                <div style={{ position: "absolute", inset: 0, borderRadius: 16, backgroundColor: warna.kertas, padding: "20px 26px", boxSizing: "border-box", transform: `scale(${p})`, whiteSpace: "nowrap" }}>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>{nama}</div>
                  <div style={{ ...gayaJudul, fontSize: 54, lineHeight: 1.25, color: warna.navy }}>{rp(n)}</div>
                  <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, opacity: tgl[i], transform: `translateX(${(1 - tgl[i]) * -40}px)` }}>{tanggal}</div>
                  {klip[i] > 0 ? (
                    <div style={{ position: "absolute", right: 20, top: 26, transform: `translateY(${(1 - klip[i]) * -60}px) rotate(5deg) scale(${klip[i]})` }}>
                      <Bukti w={126} />
                      <svg width="40" height="84" viewBox="0 0 40 84" style={{ position: "absolute", left: 14, top: -28 }} aria-hidden><path d="M10 26 L10 62 Q10 76 20 76 Q30 76 30 62 L30 18 Q30 6 20 6 Q14 6 14 16 L14 58" fill="none" stroke={bahan.logamGelap} strokeWidth="6" strokeLinecap="round" /></svg>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </LayarHP>
  );
};

/** Pita dari lilitan ke garis lurus. `k` 0..1. */
const LURUS = 22.35;
const PITA = { x: 60, y: 966, w: 900, h: 112 } as const;
const cxLilit = S_LILIT.x + 130 * S_LILIT.s;
const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.2 || t > 23) return null;
  const m = maju01(t, 14.4, 0.42);
  const hpPergi = maju01(t, 21.95, 0.4, cepat);
  const turun = maju01(t, LURUS + 0.05, 0.4, cepat);
  const lepas = t >= LURUS;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1200 * turun}px)` }}>
        {!lepas ? <Lilitan cx={cxLilit} bawah={1296} s={0.86} sampai={1} sisi="belakang" /> : null}
        <SariPanggung t={t} p={{ x: S_LILIT.x, y: S_LILIT.y, s: S_LILIT.s, r: lepas ? 40 * turun : 0 }} raut={t > 21.9 ? "kaget" : t > 18.1 ? "senang" : "biasa"} lirik={1} lirikY={t > 18 ? 0.2 : -0.6} />
        {!lepas ? <Lilitan cx={cxLilit} bawah={1296} s={0.86} sampai={1} sisi="depan" /> : null}
        <MejaRendah y={1300} />
      </div>
      <Benda z={6} p={{ x: HP.x + 900 * hpPergi, y: HP.y, s: S_HP, r: 8 * hpPergi }} w={660} h={1360} asal="0 0"><HpBiaya t={t} /></Benda>
      {CATAT.map((d, i) => <Benda key={d} z={9} p={{ x: HP.x + 330 * S_HP, y: HP.y + (barisY(i) + 109) * S_HP }} w={1} h={1}><TitikKlik t={t} klik={d} /></Benda>)}
    </div>
  );
};

// ───────────────────────── Kejutan: meterannya lurus, panjangnya = total biaya ─────────────────────────

const JADI = LURUS + 0.42;
const ISI = [24.05, 24.7] as const;
const MENDARAT = 29.85;
const LUNASI = 30.3;
const CAP = 32.2;
const GULUNG = 32.95;
const px = (n: number) => (n / TOTAL) * PITA.w;

const Meteran: React.FC<{ t: number }> = ({ t }) => {
  if (t < LURUS || t > 34) return null;
  const k = maju01(t, LURUS, JADI - LURUS, cepat);
  const tengah = PITA.y + PITA.h / 2;
  const pergi = maju01(t, 33.35, 0.38, cepat);
  if (t < JADI) {
    const p = Array.from({ length: 241 }, (_, i) => {
      const u = i / 240;
      const a = lilit(u, cxLilit, 1296, 0.86);
      return { x: a.x + (PITA.x + 22 + (PITA.w - 44) * u - a.x) * k, y: a.y + (tengah - a.y) * k - Math.sin(k * Math.PI) * 120 * Math.sin(u * Math.PI) };
    });
    return <Bidang z={8}><Pita d={alur(p)} tebal={34 + 14 * k} /></Bidang>;
  }
  const tebal = taruh(t, JADI, 0.3);
  const getar = Math.sin((t - JADI) * 40) * 16 * Math.exp(-6 * (t - JADI));
  const isi = [maju01(t, ISI[0], 0.42, halus), maju01(t, ISI[1], 0.42, halus), maju01(t, LUNASI, 0.6, halus)];
  const bagian = [[0, DP[0][1], "DP 1", warna.navy, warna.kertas], [DP[0][1], DP[1][1], "DP 2", warna.navyTerang, warna.kertas], [DIBAYAR, KURANG, "Pelunasan", "#33723F", warna.kertas]] as const;
  const gulung = maju01(t, GULUNG, 0.45, halus);
  const sisaW = PITA.w * (1 - gulung);
  const kosong = t > 25.75 && t < LUNASI ? 0.45 + 0.55 * Math.abs(Math.sin((t - 25.75) * 4)) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 8, transform: `translateX(${-1300 * pergi}px)` }}>
      <div style={{ position: "absolute", left: PITA.x, top: PITA.y + getar, width: sisaW, height: PITA.h, overflow: "hidden", borderRadius: 8, backgroundColor: warna.stabilo, border: `5px solid #6E5E00`, boxSizing: "border-box", transform: `scaleY(${0.43 + 0.57 * tebal})`, boxShadow: "0 24px 36px -16px rgba(8,6,40,0.9)" }}>
        <div style={{ position: "absolute", left: -5, top: -5, width: PITA.w, height: PITA.h }}>
          {bagian.map(([dari, n, nama, latar, teks], i) => (
            <div key={nama} style={{ position: "absolute", left: px(dari), top: 0, height: PITA.h, width: px(n) * isi[i], overflow: "hidden", backgroundColor: latar }}>
              <div style={{ ...gayaJudul, width: px(n), height: PITA.h - 26, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", fontSize: i === 2 ? 54 : 60, color: teks }}>{nama}</div>
            </div>
          ))}
          {Array.from({ length: 45 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 20 - (i % 5 ? 1.5 : 2.5), bottom: 0, width: i % 5 ? 3 : 5, height: i % 5 ? 16 : 28, backgroundColor: i * 20 < px(bagian[0][1]) * isi[0] || (i * 20 >= px(bagian[1][0]) && i * 20 < px(bagian[1][0]) + px(bagian[1][1]) * isi[1]) || (i * 20 >= px(bagian[2][0]) && i * 20 < px(bagian[2][0]) + px(bagian[2][1]) * isi[2]) ? warna.kertas : warna.tinta }} />)}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((j) => {
            const b = bagian.findIndex(([dari, n]) => j * 1e6 >= dari && j * 1e6 <= dari + n);
            const o = 1 - Math.min(1, isi[Math.max(0, b)] * 3);
            return o > 0 ? <div key={j} style={{ ...gayaSemiPadat, fontWeight: 800, position: "absolute", left: j * 100 - 40, width: 80, top: 14, textAlign: "center", fontSize: 44, color: warna.tinta, opacity: o }}>{j}</div> : null;
          })}
          <div style={{ position: "absolute", left: px(DIBAYAR) + 4, top: 5, width: px(KURANG) - 9, height: PITA.h - 10, boxSizing: "border-box", borderRadius: 6, border: `8px dashed ${warna.navy}`, opacity: kosong }} />
        </div>
      </div>
      {gulung > 0 ? <Benda p={{ x: PITA.x + sisaW - 70, y: PITA.y - 20 }} w={150} h={150}><Gulungan d={150} putar={-900 * gulung} /></Benda> : null}
      {/* nilai tiap bagian di bawah pitanya */}
      {([["Rp3.000.000", 0, 300, ISI[0] + 0.25], ["Rp2.500.000", 300, 250, ISI[1] + 0.25], ["Kurang", 550, 350, 25.85]] as const).map(([s, x, w, d]) => <div key={s} style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: PITA.x + x, width: w, top: PITA.y + PITA.h + 16, textAlign: "center", fontSize: s === "Kurang" ? 52 : 40, whiteSpace: "nowrap", color: warna.kertas, transform: `scale(${taruh(t, d, 0.3)})`, opacity: (1 - maju01(t, GULUNG - 0.1, 0.2)) * (s === "Kurang" ? 1 - maju01(t, LUNASI, 0.2) : 1) }}>{s}</div>)}
    </div>
  );
};

const Hitungan: React.FC<{ t: number }> = ({ t }) => {
  if (t < LURUS || t > 34) return null;
  const pergi = maju01(t, 33.35, 0.38, cepat);
  const sari = maju01(t, 22.95, 0.4);
  const total = taruh(t, 22.65, 0.32);
  const dibayar = DP[0][1] * maju01(t, ISI[0], 0.42, halus) + DP[1][1] * maju01(t, ISI[1], 0.42, halus) + KURANG * maju01(t, LUNASI, 0.6, halus);
  const sudah = taruh(t, 23.75, 0.3);
  const kurang = taruh(t, 25.7, 0.3);
  const lunas = maju01(t, 31.75, 0.35, cepat);
  const cap = maju01(t, CAP - 0.16, 0.18, cepat);
  const struk = lintasan(t, [[28.95, { x: 1150, y: 1180, r: 14 }], [29.35, { x: 560, y: 1190, r: -4 }], [29.55, { x: 560, y: 1190, r: -4 }], [MENDARAT, { x: PITA.x + px(DIBAYAR) + px(KURANG) / 2 - 215, y: PITA.y - 30, s: 0.72, r: 0 }, 40]]);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 7, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 350, y: 1160 + 700 * (1 - sari), s: 1.2 }} raut={t < 23.9 ? "kaget" : t > 25.8 && t < LUNASI ? "biasa" : "senang"} lirik={t > 24 && t < LUNASI ? (t < 24.7 ? -1 : t < 25.7 ? -0.2 : 1) : 0} lirikY={-1.6} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${700 * (1 - sari)}px)` }}><MejaRendah y={1470} /></div>
      <Benda z={2} p={{ x: 60, y: 504, s: total }} w={900} h={150}><div style={{ width: 900, height: 150, boxSizing: "border-box", borderRadius: 16, padding: "0 36px", display: "flex", alignItems: "center", justifyContent: "space-between", whiteSpace: "nowrap", backgroundColor: warna.kertas, boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)", color: warna.tinta }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>Total Produksi</span><span style={{ ...gayaJudul, fontSize: 72, color: warna.navy }}>{rp(TOTAL * maju01(t, 22.75, 0.5, halus))}</span></div></Benda>
      {lunas < 1 ? (
        <>
          <Benda z={2} p={{ x: 60, y: 680, s: sudah * (1 - lunas) }} w={438} h={220}><KartuAngka judul="Sudah Dibayarkan" angka={rp(dibayar)} w={438} h={220} ukuran={60} ukuranJudul={44} /></Benda>
          <Benda z={2} p={{ x: 522, y: 680, s: kurang * (1 - lunas) }} w={438} h={220}><KartuAngka judul="Kekurangan" angka={rp(TOTAL - dibayar)} w={438} h={220} ukuran={60} ukuranJudul={44} sorot={t < LUNASI + 0.6} /></Benda>
        </>
      ) : null}
      {t > 31.95 ? <Benda z={3} p={{ x: 60, y: 684, s: taruh(t, 31.95, 0.25) }} w={900} h={220}><div style={{ width: 900, height: 220, borderRadius: 16, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)" }}><Cap p={cap} ukuran={82} miring={-4}>Lunas ke Vendor</Cap></div></Benda> : null}
      {t > 28.9 && t < LUNASI + 0.1 ? <Benda z={12} p={{ ...struk, o: 1 - maju01(t, LUNASI - 0.1, 0.2) }} w={430} h={170}><div style={{ width: 430, height: 160, boxSizing: "border-box", borderRadius: 12, padding: "20px 28px", backgroundColor: warna.kertas, borderLeft: `12px solid #33723F`, color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.9)" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>Transfer berhasil</div><div style={{ ...gayaJudul, fontSize: 53, color: warna.navy }}>{rp(KURANG)}</div></div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: meteran tergulung, gamis digantung ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 33.3) return null;
  const m = maju01(t, 33.45, 0.45);
  const gantung = lintasan(t, [[34.35, { x: 300, y: 930, r: 12 }], [34.85, { x: 720, y: 676, r: 0 }, 60]]);
  const ayun = (pada: number) => (t > pada ? 8 * Math.exp(-2.5 * (t - pada)) * Math.sin(9 * (t - pada)) : 0);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <Bidang><path d="M480 700 L1000 700 M520 700 L520 1300 M940 700 L940 1300" stroke={bahan.logam} strokeWidth="16" strokeLinecap="round" /></Bidang>
      <SariPanggung t={t} p={{ x: 70, y: 790, s: 1.4 }} raut="senang" lirik={0.9} lirikY={t < 35 ? -0.8 : 0} />
      {[0, 1].map((i) => <Benda key={i} z={1} p={{ x: 500 + i * 110, y: 676, r: ayun(33.85 + i * 0.1) }} w={270} h={306} asal="50% 8%"><Gamis w={270} warnaKain={WG} /></Benda>)}
      <Benda z={2} p={{ ...gantung, r: (gantung.r ?? 0) + ayun(34.85) }} w={270} h={306} asal="50% 8%"><Gamis w={270} warnaKain={WG} /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><MejaRendah y={1300} /></div>
      <Benda z={4} p={{ x: 560, y: 1128 }} w={176} h={176}><Gulungan d={176} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 35.9, 1.6, halus);
  const getar = sentakan(t, 3.05, 16) + sentakan(t, 5.15, 7) + sentakan(t, 11.7, 8) + sentakan(t, JADI, 30) + sentakan(t, MENDARAT, 12) + sentakan(t, CAP, 26);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Cari t={t} />
      <Hitungan t={t} />
      <Caranya t={t} />
      <Meteran t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 5 }, (_, i) => ["kertas", 0.05 + i * 0.44, 0.34, 1.1 + (i % 2) * 0.12] as EfekSuara), ["sedot", 2.3, 0.18], ["jatuh", 3.03, 0.5], ["bip", 4.9, 0.44], ["sedot", 7.25, 0.18],
  ...Array.from({ length: 8 }, (_, i) => ["ketuk", 8.0 + i * 0.2, 0.18, 1.3 + (i % 3) * 0.06] as EfekSuara), ["bip", KETEMU + 0.15, 0.46, 1.25], ...Array.from({ length: 6 }, (_, i) => ["ketuk", 11.3 + i * 0.22, 0.18, 1.3 + (i % 3) * 0.06] as EfekSuara), ["salah", 11.68, 0.3], ["bip", 12.77, 0.26, 0.8], ["bip", 13.22, 0.26, 0.74], ["sedot", 14.2, 0.18],
  ["ketuk", 17.15, 0.26], ...CATAT.flatMap((d) => [["saklar", d, 0.46], ["kertas", d + 0.16, 0.3, 1.1]] as EfekSuara[]), ["ketuk", 20.68, 0.26, 1.2], ["ketuk", 20.83, 0.26, 1.3], ["saklar", 21.2, 0.34, 1.3], ["saklar", 21.4, 0.34, 1.4],
  ["sedot", LURUS, 0.62, 0.75], ["cap", JADI, 0.6, 1.1], ["sedot", ISI[0], 0.3, 1.1], ["ketuk", ISI[0] + 0.4, 0.34], ["sedot", ISI[1], 0.3, 1.2], ["ketuk", ISI[1] + 0.4, 0.34, 1.1], ["bip", 25.75, 0.4, 0.9],
  ["sedot", 29.0, 0.22], ["jatuh", MENDARAT, 0.4, 1.2], ["sedot", LUNASI, 0.36, 1.2], ["bip", LUNASI + 0.6, 0.42, 1.2], ["cap", CAP, 0.62], ["sedot", GULUNG, 0.4, 1.3],
  ["ketuk", 34.85, 0.34], ["ketuk", 36.0, 0.24],
];

export const DpKeKonveksiBerapa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["DP ke konveksi", "sudah berapa?"]} stabilo="berapa?" ukuran={108} />
      <Judul t={t} dari={2.6} sampai={4.65} baris={["Gamis Raya", "sudah jadi"]} ukuran={106} />
      <Judul t={t} dari={4.75} sampai={7.3} baris={["Minta dilunasi"]} ukuran={106} />
      <Judul t={t} dari={7.5} sampai={11.15} baris={["Cari buktinya", "di galeri"]} ukuran={106} />
      <Judul t={t} dari={11.3} sampai={14.2} baris={["DP kedua, dari", "rekening mana?"]} ukuran={106} />
      <Judul t={t} dari={14.5} sampai={17.9} baris={["Di Kelolify, dicatat", "di produknya"]} ukuran={98} />
      <Judul t={t} dari={18.05} sampai={22.2} baris={["Ada tanggal", "dan buktinya"]} ukuran={106} />
      <Judul t={t} dari={22.6} sampai={25.55} baris={["Totalnya 9 juta"]} ukuran={106} />
      <Judul t={t} dari={25.7} sampai={28.5} baris={["Kurang 3,5 juta"]} ukuran={106} />
      <Judul t={t} dari={28.7} sampai={31.15} baris={["Transfer, lalu catat"]} ukuran={94} />
      <Judul t={t} dari={31.25} sampai={33.35} baris={["Jadi lunas"]} ukuran={106} />
      <Judul t={t} dari={33.5} sampai={A.akhir + 1} baris={["Sisa bayar ke", "konveksi berapa?"]} ukuran={102} />
      <BarisAjakan t={t} pada={35.95} />
      <Audio src={staticFile("suara/konten/R36-dp-ke-konveksi-sudah-berapa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
