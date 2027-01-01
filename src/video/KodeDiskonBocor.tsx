/**
 * R60 · Kode diskon bocor ke grup? — naskah: `naskah/R60-kode-diskon-bocor-ke-grup.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kupon beranak dan beterbangan, Sari mengejar dengan jaring
 * kupu-kupu, lalu semuanya terisap jadi satu buku karcis isi sepuluh.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { bahan, Benda, CangkirTeh, lintasan, maju01, Orang, type Pose, taruh, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, cepat, type EfekSuara, halus, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";
import { Adegan, Isian, RakitReels } from "./reels/panggung";

const AKHIR = 36.6;
export const DURASI_KODE_BOCOR = durasiDenganOutro(detik(AKHIR));
const ORANG: [WarnaKain, WarnaKain][] = [["olive", "krem"], ["mocca", "sage"], ["maroon", "sage"], ["navy", "dusty"], ["sage", "mocca"]];

/** Kupon diskon 430 × 190 dengan takik di kiri-kanan. */
const Kupon: React.FC<{ w?: number; teks?: string; polos?: boolean }> = ({ w = 430, teks = "HEMAT10", polos }) => (
  <svg width={w} height={w * (190 / 430)} viewBox="0 0 430 190" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M12 10 H418 V70 A25 25 0 0 0 418 120 V180 H12 V120 A25 25 0 0 0 12 70 Z" fill="rgba(8,6,40,0.45)" transform="translate(6 12)" />
    <path d="M12 0 H418 V65 A25 25 0 0 0 418 115 V180 H12 V115 A25 25 0 0 0 12 65 Z" fill={warna.stabilo} />
    <path d="M106 14 V166" stroke={warna.navy} strokeWidth="5" strokeDasharray="12 10" />
    <text x="71" y="108" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="46" fill={warna.navy}>%</text>
    {polos ? null : <text x="246" y="110" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="53" fill={warna.tinta}>{teks}</text>}
  </svg>
);

/** Letak 8 kupon: pada tingkat ke-k, kupon yang masih satu kelompok bertumpuk di tengah kelompoknya. */
const AKHIR_KUPON = Array.from({ length: 8 }, (_, i) => [[60, 530][i % 2], 560 + Math.floor(i / 2) * 218] as const);
const kelompok = (i: number, k: number) => {
  const urut = [0, 2, 4, 6, 1, 3, 5, 7];
  const besar = 8 >> k;
  const mulai = Math.floor(urut.indexOf(i) / besar) * besar;
  const isi = urut.slice(mulai, mulai + besar).map((n) => AKHIR_KUPON[n]);
  return [isi.reduce((a, b) => a + b[0], 0) / besar, isi.reduce((a, b) => a + b[1], 0) / besar];
};
const BELAH = [0.5, 0.95, 1.35];
const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={1.95}>
    {AKHIR_KUPON.map((_, i) => {
      let [x, y] = kelompok(i, 0);
      BELAH.forEach((d, k) => { const u = taruh(t, d, 0.3); const [a, b] = kelompok(i, k + 1); x += (a - x) * u; y += (b - y) * u; });
      const s = 1.9 - 0.9 * maju01(t, BELAH[0], 0.3);
      return <Benda key={i} z={8 - i} p={{ x, y, s: s + 0.03 * Math.sin(t * 9 + i), r: 2.5 * Math.sin(t * 8 + i * 2) }} w={430} h={190}><Kupon /></Benda>;
    })}
  </Adegan>
);

const Pesawat: React.FC = () => <svg width="230" height="150" viewBox="0 0 230 150" style={{ display: "block", overflow: "visible" }} aria-hidden><path d="M0 46 L230 20 L92 92 Z" fill={warna.stabilo} /><path d="M92 92 L230 20 L84 140 Z" fill="#C9B000" /><path d="M0 46 L230 20 L60 76 Z" fill="#FFF07A" /></svg>;
const TITIK: [number, number, number][] = [[5.55, 360, 1010], [5.95, 300, 700], [6.3, 560, 560], [6.75, 745, 1010]];
const Kirim: React.FC<{ t: number }> = ({ t }) => {
  const lipat = maju01(t, 5.15, 0.4, halus);
  const di = (x: number): Pose => { const p = lintasan(x, TITIK.map(([d, a, b]) => [d, { x: a, y: b }])); return p; };
  const kini = di(t);
  const nanti = di(t + 0.03);
  const terbang = t > 5.55 && t < 6.75;
  const sudut = terbang ? (Math.atan2(nanti.y - kini.y, nanti.x - kini.x) * 180) / Math.PI + 12 : 0;
  return (
    <Adegan t={t} dari={2.0} sampai={7.05}>
      <SariPanggung t={t} p={{ x: 60, y: 740, s: 1.55 }} raut="senang" lirik={t < 5.4 ? 0.3 : 0.8} lirikY={t < 5.4 ? 0.8 : -0.2} />
      <Benda p={{ x: 1100 - 400 * maju01(t, 4.9, 0.4), y: 830, s: 1.35 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={260} /></Benda>
      <MejaRendah y={1290} />
      <Benda z={4} p={{ x: 1080 - 290 * maju01(t, 4.95, 0.4), y: 1010 + sentakan(t, 6.78, 8), r: -6 }} w={170} h={300}><div style={{ width: 170, height: 300, borderRadius: 26, border: `10px solid ${warna.tinta}`, boxSizing: "border-box", backgroundColor: warna.navyLembut, overflow: "hidden" }}>{t > 6.72 ? <div style={{ margin: "60px 6px", transform: `scale(${taruh(t, 6.72, 0.25)})` }}><Kupon w={138} polos /></div> : null}</div></Benda>
      {lipat < 1 ? <Benda z={6} p={{ x: 300, y: 1060 - 40 * lipat, s: taruh(t, 2.5, 0.35) * (1.25 - 0.8 * lipat), r: -3 - 20 * lipat }} w={430} h={190}><div style={{ transform: `scaleY(${1 - 0.7 * lipat})` }}><Kupon /></div></Benda> : null}
      {lipat > 0.5 && t < 6.75 ? <Benda z={7} p={{ ...kini, s: 1.2 - 0.6 * maju01(t, 6.3, 0.45), r: sudut }} w={230} h={150}><Pesawat /></Benda> : null}
      {terbang ? Array.from({ length: 9 }, (_, i) => { const p = di(t - 0.05 - i * 0.045); return t - 0.05 - i * 0.045 > 5.55 ? <div key={i} style={{ position: "absolute", left: p.x + 100, top: p.y + 70, width: 14, height: 14, borderRadius: 7, backgroundColor: warna.kertas, opacity: 0.8 - i * 0.08 }} /> : null; }) : null}
      {t > 3.7 && t < 5.5 ? <Benda z={8} p={{ x: 180, y: 590, s: taruh(t, 3.85, 0.35) * (1 - maju01(t, 5.15, 0.2)) }} w={660} h={124}><Plakat w={660} h={124} ukuran={60}>10 pesanan pertama</Plakat></Benda> : null}
    </Adegan>
  );
};

/** Jaring kupu-kupu 300 × 560: cincin di atas, gagang ke bawah; kantongnya menjulur ke kiri. */
const Jaring: React.FC<{ kibar?: number }> = ({ kibar = 0 }) => (
  <svg width="300" height="560" viewBox="0 0 300 560" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M168 214 L196 556" stroke="#A77C48" strokeWidth="22" strokeLinecap="round" /><path d="M164 214 L192 556" stroke="#CDA46B" strokeWidth="12" strokeLinecap="round" />
    <path d={`M44 110 Q${-60 + kibar} 230 ${-90 + kibar * 1.6} 330 Q40 300 262 130 Z`} fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.75)" strokeWidth="4" />
    {[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M${44 + 218 * u} ${110 + 20 * u} Q${-10 + 110 * u} 230 ${-88 + kibar * 1.6} 326`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />)}
    {[0.35, 0.65].map((u) => <path key={u} d={`M${44 - 90 * u + kibar * u} ${110 + 150 * u} Q${110 - 70 * u} ${240 + 50 * u} ${262 - 190 * u} ${130 + 130 * u}`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />)}
    <ellipse cx="153" cy="112" rx="112" ry="100" fill="rgba(255,255,255,0.10)" stroke={warna.mailerTua} strokeWidth="13" />
  </svg>
);

const TERBANG = Array.from({ length: 20 }, (_, i) => ({ x: 440 + 420 * Math.sin(i * 2.4), y: 850 + 300 * Math.cos(i * 1.7 + 0.6), f: 1.5 + (i % 5) * 0.25, lahir: i < 4 ? 7.0 : 7.5 + (i - 4) * 0.22 }));
const letakKupon = (t: number, i: number): Pose => { const k = TERBANG[i]; return { x: Math.min(830, Math.max(20, k.x + 70 * Math.sin(t * k.f + i))), y: k.y + 46 * Math.sin(t * k.f * 1.6 + i * 2), r: 16 * Math.sin(t * k.f * 1.3 + i) }; };
const ISAP = 13.5;
const Kejar: React.FC<{ t: number }> = ({ t }) => {
  const kejar = t < ISAP;
  const g = Math.sin(t * 3.1);
  const tiga = maju01(t, 11.7, 0.35) * (1 - maju01(t, 13.15, 0.2));
  const n = Math.round(11 + 12 * maju01(t, 8.8, 2.3, lurus));
  const buku = taruh(t, 14.15, 0.55);
  const sx = kejar ? (400 + 220 * g) * (1 - tiga) + (590 + 60 * g) * tiga : 400 + 220 * Math.sin(ISAP * 3.1) + (690 - 400 - 220 * Math.sin(ISAP * 3.1)) * maju01(t, ISAP, 0.6, halus);
  const sy = (kejar ? 1060 - 46 * Math.abs(Math.sin(t * 8)) : 1040);
  const ayun = kejar ? 28 * Math.sin(t * 6.2) : 20;
  const isi = (d: number) => `scale(${taruh(t, d, 0.35)})`;
  return (
    <Adegan t={t} dari={7.1} sampai={20.25}>
      {TERBANG.map((k, i) => {
        if (t < k.lahir) return null;
        const d = ISAP + i * 0.04;
        const a = letakKupon(Math.min(t, d), i);
        const u = maju01(t, d, 0.6, cepat);
        if (u >= 1) return null;
        const putar = u * 4;
        const r0 = Math.hypot(a.x - 260, a.y - 850) * (1 - u);
        const th = Math.atan2(a.y - 850, a.x - 260) + putar;
        const pose = u > 0 ? { x: 260 + r0 * Math.cos(th), y: 850 + r0 * Math.sin(th), r: (a.r ?? 0) + 300 * u, s: 1 - 0.7 * u } : a;
        const lahir = i < 4 ? 1 : taruh(t, k.lahir, 0.3);
        return <Benda key={i} p={{ ...pose, s: (pose.s ?? 1) * lahir }} w={220} h={97}><div style={{ transform: `scaleX(${u > 0 ? 1 : 0.72 + 0.28 * Math.sin(t * 15 + i * 1.3)})` }}><Kupon w={220} /></div></Benda>;
      })}
      <SariPanggung t={t} p={{ x: sx, y: sy, s: 1.25 }} raut={kejar ? "lelah" : t < 14.6 ? "kaget" : "senang"} lirik={kejar ? g : -0.8} lirikY={-0.7} miring={kejar ? 6 * g : 0} />
      {t < ISAP + 0.9 ? (
        <>
          <Benda z={6} p={{ x: sx + 150 + (kejar ? 0 : 300 * maju01(t, ISAP, 0.7, cepat)), y: sy - 300 + (kejar ? 0 : 900 * maju01(t, ISAP, 0.9, cepat)), r: ayun }} w={300} h={560} asal="64% 100%"><Jaring kibar={22 * Math.sin(t * 9)} /></Benda>
          <LenganJangkau z={7} kepal dari={[sx + 250, sy + 330]} ke={[sx + 335, sy + 225]} p={kejar ? 1 : 1 - maju01(t, ISAP, 0.25)} tebal={54} lengkung={30} />
        </>
      ) : null}
      <div style={{ position: "relative", zIndex: 7 }}><MejaRendah y={1470} /></div>
      {t > 8.5 && t < ISAP + 0.3 ? <Benda z={9} p={{ x: 260, y: 1370, s: taruh(t, 8.7, 0.35) * (1 + 0.12 * Math.sin(maju01(t, 11.06, 0.4, lurus) * Math.PI)) * (1 - maju01(t, ISAP, 0.2)) }} w={500} h={120}><Plakat w={500} h={120} ukuran={62} merah={t > 11}>Dipakai {n} kali</Plakat></Benda> : null}
      {tiga > 0 ? <Benda z={6} p={{ x: 60 - 620 * (1 - tiga), y: 720 }} w={440} h={600}>
        <div style={{ transform: "scale(1.8)", transformOrigin: "0 0" }}><Orang warnaKain="mocca" baju="sage" badan={200} /></div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 20 + i * 24, top: 320 + i * 62, transform: `rotate(${(i - 1) * 9}deg) scale(${taruh(t, 11.95 + i * 0.2, 0.28)})` }}><Kupon w={360} /></div>)}
      </Benda> : null}
      {buku > 0 ? (
        <Benda z={8} p={{ x: 50, y: 530 + sentakan(t, 14.55, 9), s: buku, r: 14 * (1 - buku) }} w={620} h={830} asal="50% 50%">
          <div style={{ position: "absolute", left: 16, top: 18, width: 604, height: 812, borderRadius: 22, backgroundColor: "#C9B000" }} />
          <div style={{ position: "absolute", left: 8, top: 9, width: 604, height: 812, borderRadius: 22, backgroundColor: "#FFF07A" }} />
          <div style={{ position: "absolute", inset: "0 16px 18px 0", borderRadius: 22, backgroundColor: warna.mailer, overflow: "hidden" }}>
            <div style={{ ...gayaJudul, height: 112, display: "flex", alignItems: "center", padding: "0 34px", fontSize: 60, backgroundColor: warna.navyTerang, color: warna.kertas }}>Voucher</div>
            <div style={{ padding: "22px 34px" }}>
              <div style={{ transform: isi(15.65), transformOrigin: "0 50%" }}><Isian label="Cara Pakai Pembeli" aktif={t < 16.7} tinggi={124} isi={<span style={{ fontSize: 56 }}>Pakai Kode</span>} /></div>
              <div style={{ transform: isi(16.1), transformOrigin: "0 50%", margin: "20px 0", display: "flex", justifyContent: "center" }}><Kupon w={300} /></div>
              <div style={{ display: "flex", gap: 22 }}>{([["Total kuota", 10, 17.15, 17.9], ["Batas per pelanggan", 1, 18.4, 19.43]] as const).map(([l, a, d, e], i) => <div key={l} style={{ flex: i ? 1.35 : 1, transform: isi(d), transformOrigin: "50% 50%" }}><div style={{ ...gayaSemiPadat, fontSize: 31, color: tintaPudar(0.75), marginBottom: 8, whiteSpace: "nowrap" }}>{l}</div><div style={{ ...gayaJudul, height: 180, borderRadius: 16, border: `6px solid ${t > d && t < e + 0.7 ? warna.navy : warna.mailerTua}`, boxSizing: "border-box", backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, color: warna.navy }}>{t > e - 0.05 ? <span style={{ transform: `scale(${taruh(t, e - 0.05, 0.25)})` }}>{a}</span> : null}</div></div>)}</div>
            </div>
          </div>
        </Benda>
      ) : null}
    </Adegan>
  );
};

const SOBEK = Array.from({ length: 10 }, (_, i) => 22.55 + i * 0.13);
const Karcis: React.FC<{ no: number; w?: number }> = ({ no, w = 268 }) => (
  <div style={{ width: w, height: 92, boxSizing: "border-box", backgroundColor: warna.stabilo, borderLeft: `5px dashed ${warna.navy}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", ...gayaSemiPadat, fontWeight: 800, color: warna.tinta, fontSize: 38, borderRadius: 6 }}><span>HEMAT10</span><span style={{ color: warna.navy }}>{no}</span></div>
);
const SEBAR: [number, number, number][] = [[470, 560, 20.75], [60, 760, 21.15], [515, 900, 21.5], [150, 1080, 21.85]];
const Habis: React.FC<{ t: number }> = ({ t }) => {
  const n = SOBEK.filter((d) => t > d).length;
  const buku = maju01(t, 22.1, 0.4);
  const kebelas = lintasan(t, [[24.0, { x: 1150, y: 1110 }], [24.45, { x: 740, y: 1110 }, 40]]);
  return (
    <Adegan t={t} dari={20.3} sampai={26.0}>
      {t < 22.5 ? SEBAR.map(([x, y, d], i) => <Benda key={i} z={3} p={{ x, y: y - 20 * maju01(t, d, 1, lurus), s: taruh(t, d, 0.3) * (1 - maju01(t, 22.1, 0.25)), r: [3, -3, 2, -2][i] }} w={430} h={160} asal="10% 100%"><ChatBesar nama={`Grup ${["Gamis", "Khimar", "Reseller", "Bandung"][i]}`} pesan="HEMAT10" w={430} ukuran={60} /></Benda>) : null}
      {buku > 0 ? (
        <Benda z={4} p={{ x: 50, y: 540 + 900 * (1 - buku) }} w={620} h={610}>
          <Kertas style={{ width: 620, height: 610, boxSizing: "border-box", padding: "24px 30px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "268px 268px", gap: "14px 22px" }}>
              {SOBEK.map((d, i) => <div key={i} style={{ height: 92, border: `3px dashed ${warna.mailerTua}`, boxSizing: "border-box", borderRadius: 6 }}>{t < d ? <div style={{ margin: -3 }}><Karcis no={i + 1} /></div> : null}</div>)}
            </div>
          </Kertas>
          {t > 24.66 ? <div style={{ ...gayaJudul, position: "absolute", left: 110, top: 200, fontSize: 130, lineHeight: 1, color: "#A33A2C", border: "14px double #A33A2C", borderRadius: 18, padding: "14px 34px 24px", backgroundColor: "rgba(255,255,255,0.9)", transform: `rotate(-9deg) scale(${1.9 - 0.9 * maju01(t, 24.66, 0.15, cepat)})` }}>Habis</div> : null}
        </Benda>
      ) : null}
      {buku > 0 ? <Benda z={4} p={{ x: 696, y: 600, s: taruh(t, 22.3, 0.35) }} w={262} h={230}><KartuAngka judul="Dipakai" angka={n ? `${n} dari 10` : "0 dari 10"} w={262} h={230} ukuran={47} ukuranJudul={46} sorot={n === 10} /></Benda> : null}
      {ORANG.map(([w, b], i) => <Benda key={i} z={5} p={{ x: 30 + i * 138, y: 1230 + 400 * (1 - maju01(t, 22.3 + i * 0.06, 0.3)) - 50 * Math.sin(maju01(t, SOBEK[i] + 0.35, 0.3, lurus) * Math.PI) - 50 * Math.sin(maju01(t, SOBEK[i + 5] + 0.35, 0.3, lurus) * Math.PI), s: 0.95 }} w={220} h={250} asal="0 0"><Orang warnaKain={w} baju={b} badan={60} /></Benda>)}
      <Benda z={6} p={{ ...kebelas, r: 5 * Math.sin(Math.max(0, t - 24.8) * 16) * Math.exp(-Math.max(0, t - 24.8) * 2), s: 1.2 }} w={220} h={250} asal="0 0"><Orang warnaKain="hitam" baju="mocca" badan={80} kesal={t > 24.75} /></Benda>
      {t > 24.9 ? <Benda z={9} p={{ x: 690, y: 960, s: taruh(t, 24.95, 0.3) }} w={266} h={100} asal="60% 100%"><Plakat w={266} h={100} ukuran={43}>Orang ke-11</Plakat></Benda> : null}
      <div style={{ position: "relative", zIndex: 7 }}><MejaRendah y={1480} /></div>
      {SOBEK.map((d, i) => { const a = { x: 80 + (i % 2) * 290, y: 564 + Math.floor(i / 2) * 106 }; const p = lintasan(t, [[d, a], [d + 0.4, { x: 30 + (i % 5) * 138 - 30, y: 1330, s: 0.45, r: 20 - i * 4 }, 120]]); return t > d && t < d + 0.75 ? <Benda key={i} z={8} p={p} w={268} h={92}><Karcis no={i + 1} /></Benda> : null; })}
    </Adegan>
  );
};

const RIWAYAT: [string, number][] = [["Butik Aisyah", 32_000], ["Rumah Sekar", 18_500], ["Gamis Nia", 27_000]];
const Riwayat: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={26.05} sampai={31.05}>
    <Benda z={3} p={{ x: 50, y: 530 }} w={920} h={650}>
      <Kertas style={{ width: 920, height: 650, boxSizing: "border-box", padding: "34px 40px", borderTop: `20px solid ${warna.navyTerang}` }}>
        <div style={{ ...gayaJudul, fontSize: 64, color: warna.navy, marginBottom: 20 }}>Riwayat Penggunaan</div>
        {RIWAYAT.map(([nama, x], i) => (
          <div key={nama} style={{ height: 152, display: "flex", alignItems: "center", gap: 24, borderTop: `4px solid ${warna.mailerTua}`, ...gayaSemiPadat, fontWeight: 700, fontSize: 52, color: warna.tinta, whiteSpace: "nowrap" }}>
            <div style={{ width: 96, height: 72, flexShrink: 0 }} />
            <span style={{ flex: 1, opacity: maju01(t, 28.0 + i * 0.35, 0.25) }}>{nama}</span>
            <span style={{ ...gayaJudul, fontSize: 56, padding: "4px 16px", borderRadius: 10, color: warna.tinta, backgroundColor: warna.navyLembut, transform: `scale(${taruh(t, 29.65 + i * 0.22, 0.3)})` }}>{rp(x)}</span>
          </div>
        ))}
      </Kertas>
      {RIWAYAT.map(([nama], i) => { const d = 27.55 + i * 0.35; const p = lintasan(t, [[d, { x: 320 + i * 120, y: 900, r: 30 }], [d + 0.42, { x: 42, y: 184 + i * 152, r: -4 + i * 3 }, 120]]); return t > d ? <Benda key={nama} p={p} w={96} h={72}><div style={{ ...gayaJudul, width: 96, height: 72, borderRadius: 6, borderLeft: `5px dashed ${warna.navy}`, boxSizing: "border-box", backgroundColor: warna.stabilo, color: warna.navy, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div></Benda> : null; })}
    </Benda>
    <SariPanggung t={t} p={{ x: 370, y: 1170, s: 1.1 }} raut="senang" lirik={t < 29.6 ? -0.6 : 0.7} lirikY={-0.9} />
    <div style={{ position: "relative", zIndex: 4 }}><MejaRendah y={1480} /></div>
  </Adegan>
);

const Kupu: React.FC<{ t: number }> = ({ t }) => { const s = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.4)); return <svg width="120" height="100" viewBox="0 0 120 100" style={{ display: "block", overflow: "visible" }} aria-hidden>{[1, -1].map((a) => <g key={a} transform={`translate(60 50) scale(${a * s} 1)`}><path d="M2 -4 C20 -52 62 -48 54 -14 C50 2 20 4 2 0 Z" fill={warna.stabilo} /><path d="M2 2 C26 4 46 14 38 34 C28 50 8 30 2 8 Z" fill="#C9B000" /></g>)}<rect x="56" y="26" width="8" height="52" rx="4" fill={warna.kertas} /></svg>; };
const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const k = lintasan(t, [[32.2, { x: 1100, y: 620 }], [33.0, { x: 640, y: 560 }, 60], [33.7, { x: 410, y: 635 }, -60]]);
  return (
    <Adegan t={t} dari={31.1}>
      <div style={{ position: "absolute", left: 325, top: 700, width: 60, height: 60, borderRadius: 30, backgroundColor: bahan.logam }} />
      <Benda p={{ x: 145, y: 690, r: 6 + 2.5 * Math.sin(t * 1.6) }} w={300} h={560} asal="55% 4%"><Jaring kibar={8 * Math.sin(t * 2)} /></Benda>
      <Benda z={3} p={{ ...k, y: k.y + 6 * Math.sin(t * 3), r: 8 * Math.sin(t * 2) }} w={120} h={100}><Kupu t={t < 33.7 ? t * 3 : t} /></Benda>
      <SariPanggung t={t} p={{ x: 500, y: 780, s: 1.6 }} raut="senang" lirik={t < 34 ? -0.9 : 0} lirikY={-0.3} />
      <MejaRendah y={1290} />
      <Benda z={4} p={{ x: 400, y: 1195 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
      <Benda z={4} p={{ x: 620, y: 1330, r: -4, s: taruh(t, 31.7, 0.35) }} w={340} h={130}><div style={{ position: "relative", width: 340, height: 130 }}><div style={{ position: "absolute", left: 8, top: 10, width: 332, height: 120, borderRadius: 12, backgroundColor: "#C9B000" }} /><div style={{ ...gayaJudul, position: "absolute", left: 0, top: 0, width: 332, height: 120, borderRadius: 12, backgroundColor: warna.navyTerang, color: warna.kertas, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>10 dari 10</div></div></Benda>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ...BELAH.map((d, i) => ["kertas", d, 0.46, 1 + i * 0.15] as EfekSuara), ["sedot", 1.95, 0.2], ["kertas", 2.55, 0.34], ["ketuk", 3.9, 0.3], ["kertas", 5.15, 0.4, 1.2], ["sedot", 5.6, 0.32, 0.8], ["bip", 6.75, 0.32, 1.3],
  ["sedot", 7.05, 0.2], ...Array.from({ length: 9 }, (_, i) => ["kertas", 7.5 + i * 0.44, 0.2, 1.3 + (i % 3) * 0.1] as EfekSuara), ...Array.from({ length: 8 }, (_, i) => ["langkah", 7.3 + i * 0.5, 0.18, 1.3] as EfekSuara), ["salah", 11.1, 0.28], ...[11.95, 12.15, 12.35].map((d, i) => ["ketuk", d, 0.34, 1 + i * 0.12] as EfekSuara),
  ["sedot", 13.5, 0.42, 0.6], ["sedot", 13.9, 0.34, 0.8], ["cap", 14.5, 0.48], ["ketuk", 15.75, 0.36], ["ketuk", 16.15, 0.3], ["ketuk", 17.9, 0.42], ["ketuk", 19.43, 0.42, 1.2], ["sedot", 20.25, 0.2], ...SEBAR.map(([, , d], i) => ["bip", d, 0.24, 1 + i * 0.1] as EfekSuara), ["kertas", 22.15, 0.3], ...SOBEK.map((d, i) => ["kertas", d, 0.3, 1.2 + i * 0.05] as EfekSuara), ["langkah", 24.2, 0.26], ["cap", 24.78, 0.55], ["salah", 25.0, 0.2],
  ["sedot", 26.0, 0.2], ...[27.9, 28.25, 28.6].map((d) => ["kertas", d, 0.32] as EfekSuara), ...[29.7, 29.92, 30.14].map((d, i) => ["ketuk", d, 0.34, 1 + i * 0.12] as EfekSuara), ["sedot", 31.05, 0.2], ["ketuk", 31.8, 0.26], ["bip", 33.7, 0.16, 1.7],
];

export const KodeDiskonBocor: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R60-kode-diskon-bocor-ke-grup" ajakan={34.1} mundur={34.0} efek={EFEK}
    judul={[
      [-1, 1.9, ["Kode diskon", "bocor ke grup?"], 104, "bocor"],
      [2.29, 5.15, ["Sari bikin", "kode diskon"]],
      [5.33, 7.05, ["Kodenya dikirim", "lewat chat"]],
      [7.46, 10.0, ["Sorenya masuk", "ke grup lain"]],
      [10.18, 11.5, ["Yang pakai", "23 kali"]],
      [11.62, 13.4, ["“Lho,", "ini lagi?”"]],
      [13.74, 15.35, ["Di Kelolify,", "buat Voucher"]],
      [15.51, 16.65, ["Pilih", "Pakai Kode"]],
      [16.79, 20.25, ["Isi kuota", "dan batasnya"]],
      [20.6, 22.6, ["Kodenya boleh", "menyebar"]],
      [22.8, 26.0, ["Sudah 10 kali,", "berhenti sendiri"]],
      [26.29, 29.2, ["Kelihatan siapa", "yang pakai"]],
      [29.37, 31.05, ["Kelihatan juga", "potongannya"]],
      [31.38, AKHIR + 1, ["Siapa saja yang", "pakai kode Anda?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Kirim t={t} /><Kejar t={t} /><Habis t={t} /><Riwayat t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
