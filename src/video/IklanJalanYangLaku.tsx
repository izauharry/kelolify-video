/**
 * R69 · Iklan jalan, yang laku mana? — naskah: `naskah/R69-iklan-jalan-yang-laku-mana.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tiga senar pancing yang kusut terurai sendiri,
 * masing-masing dapat warna, lalu pesanan jatuh ke ember warnanya.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 40.3;
export const DURASI_IKLAN_JALAN = durasiDenganOutro(detik(AKHIR));
const X = [190, 510, 830];
const NAMA = ["Instagram", "TikTok", "Status WA"];
const SENAR = ["#FF8FA3", "#FFE400", "#8FE3B0"];
const HASIL = [11, 3, 6];

/** Pesanan kertas kecil, 110 × 84. */
const Pesanan: React.FC<{ pita?: string }> = ({ pita = warna.mailerTua }) => (
  <div style={{ width: 110, height: 84, borderRadius: 8, backgroundColor: warna.kertas, borderTop: `16px solid ${pita}`, boxSizing: "border-box", padding: "12px 12px", boxShadow: "0 10px 16px -6px rgba(8,6,40,0.8)" }}>{[86, 60].map((w) => <div key={w} style={{ width: w, height: 10, borderRadius: 5, marginBottom: 9, backgroundColor: warna.mailerTua }} />)}</div>
);

const Ember: React.FC<{ warnaIsi: string }> = ({ warnaIsi }) => (
  <svg width="270" height="220" viewBox="0 0 270 220" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="135" cy="216" rx="104" ry="9" fill="rgba(8,6,40,0.45)" /><path d="M20 20 Q135 -120 250 20" fill="none" stroke="#8B8FA3" strokeWidth="9" /><path d="M8 20 H262 L234 214 H36 Z" fill={warnaIsi} /><path d="M196 20 H262 L234 214 H180 Z" fill="rgba(8,6,40,0.14)" /><rect x="0" y="8" width="270" height="26" rx="13" fill={warnaIsi} stroke="rgba(8,6,40,0.25)" strokeWidth="4" />
  </svg>
);

/** Dermaga: tiga joran, senar, air. `kusut` 1..0, `warnai` 0..1, `dalam` = ujung senar. Permukaan papan di y = 900. */
const Dermaga: React.FC<{ t: number; kusut: number; warnai?: number; dalam?: number; tarik?: number; papan?: number[]; children?: React.ReactNode; depan?: React.ReactNode }> = ({ t, kusut, warnai = 0, dalam = 1330, tarik = 0, papan = [1, 1, 1], children, depan }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, overflow: "hidden" }}>{children}</div>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
      <rect x="-400" y="1050" width="1900" height="1100" fill="#3F8FC4" opacity="0.42" />
      {[0, 1, 2].map((b) => <path key={b} d={`M-400 ${1050 + b * 150} ${Array.from({ length: 20 }, (_, i) => `q50 ${(b ? 12 : 18) * Math.sin(t * 2 + b)} 100 0`).join(" ")}`} fill="none" stroke="#CFE8F8" strokeWidth={b ? 5 : 9} opacity={b ? 0.3 : 0.85} />)}
      {[40, 350, 670, 990].map((x) => <rect key={x} x={x - 20} y="930" width="40" height="230" fill="#7A4E2C" />)}
      <rect x="-400" y="890" width="1900" height="52" fill="#A8713F" /><rect x="-400" y="890" width="1900" height="13" fill="#C98F58" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-20 + i * 140} y="903" width="5" height="39" fill="#7A4E2C" />)}
      {X.map((x, i) => {
        const g = 5 * Math.sin(t * 3 + i);
        const ujung: [number, number] = [x + 66, 640 + tarik * 30 + g];
        const k = kusut;
        const bawah = dalam - tarik * 190 + g;
        const ke = x + (i === 0 ? 300 : i === 1 ? 60 : -330) * k + 66 * (1 - k);
        const d = `M${ujung[0]} ${ujung[1]} C${ujung[0]} 820 ${x + 66 + [520, -360, -560][i] * k} ${1010 + 30 * k} ${x + 66 + [180, 260, -260][i] * k} 1120 S${x + 66 + [-180, -330, 260][i] * k} ${bawah - 150} ${ke} ${bawah}`;
        const c = warnai > i / 3 ? SENAR[i] : warna.kertas;
        return (
          <g key={i}>
            <path d={`M${x - 50} 896 Q${x - 10} 740 ${ujung[0]} ${ujung[1]}`} fill="none" stroke="#5E411F" strokeWidth="15" strokeLinecap="round" /><path d={`M${x - 50} 896 L${x - 34} 836`} stroke={warna.stabilo} strokeWidth="22" strokeLinecap="round" />
            <path d={d} fill="none" stroke={c} strokeWidth={warnai > i / 3 ? 9 : 6} strokeLinecap="round" />
            <path d={`M${ke} ${bawah} v30 a20 20 0 0 1 -38 6`} fill="none" stroke="#DDE1EC" strokeWidth="8" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
    {NAMA.map((n, i) => papan[i] > 0 ? <Benda key={n} z={3} p={{ x: X[i] - 145, y: 930, s: papan[i] }} w={290} h={86}><Plakat w={290} h={86} ukuran={46}>{n}</Plakat></Benda> : null)}
    {depan}
  </>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.55}>
    <Dermaga t={t} kusut={1} papan={[0, 0, 0]}><SariPanggung t={t} p={{ x: 560, y: 575, s: 0.95 }} raut="kaget" lirik={0.9 * Math.sin(t * 3)} lirikY={0.8} /></Dermaga>
  </Adegan>
);

/** Papan nama ditancap, lalu dua puluh pesanan terangkat sekaligus. */
const Menebak: React.FC<{ t: number }> = ({ t }) => {
  const tarik = maju01(t, 8.6, 0.7, halus);
  const n = Math.round(20 * maju01(t, 8.9, 0.7, lurus));
  return (
    <Adegan t={t} dari={2.6} sampai={14.3} keluar="atas">
      <Dermaga
        t={t} kusut={1} tarik={tarik} papan={[taruh(t, 4.1, 0.35), taruh(t, 4.65, 0.35), taruh(t, 5.75, 0.35)]}
        depan={<>
          {Array.from({ length: n }, (_, i) => <Benda key={i} z={4} p={{ x: 300 + ((i * 137) % 380) + 6 * Math.sin(t * 3 + i), y: 1070 + ((i * 83) % 250) + 40 * (1 - taruh(t, 8.9 + i * 0.035, 0.3)), r: ((i * 47) % 50) - 25 }} w={110} h={84}><Pesanan /></Benda>)}
          {t > 9.0 ? <Benda z={6} p={{ x: 250, y: 1370, s: taruh(t, 9.15, 0.35) }} w={520} h={110}><Plakat w={520} h={110} ukuran={62} sorot>20 pesanan</Plakat></Benda> : null}
          {t > 10.9 ? [0, 1, 2].map((i) => <Benda key={i} z={6} p={{ x: X[i] - 40, y: 740 - 20 * Math.abs(Math.sin(t * 3 + i)), s: taruh(t, 11.0 + i * 0.25, 0.3) }} w={80} h={80}><div style={{ ...gayaJudul, width: 80, height: 80, borderRadius: 40, textAlign: "center", fontSize: 58, lineHeight: "74px", color: warna.tinta, backgroundColor: warna.stabilo }}>?</div></Benda>) : null}
        </>}
      >
        <SariPanggung t={t} p={{ x: 560, y: 575, s: 0.95 }} raut={t < 6.5 ? "biasa" : t < 10 ? "senang" : "lelah"} lirik={t < 4.6 ? -0.8 : t < 5.4 ? 0 : t < 8 ? 0.8 : 0.9 * Math.sin(t * 3)} lirikY={0.7} />
      </Dermaga>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={14.35} sampai={21.5} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Link Kampanye (UTM)" />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 12 }}>Kanal</div>
        {["Iklan Meta (FB/IG)", "Iklan TikTok", "Status WhatsApp"].map((k, i) => { const a = i === 0 && t > 17.0; return <div key={k} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, height: 100, marginBottom: 14, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", backgroundColor: a ? warna.navy : warna.kertas, color: a ? warna.kertas : warna.tinta }}>{k}<span style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: [SENAR[0], SENAR[1], SENAR[2]][i], border: `4px solid ${warna.kertas}` }} /></div>; })}
        <Isian style={{ marginTop: 22 }} label="Nama kampanye" aktif={t > 17.9 && t < 19.3} isi={ketik(t, 18.1, 0.8, "gamis-januari")} />
        <TombolHP tinggi={118} style={{ marginTop: 34, fontSize: 50 }}>{t > 19.65 ? <><Centang s={60} />&nbsp; Link tersalin</> : "Salin Link"}</TombolHP>
        <div style={{ position: "absolute", left: 420, top: 130 }}><TitikKlik t={t} klik={17.0} /></div>
        <div style={{ position: "absolute", left: 330, top: 700 }}><TitikKlik t={t} klik={19.6} /></div>
      </div>
    </HpDi>
    {t > 20.1 ? <Benda z={6} p={{ x: 170, y: 1385 + 300 * (1 - taruh(t, 20.2, 0.35)) }} w={680} h={120}><Plakat w={680} h={120} ukuran={50} sorot>Pasang di iklannya</Plakat></Benda> : null}
  </Adegan>
);

/** Senarnya terurai dan berwarna, pesanan menempel di senarnya. */
const Urai: React.FC<{ t: number }> = ({ t }) => {
  const urai = maju01(t, 21.95, 0.9, halus);
  return (
    <Adegan t={t} dari={21.55} sampai={26.85}>
      <Dermaga
        t={t} kusut={1 - urai} warnai={maju01(t, 22.1, 0.8, lurus)}
        depan={<>
          {X.map((x, i) => t > 22.5 ? <Benda key={i} z={4} p={{ x: x - 75, y: 1050, s: taruh(t, 22.6 + i * 0.2, 0.3) }} w={280} h={70}><div style={{ ...gayaSemiPadat, fontWeight: 800, width: 280, textAlign: "center" }}><span style={{ fontSize: 40, lineHeight: "66px", padding: "6px 22px 10px", borderRadius: 34, backgroundColor: SENAR[i], color: warna.tinta }}>link {i + 1}</span></div></Benda> : null)}
          {X.flatMap((x, i) => Array.from({ length: [4, 2, 3][i] }, (_, k) => { const d = 23.4 + k * 0.2 + i * 0.08; return t > d ? <Benda key={`${i}${k}`} z={5} p={{ x: x + 11 + (k % 2 ? 34 : -34), y: 1150 + k * 62 + 260 * (1 - maju01(t, d, 0.4)), r: k % 2 ? 7 : -7 }} w={110} h={84}><Pesanan pita={SENAR[i]} /></Benda> : null; }))}
          {t > 25.1 ? <Benda z={8} p={{ x: 130, y: 1400 + 400 * (1 - taruh(t, 25.3, 0.4)) - 20 }} w={760} h={110}><Plakat w={760} h={110} ukuran={56}><Centang s={66} />Masuk Laporan Iklan</Plakat></Benda> : null}
        </>}
      >
        <SariPanggung t={t} p={{ x: 560, y: 575, s: 0.95 }} raut={t < 22.3 ? "kaget" : "senang"} lirik={0.8 * Math.sin(t * 2)} lirikY={0.8} />
      </Dermaga>
    </Adegan>
  );
};

/** Ember per iklan, lalu laporannya. Urutan narasi: Instagram, status WA, TikTok. */
const Laporan: React.FC<{ t: number }> = ({ t }) => {
  const d0 = [27.1, 30.3, 28.95];
  const pilih = t > 32.3;
  return (
    <Adegan t={t} dari={26.9} sampai={34.75}>
      {X.map((x, i) => {
        const jumlah = Math.round(HASIL[i] * maju01(t, d0[i], [1.3, 0.5, 0.8][i], lurus));
        return (
          <div key={i}>
            <Benda p={{ x: x - 175, y: 540, s: taruh(t, d0[i] - 0.05, 0.3) }} w={330} h={84}><div style={{ ...gayaSemiPadat, fontWeight: 700, textAlign: "center", fontSize: 50, color: warna.kertas }}>{NAMA[i]}</div></Benda>
            {Array.from({ length: HASIL[i] }, (_, k) => { const d = d0[i] + (k / HASIL[i]) * [1.3, 0.5, 0.8][i]; const u = maju01(t, d, 0.35, lurus); return u > 0 && u < 1 ? <Benda key={k} z={2} p={{ x: x - 65, y: 640 + 320 * u * u, r: 160 * u }} w={110} h={84}><Pesanan pita={SENAR[i]} /></Benda> : null; })}
            {jumlah > 0 ? <div style={{ position: "absolute", left: x - 100, top: 900, zIndex: 1 }}>{[0, 1, 2].map((k) => k < Math.ceil(jumlah / 4) ? <div key={k} style={{ position: "absolute", left: 10 + k * 34, top: -18 - (k % 2) * 18, transform: `rotate(${k * 12 - 12}deg)` }}><Pesanan pita={SENAR[i]} /></div> : null)}</div> : null}
            <Benda z={3} p={{ x: x - 145, y: 930, s: pilih && i === 0 ? 1 + 0.06 * Math.sin(maju01(t, 33.4, 0.5, lurus) * Math.PI) : 1 }} w={270} h={220}><div style={{ position: "relative" }}><Ember warnaIsi={SENAR[i]} /><div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 64, textAlign: "center", fontSize: 108, lineHeight: 1.1, color: warna.tinta, fontVariantNumeric: "tabular-nums" }}>{jumlah}</div></div></Benda>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: -400, width: 1900, top: 1150, height: 52, backgroundColor: "#A8713F", borderTop: "13px solid #C98F58" }} /><div style={{ position: "absolute", left: -400, width: 1900, top: 1215, height: 1000, backgroundColor: "#120E4A" }} />
      {pilih ? <Benda z={6} p={{ x: 90, y: 1240 + 400 * (1 - taruh(t, 32.4, 0.4)) }} w={840} h={220}>
        <Kertas style={{ width: 840, height: 220, boxSizing: "border-box", padding: "26px 36px", whiteSpace: "nowrap" }}>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42, color: tintaPudar(0.75) }}>Minggu depan</div>
          <div style={{ ...gayaJudul, fontSize: 64, lineHeight: 1.4, color: warna.navy, display: "flex", alignItems: "center", gap: 24 }}>Tambah iklan <span style={{ backgroundColor: SENAR[0], color: warna.tinta, padding: "0 18px 6px", borderRadius: 10, transform: `scale(${taruh(t, 33.3, 0.3)})` }}>Instagram</span></div>
        </Kertas>
      </Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [[35.4, { x: 400, y: 830 }], [36.3, { x: 175, y: 980, r: -20 }, 130], [37.4, { x: 205, y: 1260, r: 0 }]]);
  return (
    <Adegan t={t} dari={34.8}>
      <Dermaga t={t} kusut={0} warnai={1} depan={t > 35.3 ? <Benda z={5} p={p} w={110} h={110}><svg width="110" height="110" viewBox="0 0 110 110" style={{ overflow: "visible" }} aria-hidden><circle cx="55" cy="55" r="46" fill={warna.stabilo} stroke="#B59A00" strokeWidth="6" /><path d="M34 46 V66 L72 78 V34 Z" fill={warna.tinta} /><path d="M42 68 L48 86" stroke={warna.tinta} strokeWidth="9" strokeLinecap="round" /></svg></Benda> : null}>
        <SariPanggung t={t} p={{ x: 560, y: 575, s: 0.95 }} raut="senang" lirik={-0.8} lirikY={0.6} />
      </Dermaga>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 0.1, 0.24, 0.8], ["bip", 1.2, 0.18, 0.8], ["sedot", 2.6, 0.2], ["jatuh", 4.15, 0.32], ["jatuh", 4.7, 0.32, 1.1], ["jatuh", 5.8, 0.32, 1.2], ["sedot", 8.6, 0.36, 0.7], ...[0, 1, 2, 3, 4, 5, 6].map((i) => ["kertas", 8.95 + i * 0.1, 0.26, 1 + i * 0.05] as EfekSuara), ["ketuk", 9.2, 0.34], ["salah", 11.05, 0.24],
  ["sedot", 14.35, 0.22], ["ketuk", 17.0, 0.42], ...[18.15, 18.35, 18.55, 18.75].map((d) => ["ketuk", d, 0.16, 1.5] as EfekSuara), ["ketuk", 19.6, 0.44], ["bip", 19.7, 0.28, 1.3], ["ketuk", 20.25, 0.28], ["sedot", 21.55, 0.2], ["sedot", 21.95, 0.44, 1.2], ["bip", 22.6, 0.26, 1], ["bip", 22.8, 0.26, 1.26], ["bip", 23.0, 0.26, 1.5], ["kertas", 23.5, 0.3], ["kertas", 23.9, 0.3, 1.1], ["ketuk", 25.35, 0.3],
  ["sedot", 26.9, 0.2], ...Array.from({ length: 11 }, (_, i) => ["ketuk", 27.4 + i * 0.118, 0.22, 1 + i * 0.04] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["ketuk", 29.25 + i * 0.133, 0.22, 1 + i * 0.05] as EfekSuara), ...[30.6, 30.77, 30.94].map((d, i) => ["ketuk", d, 0.22, 1 + i * 0.06] as EfekSuara), ["kertas", 32.5, 0.36], ["cap", 33.35, 0.3, 1.2], ["sedot", 34.8, 0.2], ["jatuh", 36.5, 0.26, 1.3],
];

export const IklanJalanYangLaku: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R69-iklan-jalan-yang-laku-mana" ajakan={37.82} mundur={37.9} efek={EFEK}
    getar={(t) => sentakan(t, 8.95, 5)}
    judul={[
      [-1, 2.5, ["Iklan jalan,", "yang laku mana?"], 104, "mana?"],
      [2.9, 7.9, ["Iklannya ada", "di mana-mana"]],
      [8.1, 10.2, ["Pesanannya", "masuk"]],
      [10.34, 14.25, ["Dari iklan", "yang mana?"]],
      [14.7, 16.6, ["Di Kelolify, buat", "Link Kampanye"]],
      [16.71, 19.45, ["Pilih kanal,", "isi namanya"]],
      [19.59, 21.45, ["Salin,", "lalu pasang"]],
      [21.8, 23.3, ["Tiap iklan", "punya link sendiri"]],
      [23.48, 26.8, ["Pesanannya", "ikut tercatat"]],
      [27.1, 31.5, ["Ketahuan", "dari mana saja"]],
      [31.61, 34.7, ["Tahu mana", "yang ditambah"]],
      [35.05, AKHIR + 1, ["Iklan Anda, yang bawa", "pesanan yang mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Menebak t={t} /><Form t={t} /><Urai t={t} /><Laporan t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
