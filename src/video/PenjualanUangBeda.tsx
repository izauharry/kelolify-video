/**
 * R63 · Kok penjualan dan uangnya beda? — naskah: `naskah/R63-kok-penjualan-dan-uangnya-beda.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: isi gelas yang lebih tinggi terpisah jadi lapisan warna,
 * dan dua lapisan teratasnya ternyata DP dan tagihan lunas yang barangnya belum tersedia.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, JamDinding, LampuMeja, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, Koin, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, SariPanggung, sentakan } from "./reels/bersama";
import { BarisData, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 41.5;
export const DURASI_PENJUALAN_UANG = durasiDenganOutro(detik(AKHIR));
const PX = 8.4; // tinggi 1 juta di gelas
const CAIR = { dasar: "#F2D900", dp: "#8E88F0", lunas: "#E59A6F" } as const;

/** Gelas ukur 300 × 660. `isi` = juta dari bawah ke atas; `lepas` = jarak (px) tiap lapisan dari dasarnya. */
const Gelas: React.FC<{ t: number; isi: [juta: number, warnaIsi: string, lepas?: number, pudar?: number][]; w?: number }> = ({ t, isi, w = 300 }) => {
  let y = 640;
  return (
    <svg width={w} height="660" viewBox={`0 0 ${w} 660`} style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx={w / 2} cy="656" rx={w / 2 + 14} ry="12" fill="rgba(8,6,40,0.45)" />
      <path d={`M0 0 V640 Q0 656 16 656 H${w - 16} Q${w} 656 ${w} 640 V0 Z`} fill="rgba(255,255,255,0.13)" />
      {isi.map(([juta, c, lepas = 0, pudar = 1], i) => {
        const h = juta * PX;
        y -= h;
        const atas = y - lepas;
        const o = 5 * Math.sin(t * 3 + i * 2);
        return h > 1 ? <g key={i} opacity={pudar}><path d={`M12 ${atas} Q${w * 0.3} ${atas - 7 - o} ${w / 2} ${atas} T${w - 12} ${atas} V${atas + h} H12 Z`} fill={c} /><path d={`M30 ${atas + 14} V${atas + h - 12}`} stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity={h > 40 ? 0.35 : 0} /></g> : null;
      })}
      <path d={`M0 0 V640 Q0 656 16 656 H${w - 16} Q${w} 656 ${w} 640 V0`} fill="none" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" />
      {[10, 20, 30, 40, 50, 60, 70].map((j) => <path key={j} d={`M${w - 8} ${640 - j * PX} h-34`} stroke={warna.kertas} strokeWidth="5" opacity="0.8" />)}
    </svg>
  );
};

const LabelGelas: React.FC<{ judul: string; sorot?: boolean }> = ({ judul, sorot }) => <Plakat w={340} h={92} ukuran={46} sorot={sorot}>{judul}</Plakat>;

/** Koin yang menetes ke gelas. */
const Tetes: React.FC<{ t: number; x: number; dari: number; sampai: number }> = ({ t, x, dari, sampai }) => (
  <>{t > dari && t < sampai ? [0, 1, 2].map((i) => { const u = ((t - dari) * 2.2 + i / 3) % 1; return <Benda key={i} z={1} p={{ x: x + (i - 1) * 46, y: 560 + 430 * u * u, r: u * 90, o: u > 0.9 ? 0 : 1 }} w={62} h={62}><Koin /></Benda>; }) : null}</>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.6}>
    <Tetes t={t + 2} x={200} dari={0.4} sampai={4.6} /><Tetes t={t + 2.2} x={740} dari={0.4} sampai={4.6} />
    <Benda p={{ x: 80, y: 650 }} w={300} h={660}><Gelas t={t} isi={[[44 + 16 * maju01(t, 0, 1.6, halus), CAIR.dasar]]} /></Benda>
    <Benda p={{ x: 620, y: 650 }} w={300} h={660}><Gelas t={t} isi={[[56 + 16 * maju01(t, 0, 1.6, halus), CAIR.dasar]]} /></Benda>
    <SariPanggung t={t} p={{ x: 372, y: 930, s: 1.02 }} raut="kaget" lirik={0.9 * Math.sin(t * 3.4)} lirikY={-0.3} />
    <MejaRendah y={1300} />
    <Benda z={3} p={{ x: 60, y: 1340 }} w={340} h={92}><LabelGelas judul="Penjualan" /></Benda>
    <Benda z={3} p={{ x: 600, y: 1340 }} w={340} h={92}><LabelGelas judul="Uang masuk" /></Benda>
  </Adegan>
);

/** Angkanya ditempel, lalu dicocokkan sampai malam. */
const Cocokkan: React.FC<{ t: number }> = ({ t }) => {
  const sel = maju01(t, 9.0, 0.5, halus);
  const geser = maju01(t, 10.8, 0.5, halus);
  const malam = maju01(t, 13.0, 1.6, halus);
  return (
    <Adegan t={t} dari={2.65} sampai={15.9} keluar="atas">
      <div style={{ position: "absolute", inset: 0, transform: `translate(${-1150 * geser}px, 0)` }}>
        <Benda p={{ x: 120, y: 650 }} w={300} h={660}><Gelas t={t} isi={[[60, CAIR.dasar]]} /></Benda>
        <Benda p={{ x: 600, y: 650 }} w={300} h={660}><Gelas t={t} isi={[[72, CAIR.dasar]]} /></Benda>
        {t > 3.7 ? <Benda z={4} p={{ x: 80, y: 930, s: taruh(t, 4.5, 0.35) }} w={380} h={190}><KartuAngka judul="Penjualan" angka="60 juta" w={380} h={190} ukuran={86} /></Benda> : null}
        {t > 5.9 ? <Benda z={4} p={{ x: 560, y: 930, s: taruh(t, 7.0, 0.35) }} w={380} h={190}><KartuAngka judul="Uang masuk" angka="72 juta" w={380} h={190} ukuran={86} /></Benda> : null}
        {sel > 0 ? <>
          <div style={{ position: "absolute", left: 430, top: 650 + 640 - 72 * PX, width: 150 * sel, height: 12 * PX, border: `7px dashed ${warna.kertas}`, boxSizing: "border-box", zIndex: 5 }} />
          <Benda z={6} p={{ x: 310, y: 535, s: taruh(t, 9.35, 0.3) }} w={400} h={110}><Plakat w={400} h={110} ukuran={56} sorot>Selisih 12 juta</Plakat></Benda>
        </> : null}
        <MejaRendah y={1300} />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1640 * (1 - geser)}px)` }}>
        <div style={{ position: "absolute", left: -200, top: -100, width: 1600, height: 2200, backgroundColor: "rgba(6,4,30,0.55)", opacity: malam }} />
        <Benda p={{ x: 110, y: 540, s: 1.15 }} w={210} h={210}><JamDinding jam={17 + 6 * malam} detik={t} /></Benda>
        <Benda p={{ x: 700, y: 900, s: 1.1 }} w={240} h={420} asal="50% 100%"><LampuMeja nyala={malam} /></Benda>
        <SariPanggung t={t} p={{ x: 385, y: 830, s: 1.45 }} raut="lelah" lirik={0.9 * Math.sin(t * 4)} lirikY={0.8} />
        <MejaRendah y={1300} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const d = 11.5 + i * 0.42;
          const p = lintasan(t, [[d, { x: i % 2 ? 1100 : -500, y: 1000, r: 20 }], [d + 0.35, { x: [60, 560, 190, 470, 110, 540][i], y: 1180 + (i % 3) * 30, r: [-7, 6, 4, -5, -3, 8][i] }, 80]]);
          return t > d ? <Benda key={i} z={3 + i} p={p} w={340} h={270}><Lembar judul={i % 2 ? "Tagihan" : "Mutasi"} w={340} h={270} ukuran={50} sorot={i % 3} /></Benda> : null;
        })}
      </div>
    </Adegan>
  );
};

/** Laporan: lapisan uang terpisah. */
const Laporan: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 20.7, 0.9, halus);
  const dp = maju01(t, 23.1, 0.5, halus);
  const ln = maju01(t, 25.1, 0.5, halus);
  const hp = 1 - maju01(t, 19.5, 0.5, halus);
  return (
    <Adegan t={t} dari={15.95} sampai={30.0} masuk="bawah">
      {hp > 0 ? (
        <HpDi x={205 - 1000 * (1 - hp)} y={505} s={0.93}>
          <KepalaToko judul="Laba Rugi" />
          <div style={{ padding: "28px 32px", position: "relative" }}>
            {[["Penjualan", "Rp60.000.000"], ["Modal barang", "Rp41.000.000"], ["Biaya", "Rp6.000.000"]].map(([a, b], i) => <BarisData key={a} garis={i > 0} tinggi={120} ukuran={39} kiri={a} kanan={b} />)}
            <div style={{ marginTop: 40, height: 180, borderRadius: 16, border: `6px solid ${warna.navy}`, backgroundColor: t > 17.6 ? warna.navy : warna.kertas, color: t > 17.6 ? warna.kertas : warna.navy, ...gayaJudul, fontSize: 52, lineHeight: 1.15, display: "flex", alignItems: "center", padding: "0 30px" }}>Penjualan vs<br />Uang Masuk</div>
            <div style={{ position: "absolute", left: 430, top: 530 }}><TitikKlik t={t} klik={17.6} /></div>
          </div>
        </HpDi>
      ) : null}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1640 * hp}px)` }}>
        <Benda p={{ x: 90, y: 700 }} w={260} h={660}><Gelas w={260} t={t} isi={[[60, CAIR.dasar]]} /></Benda>
        <Benda p={{ x: 400, y: 700 }} w={260} h={660}><Gelas w={260} t={t} isi={t < 20.7 ? [[72, CAIR.dasar]] : [[60, CAIR.dasar], [5, CAIR.lunas, 26 * u], [7, CAIR.dp, 60 * u]]} /></Benda>
        <MejaRendah y={1350} />
        <Benda z={3} p={{ x: 70, y: 1386 }} w={300} h={84}><Plakat w={300} h={84} ukuran={42}>Penjualan</Plakat></Benda>
        <Benda z={3} p={{ x: 385, y: 1386 }} w={300} h={84}><Plakat w={300} h={84} ukuran={42}>Uang masuk</Plakat></Benda>
        {t > 20.6 ? <Benda z={4} p={{ x: 120, y: 540, s: taruh(t, 20.65, 0.3) }} w={780} h={100}><Plakat w={780} h={100} ukuran={52} sorot>Kenapa beda Rp12.000.000?</Plakat></Benda> : null}
        {dp > 0 ? <Benda z={5} p={{ x: 690, y: 690, s: taruh(t, 23.15, 0.4) }} w={270} h={210} asal="0 20%"><div style={{ borderLeft: `18px solid ${CAIR.dp}`, borderRadius: 16 }}><KartuAngka judul="DP" angka="7 juta" w={252} h={210} ukuran={72} ukuranJudul={60} /></div></Benda> : null}
        {ln > 0 ? <Benda z={5} p={{ x: 690, y: 930, s: taruh(t, 25.15, 0.4) }} w={270} h={330} asal="0 0"><Kertas style={{ width: 270, height: 330, boxSizing: "border-box", padding: "24px 22px", borderLeft: `18px solid ${CAIR.lunas}`, textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.2, color: warna.tinta }}>Lunas,<br />barang belum<br />tersedia</div><div style={{ ...gayaJudul, fontSize: 68, lineHeight: 1.5, color: warna.navy }}>5 juta</div></Kertas></Benda> : null}
      </div>
    </Adegan>
  );
};

/** Dua kartunya masuk map pesanan. */
const Hasil: React.FC<{ t: number }> = ({ t }) => {
  const masuk = (d: number, x: number): { x: number; y: number; r?: number; s?: number } => lintasan(t, [[d, { x, y: 620, r: x < 400 ? -4 : 4 }], [d + 0.6, { x: 345, y: 960, r: 0, s: 0.8 }, 100]]);
  const tutup = maju01(t, 36.8, 0.5, halus);
  const gelap = maju01(t, 38.2, 0.5);
  return (
    <Adegan t={t} dari={30.05}>
      <Benda p={{ x: 745, y: 860, s: 1.1 }} w={240} h={420} asal="50% 100%"><LampuMeja nyala={1 - gelap} /></Benda>
      <SariPanggung t={t} p={{ x: 60, y: 850, s: 1.25 }} raut={t < 34 ? "biasa" : "senang"} lirik={0.8} lirikY={t < 35.9 ? 0.3 : -0.2} />
      <MejaRendah y={1270} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, zIndex: 2 }} aria-hidden><path d="M300 1000 H480 L510 1040 H800 V1420 H300 Z" fill="#B99A2E" /></svg>
      {t < 33.6 ? <Benda z={3} p={masuk(32.5, 180)} w={330} h={220}><div style={{ borderLeft: `18px solid ${CAIR.dp}`, borderRadius: 16 }}><KartuAngka judul="DP" angka="7 juta" w={312} h={220} ukuran={88} ukuranJudul={60} /></div></Benda> : null}
      {t < 33.9 ? <Benda z={3} p={masuk(32.8, 560)} w={330} h={220}><div style={{ borderLeft: `18px solid ${CAIR.lunas}`, borderRadius: 16 }}><KartuAngka judul="Barang belum ada" angka="5 juta" w={312} h={220} ukuran={88} ukuranJudul={34} /></div></Benda> : null}
      <div style={{ position: "absolute", zIndex: 4, left: 300, top: 1070, width: 500, height: 350, borderRadius: 10, backgroundColor: warna.stabilo, boxShadow: "0 24px 40px -16px rgba(8,6,40,0.9)", transform: `perspective(900px) rotateX(${-16 * (1 - tutup)}deg)`, transformOrigin: "50% 100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: warna.tinta }}>
        <div style={{ ...gayaJudul, fontSize: 56, whiteSpace: "nowrap" }}>Pesanan berjalan</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, marginTop: 16, color: tintaPudar(0.85), opacity: maju01(t, 34.0, 0.3) }}>12 juta, harus selesai</div>
      </div>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["bip", 0.1, 0.18, 1.5], ["ketuk", 0.5, 0.2, 1.4], ["ketuk", 0.9, 0.2, 1.5], ["ketuk", 1.3, 0.2, 1.6], ["sedot", 2.65, 0.2], ["cap", 4.55, 0.32], ["cap", 7.05, 0.36], ["salah", 9.4, 0.26], ["sedot", 10.8, 0.2], ...[0, 1, 2, 3, 4, 5].map((i) => ["kertas", 11.6 + i * 0.42, 0.34, 1 + (i % 3) * 0.08] as EfekSuara), ["saklar", 14.0, 0.28],
  ["sedot", 15.95, 0.22], ["ketuk", 17.6, 0.44], ["sedot", 19.5, 0.2], ["bip", 20.7, 0.28, 0.9], ["sedot", 20.85, 0.34, 0.7], ["ketuk", 23.2, 0.34], ["ketuk", 25.2, 0.34], ["sedot", 30.05, 0.2], ["kertas", 32.6, 0.36], ["kertas", 32.95, 0.36], ["bip", 34.0, 0.22, 1.3], ["cap", 37.2, 0.3], ["saklar", 38.2, 0.4],
];

export const PenjualanUangBeda: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R63-kok-penjualan-dan-uangnya-beda" ajakan={39.18} mundur={39.2} efek={EFEK}
    getar={(t) => sentakan(t, 7.1, 5) + sentakan(t, 37.25, 5)}
    judul={[
      [-1, 2.55, ["Kok penjualan", "dan uangnya beda?"], 100, "beda?"],
      [2.95, 5.8, ["Penjualannya", "60 juta"]],
      [5.89, 8.85, ["Uang masuknya", "72 juta"]],
      [8.98, 10.75, ["Selisihnya", "dari mana?"]],
      [10.95, 15.85, ["Dicocokkan", "sampai malam"]],
      [16.3, 19.4, ["Di Kelolify,", "buka laporannya"]],
      [19.55, 22.95, ["Ditulis", "kenapa beda"]],
      [23.08, 24.95, ["7 juta", "itu DP"]],
      [25.08, 29.95, ["5 juta, barangnya", "belum datang"]],
      [30.35, 33.3, ["Belum jadi", "penjualan"]],
      [33.45, 35.75, ["Masih ada pesanan", "yang harus selesai"]],
      [36.0, AKHIR + 1, ["Uang masuk Anda,", "sudah jadi penjualan?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Cocokkan t={t} /><Laporan t={t} /><Hasil t={t} /></>}
  </RakitReels>
);
