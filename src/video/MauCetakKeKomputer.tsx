/**
 * R50 · Mau cetak, harus ke komputer dulu? — naskah: `naskah/R50-mau-cetak-harus-ke-komputer.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: surat jalan melesat lewat pipa udara di langit-langit,
 * dari HP di meja kemas ke pencetak di depan.
 */
import { detik, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kardus, maju01, Pencetak, taruh, TitikKlik } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, TombolHP } from "./reels/bersama";
import { Adegan, Debu, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 39.35;
export const DURASI_MAU_CETAK = durasiDenganOutro(detik(AKHIR));

/** Surat jalan selebar struk, 150 × 190. */
const SuratJalan: React.FC<{ n?: number; w?: number }> = ({ n, w = 150 }) => (
  <Kertas style={{ width: w, height: w * 1.27, boxSizing: "border-box", padding: w * 0.08, textAlign: "center" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: w * 0.17, lineHeight: 1.1, color: warna.tinta }}>Surat<br />Jalan</div>
    {n ? <div style={{ ...gayaJudul, fontSize: w * 0.34, lineHeight: 1.15, color: warna.navy }}>{n}</div> : null}
    {[0.9, 0.6].map((l, i) => <div key={i} style={{ height: w * 0.05, width: `${l * 100}%`, backgroundColor: warna.mailerTua, marginTop: w * 0.06 }} />)}
  </Kertas>
);

/** Komputer meja, 300 × 290. */
const Komputer: React.FC<{ nyala?: boolean; children?: React.ReactNode }> = ({ nyala, children }) => (
  <div style={{ position: "relative", width: 300, height: 290 }}>
    <svg width="300" height="290" viewBox="0 0 300 290" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M126 220 L174 220 L184 278 L116 278 Z" fill={warna.mailerTua} /><rect x="84" y="272" width="132" height="16" rx="8" fill={warna.mailer} />
      <rect x="0" y="0" width="300" height="226" rx="16" fill={warna.mailer} /><rect x="14" y="14" width="272" height="188" rx="6" fill={nyala ? warna.navy : warna.navyGelap} />
      <circle cx="270" cy="214" r="5" fill={nyala ? "#4FBF6A" : warna.mailerTua} />
    </svg>
    <div style={{ position: "absolute", left: 14, top: 14, width: 272, height: 188, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: warna.kertas }}>{children}</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.95}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M-500 1920 L760 850 L930 850 L1700 1920 Z" fill="#1D1870" />
      <path d="M760 850 L760 620 L930 620 L930 850 Z" fill={warna.navyTerang} opacity="0.5" />
      <path d="M-500 1920 L760 850 M1700 1920 L930 850 M760 620 L-300 300 M930 620 L1500 420" stroke={warna.navyTerang} strokeWidth="6" />
      {[0, 1, 2, 3].map((i) => { const u = [0.12, 0.3, 0.55, 0.9][i]; return <path key={i} d={`M${760 - 1260 * u} ${850 + 1070 * u} L${930 + 770 * u} ${850 + 1070 * u}`} stroke={warna.navyTerang} strokeWidth={2 + 4 * u} opacity="0.55" />; })}
    </svg>
    <Benda p={{ x: 766, y: 742, s: 0.27 + 0.03 * Math.sin(maju01(t, 1.35, 0.5, lurus) * Math.PI) }} w={580} h={400} asal="0 0"><div style={{ position: "relative" }}><Komputer nyala /><div style={{ position: "absolute", left: 300, top: 100 }}><Pencetak /></div><div style={{ position: "absolute", left: -20, top: 286, width: 640, height: 110, backgroundColor: warna.navyGelap, borderTop: `14px solid ${warna.kertas}` }} /></div></Benda>
    <Benda p={{ x: 782, y: 690 + 12 * Math.sin(t * 6), s: 1 }} w={120} h={50}><svg width="120" height="44" viewBox="0 0 120 44" aria-hidden><path d="M30 4 L90 4 L60 40 Z" fill={warna.stabilo} /></svg></Benda>
    <SariPanggung t={t} p={{ x: 50, y: 760, s: 1.75 }} raut={t < 1.3 ? "biasa" : "lelah"} lirik={t < 0.7 ? 0 : 0.95} lirikY={t < 0.7 ? 0.5 : -0.3} />
    <MejaRendah y={1340} />
    <Benda z={4} p={{ x: 470, y: 1010, s: 1.05 }} w={440} h={360}><Kardus buka={1} judul="PAKET 1" isi="butuh surat jalan" /></Benda>
  </Adegan>
);

const LANTAI = 1330;
/** Ruang toko dari samping: meja kemas di kiri, komputer dan pencetak di kanan. */
const Ruang: React.FC<{ nyala?: boolean; isi?: React.ReactNode; orang?: React.ReactNode }> = ({ nyala, isi, orang }) => (
  <>
    <div style={{ position: "absolute", left: 508, top: 620, width: 10, height: LANTAI - 620, backgroundColor: warna.navyTerang, opacity: 0.45 }} />
    {orang}
    <div style={{ position: "relative", zIndex: 3 }}><MejaRendah y={LANTAI} /></div>
    <Benda z={4} p={{ x: 560, y: LANTAI - 232, s: 0.82 }} w={300} h={290} asal="0 0"><Komputer nyala={nyala}>{isi}</Komputer></Benda>
    <Benda z={5} p={{ x: 800, y: LANTAI - 104, s: 0.58 }} w={300} h={190} asal="0 0"><Pencetak /></Benda>
  </>
);
const DusKemas: React.FC<{ t: number; n: number; buka: number; children?: React.ReactNode }> = ({ n, buka, children }) => (
  <Benda z={4} p={{ x: 56, y: LANTAI - 208, s: 0.6 }} w={440} h={360} asal="0 0"><Kardus buka={buka} judul={`PAKET ${n}`} isi="">{children}</Kardus></Benda>
);

/** Letak Sari bolak-balik: detik tiba di tiap ujung, makin cepat. */
const BALIK: [number, number][] = [[9.6, 90], [10.6, 650], [11.9, 650], [12.8, 90], [13.4, 90], [13.95, 650], [14.15, 650], [14.6, 90], [14.68, 90], [15.05, 650]];
const Bolak: React.FC<{ t: number }> = ({ t }) => {
  let x = 90;
  for (let i = 1; i < BALIK.length; i++) if (t >= BALIK[i - 1][0]) x = BALIK[i - 1][1] + (BALIK[i][1] - BALIK[i - 1][1]) * maju01(t, BALIK[i - 1][0], BALIK[i][0] - BALIK[i - 1][0], halus);
  const jalan = x > 95 && x < 645;
  const langkah = Math.round(40 * maju01(t, 9.6, 1, lurus) + 40 * maju01(t, 11.9, 0.9, lurus) + 40 * maju01(t, 13.4, 0.55, lurus) + 80 * maju01(t, 14.15, 0.9, lurus));
  const paket = t < 12.8 ? 1 : t < 14.6 ? 2 : 3;
  const tunjuk = t > 5.0 && t < 8.3;
  return (
    <Adegan t={t} dari={3.0} sampai={15.1} keluar="atas">
      <Ruang nyala orang={<SariPanggung t={t} p={{ x, y: LANTAI - 455 - (jalan ? 26 * Math.abs(Math.sin(t * 13)) : 0), s: 1.25 }} raut={t < 5 ? "senang" : t < 12 ? "biasa" : "lelah"} miring={jalan ? 5 * Math.sin(t * 13) : t < 5 ? 2 * Math.sin(t * 9) : 0} lirik={tunjuk ? 0.95 : x > 300 ? 0.6 : 0.1} lirikY={tunjuk ? 0.1 : 0.7} />} />
      <DusKemas t={t} n={paket} buka={t < 9 ? 1 - maju01(t, 8.9, 0.4) : paket === 1 ? 0 : 1} />
      {t < 8.9 ? <LenganJangkau z={6} dari={[300, 1290]} ke={[170 + 40 * Math.sin(t * 7), 1150]} p={maju01(t, 3.4, 0.3) * (1 - maju01(t, 8.6, 0.25))} tebal={44} lengkung={-50} /> : null}
      <Benda z={8} p={{ x: 90, y: 760, s: taruh(t, 4.2, 0.35) }} w={370} h={104}>{t < 9.3 ? <Plakat w={370} h={104} ukuran={48}>Tempat kemas</Plakat> : null}</Benda>
      <Benda z={8} p={{ x: 660, y: 760, s: taruh(t, 5.1, 0.35) }} w={270} h={104}>{t < 9.3 ? <Plakat w={270} h={104} ukuran={48} sorot>Printer</Plakat> : null}</Benda>
      {tunjuk ? <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden><path d="M250 720 Q520 560 790 720" fill="none" stroke={warna.stabilo} strokeWidth="10" strokeDasharray="26 22" strokeDashoffset={-t * 90} strokeLinecap="round" opacity={maju01(t, 5.9, 0.3)} /></svg> : null}
      {t > 9.5 ? <Benda z={8} p={{ x: 290, y: 590, s: taruh(t, 9.5, 0.35) }} w={440} h={170}><div style={{ width: 440, textAlign: "center" }}><div style={{ ...gayaJudul, fontSize: 128, lineHeight: 1, color: warna.kertas, fontVariantNumeric: "tabular-nums" }}>{langkah}</div><div style={{ ...gayaSemiPadat, fontSize: 44, color: warna.kertas }}>langkah</div></div></Benda> : null}
      {[10.9, 14.02].map((d) => t > d && t < d + 0.95 ? <Benda key={d} z={4} p={{ x: 830, y: LANTAI - 110 - 110 * maju01(t, d, 0.5), s: 0.72 }} w={150} h={190} asal="50% 100%"><SuratJalan w={150} /></Benda> : null)}
      <Debu x={x + 60} y={LANTAI - 10} u={jalan ? (t * 3) % 1 : 0} />
    </Adegan>
  );
};

/** HP di kiri, komputer besar di kanan: dihubungkan lewat pilihan cetak. */
const Stasiun: React.FC<{ t: number }> = ({ t }) => {
  const nyala = t > 16.8;
  const hp = maju01(t, 18.6, 0.5, halus);
  return (
    <Adegan t={t} dari={15.25} sampai={22.0} masuk="bawah" keluar="kiri">
      <MejaRendah y={1400} />
      <Benda p={{ x: 210 + 320 * hp, y: 760 + 290 * hp, s: 2.05 - 0.85 * hp }} w={300} h={290} asal="0 0">
        <Komputer nyala={nyala}>
          <div style={{ ...gayaJudul, fontSize: 46, lineHeight: 1.1, transform: `scale(${taruh(t, 17.5, 0.4)})` }}>Stasiun<br />Cetak</div>
          <div style={{ ...gayaSemiPadat, fontSize: 26, marginTop: 12, opacity: maju01(t, 18.1, 0.3) }}>siap menerima</div>
        </Komputer>
      </Benda>
      <Benda p={{ x: 600 + 222 * hp, y: 1320 - 210 * hp + 20, s: 0.001 + 0.5 * hp }} w={300} h={190} asal="0 100%"><Pencetak /></Benda>
      {t > 18.4 ? (
        <HpDi x={50 - 700 * (1 - hp)} y={510} s={0.72}>
          <KepalaToko judul="Cetak Surat Jalan" />
          <div style={{ padding: "36px 30px" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta, marginBottom: 24 }}>Cetak lewat mana?</div>
            {["HP ini", "Kirim ke Stasiun Cetak (PC)"].map((s, i) => {
              const pilih = i === 1 && t > 20.9;
              return <div key={s} style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", height: i ? 190 : 120, marginBottom: 26, borderRadius: 16, border: `6px solid ${pilih ? warna.navy : warna.mailerTua}`, backgroundColor: pilih ? warna.navyLembut : warna.kertas, display: "flex", alignItems: "center", gap: 22, padding: "0 26px", fontSize: 50, lineHeight: 1.15, color: warna.tinta }}><span style={{ flex: 1 }}>{s}</span>{pilih ? <div style={{ transform: `scale(${taruh(t, 20.9, 0.3)})` }}><Centang s={72} /></div> : null}{i ? <div style={{ position: "absolute", left: 280, top: 95 }}><TitikKlik t={t} klik={20.85} /></div> : null}</div>;
            })}
          </div>
        </HpDi>
      ) : null}
    </Adegan>
  );
};

/** Pipa dari HP di meja kemas ke corong di atas pencetak. */
const PIPA: [number, number][] = [[120, 1090], [120, 640], [886, 640], [886, 1130]];
const PANJANG = PIPA.slice(1).map(([x, y], i) => Math.abs(x - PIPA[i][0]) + Math.abs(y - PIPA[i][1]));
const TOTAL = PANJANG.reduce((a, b) => a + b, 0);
const diPipa = (u: number) => {
  let d = u * TOTAL;
  for (let i = 0; i < PANJANG.length; i++) {
    if (d <= PANJANG[i]) { const k = d / PANJANG[i]; return { x: PIPA[i][0] + (PIPA[i + 1][0] - PIPA[i][0]) * k, y: PIPA[i][1] + (PIPA[i + 1][1] - PIPA[i][1]) * k }; }
    d -= PANJANG[i];
  }
  return { x: 886, y: 1130 };
};
const Pipa: React.FC<{ depan?: boolean }> = ({ depan }) => {
  const d = "M120 1090 L120 690 Q120 640 170 640 L836 640 Q886 640 886 690 L886 1130";
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", zIndex: depan ? 7 : 2 }} aria-hidden>
      {depan ? <><path d={d} fill="none" stroke={warna.kertas} strokeWidth="92" opacity="0.1" /><path d="M96 1080 L96 690 Q96 616 170 616 L836 616" fill="none" stroke={warna.kertas} strokeWidth="9" opacity="0.5" strokeLinecap="round" /></> : <><path d={d} fill="none" stroke={warna.navyTerang} strokeWidth="108" /><path d={d} fill="none" stroke="#1B1664" strokeWidth="92" /></>}
      {depan ? [[120, 1086], [120, 780], [503, 640], [886, 800], [886, 1126]].map(([x, y], i) => i === 2 ? <rect key={i} x={x - 12} y={y - 64} width="24" height="128" rx="6" fill={warna.kertas} /> : <rect key={i} x={x - 64} y={y - 12} width="128" height="24" rx="6" fill={warna.kertas} />) : null}
    </svg>
  );
};
const Kapsul: React.FC<{ t: number; dari: number; lama: number; n?: number }> = ({ t, dari, lama, n }) => {
  if (t < dari || t > dari + lama) return null;
  const p = diPipa(maju01(t, dari, lama, lurus));
  return <Benda z={5} p={{ x: p.x - 38, y: p.y - 48, r: 0 }} w={76} h={97}><SuratJalan w={76} n={n} /></Benda>;
};

const BERUNTUN = Array.from({ length: 9 }, (_, i) => 28.1 + i * 0.15);
const PipaUdara: React.FC<{ t: number }> = ({ t }) => {
  const s6 = t > 28.0;
  const jalan = maju01(t, 29.75, 1.1, halus);
  const ambil = maju01(t, 31.3, 0.4, halus);
  const keluar = [25.75, ...BERUNTUN.map((d) => d + 0.85)];
  const sudah = keluar.filter((d) => t > d + 0.1).length;
  const sx = 150 + 500 * jalan;
  return (
    <Adegan t={t} dari={22.05} sampai={33.35}>
      <Pipa />
      <Ruang orang={<SariPanggung t={t} p={{ x: sx, y: LANTAI - 455 - (jalan > 0 && jalan < 1 ? 24 * Math.abs(Math.sin(t * 11)) : 0), s: 1.25 }} raut={t < 23.3 ? "biasa" : t < 25.7 ? "kaget" : "senang"} lirik={t < 23.3 ? -0.3 : t < 24 ? 0.2 : 0.9} lirikY={t < 23.3 ? 0.6 : t < 25.4 ? -0.9 : 0.5} />} nyala={t > 24.9} isi={t > 24.9 ? <><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34 }}>Sudah dicetak</div><div style={{ ...gayaJudul, fontSize: 82, lineHeight: 1.1 }}>{sudah}</div></> : null} />
      <Pipa depan />
      <Kapsul t={t} dari={23.35} lama={2.3} n={1} />
      {BERUNTUN.map((d, i) => <Kapsul key={d} t={t} dari={d} lama={0.85} n={i + 2} />)}
      {/* HP di mulut pipa */}
      {!s6 || t < 29.7 ? <Benda z={8} p={{ x: 46, y: 1110, r: -4 }} w={150} h={210}><div style={{ width: 150, height: 210, borderRadius: 20, backgroundColor: warna.tinta, border: `5px solid ${warna.mailerTua}`, boxSizing: "border-box", padding: 8 }}><div style={{ height: "100%", borderRadius: 10, backgroundColor: warna.kertas, display: "flex", alignItems: "flex-end", padding: 8, boxSizing: "border-box", position: "relative" }}><TombolHP tinggi={66} style={{ width: "100%", fontSize: 30 }}>Cetak</TombolHP><div style={{ position: "absolute", left: 62, top: 145 }}><TitikKlik t={t} klik={23.0} /></div></div></div></Benda> : null}
      {s6 ? <>{[0, 1, 2].map((i) => <Benda key={i} z={4 - i} p={{ x: 300 + i * 24, y: LANTAI - 140 - i * 92, s: 0.42 * taruh(t, 28.1 + i * 0.2, 0.3) }} w={440} h={360} asal="0 100%"><Kardus buka={0} judul="PAKET" isi="" /></Benda>)}</> : null}
      {keluar.map((d, i) => {
        const tumpuk = i === 0 ? 0 : i;
        const naik = maju01(t, d, 0.3);
        return t > d ? <Benda key={i} z={4} p={{ x: 812 + (i % 3) * 5 - 60 * ambil, y: LANTAI - 105 - 145 * naik - tumpuk * 7 - 60 * ambil, s: 0.95 * (1 - 0.1 * (1 - naik)), r: i === 0 ? 0 : (i % 2 ? 2 : -2) }} w={150} h={190} asal="50% 100%"><SuratJalan w={150} n={i + 1} /></Benda> : null;
      })}
      {ambil > 0 ? <LenganJangkau z={9} dari={[840, 1330]} ke={[790, 1150]} p={ambil} tebal={48} lengkung={-40} /> : null}
      {t > 23.3 && t < 27.9 ? <Benda z={10} p={{ x: 385, y: 745, s: taruh(t, 23.5, 0.35) }} w={410} h={96}><Plakat w={410} h={96} ukuran={44} sorot={t > 25.8}>{t > 25.8 ? "Sudah dicetak" : "Terkirim"}</Plakat></Benda> : null}
      {t > 28.3 ? <Benda z={10} p={{ x: 385, y: 745, s: taruh(t, 28.45, 0.35) }} w={410} h={96}><Plakat w={410} h={96} ukuran={44} sorot={t > 30.2}>{t > 30.2 ? "Sekali jalan" : "10 paket beres"}</Plakat></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.45}>
    <div style={{ position: "absolute", inset: 0, transform: "translateY(40px)" }}>
      <Pipa />
      <Ruang orang={<SariPanggung t={t} p={{ x: 170, y: LANTAI - 455, s: 1.25 }} raut="senang" lirik={0.4} lirikY={t < 35.5 ? -0.7 : 0.6} />} nyala isi={<><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34 }}>Sudah dicetak</div><div style={{ ...gayaJudul, fontSize: 82, lineHeight: 1.1 }}>{t > 37.1 ? 12 : t > 35.5 ? 11 : 10}</div></>} />
      <Pipa depan />
      <Kapsul t={t} dari={34.1} lama={1.4} n={11} />
      <Kapsul t={t} dari={35.7} lama={1.4} n={12} />
      <DusKemas t={t} n={11} buka={1} />
      <LenganJangkau z={6} dari={[330, 1300]} ke={[200 + 30 * Math.sin(t * 6), 1160]} p={1} tebal={44} lengkung={-50} />
      {[35.5, 37.1].map((d, i) => t > d ? <Benda key={d} z={4} p={{ x: 812 + i * 6, y: LANTAI - 105 - 145 * maju01(t, d, 0.3) - i * 7, s: 0.95, r: i * 2 }} w={150} h={190} asal="50% 100%"><SuratJalan w={150} n={11 + i} /></Benda> : null)}
    </div>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.1, 0.2, 0.9], ["ketuk", 1.4, 0.24, 1.3], ["sedot", 2.95, 0.2], ["ketuk", 4.25, 0.28], ["ketuk", 5.15, 0.3, 1.2], ["kertas", 8.95, 0.3],
  ...[9.7, 9.95, 10.2, 10.45, 12.0, 12.25, 12.5, 12.75, 13.45, 13.62, 13.8, 14.2, 14.32, 14.45, 14.7, 14.82, 14.95].map((d, i) => ["langkah", d, 0.28, 1 + i * 0.025] as EfekSuara), ["kertas", 10.95, 0.34], ["kertas", 14.05, 0.3],
  ["sedot", 15.25, 0.2], ["saklar", 16.8, 0.42], ["bip", 17.55, 0.26, 1.2], ["sedot", 18.6, 0.18], ["ketuk", 20.85, 0.42], ["bip", 20.95, 0.2, 1.5],
  ["ketuk", 23.0, 0.44], ["sedot", 23.35, 0.42, 0.9], ["sedot", 24.5, 0.34, 1.15], ["saklar", 24.9, 0.34], ["kertas", 25.8, 0.5], ["bip", 25.95, 0.24, 1.4],
  ...BERUNTUN.map((d, i) => ["sedot", d, 0.2, 1 + i * 0.05] as EfekSuara), ...BERUNTUN.map((d) => ["kertas", d + 0.85, 0.22] as EfekSuara), ...[30.3, 30.55, 30.8].map((d) => ["langkah", d, 0.28] as EfekSuara), ["kertas", 31.35, 0.44],
  ["sedot", 33.4, 0.18], ["sedot", 34.1, 0.3], ["kertas", 35.5, 0.34], ["sedot", 35.7, 0.24, 1.1], ["kertas", 37.1, 0.26],
];

export const MauCetakKeKomputer: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R50-mau-cetak-harus-ke-komputer" ajakan={36.9} mundur={36.9} efek={EFEK}
    judul={[
      [-1, 2.95, ["Mau cetak, harus", "ke komputer dulu?"], 96, "komputer"],
      [3.2, 4.85, ["Sari mengemas", "di belakang"]],
      [5.0, 8.2, ["Printernya", "ada di depan"]],
      [8.42, 11.7, ["Satu paket selesai,", "jalan ke depan"]],
      [11.9, 15.1, ["Balik lagi,", "kemas lagi, jalan lagi"]],
      [15.34, 18.6, ["Komputernya jadi", "Stasiun Cetak"]],
      [18.8, 22.0, ["Di HP, pilih", "Kirim ke Stasiun"]],
      [22.3, 24.4, ["Tekan cetak", "dari HP"]],
      [24.6, 27.9, ["Kertasnya keluar", "di depan"]],
      [28.09, 31.1, ["Sepuluh paket,", "sekali jalan"]],
      [31.3, 33.4, ["Surat jalannya", "sudah siap semua"]],
      [33.81, AKHIR + 1, ["Printernya jauh dari", "tempat kemas?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Bolak t={t} /><Stasiun t={t} /><PipaUdara t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
