/**
 * R79 · Biaya packing, kok jebol terus? — naskah: `naskah/R79-biaya-packing-jebol.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: gelas ukur biaya berubah kuning di 80%, lalu merah saat lewat batas.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kalender, Kalkulator, lintasan, maju01, Silang, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, Pilihan, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Muncul } from "./reels/kas";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 39.2;
export const DURASI_BIAYA_PACKING = durasiDenganOutro(detik(AKHIR));

/** Gulungan lakban 130 × 130. */
const Lakban: React.FC<{ s?: number }> = ({ s = 130 }) => <svg width={s} height={s} viewBox="0 0 130 130" style={{ display: "block", overflow: "visible" }} aria-hidden><circle cx="65" cy="65" r="63" fill="#B78446" /><circle cx="65" cy="65" r="63" fill="none" stroke="#D3A567" strokeWidth="6" /><circle cx="65" cy="65" r="46" fill="#D3A567" /><circle cx="65" cy="65" r="36" fill={warna.navyGelap} /><path d="M126 50 L150 44 L146 76 L128 74 Z" fill="#D3A567" /></svg>;
/** Gulungan plastik 120 × 150. */
const Plastik: React.FC = () => <svg width="120" height="150" viewBox="0 0 120 150" style={{ display: "block", overflow: "visible" }} aria-hidden><rect x="8" y="14" width="104" height="122" rx="10" fill="#DCE6F2" /><rect x="74" y="14" width="38" height="122" rx="10" fill="#B9C9DD" /><ellipse cx="60" cy="16" rx="52" ry="14" fill="#F2F6FB" /><ellipse cx="60" cy="16" rx="20" ry="6" fill="#8B8FA3" /><path d="M24 44 V120 M42 50 V126" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>;

const TINGGI_GELAS = 560;
/** Gelas ukur 380 × 620. `isi` = bagian dari batas (1 = pas di garis batas, yang letaknya 75% tinggi gelas). */
const Gelas: React.FC<{ t: number; isi: number; label?: boolean }> = ({ t, isi, label = true }) => {
  const h = Math.min(TINGGI_GELAS * 1.01, isi * TINGGI_GELAS * 0.75);
  const c = isi > 1.001 ? "#D4503E" : isi >= 0.8 ? warna.stabilo : "#8E88F0";
  const y = 600 - h;
  const o = 6 * Math.sin(t * 3.4);
  const yb = 600 - TINGGI_GELAS * 0.75;
  return (
    <div style={{ position: "relative", width: 380, height: 620 }}>
      <svg width="380" height="620" viewBox="0 0 380 620" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="190" cy="616" rx="200" ry="12" fill="rgba(8,6,40,0.45)" /><path d="M8 20 V590 Q8 608 26 608 H354 Q372 608 372 590 V20" fill="rgba(255,255,255,0.14)" />
        {h > 4 ? <path d={`M12 ${y + o} Q100 ${y - o * 2} 190 ${y} T368 ${y - o} V590 Q368 604 354 604 H26 Q12 604 12 590 Z`} fill={c} /> : null}
        {[0.25, 0.5, 0.75, 1].map((n) => <path key={n} d={`M8 ${600 - TINGGI_GELAS * 0.75 * n} h${n === 1 ? 0 : 46}`} stroke={warna.kertas} strokeWidth="6" />)}
        <path d="M8 16 V590 Q8 608 26 608 H354 Q372 608 372 590 V16" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="9" strokeLinecap="round" />
        <path d={`M-14 ${yb} H394`} stroke={warna.kertas} strokeWidth="8" strokeDasharray="20 12" />
      </svg>
      {label ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 396, top: yb - 34, fontSize: 42, lineHeight: 1.15, color: warna.kertas, whiteSpace: "nowrap" }}>Batas<br />1 juta</div> : null}
    </div>
  );
};

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.75}>
    <SariPanggung t={t} p={{ x: 570, y: 850, s: 1.4 }} raut="kaget" lirik={-0.9} lirikY={-0.3} />
    <MejaRendah y={1300} />
    <Benda z={3} p={{ x: 110, y: 740, r: 1.2 * Math.sin(t * 16) }} w={380} h={620} asal="50% 100%"><Gelas t={t} isi={1.34} label={false} /></Benda>
    {[0, 1, 2, 3, 4, 5].map((i) => { const u = ((t + 3 + i * 0.36) % 2.16) / 2.16; const kiri = i % 2; return <Benda key={i} z={u < 0.42 ? 2 : 4} p={{ x: 230 + (kiri ? -1 : 1) * 250 * Math.max(0, u - 0.2), y: 640 - 340 * u * (1 - u) + 900 * Math.max(0, u - 0.42) ** 1.6, r: 300 * u * (kiri ? -1 : 1), o: u > 0.94 ? 0 : Math.min(1, u * 8) }} w={130} h={130}>{i % 3 === 2 ? <Plastik /> : <Lakban />}</Benda>; })}
  </Adegan>
);

/** Struk kecil bertulis barangnya. */
const Struk: React.FC<{ nama: string; n: string; w?: number }> = ({ nama, n, w = 300 }) => (
  <Kertas style={{ width: w, height: w * 0.72, boxSizing: "border-box", padding: "18px 22px", borderTop: `12px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: w * 0.15, color: warna.tinta }}>{nama}</div><div style={{ ...gayaJudul, fontSize: w * 0.166, lineHeight: 1.4, color: warna.navy }}>{n}</div><div style={{ height: 12, width: "70%", borderRadius: 6, backgroundColor: warna.mailerTua }} />
  </Kertas>
);

const Beli: React.FC<{ t: number }> = ({ t }) => {
  const d = [4.15, 5.85, 6.3, 6.95, 7.3, 7.65];
  return (
    <Adegan t={t} dari={2.8} sampai={9.0}>
      <SariPanggung t={t} p={{ x: 350, y: 1000, s: 1.3 }} raut={t < 6.8 ? "biasa" : "senang"} lirik={t < 4.8 ? -0.8 : t < 6.8 ? 0.8 : 0} lirikY={-0.5} />
      <MejaRendah y={1400} />
      <Benda z={3} p={{ x: 90, y: 1260, s: 1.1 * (1 - maju01(t, 3.6, 0.3)) + 1.1 * taruh(t, 4.3, 0.3), r: -40 * maju01(t, 3.3, 0.5) }} w={130} h={130}><Lakban /></Benda>
      <Benda z={3} p={{ x: 800, y: 1250, s: 1.1 * (1 - maju01(t, 5.2, 0.3)) + 1.1 * taruh(t, 5.95, 0.3) }} w={120} h={150}><Plastik /></Benda>
      {d.map((m, i) => {
        const nama = ["Lakban", "Plastik", "Lakban lagi", "Plastik", "Lakban", "Plastik"][i];
        return <Benda key={i} z={4 + i} p={lintasan(t, [[m - 0.3, { x: i % 2 ? 1120 : -340, y: 600, r: i % 2 ? 24 : -24 }], [m + 0.1, { x: [80, 380, 660, 190, 520, 370][i], y: [560, 575, 560, 690, 700, 640][i], r: [-5, 2, 6, 4, -4, -2][i] }, 30]])} w={290} h={209}><Struk w={290} nama={nama} n={["Rp35.000", "Rp48.000", "Rp35.000", "Rp52.000", "Rp38.000", "Rp45.000"][i]} /></Benda>;
      })}
    </Adegan>
  );
};

const Jumlah: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 10.1, 1.1, lurus);
  const biasa = maju01(t, 12.6, 0.5, halus);
  return (
    <Adegan t={t} dari={9.05} sampai={14.75} keluar="atas">
      <SariPanggung t={t} p={{ x: 350, y: 1000, s: 1.25 }} raut={t > 11.4 ? "kaget" : "biasa"} lirik={0.4 * Math.sin(t * 4)} lirikY={t > 11.4 ? -0.8 : 0.7} />
      <MejaRendah y={1380} />
      <Benda z={3} p={{ x: 290, y: 1340, s: 0.72 }} w={460} h={230} asal="0 0"><Kalkulator layar={u < 1 ? Math.round(1400 * u).toLocaleString("id-ID") + ".000" : "1.400.000"} tekan={u > 0 && u < 1 ? Math.floor(t * 9) % 9 : -1} /></Benda>
      <div style={{ position: "absolute", left: 80, top: 575, width: 860 }}>
        {[["Bulan ini", 1400000, maju01(t, 11.1, 0.5, halus), "#D4503E"], ["Biasanya", 1000000, biasa, warna.navyTerang]].map(([n, v, m, c], i) => (
          <div key={i} style={{ marginBottom: 26, opacity: Math.min(1, +m * 4) }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.kertas, marginBottom: 10 }}>{n}</div>
            <div style={{ height: 112, borderRadius: 14, width: 860 * (+v / 1400000) * +m, backgroundColor: String(c), overflow: "hidden", ...gayaJudul, fontSize: 64, color: warna.kertas, display: "flex", alignItems: "center", paddingLeft: 30, boxSizing: "border-box", whiteSpace: "nowrap" }}>{rp(+v)}</div>
          </div>
        ))}
      </div>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={14.8} sampai={19.95} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Anggaran Biaya" />
      <div style={{ padding: "28px 32px", position: "relative" }}>
        <Isian label="Kategori" aktif={t > 16.8 && t < 17.7} isi={t > 17.0 ? "Packing" : <span style={{ color: tintaPudar(0.45) }}>Pilih kategori</span>} />
        <Isian style={{ marginTop: 30 }} label="Batas" aktif={t > 17.75 && t < 18.9} isi={ketik(t, 17.95, 0.6, "Rp1.000.000")} />
        <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), margin: "32px 0 12px" }}>Berlaku</div>
        <div style={{ display: "flex", gap: 20 }}><Pilihan w={274} dipilih={t > 19.05 ? 1 : 0}>Tiap bulan</Pilihan><Pilihan w={274} dipilih={0}>Bulan ini saja</Pilihan></div>
        <TombolHP tinggi={116} style={{ marginTop: 40 }}>Simpan</TombolHP>
        <div style={{ position: "absolute", left: 420, top: 135 }}><TitikKlik t={t} klik={16.95} /></div>
        <div style={{ position: "absolute", left: 200, top: 462 }}><TitikKlik t={t} klik={19.05} /></div>
        <div style={{ position: "absolute", left: 330, top: 610 }}><TitikKlik t={t} klik={19.65} /></div>
      </div>
    </HpDi>
  </Adegan>
);

/** Gelas ukur terisi: aman, kuning, merah. */
const Terisi: React.FC<{ t: number }> = ({ t }) => {
  const isi = 0.6 * maju01(t, 21.0, 0.7, halus) + 0.28 * maju01(t, 23.8, 0.6, halus) + 0.2 * maju01(t, 26.0, 0.6, halus);
  const lewat = isi > 1.001;
  const kuning = isi >= 0.8;
  const sisa = Math.round((1 - isi) * 100) * 10000;
  return (
    <Adegan t={t} dari={20.0} sampai={28.05}>
      <SariPanggung t={t} p={{ x: 650, y: 1000, s: 1.08 }} raut={lewat ? "kaget" : kuning ? "biasa" : "senang"} lirik={-0.9} lirikY={-0.2} />
      <MejaRendah y={1340} />
      <Benda z={2} p={{ x: 90, y: 790, r: lewat ? 1.2 * Math.sin(t * 24) * Math.max(0, 1 - (t - 26.3)) : 0 }} w={380} h={620} asal="50% 100%"><Gelas t={t} isi={isi} /></Benda>
      <Muncul t={t} d={20.35} x={70} y={548} w={880} h={190} z={4}><KartuAngka judul={lewat ? "Lewat anggaran" : "Sisa anggaran packing"} angka={rp(Math.abs(sisa))} w={880} h={190} ukuran={98} ukuranJudul={46} sorot={kuning && !lewat} merah={lewat} /></Muncul>
      {[21.0, 23.75, 25.95].map((d, i) => <Benda key={i} z={5} p={lintasan(t, [[d - 0.3, { x: -260, y: 760, r: -20 }], [d, { x: 180, y: 770, r: 6, s: 0.8 }, 30], [d + 0.35, { x: 190, y: 960, r: 20, s: 0.5, o: 0 }]])} w={220} h={158}><Struk w={220} nama={["Lakban", "Plastik", "Lakban"][i]} n={["600.000", "280.000", "200.000"][i]} /></Benda>)}
      <Muncul t={t} d={24.25} sampai={25.85} x={520} y={1375} w={420} h={100} z={6}><Plakat w={420} h={100} ukuran={54} sorot>Hampir habis</Plakat></Muncul>
      <Muncul t={t} d={27.0} x={520} y={1375} w={420} h={100} z={6}><Plakat w={420} h={100} ukuran={54} merah>Peringatan</Plakat></Muncul>
    </Adegan>
  );
};

/** Ketahuannya tengah bulan. */
const Tengah: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={28.1} sampai={34.0}>
    {t < 30.45 ? <>
      <Muncul t={t} d={28.4} sampai={30.1} x={340} y={570} w={340} h={245} z={3}><Struk w={340} nama="Lakban" n="Rp35.000" /></Muncul>
      <Muncul t={t} d={29.7} sampai={30.1} x={610} y={720} z={5}><Centang s={130} /></Muncul>
    </> : null}
    {t > 30.3 ? <>
      <Muncul t={t} d={31.9} x={130} y={600} z={3} s={1.5} asal="0 0"><Kalender kepala="TANGGAL" kini={{ hari: "15" }} /></Muncul>
      <Muncul t={t} d={32.5} x={600} y={600} z={3} s={1.5} asal="0 0"><Kalender kepala="TANGGAL" kini={{ hari: "31" }} /></Muncul>
      <Muncul t={t} d={32.2} x={110} y={945} w={330} h={96} z={4}><Plakat w={330} h={96} ukuran={48} sorot>Sudah tahu</Plakat></Muncul>
      <div style={{ position: "absolute", left: 800, top: 790, zIndex: 5 }}><Silang p={maju01(t, 32.97, 0.4)} sisi={150} /></div>
    </> : null}
    <SariPanggung t={t} p={{ x: 345, y: 1080, s: 1.2 }} raut="senang" lirik={t > 31.9 ? -0.5 : 0} lirikY={-0.8} />
    <MejaRendah y={1440} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.05}>
    <SariPanggung t={t} p={{ x: 560, y: 870, s: 1.4 }} raut="senang" lirik={-0.5} />
    <MejaRendah y={1330} />
    <Benda z={3} p={{ x: 90, y: 760 }} w={380} h={620}><Gelas t={t} isi={0.5} label={false} /></Benda>
    <Benda z={4} p={{ x: 520, y: 1345 }} w={130} h={130}><Lakban /></Benda><Benda z={4} p={{ x: 690, y: 1325 }} w={120} h={150}><Plastik /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["jatuh", 0.15, 0.3], ["jatuh", 0.55, 0.3, 1.1], ["jatuh", 0.95, 0.3], ["jatuh", 1.35, 0.3, 1.2], ["jatuh", 1.8, 0.3], ["sedot", 2.8, 0.2], ["kertas", 4.2, 0.36], ["kertas", 5.9, 0.36, 1.1], ["kertas", 6.35, 0.36, 1.2], ["kertas", 7.0, 0.34], ["kertas", 7.35, 0.34, 1.1], ["kertas", 7.7, 0.34, 1.2], ["sedot", 9.05, 0.2], ...[0, 1, 2, 3, 4].map((i) => ["ketuk", 10.15 + i * 0.2, 0.22, 1.3 + (i % 2) * 0.1] as EfekSuara), ["salah", 11.35, 0.36], ["ketuk", 12.9, 0.3],
  ["sedot", 14.8, 0.22], ["ketuk", 16.95, 0.42], ["ketuk", 18.0, 0.24, 1.3], ["ketuk", 18.25, 0.24, 1.3], ["ketuk", 19.05, 0.42], ["ketuk", 19.65, 0.44], ["sedot", 20.0, 0.2], ["sedot", 21.1, 0.3, 0.8], ["sedot", 23.85, 0.3, 0.9], ["bip", 24.3, 0.34], ["sedot", 26.0, 0.3, 1.0], ["salah", 26.45, 0.4], ["cap", 27.05, 0.4], ["sedot", 28.1, 0.2], ["kertas", 28.45, 0.34], ["bip", 29.75, 0.28, 1.3], ["ketuk", 31.95, 0.34], ["ketuk", 32.55, 0.3], ["kertas", 33.0, 0.3, 1.3], ["sedot", 34.05, 0.2],
];

export const BiayaPackingJebol: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R79-biaya-packing-jebol" ajakan={36.86} mundur={36.88} efek={EFEK}
    getar={(t) => sentakan(t, 11.35, 6) + sentakan(t, 26.45, 9)}
    judul={[
      [-1, 2.7, ["Biaya packing,", "kok jebol terus?"], 104, "jebol"],
      [3.2, 6.75, ["Habis, beli.", "Habis, beli lagi"]],
      [6.85, 8.95, ["Kelihatannya", "cuma puluhan ribu"]],
      [9.5, 12.25, ["Akhir bulan,", "1,4 juta"]],
      [12.34, 14.7, ["Padahal biasanya", "1 juta"]],
      [15.1, 17.7, ["Di Kelolify, buka", "Anggaran"]],
      [17.83, 19.9, ["Batasnya 1 juta", "sebulan"]],
      [20.4, 23.65, ["Sisa anggaran", "langsung kelihatan"]],
      [23.77, 25.75, ["Hampir habis,", "warnanya berubah"]],
      [25.88, 28.0, ["Lewat batas,", "ada peringatan"]],
      [28.5, 30.35, ["Tetap bisa", "dicatat"]],
      [30.49, 33.95, ["Tahunya dari", "tengah bulan"]],
      [34.45, AKHIR + 1, ["Biaya apa yang", "sering jebol?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Beli t={t} /><Jumlah t={t} /><Form t={t} /><Terisi t={t} /><Tengah t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
