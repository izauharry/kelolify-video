/**
 * R57 · Mau jadi reseller, tanya syarat terus? — naskah: `naskah/R57-mau-jadi-reseller-tanya-syarat-terus.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kursi tunggu berubah jadi bilik foto, tiap calon reseller
 * masuk sendiri lalu keluar membawa kartunya.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Koin, MejaRendah, Plakat, Sakelar } from "./reels/benda";
import { ChatBesar, cepat, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 40.4;
export const DURASI_TANYA_SYARAT = durasiDenganOutro(detik(AKHIR));
const CALON: [WarnaKain, WarnaKain, string][] = [["olive", "krem", "Rina"], ["mocca", "sage", "Dewi"], ["navy", "dusty", "Nur"]];

/** Kursi tunggu, 260 × 300; dudukan di y 170. */
const Kursi: React.FC = () => (
  <svg width="260" height="300" viewBox="0 0 260 300" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="30" y="0" width="200" height="150" rx="26" fill={warna.navyTerang} /><rect x="14" y="160" width="232" height="40" rx="18" fill="#574FCB" />
    <path d="M44 200 V296 M216 200 V296" stroke={warna.mailerTua} strokeWidth="14" strokeLinecap="round" />
  </svg>
);
/** Calon reseller duduk di kursi, 260 × 430. */
const Duduk: React.FC<{ i: number; kesal?: boolean; tidur?: number; kosong?: boolean }> = ({ i, kesal, tidur = 0, kosong }) => (
  <div style={{ position: "relative", width: 260, height: 430 }}>
    <div style={{ position: "absolute", top: 130 }}><Kursi /></div>
    {kosong ? null : <><div style={{ position: "absolute", left: 20, top: 46, transform: `rotate(${12 * tidur}deg)`, transformOrigin: "50% 100%" }}><Orang warnaKain={CALON[i][0]} baju={CALON[i][1]} badan={14} kesal={kesal} /></div><svg width="260" height="430" viewBox="0 0 260 430" style={{ position: "absolute", inset: 0 }} aria-hidden>{[80, 180].map((x) => <path key={x} d={`M${x} 312 V406 h${x < 130 ? -20 : 20}`} stroke={warna.navyGelap} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none" />)}</svg></>}
  </div>
);
/** Lantai ruang tunggu. */
const Lantai: React.FC<{ y: number }> = ({ y }) => <div style={{ position: "absolute", left: -500, width: 2100, top: y, height: 1000, backgroundColor: "#1B1664", borderTop: `10px solid ${warna.navyTerang}` }} />;

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.95}>
    <Lantai y={1330} />
    {CALON.map((c, i) => (
      <div key={c[2]}>
        <Benda z={2} p={{ x: 62 + i * 304, y: 935 - 10 * Math.abs(Math.sin(t * 6 + i)) * (t > 0.3 ? 1 : 0), s: 1.12 }} w={260} h={430} asal="0 0"><Duduk i={i} /></Benda>
        <Benda z={4} p={{ x: 52 + i * 306, y: 720 - i * 50 + 5 * Math.sin(t * 3 + i), s: 0.3 + 0.7 * taruh(t + (i ? 0 : 1), i ? 0.35 * i - 0.1 : 0, 0.35), o: i && t < 0.35 * i - 0.1 ? 0 : 1 }} w={300} h={170} asal="40% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 292, boxSizing: "border-box", padding: "20px 24px 24px", borderRadius: "30px 30px 30px 8px", backgroundColor: warna.kertas, fontSize: 46, lineHeight: 1.15, color: warna.tinta, boxShadow: "0 24px 40px -14px rgba(8,6,40,0.85)" }}>Syaratnya<br />apa, Kak?</div></Benda>
      </div>
    ))}
  </Adegan>
);

const SYARAT: [string, number][] = [["Kirim syarat", 6.0], ["Tunggu data", 7.1], ["Tunggu transfer", 8.35]];
const Gulungan: React.FC<{ t: number }> = ({ t }) => {
  const buka = maju01(t, 5.6, 0.7, halus);
  return (
    <Adegan t={t} dari={3.0} sampai={9.65}>
      <SariPanggung t={t} p={{ x: 560, y: 760, s: 1.5 }} raut={t < 7 ? "senang" : "lelah"} lirik={-0.8} lirikY={t < 5.5 ? 0 : 0.5} />
      <Benda p={{ x: 60, y: 870, s: 1.45 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={100} /></Benda>
      <MejaRendah y={1230} />
      {t < 5.6 ? <Benda z={6} p={{ x: 70, y: 620, s: taruh(t, 3.3, 0.35) }} w={700} h={180} asal="20% 100%"><ChatBesar pesan="Kak, cara jadi reseller?" w={700} ukuran={56} /></Benda> : null}
      {buka > 0 ? (
        <Benda z={5} p={{ x: 380, y: 1018 }} w={470} h={600}>
          <div style={{ position: "absolute", left: 20, top: 24, width: 430, height: 430 * buka, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 50px -16px rgba(8,6,40,0.85)" }}>
            <div style={{ ...gayaJudul, fontSize: 50, color: warna.navy, padding: "22px 34px 4px" }}>Syarat</div>
            {SYARAT.map(([s, d]) => <div key={s} style={{ ...gayaSemiPadat, fontWeight: 700, height: 108, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", fontSize: 43, color: warna.tinta, whiteSpace: "nowrap", borderTop: `4px solid ${warna.mailerTua}`, backgroundColor: t > d && t < d + 1.15 ? warna.stabilo : undefined }}>{s}</div>)}
          </div>
          {[0, 24 + 430 * buka].map((y, i) => <div key={i} style={{ position: "absolute", left: 0, top: y - 10, width: 470, height: 40, borderRadius: 20, backgroundColor: "#CDA46B", borderBottom: "8px solid #A77C48", boxSizing: "border-box" }} />)}
        </Benda>
      ) : null}
    </Adegan>
  );
};

const Campur: React.FC<{ t: number }> = ({ t }) => {
  const tidur = maju01(t, 12.9, 0.6, halus);
  return (
    <Adegan t={t} dari={9.7} sampai={15.3} keluar="atas">
      <Lantai y={940} />
      {CALON.map((c, i) => <Benda key={c[2]} z={1} p={{ x: 90 + i * 290, y: 620, s: 0.84 * taruh(t, [10.5, 10.7, 10.9][i] - 0.2, 0.3) }} w={260} h={430} asal="50% 90%"><Duduk i={i} kesal={i < 2 && t > 12} tidur={i === 2 ? tidur : 0} /></Benda>)}
      {tidur > 0 ? [0, 1, 2].map((k) => { const u = (t * 0.7 + k / 3) % 1; return <div key={k} style={{ ...gayaJudul, position: "absolute", zIndex: 3, left: 850 + 60 * u, top: 660 - 130 * u, fontSize: 40 + 34 * u, color: warna.kertas, opacity: tidur * Math.sin(u * Math.PI) }}>z</div>; }) : null}
      <div style={{ position: "relative", zIndex: 2 }}><MejaRendah y={1130} /></div>
      {CALON.map((c, i) => {
        const d = 11.9 + i * 0.28;
        const p = lintasan(t, [[d, { x: 130 + i * 290, y: 880, r: 0, s: 0.5 }], [d + 0.45, { x: 90 + i * 250, y: 1200 + (i % 2) * 40, r: [-9, 6, -4][i] }, 90]]);
        return t > d ? <Benda key={c[2]} z={4 + i} p={p} w={330} h={220}><Kertas style={{ width: 330, height: 220, boxSizing: "border-box", padding: "20px 26px" }}><div style={{ ...gayaSemiPadat, fontSize: 32, color: tintaPudar(0.7) }}>Data calon</div><div style={{ ...gayaJudul, fontSize: 52, color: warna.navy }}>{c[2]}</div><div style={{ ...gayaBadan, fontSize: 32, color: warna.tinta }}>08•• •••• ••••</div></Kertas></Benda> : null;
      })}
      {t > 13.55 ? <Benda z={9} p={{ x: 330, y: 1020, s: taruh(t, 13.65, 0.35) }} w={620} h={170} asal="90% 0%"><ChatBesar nama="Nur, kemarin" pesan="Kak, aku belum dibalas" w={620} ukuran={50} /></Benda> : null}
    </Adegan>
  );
};

const Mandiri: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.35} sampai={22.9} masuk="bawah">
    <SariPanggung t={t} p={{ x: -30, y: 930, s: 1.25 }} raut="senang" lirik={0.9} lirikY={-0.2} />
    <MejaRendah y={1400} />
    <HpDi x={270} y={515} s={0.84}>
      <KepalaToko judul="Grup Pelanggan" />
      <div style={{ padding: "30px 30px" }}>
        <div style={{ ...gayaJudul, fontSize: 62, color: warna.tinta, marginBottom: 22 }}>Reseller</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", display: "flex", alignItems: "center", gap: 20, borderRadius: 16, backgroundColor: warna.kertas, padding: "30px 26px", fontSize: 50, lineHeight: 1.15, color: warna.tinta }}><span style={{ flex: 1 }}>Pendaftaran<br />Mandiri</span><div style={{ transform: "scale(1.2)" }}><Sakelar nyala={maju01(t, 18.25, 0.2)} /></div><div style={{ position: "absolute", left: 506, top: 86 }}><TitikKlik t={t} klik={18.2} /></div></div>
        <div style={{ opacity: maju01(t, 18.6, 0.3), transform: `translateY(${40 * (1 - maju01(t, 18.6, 0.35))}px)` }}>
          <Isian style={{ marginTop: 34 }} label="Top-up saldo minimal" aktif={t > 19.5} tinggi={130} isi={<span style={{ fontSize: 66, fontWeight: 800 }}>{ketik(t, 21.25, 0.7, "Rp500.000")}</span>} />
          <div style={{ ...gayaSemiPadat, fontSize: 38, lineHeight: 1.35, color: tintaPudar(0.75), marginTop: 28 }}>Calon reseller daftar sendiri dari website toko Anda.</div>
        </div>
      </div>
    </HpDi>
  </Adegan>
);

/** Kartu reseller berfoto, 300 × 190. */
const Kartu: React.FC<{ i: number; aktif?: number; nama?: string }> = ({ i, aktif = 0, nama }) => (
  <div style={{ position: "relative", width: 300, height: 190, borderRadius: 16, backgroundColor: warna.kertas, boxShadow: "0 20px 34px -12px rgba(8,6,40,0.85)", overflow: "hidden" }}>
    <div style={{ height: 40, backgroundColor: warna.navyTerang }} />
    <div style={{ position: "absolute", left: 18, top: 54, width: 104, height: 120, borderRadius: 10, overflow: "hidden", backgroundColor: warna.navyLembut }}><div style={{ transform: "translate(-2px, 6px) scale(0.5)", transformOrigin: "0 0" }}><Orang warnaKain={CALON[i][0]} baju={CALON[i][1]} /></div></div>
    <div style={{ ...gayaJudul, position: "absolute", left: 138, top: 56, fontSize: 44, color: warna.tinta }}>{nama ?? CALON[i][2]}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 138, top: 116, fontSize: 32, color: warna.navy }}>Reseller</div>
    {aktif > 0 ? <div style={{ position: "absolute", right: 8, top: 6, transform: `scale(${aktif})` }}><Centang s={52} /></div> : null}
  </div>
);

/** Bilik foto, 480 × 800. `tirai` 0 tertutup, 1 terbuka. */
const Bilik: React.FC<{ tirai: number; kilat: number; children?: React.ReactNode }> = ({ tirai, kilat, children }) => (
  <div style={{ position: "relative", width: 480, height: 800 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 24, backgroundColor: "#574FCB", border: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
    <div style={{ ...gayaJudul, position: "absolute", left: 40, right: 40, top: 30, height: 96, borderRadius: 14, backgroundColor: warna.stabilo, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>Daftar sendiri</div>
    <div style={{ position: "absolute", left: 50, top: 150, width: 380, height: 640, overflow: "hidden", backgroundColor: "#FFF6C2" }}>
      {children}
      {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 64 * (1 - 0.78 * tirai), top: 0, width: 66 * (1 - 0.7 * tirai), height: 470, backgroundColor: i % 2 ? "#B5443A" : "#C9564B", borderRadius: "0 0 12px 12px" }} />)}
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#FFFFFF", opacity: kilat * 0.9 }} />
    </div>
  </div>
);

const MASUK = [23.55, 24.95, 26.3];
const LANGKAH: [string, number][] = [["Pilih level", 25.05], ["Isi alamat", 26.15], ["Kirim bukti top-up", 27.0]];
const Foto: React.FC<{ t: number }> = ({ t }) => {
  const berdiri = taruh(t, 23.0, 0.45);
  const ke = MASUK.filter((d) => t >= d).length - 1;
  const d = ke >= 0 ? MASUK[ke] : 99;
  const KILAT = [0.62, 0.8];
  const kilat = KILAT.reduce((n, k) => n + Math.max(0, 1 - Math.abs(t - d - k) / 0.07), 0);
  const tirai = ke < 0 ? 1 : 1 - maju01(t, d + 0.28, 0.15) + maju01(t, d + 0.95, 0.15);
  const x = lintasan(t, [[d, { x: -260, y: 0 }], [d + 0.3, { x: 180, y: 0 }], [d + 1.0, { x: 180, y: 0 }], [d + 1.4, { x: 760, y: 0 }]]).x;
  const jalan = (t > d && t < d + 0.3) || t > d + 1.0;
  return (
    <Adegan t={t} dari={22.95} sampai={28.4} masuk="kanan">
      <Lantai y={1320} />
      <Benda z={2} p={{ x: 60, y: 540 + sentakan(t, 23.35, 8), s: berdiri }} w={480} h={800} asal="50% 100%"><Bilik tirai={Math.min(1, Math.max(0, tirai))} kilat={Math.min(1, kilat)}>{ke >= 0 && x > -200 && x < 420 ? <div style={{ position: "absolute", left: x - 180 + 20, top: 290 - (jalan ? 14 * Math.abs(Math.sin(t * 16)) : 0), transform: "scale(1.5)", transformOrigin: "0 0" }}><Orang warnaKain={CALON[ke][0]} baju={CALON[ke][1]} badan={100} /></div> : null}</Bilik></Benda>
      {LANGKAH.map(([s, a], i) => <Benda key={s} z={5} p={{ x: 575, y: 560 + i * 116, s: taruh(t, a, 0.35) }} w={385} h={100} asal="0% 50%"><Plakat w={385} h={100} ukuran={40} sorot={i === LANGKAH.filter((l) => t > l[1]).length - 1}>{s}</Plakat></Benda>)}
      {MASUK.map((m, i) => {
        const a = m + 1.0;
        const p = lintasan(t, [[a, { x: 330, y: 1120, s: 0.5 }], [a + 0.4, { x: 620 + (i % 2) * 20, y: 1240 - i * 130, r: [-4, 3, -2][i], s: 1.05 }, 120]]);
        return t > a ? <Benda key={m} z={6 + i} p={p} w={300} h={190}><Kartu i={i} /></Benda> : null;
      })}
    </Adegan>
  );
};

const Setuju: React.FC<{ t: number }> = ({ t }) => {
  const ok = t > 30.4;
  const isi = Math.round(500_000 * maju01(t, 32.75, 1.0, lurus));
  const KOIN = Array.from({ length: 8 }, (_, i) => 32.5 + i * 0.14);
  return (
    <Adegan t={t} dari={28.45} sampai={35.05}>
      <SariPanggung t={t} p={{ x: 660, y: 960, s: 1.35 }} raut="senang" lirik={-0.8} lirikY={t < 31 ? -0.2 : -0.5} />
      <MejaRendah y={1400} />
      <HpDi x={60} y={515} s={0.8}>
        <KepalaToko judul="Top-up masuk" />
        <div style={{ padding: "30px 30px" }}>
          <div style={{ borderRadius: 20, backgroundColor: warna.kertas, padding: "30px 30px" }}>
            <div style={{ ...gayaJudul, fontSize: 62, color: warna.tinta }}>Rina</div>
            <div style={{ ...gayaSemiPadat, fontSize: 40, color: tintaPudar(0.75) }}>Daftar jadi Reseller</div>
            <div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.3, color: warna.navy }}><span style={{ backgroundColor: t > 29.1 && !ok ? warna.stabilo : undefined, color: t > 29.1 && !ok ? warna.tinta : undefined, padding: "0 12px", marginLeft: -12 }}>Rp500.000</span></div>
            <TombolHP tinggi={136} style={{ marginTop: 20, fontSize: 58, position: "relative", ...(ok ? { backgroundColor: "#D7EBDB", color: "#33723F" } : {}) }}>{ok ? "Disetujui" : "Setujui"}<div style={{ position: "absolute", left: 270, top: 68 }}><TitikKlik t={t} klik={30.35} /></div></TombolHP>
          </div>
          <div style={{ borderRadius: 20, backgroundColor: warna.navy, color: warna.kertas, padding: "26px 30px", marginTop: 30, opacity: maju01(t, 32.3, 0.3) }}><div style={{ ...gayaSemiPadat, fontSize: 40 }}>Saldo Rina</div><div style={{ ...gayaJudul, fontSize: 88, lineHeight: 1.15, fontVariantNumeric: "tabular-nums" }}>{rp(isi)}</div></div>
        </div>
      </HpDi>
      <Benda z={6} p={{ x: 625, y: 600 + sentakan(t, 31.95, 9), s: 1.1 * taruh(t, 28.8, 0.35), r: 3 }} w={300} h={190} asal="50% 50%"><div style={{ position: "relative" }}><Kartu i={0} />{t > 31.8 ? <div style={{ ...gayaJudul, position: "absolute", left: 124, top: 150, fontSize: 52, color: "#33723F", border: "8px solid #33723F", borderRadius: 12, padding: "0 20px", backgroundColor: "rgba(255,255,255,0.88)", transform: `rotate(-9deg) scale(${1.9 - 0.9 * maju01(t, 31.8, 0.15, cepat)})` }}>AKTIF</div> : null}</div></Benda>
      {KOIN.map((d, i) => t > d && t < d + 0.5 ? <Benda key={d} z={8} p={lintasan(t, [[d, { x: 1020, y: 860 + (i % 3) * 60 }], [d + 0.48, { x: 350, y: 1210, s: 0.7 }, 150]])} w={84} h={84}><Koin s={84} /></Benda> : null)}
    </Adegan>
  );
};

const DINDING: [number, string][] = [[0, "Rina"], [1, "Dewi"], [2, "Nur"], [1, "Lastri"], [2, "Yuli"], [0, "Ika"]];
const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.1}>
    <Lantai y={1400} />
    {DINDING.map(([i, nama], k) => <Benda key={nama} z={2} p={{ x: 62 + (k % 3) * 304, y: 620 + Math.floor(k / 3) * 222, r: [-2, 1.5, -1, 2, -1.5, 1][k], s: 0.96 * taruh(t, k < 3 ? 35.2 + k * 0.1 : 36.2 + (k - 3) * 0.5, 0.35) }} w={300} h={190}><Kartu i={i} nama={nama} aktif={1} /></Benda>)}
    {[0, 1, 2].map((i) => <Benda key={i} z={3} p={{ x: 100 + i * 290, y: 1030, s: 0.9 }} w={260} h={430} asal="50% 100%"><Duduk i={i} kosong /></Benda>)}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.08, 0.28, 1.1], ["bip", 0.3, 0.28, 1.22], ["bip", 0.65, 0.28, 1.35], ["sedot", 2.95, 0.2], ["bip", 3.35, 0.26, 1.2], ["kertas", 5.65, 0.44, 0.8], ...SYARAT.map(([, d]) => ["ketuk", d, 0.3] as EfekSuara), ["sedot", 9.65, 0.2], ...[10.5, 10.7, 10.9].map((d, i) => ["jatuh", d, 0.24, 1.2 + i * 0.1] as EfekSuara),
  ...[12.3, 12.58, 12.86].map((d) => ["kertas", d, 0.36] as EfekSuara), ["bip", 13.7, 0.26, 1.1], ["salah", 14.3, 0.22], ["sedot", 15.3, 0.2], ["saklar", 18.2, 0.5], ...[21.3, 21.5, 21.7, 21.9].map((d) => ["ketuk", d, 0.2, 1.4] as EfekSuara), ["sedot", 22.9, 0.2], ["jatuh", 23.3, 0.42],
  ...MASUK.flatMap((m, i) => [["langkah", m + 0.05, 0.24, 1.2], ["sedot", m + 0.28, 0.2, 1.4], ["saklar", m + 0.62, 0.34, 1.5], ["saklar", m + 0.8, 0.3, 1.6], ["kertas", m + 1.3, 0.34, 1 + i * 0.08]] as EfekSuara[]),
  ["sedot", 28.4, 0.2], ["ketuk", 29.15, 0.24], ["ketuk", 30.35, 0.46], ["bip", 30.5, 0.28, 1.4], ["cap", 31.93, 0.5], ...Array.from({ length: 8 }, (_, i) => ["bip", 32.95 + i * 0.14, 0.16, 1.5 + i * 0.05] as EfekSuara), ["sedot", 35.05, 0.2], ...[35.25, 35.35, 35.45, 36.25, 36.75, 37.25].map((d) => ["ketuk", d, 0.22, 1.1] as EfekSuara),
];

export const TanyaSyaratReseller: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R57-mau-jadi-reseller-tanya-syarat-terus" ajakan={38.06} mundur={38.0} efek={EFEK}
    judul={[
      [-1, 2.9, ["Mau jadi reseller,", "tanya syarat terus?"], 104, "syarat"],
      [3.25, 5.35, ["“Kak, cara jadi", "reseller?”"]],
      [5.5, 9.65, ["Kirim syarat,", "tunggu, tunggu lagi"]],
      [9.94, 11.75, ["Hari ini tiga orang", "yang tanya"]],
      [11.9, 13.0, ["Datanya", "di tiga chat"]],
      [13.1, 15.3, ["Yang satu", "lupa dibalas"]],
      [15.58, 17.6, ["Di Kelolify,", "buka Grup Pelanggan"]],
      [17.71, 19.4, ["Nyalakan", "Pendaftaran Mandiri"]],
      [19.55, 22.9, ["Isi syaratnya,", "misalnya top-up"]],
      [23.21, 24.95, ["Calon reseller", "daftar sendiri"]],
      [25.08, 28.4, ["Level, alamat,", "bukti top-up"]],
      [28.64, 30.95, ["Cek uangnya,", "lalu setujui"]],
      [31.1, 32.3, ["Levelnya", "langsung aktif"]],
      [32.42, 35.05, ["Top-upnya jadi", "saldo belanja"]],
      [35.3, AKHIR + 1, ["Minggu ini, berapa", "yang tanya syarat?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Gulungan t={t} /><Campur t={t} /><Mandiri t={t} /><Foto t={t} /><Setuju t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
