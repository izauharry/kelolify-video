/**
 * R59 · Reseller bingung mau jual apa? — naskah: `naskah/R59-reseller-bingung-mau-jual-apa.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: Sari jadi peramal dengan bola kristal berkabut, lalu kabutnya
 * hilang dan podium produk terlaris naik dari dalam bola.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Hijab, kain, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Gamis, Lipatan, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 39.5;
export const DURASI_BINGUNG_JUAL = durasiDenganOutro(detik(AKHIR));
const Nia: React.FC<{ badan?: number; kesal?: boolean }> = ({ badan = 260, kesal }) => <Orang warnaKain="maroon" baju="sage" badan={badan} kesal={kesal} />;

/** Tunik Alya di gantungan, 300 × 290: lebih pendek dari gamis, ada pita pinggang dan saku. */
const Tunik: React.FC<{ w?: number; gantung?: boolean }> = ({ w = 300, gantung = true }) => {
  const k = kain.navy;
  return (
    <svg width={w} height={w * (290 / 300)} viewBox="0 0 300 290" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {gantung ? <path d="M150 40 V24 Q150 8 164 10 M96 62 L150 38 L204 62" fill="none" stroke={warna.mailerTua} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <path d="M112 54 Q150 78 188 54 L222 70 L270 178 L232 194 L206 138 L230 270 Q150 290 70 270 L94 138 L68 194 L30 178 L78 70 Z" fill={k.terang} />
      <path d="M112 54 Q150 78 188 54 L180 74 Q150 92 120 74 Z" fill={warna.stabilo} />
      <path d="M92 160 Q150 176 208 160 L211 178 Q150 194 89 178 Z" fill={warna.stabilo} />
      <path d="M150 92 V154 M110 200 L102 262 M190 200 L198 262" stroke={k.utama} strokeWidth="5" strokeLinecap="round" />
      {[104, 124, 144].map((y) => <circle key={y} cx="150" cy={y} r="5" fill={warna.kertas} />)}
    </svg>
  );
};

/** Bola kristal berdudukan, kotak 440 × 500 (bola berpusat di 220, 210 jari-jari 200). `kabut` 0..1; `nyala` = jadi lampu. */
const Bola: React.FC<{ t: number; kabut: number; nyala?: number; children?: React.ReactNode }> = ({ t, kabut, nyala = 0, children }) => (
  <div style={{ position: "relative", width: 440, height: 500 }}>
    <svg width="440" height="500" viewBox="0 0 440 500" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><path d="M120 388 H320 L366 490 H74 Z" fill="#CDA46B" /><path d="M120 388 H320 L330 412 H110 Z" fill="#E6C48F" /><rect x="58" y="480" width="324" height="20" rx="10" fill="#A77C48" /></svg>
    <div style={{ position: "absolute", left: 20, top: 10, width: 400, height: 400, borderRadius: 200, overflow: "hidden", backgroundColor: nyala > 0.5 ? "#FFF1A0" : "#CFCCF6", border: `10px solid ${nyala > 0.5 ? warna.stabilo : "#F1F0FD"}`, boxSizing: "border-box" }}>
      {children}
      {kabut > 0 ? Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 190 + 130 * Math.cos(i * 0.7 + t * 0.9) - 110, top: 190 + 120 * Math.sin(i * 1.9 + t * 0.7) - 80, width: 220, height: 160, borderRadius: 110, backgroundColor: i % 2 ? "#FFFFFF" : "#B9B5EE", opacity: 0.72 * kabut }} />) : null}
      <div style={{ position: "absolute", left: 62, top: 44, width: 96, height: 52, borderRadius: 60, backgroundColor: "#FFFFFF", opacity: 0.85, transform: "rotate(-34deg)" }} />
    </div>
  </div>
);

const RAK: WarnaKain[] = ["dusty", "olive", "mocca", "navy", "krem", "maroon", "sage", "dusty", "navy", "olive"];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const kiri = t < 1.15;
  return (
    <Adegan t={t} dari={-1} sampai={2.35}>
      {[0, 1].map((b) => <div key={b} style={{ position: "absolute", left: 30, width: 980, top: 548 + b * 290, height: 14, borderRadius: 7, backgroundColor: warna.mailerTua }} />)}
      {RAK.map((w, i) => <Benda key={i} p={{ x: 44 + (i % 5) * 190, y: 542 + Math.floor(i / 5) * 290, r: 3 * Math.sin(t * 3 + i) }} w={200} h={227} asal="50% 0%"><Gamis w={200} warnaKain={w} /></Benda>)}
      <Benda z={3} p={{ x: 300 + (kiri ? -30 : 30) * Math.abs(Math.sin(t * 2.6)), y: 950, r: (kiri ? -3 : 3) }} w={440} h={700} asal="50% 100%"><div style={{ transform: "scale(2)", transformOrigin: "0 0" }}><Nia kesal /></div></Benda>
      <LenganJangkau z={4} baju="sage" dari={[370, 1400]} ke={[150, 1010 + 20 * Math.sin(t * 8)]} p={kiri ? 1 : 1 - maju01(t, 1.15, 0.2)} tebal={72} lengkung={-60} />
      <LenganJangkau z={4} baju="sage" dari={[670, 1400]} ke={[900, 1010 + 20 * Math.sin(t * 8)]} p={maju01(t, 1.15, 0.22)} tebal={72} lengkung={60} />
      {[0, 1, 2].map((i) => <Benda key={i} z={5} p={{ x: [250, 690, 470][i], y: [930, 900, 850][i] + 10 * Math.sin(t * 4 + i), s: taruh(t, 0.15 + i * 0.5, 0.3), r: [-12, 10, 0][i] }} w={110} h={110}><BulatTanya s={110}>?</BulatTanya></Benda>)}
    </Adegan>
  );
};

/** Selendang peramal di atas Sari (kotak 260 × 340): ikat kepala berpermata dan rumbai di bahu. */
const Selendang: React.FC = () => (
  <svg width="260" height="340" viewBox="0 0 260 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M62 66 Q130 26 198 66 L200 88 Q130 48 60 88 Z" fill="#93384A" /><path d="M130 34 L146 54 L130 76 L114 54 Z" fill={warna.stabilo} stroke="#C9B000" strokeWidth="4" strokeLinejoin="round" />
    <path d="M20 232 Q130 322 240 232 L252 290 Q130 372 8 290 Z" fill="#93384A" />
    {Array.from({ length: 9 }, (_, i) => { const u = i / 8; const x = 8 + 244 * u; const y = 290 + 164 * u * (1 - u); return <g key={i}><path d={`M${x} ${y} v22`} stroke="#93384A" strokeWidth="5" /><circle cx={x} cy={y + 26} r="7" fill={warna.stabilo} /></g>; })}
  </svg>
);
const TABIR = (sisi: number) => <div style={{ position: "absolute", [sisi ? "right" : "left"]: -40, top: 480, width: 150, height: 1000, display: "flex" }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, backgroundColor: i % 2 ? "#712636" : "#93384A", borderRadius: "0 0 30px 30px" }} />)}</div>;

const Ramal: React.FC<{ t: number }> = ({ t }) => {
  const gelap = maju01(t, 5.5, 0.4);
  const tebak = maju01(t, 8.7, 0.45);
  const g = Math.sin(t * 3.4);
  return (
    <Adegan t={t} dari={2.4} sampai={9.95}>
      <div style={{ position: "absolute", inset: "-200px", backgroundColor: "#0E0A3C", opacity: 0.72 * gelap }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1600 * (1 - gelap)}px)` }}>{TABIR(0)}{TABIR(1)}</div>
      <Benda p={{ x: 110, y: 690 + Math.sin(t * 1.7) * 3, s: 1.5 }} w={260} h={340} asal="0 0"><div style={{ position: "relative" }}><div style={{ position: "absolute", inset: 0 }}><SariPanggung t={t} p={{ x: 0, y: 0 }} raut={t < 5.6 ? "kaget" : "biasa"} lirik={t < 5.6 ? 0.9 : 0.8} lirikY={t < 5.6 ? 0 : 0.8} /></div><div style={{ position: "absolute", inset: 0, opacity: gelap, transform: `translateY(${-60 * (1 - gelap)}px)` }}><Selendang /></div></div></Benda>
      <Benda p={{ x: 700, y: 900 + 3 * Math.sin(t * 2), s: 1.5 }} w={220} h={250} asal="0 0"><Nia /></Benda>
      <MejaRendah y={1330} />
      <Benda z={4} p={{ x: 330, y: 935, s: taruh(t, 5.55, 0.45) }} w={440} h={500} asal="50% 100%"><Bola t={t * 1.6} kabut={1 - 0.45 * tebak}><div style={{ position: "absolute", left: 90, top: 70, opacity: tebak }}><Gamis w={210} warnaKain="dusty" /></div></Bola></Benda>
      <LenganJangkau z={6} dari={[250, 1290]} ke={[330 + 30 * g, 1010 - 30 * Math.cos(t * 3.4)]} p={maju01(t, 5.9, 0.3)} tebal={54} lengkung={-40} />
      <LenganJangkau z={3} dari={[440, 1180]} ke={[590 + 40 * g, 905 + 16 * Math.cos(t * 3.4)]} p={maju01(t, 6.0, 0.3)} tebal={54} lengkung={-70} />
      {t < 5.75 ? <Benda z={9} p={{ x: 200, y: 505, s: taruh(t, 3.9, 0.35) * (1 - maju01(t, 5.55, 0.2)) }} w={760} h={180} asal="80% 100%"><ChatBesar nama="Gamis Nia" pesan="Kak, yang lagi laku apa?" w={760} ukuran={56} /></Benda> : null}
      {tebak > 0 ? <Benda z={9} p={{ x: 300, y: 1385, s: taruh(t, 8.8, 0.35) }} w={500} h={110}><Plakat w={500} h={110} ukuran={56}>Gamis Raya?</Plakat></Benda> : null}
    </Adegan>
  );
};

const ANTRE: [WarnaKain, WarnaKain][] = [["olive", "krem"], ["mocca", "sage"], ["navy", "dusty"], ["sage", "mocca"], ["krem", "olive"], ["hitam", "krem"]];
const Salah: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(12 * maju01(t, 10.4, 1.5, lurus));
  const ramai = maju01(t, 12.3, 0.5);
  return (
    <Adegan t={t} dari={10.0} sampai={15.85}>
      {t > 12.2 ? (
        <>
          <div style={{ position: "absolute", left: -400, width: 2000, top: 905, height: 800, backgroundColor: "#1B1664", borderTop: `10px solid ${warna.navyTerang}` }} />
          <Benda z={2} p={{ x: 50, y: 560, s: ramai }} w={320} h={350} asal="50% 100%">
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 86, borderRadius: 12, backgroundColor: t > 14.5 ? warna.stabilo : warna.kertas, ...gayaJudul, fontSize: 50, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>Tunik Alya</div>
            <div style={{ position: "absolute", left: 50, top: 92 }}><Tunik w={220} /></div>
            <div style={{ position: "absolute", left: 10, right: 10, bottom: 0, height: 60, backgroundColor: warna.navyTerang, borderRadius: "8px 8px 0 0" }} />
          </Benda>
          {ANTRE.map(([w, b], i) => <Benda key={i} z={1} p={{ x: lintasan(t, [[12.5 + i * 0.16, { x: 1150, y: 0 }], [13.1 + i * 0.22, { x: 370 + i * 112, y: 0 }]]).x, y: 660 - 16 * Math.abs(Math.sin(t * 6 + i * 1.3)), s: 0.95 }} w={220} h={250} asal="0 0"><Orang warnaKain={w} baju={b} badan={20} /></Benda>)}
        </>
      ) : null}
      <Benda z={4} p={{ x: 300 - 190 * ramai * 0.3, y: 940 - 130 * (1 - ramai), s: 1.9 }} w={220} h={250} asal="0 0"><Nia kesal={t > 13.8} /></Benda>
      <div style={{ position: "relative", zIndex: 5 }}><MejaRendah y={1470} /></div>
      <Benda z={6} p={{ x: 250 - 57 * ramai, y: 1470 - n * 26 }} w={440} h={n * 26}>{n ? <Lipatan n={n} w={440} tebal={26} warnaKain="dusty" /> : null}</Benda>
      {n > 8 ? <Benda z={7} p={{ x: 290 - 57 * ramai, y: 1360, s: taruh(t, 11.6, 0.3) }} w={360} h={92}><Plakat w={360} h={92} ukuran={50}>Gamis Raya</Plakat></Benda> : null}
      {[-1, 1].map((a) => <LenganJangkau key={a} z={7} baju="sage" kepal dari={[470 - 57 * ramai + a * 190, 1290]} ke={[470 - 57 * ramai + a * 90, 1470 - n * 26 + 40]} p={maju01(t, 11.4, 0.4)} tebal={62} lengkung={a * 70} />)}
    </Adegan>
  );
};

const BLOK = [["1", "Tunik Alya", 372, 290, 21.0], ["2", "Khimar Nara", 92, 200, 20.55], ["3", "Gamis Raya", 652, 150, 20.1]] as const;
const Podium: React.FC<{ t: number }> = ({ t }) => {
  const kabut = 1 - maju01(t, 16.2, 0.9, halus);
  const naik = taruh(t, 18.15, 0.6);
  const kecil = maju01(t, 18.0, 0.5, halus);
  return (
    <Adegan t={t} dari={15.9} sampai={23.75}>
      <SariPanggung t={t} p={{ x: 345, y: 530 + 700 * kecil, s: 1.35 }} raut={t < 16.6 ? "biasa" : "kaget"} lirikY={0.9} />
      <MejaRendah y={1290} />
      <Benda z={3} p={{ x: 0, y: 0, s: 0.12 + 0.88 * naik, o: t > 18.1 ? 1 : 0 }} w={1020} h={1300} asal="510px 1340px">
        {BLOK.map(([no, nama, x, h, d]) => (
          <div key={no} style={{ position: "absolute", left: x, top: 1300 - h, width: 278, height: h, backgroundColor: no === "1" ? warna.stabilo : warna.kertas, borderRadius: "12px 12px 0 0", textAlign: "center", boxShadow: "0 20px 40px -14px rgba(8,6,40,0.8)" }}>
            <div style={{ ...gayaJudul, fontSize: h > 250 ? 130 : 78, lineHeight: 1.12, color: warna.navy }}>{no}</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta, whiteSpace: "nowrap", opacity: maju01(t, d + 0.35, 0.2) }}>{nama}</div>
          </div>
        ))}
      </Benda>
      {BLOK.map(([no, , x, h, d]) => {
        const p = lintasan(t, [[d, { x: x + 30, y: 1330, s: 0.15 }], [d + 0.45, { x: x + 24, y: 1300 - h - (no === "2" ? 180 : no === "1" ? 236 : 262), s: 1 }, 190]]);
        return t > d ? <Benda key={no} z={4} p={{ ...p, r: 4 * Math.sin((t - d) * 8) * Math.exp(-(t - d) * 2) }} w={230} h={230} asal="50% 100%">{no === "1" ? <Tunik w={230} /> : no === "2" ? <div style={{ transform: "scale(1.5)", transformOrigin: "0 0" }}><Hijab warnaKain="mocca" /></div> : <Gamis w={230} warnaKain="dusty" />}</Benda> : null;
      })}
      <Benda z={6} p={{ x: 290, y: 850 + 350 * kecil + sentakan(t, 18.2, 8), s: 1 - 0.5 * kecil }} w={440} h={500} asal="50% 50%"><Bola t={t * 2} kabut={kabut} /></Benda>
      {t > 21.7 ? [[330, 720], [690, 700], [300, 860], [720, 850]].map(([x, y], i) => <Benda key={i} z={2} p={{ x, y, s: taruh(t, 21.5 + i * 0.1, 0.3) * (1 + 0.15 * Math.sin(t * 6 + i)), r: 20 * i }} w={60} h={60}><svg width="60" height="60" viewBox="0 0 60 60" aria-hidden><path d="M30 0 L37 23 L60 30 L37 37 L30 60 L23 37 L0 30 L23 23 Z" fill={warna.stabilo} /></svg></Benda>) : null}
    </Adegan>
  );
};

const DAFTAR = [["Tunik Alya", "Naik"], ["Khimar Nara", "Baru"], ["Gamis Raya", "Turun"]] as const;
/** Isi layar Insight Produk di akun reseller. */
const LayarInsight: React.FC<{ t: number; klikPeriode?: number; klikNama?: number }> = ({ t, klikPeriode = -9, klikNama = 99 }) => {
  const ini = t > klikPeriode;
  return (
    <>
      <KepalaToko judul="Insight Produk" />
      <div style={{ padding: "26px 26px" }}>
        <div style={{ display: "flex", gap: 14, marginBottom: 26 }}>{["Semua", "Bulan Ini", "7 Hari"].map((x, i) => { const on = ini ? i === 1 : i === 0; return <div key={x} style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", flex: [1, 1.3, 1][i], height: 92, borderRadius: 46, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, whiteSpace: "nowrap", backgroundColor: on ? warna.navy : warna.kertas, color: on ? warna.kertas : warna.tinta }}>{x}{i === 1 ? <div style={{ position: "absolute", left: 110, top: 50 }}><TitikKlik t={t} klik={klikPeriode} /></div> : null}</div>; })}</div>
        <div style={{ borderRadius: 20, backgroundColor: warna.kertas, padding: "22px 24px" }}>
          <div style={{ ...gayaJudul, fontSize: 52, color: warna.tinta, marginBottom: 8 }}>Produk Terlaris</div>
          {DAFTAR.map(([nama, tren], i) => {
            const p = taruh(t, klikPeriode + 1.5 + i * 0.16, 0.3);
            const hijau = tren === "Naik";
            return (
              <div key={nama} style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, height: 190, borderTop: `4px solid ${warna.mailerTua}` }}>
                <div style={{ ...gayaJudul, width: 66, height: 66, borderRadius: 33, flexShrink: 0, backgroundColor: i ? warna.navyLembut : warna.stabilo, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42 }}>{i + 1}</div>
                <div style={{ width: 130, flexShrink: 0 }}>{i === 0 ? <Tunik w={130} /> : i === 1 ? <div style={{ height: 100, transform: "scale(0.86)", transformOrigin: "0 0" }}><Hijab warnaKain="mocca" /></div> : <Gamis w={130} warnaKain="dusty" />}</div>
                <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, whiteSpace: "nowrap", color: i === 0 && t > klikNama - 0.5 ? warna.navy : warna.tinta, textDecoration: i === 0 && t > klikNama - 0.5 ? "underline" : undefined }}>{nama}</div><div style={{ ...gayaSemiPadat, fontWeight: 800, display: "inline-block", fontSize: 38, padding: "4px 16px", marginTop: 8, borderRadius: 10, transform: `scale(${ini ? p : 0})`, transformOrigin: "0 50%", color: hijau ? "#FFFFFF" : tintaPudar(0.8), backgroundColor: hijau ? "#33723F" : warna.mailer }}>{tren}</div></div>
                {i === 0 ? <div style={{ position: "absolute", left: 360, top: 70 }}><TitikKlik t={t} klik={klikNama} /></div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

const Periode: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={23.8} sampai={29.2}>
    <Benda p={{ x: 655, y: 1000, s: 1.5 }} w={220} h={250} asal="0 0"><Nia /></Benda>
    <MejaRendah y={1470} />
    <HpDi x={50} y={515} s={0.86} z={3}><LayarInsight t={t} klikPeriode={24.45} /></HpDi>
    {t > 26.6 ? <Benda z={5} p={{ x: 636, y: 640, s: taruh(t, 26.85, 0.35) }} w={320} h={250} asal="0% 50%">
      <div style={{ width: 320, height: 250, borderRadius: 16, backgroundColor: warna.kertas, textAlign: "center", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.85)", paddingTop: 22, boxSizing: "border-box" }}>
        <svg width="96" height="76" viewBox="0 0 96 76" aria-hidden><path d="M6 38 Q48 -8 90 38 Q48 84 6 38 Z" fill="none" stroke={warna.navy} strokeWidth="8" /><circle cx="48" cy="38" r="14" fill={warna.navy} /><path d={`M14 72 L${14 + 68 * maju01(t, 27.6, 0.3)} ${72 - 68 * maju01(t, 27.6, 0.3)}`} stroke="#A33A2C" strokeWidth="10" strokeLinecap="round" /></svg>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 41, lineHeight: 1.2, color: warna.tinta }}>Jumlah terjual<br />tidak tampil</div>
      </div>
    </Benda> : null}
  </Adegan>
);

const Pesan: React.FC<{ t: number }> = ({ t }) => {
  const buka = maju01(t, 30.85, 0.4, halus);
  const ambil = 33.35;
  const p = lintasan(t, [[ambil, { x: 250, y: 720, s: 1 }], [ambil + 0.5, { x: 672, y: 1130, s: 0.95, r: -4 }, 200]]);
  return (
    <Adegan t={t} dari={29.25} sampai={34.35}>
      <Benda p={{ x: 640, y: 960 - 40 * Math.sin(maju01(t, ambil + 0.45, 0.4, lurus) * Math.PI), s: 1.6 }} w={220} h={250} asal="0 0"><Nia /></Benda>
      <MejaRendah y={1470} />
      <HpDi x={50} y={515} s={0.86} z={3}>
        <div style={{ position: "relative", height: 1300, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-660 * buka}px)` }}><LayarInsight t={t} klikNama={30.55} /></div>
        {buka > 0 ? <div style={{ position: "absolute", inset: 0, transform: `translateX(${660 * (1 - buka)}px)`, backgroundColor: warna.mailer }}>
          <div style={{ height: 520, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}>{t < ambil ? <Tunik w={460} /> : null}</div>
          <div style={{ padding: "26px 34px", backgroundColor: warna.kertas, height: 780 }}>
            <div style={{ ...gayaJudul, fontSize: 70, color: warna.tinta }}>Tunik Alya</div>
            <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75), margin: "6px 0 24px" }}>Ready stock</div>
            <div style={{ display: "flex", gap: 16 }}>{["S", "M", "L", "XL"].map((u) => <div key={u} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, height: 96, borderRadius: 14, boxSizing: "border-box", border: `4px solid ${u === "L" && t > 32.4 ? warna.navy : warna.mailerTua}`, backgroundColor: u === "L" && t > 32.4 ? warna.navyLembut : undefined, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", color: warna.tinta }}>{u}</div>)}</div>
            <TombolHP tinggi={132} style={{ marginTop: 34, fontSize: 48, position: "relative" }}>Tambah ke Keranjang<div style={{ position: "absolute", left: 300, top: 70 }}><TitikKlik t={t} klik={33.25} /></div></TombolHP>
          </div>
        </div> : null}
        </div>
      </HpDi>
      {t > ambil ? <Benda z={7} p={p} w={300} h={290}><Tunik w={300} gantung={false} /></Benda> : null}
      {[-1, 1].map((a) => <LenganJangkau key={a} z={8} baju="sage" kepal dari={[816 + a * 135, 1400]} ke={[816 + a * 72, 1222]} p={maju01(t, ambil + 0.4, 0.2)} tebal={54} lengkung={a * 40} />)}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const nyala = t > 35.6 ? 1 : 0;
  return (
    <Adegan t={t} dari={34.4}>
      {nyala ? <div style={{ position: "absolute", left: 210, top: 650, width: 600, height: 600, borderRadius: 300, backgroundColor: "#8C86F0", opacity: 0.3 + 0.04 * Math.sin(t * 3) }} /> : null}
      <SariPanggung t={t} p={{ x: 40, y: 850, s: 1.35 }} raut="senang" lirik={0.8} lirikY={0.1} />
      <Benda p={{ x: 690, y: 890 + 3 * Math.sin(t * 2), s: 1.45 }} w={220} h={250} asal="0 0"><Nia /></Benda>
      <MejaRendah y={1290} />
      <Benda z={3} p={{ x: 290, y: 880, s: 0.8 }} w={440} h={500} asal="50% 100%"><Bola t={t} kabut={0} nyala={nyala} /><svg width="440" height="200" viewBox="0 0 440 200" style={{ position: "absolute", left: 0, top: -90, overflow: "visible", transform: `translateY(${-300 * (1 - taruh(t, 34.95, 0.4))}px)`, opacity: maju01(t, 34.9, 0.1) }} aria-hidden><path d="M130 0 H310 L400 190 H40 Z" fill="#93384A" /><path d="M250 0 H310 L400 190 H310 Z" fill="#712636" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={52 + i * 42} cy="196" r="12" fill={warna.stabilo} />)}</svg></Benda>
      {[0, 1].map((i) => <Benda key={i} z={4} p={{ x: 90 + i * 560, y: 1330, s: taruh(t, 36.3 + i * 0.25, 0.35) }} w={300} h={130} asal="50% 100%"><div style={{ position: "relative" }}><Lipatan n={5} w={280} tebal={26} warnaKain="navy" /><div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 50, top: 34, width: 180, textAlign: "center", borderRadius: 8, backgroundColor: warna.stabilo, color: warna.tinta, fontSize: 32, lineHeight: 1.7 }}>Tunik Alya</div></div></Benda>)}
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["bip", 0.15, 0.26, 1], ["bip", 0.65, 0.26, 1.15], ["bip", 1.15, 0.26, 1.3], ["sedot", 2.35, 0.2], ["bip", 3.95, 0.28, 1.2], ["saklar", 5.5, 0.44], ["jatuh", 5.85, 0.3, 0.8], ["sedot", 6.3, 0.18, 0.6], ["sedot", 7.3, 0.16, 0.6], ["bip", 8.85, 0.28, 0.9],
  ["sedot", 9.95, 0.2], ...Array.from({ length: 7 }, (_, i) => ["jatuh", 10.5 + i * 0.2, 0.18, 1.3] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["langkah", 12.7 + i * 0.2, 0.22, 1.2] as EfekSuara), ["salah", 14.55, 0.24],
  ["sedot", 15.85, 0.2], ["sedot", 16.3, 0.34, 0.6], ["jatuh", 18.3, 0.44, 0.8], ...[20.5, 20.95, 21.4].map((d, i) => ["ketuk", d, 0.4, 1 + i * 0.15] as EfekSuara), ["bip", 21.6, 0.32, 1.5], ["sedot", 23.75, 0.2], ["ketuk", 24.45, 0.44], ...[25.95, 26.1, 26.27].map((d, i) => ["bip", d, 0.2, 1.5 - i * 0.12] as EfekSuara), ["ketuk", 26.9, 0.26], ["kertas", 27.6, 0.26],
  ["sedot", 29.2, 0.2], ["ketuk", 30.55, 0.46], ["sedot", 30.85, 0.2, 1.3], ["ketuk", 32.4, 0.26, 1.2], ["ketuk", 33.25, 0.46], ["jatuh", 33.85, 0.28, 1.3], ["sedot", 34.35, 0.2], ["jatuh", 35.2, 0.28], ["saklar", 35.6, 0.5], ["jatuh", 36.4, 0.2, 1.3], ["jatuh", 36.65, 0.2, 1.4],
];

export const ResellerBingungJualApa: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R59-reseller-bingung-mau-jual-apa" ajakan={37.1} mundur={37.0} efek={EFEK}
    judul={[
      [-1, 2.3, ["Reseller bingung", "mau jual apa?"], 104, "bingung"],
      [2.82, 5.75, ["Gamis Nia", "tanya ke Sari"]],
      [5.97, 7.8, ["Sari jawab", "seingatnya"]],
      [7.97, 9.95, ["“Kayaknya", "Gamis Raya”"]],
      [10.42, 12.25, ["Gamis Nia", "ikut saran itu"]],
      [12.42, 15.85, ["Yang ramai malah", "Tunik Alya"]],
      [16.14, 19.1, ["Di Kelolify ada", "Insight Produk"]],
      [19.27, 23.75, ["Produk terlaris,", "urut dari atas"]],
      [24.01, 26.65, ["Kelihatan mana", "yang lagi naik"]],
      [26.81, 29.2, ["Jumlah terjualnya", "tidak tampil"]],
      [29.48, 32.95, ["Klik namanya,", "masuk ke produknya"]],
      [33.1, 34.35, ["Tinggal", "pesan"]],
      [34.62, AKHIR + 1, ["Reseller Anda pilih", "barang dari mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Ramal t={t} /><Salah t={t} /><Podium t={t} /><Periode t={t} /><Pesan t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
