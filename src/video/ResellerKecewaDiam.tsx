/**
 * R64 · Reseller kecewa, tapi diam saja? — naskah: `naskah/R64-reseller-kecewa-tapi-diam.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: senyum Rumah Sekar ternyata topeng kertas,
 * lalu topengnya terlipat jadi amplop tanpa nama dan masuk ke kotak saran.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, LampuMeja, lintasan, maju01, Orang, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { KartuAngka, MejaRendah, Plakat, Sakelar } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, Lonceng, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Dus } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 39.2;
export const DURASI_RESELLER_KECEWA = durasiDenganOutro(detik(AKHIR));

/** Topeng kertas tersenyum, 130 × 140, seukuran wajah `<Orang>`. */
const Topeng: React.FC = () => (
  <svg width="130" height="140" viewBox="0 0 130 140" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M65 4 C18 4 8 40 10 72 C12 112 38 136 65 136 C92 136 118 112 120 72 C122 40 112 4 65 4 Z" fill="rgba(8,6,40,0.35)" transform="translate(4 7)" />
    <path d="M65 4 C18 4 8 40 10 72 C12 112 38 136 65 136 C92 136 118 112 120 72 C122 40 112 4 65 4 Z" fill="#FFF6E6" stroke="#E2D3B8" strokeWidth="4" />
    <path d="M65 6 V134" stroke="#E2D3B8" strokeWidth="2" strokeDasharray="6 6" />
    <path d="M30 60 Q42 44 54 60 M76 60 Q88 44 100 60" fill="none" stroke={warna.tinta} strokeWidth="6" strokeLinecap="round" />
    <path d="M32 82 Q65 122 98 82 Z" fill="#9C4A3C" stroke={warna.tinta} strokeWidth="4" strokeLinejoin="round" />
    <circle cx="26" cy="80" r="9" fill="#F0A18F" /><circle cx="104" cy="80" r="9" fill="#F0A18F" />
  </svg>
);

/** Rumah Sekar dengan topengnya. `lepas` 0..1 = topeng menjauh ke samping sehingga wajah aslinya terlihat. */
const Sekar: React.FC<{ t: number; p: Pose; lepas: number; tanpa?: boolean }> = ({ t, p, lepas, tanpa }) => (
  <Benda p={{ ...p, y: p.y + 3 * Math.sin(t * 1.6) }} w={220} h={250} asal="0 0">
    <Orang warnaKain="sage" baju="mocca" kesal badan={60} />
    {tanpa ? null : <div style={{ position: "absolute", left: 45 + 92 * lepas, top: 26 + 16 * lepas, transform: `rotate(${18 * lepas}deg)` }}><Topeng /></div>}
  </Benda>
);

/** Kotak saran berlubang, 420 × 380. */
const KotakSaran: React.FC<{ getar?: number }> = ({ getar = 0 }) => (
  <div style={{ position: "relative", width: 420, height: 380, transform: `rotate(${getar}deg)`, transformOrigin: "50% 100%" }}>
    <svg width="420" height="380" viewBox="0 0 420 380" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="210" cy="376" rx="226" ry="13" fill="rgba(8,6,40,0.45)" />
      <path d="M16 62 L60 6 H360 L404 62 Z" fill="#8E88F0" /><rect x="120" y="24" width="180" height="18" rx="9" fill={warna.navyGelap} />
      <rect x="16" y="60" width="388" height="316" rx="8" fill={warna.navyTerang} /><rect x="330" y="60" width="74" height="316" rx="8" fill="rgba(8,6,40,0.18)" />
      <circle cx="210" cy="316" r="17" fill={warna.stabilo} /><rect x="205" y="316" width="10" height="30" rx="4" fill={warna.stabilo} />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 46, width: 328, top: 110, height: 156, borderRadius: 10, backgroundColor: warna.kertas, color: warna.navy, fontSize: 62, lineHeight: 1.1, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>Kritik &<br />Saran</div>
  </div>
);

/** Amplop tanpa nama, 300 × 190. */
const AmplopAnonim: React.FC<{ teks?: string }> = ({ teks = "Anonim" }) => (
  <div style={{ position: "relative", width: 300, height: 190 }}>
    <svg width="300" height="190" viewBox="0 0 300 190" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><rect x="4" y="10" width="300" height="190" rx="8" fill="rgba(8,6,40,0.4)" /><rect width="300" height="190" rx="8" fill="#FFF6E6" stroke="#E2D3B8" strokeWidth="4" /><path d="M4 6 L150 96 L296 6" fill="none" stroke="#D9C7A6" strokeWidth="6" /></svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", fontSize: 54, color: warna.tinta }}>{teks}</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.15}>
    <Sekar t={t} p={{ x: 190, y: 560, s: 2.9 }} lepas={t < 1.5 ? 0.62 + 0.12 * Math.sin(t * 3) : 0.62 * (1 - maju01(t, 1.5, 0.35, halus))} />
    <MejaRendah y={1330} />
  </Adegan>
);

/** Tidak pesan lagi, dan jawabannya cuma "tidak apa-apa". */
const Ditanya: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={3.2} sampai={9.75}>
    {([["November", "12 pcs", 3.4], ["Desember", "9 pcs", 3.6], ["Januari", "0 pcs", 4.8]] as const).map(([b, n, d], i) => (
      <Benda key={b} p={{ x: 70 + i * 300, y: 540, s: taruh(t, d, 0.35), r: [-2, 1, 2][i] }} w={280} h={180}><KartuAngka judul={b} angka={n} w={280} h={180} ukuran={74} ukuranJudul={40} sorot={i === 2} /></Benda>
    ))}
    <SariPanggung t={t} p={{ x: 70, y: 1010, s: 1.2 }} raut={t < 6 ? "lelah" : "biasa"} lirik={0.8} />
    <Sekar t={t} p={{ x: 590, y: 960, s: 1.7 }} lepas={0} />
    <MejaRendah y={1360} />
    {t > 6.0 ? <Benda z={5} p={{ x: 60, y: 790, s: taruh(t, 6.1, 0.3) }} w={620} h={130} asal="10% 100%"><ChatBesar w={620} ukuran={42} pesan="Kok belum pesan lagi, Kak?" /></Benda> : null}
    {t > 7.2 ? <Benda z={6} p={{ x: 330, y: 1390, s: taruh(t, 7.3, 0.3) }} w={620} h={130} asal="80% 0%"><ChatBesar w={620} ukuran={56} pesan="Tidak apa-apa, Kak" /></Benda> : null}
  </Adegan>
);

/** Yang sebenarnya: paketnya dua kali telat. */
const Telat: React.FC<{ t: number }> = ({ t }) => {
  const buka = t < 13.5 ? maju01(t, 10.0, 0.4, halus) : 1 - maju01(t, 13.6, 0.4, halus);
  return (
    <Adegan t={t} dari={9.8} sampai={15.35} keluar="atas">
      <Sekar t={t} p={{ x: 470, y: 760, s: 2.3 }} lepas={buka} tanpa={buka > 0.98} />
      <MejaRendah y={1350} />
      {([["Telat 3 hari", 10.95, 1150], ["Telat 5 hari", 11.65, 944]] as const).map(([teks, d, y], i) => t > d ? (
        <Benda key={teks} z={4 + i} p={{ ...lintasan(t, [[d, { x: -460, y, r: -8 }], [d + 0.35, { x: 80 + i * 16, y, r: i ? -1.5 : 0 }]]) }} w={270} h={216}>
          <Dus w={270} />
          <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 14, top: 92, padding: "8px 18px 12px", borderRadius: 8, fontSize: 40, whiteSpace: "nowrap", backgroundColor: warna.kertas, color: "#A33A2C" }}>{teks}</div>
        </Benda>
      ) : null)}
      {t > 12.3 && t < 13.7 ? <Benda z={7} p={{ x: 90, y: 560, s: taruh(t, 12.35, 0.3) }} w={460} h={190} asal="100% 100%"><div style={{ width: 460, height: 190, borderRadius: 90, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}>Bilang tidak, ya?</div></Benda> : null}
    </Adegan>
  );
};

/** Topengnya dilepas, dilipat jadi amplop, lalu masuk kotak. */
const Kotak: React.FC<{ t: number }> = ({ t }) => {
  const ambil = lintasan(t, [[18.0, { x: 594, y: 725, r: 0, s: 2.1 }], [18.9, { x: 480, y: 560, r: -6, s: 2.4 }, 60]]);
  const lipat = maju01(t, 19.1, 0.5, halus);
  const amplop = lintasan(t, [[19.5, { x: 395, y: 640, s: 1.25, r: -4 }], [20.75, { x: 395, y: 640, s: 1.25, r: 0 }], [21.25, { x: 130, y: 860, s: 0.58, r: 0 }, 140], [21.5, { x: 130, y: 1010, s: 0.58, r: 0 }]]);
  return (
    <Adegan t={t} dari={15.4} sampai={21.75} masuk="bawah">
      {t > 19.5 && t < 21.5 ? <Benda p={amplop} w={300} h={190}><AmplopAnonim teks={t > 20.45 ? "Anonim" : ""} /></Benda> : null}
      <Sekar t={t} p={{ x: 500, y: 670, s: 2.1 }} lepas={0} tanpa={t > 18.0} />
      <MejaRendah y={1290} />
      <Benda p={{ x: 70, y: 912 + 600 * (1 - taruh(t, 16.5, 0.45)) }} w={420} h={380}><KotakSaran getar={t > 21.4 ? 2.5 * Math.sin((t - 21.4) * 30) * Math.max(0, 1 - (t - 21.4) * 3) : 0} /></Benda>
      {t > 21.0 && t < 21.5 ? <Benda z={3} p={{ ...amplop, o: maju01(t, 21.2, 0.01) * (1 - maju01(t, 21.3, 0.15)) }} w={300} h={190}><AmplopAnonim /></Benda> : null}
      {t > 18.0 && lipat < 1 ? <Benda z={5} p={ambil} w={130} h={140} asal="0 0"><div style={{ transform: `scaleY(${1 - 0.9 * lipat})`, transformOrigin: "50% 60%" }}><Topeng /></div></Benda> : null}
      {t > 19.5 && t < 21.0 ? <Benda z={6} p={amplop} w={300} h={190}><div style={{ transform: `scale(${taruh(t, 19.5, 0.3)})` }}><AmplopAnonim teks={t > 20.45 ? "Anonim" : ""} /></div></Benda> : null}
    </Adegan>
  );
};

const Bintang: React.FC<{ isi: boolean; s?: number }> = ({ isi, s = 92 }) => <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden><path d="M12 2.2 L15 8.6 L22 9.5 L16.9 14.4 L18.2 21.4 L12 18 L5.8 21.4 L7.1 14.4 L2 9.5 L9 8.6 Z" fill={isi ? warna.stabilo : warna.mailer} stroke={isi ? "#B59A00" : tintaPudar(0.35)} strokeWidth="1.2" strokeLinejoin="round" /></svg>;

const Form: React.FC<{ t: number }> = ({ t }) => {
  const b = (t > 22.3 ? 1 : 0) + (t > 22.5 ? 1 : 0);
  const bunyi = t > 25.6;
  return (
    <Adegan t={t} dari={21.8} sampai={27.05}>
      <HpDi x={60} y={505} s={0.8}>
        <KepalaToko judul="Kritik & Saran" />
        <div style={{ padding: "24px 30px", position: "relative" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>{["Kritik", "Saran", "Kendala Teknis", "Pujian"].map((j, i) => <div key={j} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, padding: "12px 26px 16px", borderRadius: 40, backgroundColor: i ? warna.kertas : warna.navy, color: i ? warna.tinta : warna.kertas }}>{j}</div>)}</div>
          <div style={{ display: "flex", justifyContent: "space-between", margin: "18px 0", padding: "12px 24px", borderRadius: 14, backgroundColor: warna.kertas }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ transform: `scale(${i < b ? 1 + 0.25 * Math.sin(maju01(t, 22.3 + i * 0.2, 0.3, lurus) * Math.PI) : 1})` }}><Bintang isi={i < b} /></div>)}</div>
          <div style={{ ...gayaBadan, fontWeight: 500, height: 136, boxSizing: "border-box", borderRadius: 14, backgroundColor: warna.kertas, padding: "20px 24px", fontSize: 42, lineHeight: 1.3, color: warna.tinta }}>Paket saya dua kali<br />telat, Kak.</div>
          <div style={{ display: "flex", gap: 20, marginTop: 18, height: 130 }}>
            <div style={{ width: 130, borderRadius: 14, border: `5px dashed ${tintaPudar(0.4)}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: tintaPudar(0.7) }}>Foto</div>
            {t > 23.7 ? <div style={{ width: 130, height: 130, borderRadius: 14, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${taruh(t, 23.85, 0.3)})` }}><Dus w={92} /></div> : null}
          </div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 18, height: 104, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontSize: 37, color: warna.tinta, whiteSpace: "nowrap" }}>Kirim sebagai Anonim<Sakelar nyala={1} /></div>
          <TombolHP style={{ marginTop: 18 }}>Kirim</TombolHP>
          <div style={{ position: "absolute", left: 300, top: 832 }}><TitikKlik t={t} klik={24.55} /></div>
        </div>
      </HpDi>
      <SariPanggung t={t} p={{ x: 635, y: 1080, s: 1.2 }} raut={bunyi ? "kaget" : "biasa"} lirik={bunyi ? 0 : -0.7} lirikY={bunyi ? -0.9 : 0} />
      <MejaRendah y={1430} />
      {bunyi ? <>
        <Benda z={6} p={{ x: 710, y: 640, s: taruh(t, 25.6, 0.35) }} w={170} h={170}><div style={{ width: 170, height: 170, borderRadius: 99, backgroundColor: warna.stabilo, display: "flex", alignItems: "center", justifyContent: "center" }}><Lonceng ukuran={110} warnaIsi={warna.tinta} goyang={20 * Math.sin(t * 22) * Math.max(0, 1 - (t - 25.6) / 1)} /></div></Benda>
        <Benda z={6} p={{ x: 620, y: 850, s: taruh(t, 25.8, 0.3) }} w={340} h={120}><Plakat w={340} h={120} ukuran={46}>1 kritik baru</Plakat></Benda>
      </> : null}
    </Adegan>
  );
};

/** Balasannya keluar dari kotak yang sama, diterima tangan tanpa nama. */
const Balas: React.FC<{ t: number }> = ({ t }) => {
  const kartu = lintasan(t, [[27.5, { x: 290, y: 1000, s: 0.5 }], [28.1, { x: 250, y: 560, s: 1 }, 40], [29.9, { x: 250, y: 560, s: 1 }], [30.7, { x: 130, y: 620, s: 0.84, r: -5 }]]);
  const terima = maju01(t, 29.95, 0.6, halus);
  return (
    <Adegan t={t} dari={27.1} sampai={33.2}>
      <Benda p={kartu} w={580} h={290} asal="0 0">
        <div style={{ width: 580, height: 290, boxSizing: "border-box", borderRadius: 18, backgroundColor: warna.kertas, padding: "26px 34px", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.9)" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.navy }}>Balasan Admin</div>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 48, lineHeight: 1.3, color: warna.tinta, marginTop: 12 }}>Maaf ya, Kak. Paket<br />berikutnya kami kabari<br />sebelum telat.</div>
        </div>
      </Benda>
      <SariPanggung t={t} p={{ x: 640, y: 950, s: 1.25 }} raut={t < 30 ? "biasa" : t < 31.5 ? "senang" : "biasa"} lirik={t < 31.3 ? -0.7 : 0.6 * Math.sin(t * 4)} lirikY={-0.5} />
      <MejaRendah y={1310} />
      <Benda p={{ x: 200, y: 932 }} w={420} h={380}><KotakSaran getar={t > 27.5 && t < 28 ? 2 * Math.sin(t * 50) : 0} /></Benda>
      <LenganJangkau z={6} dari={[-120, 1100]} ke={[120, 800]} p={terima} tebal={74} baju="mocca" lengkung={-60} kepal />
      {t > 31.3 ? <Benda z={7} p={{ x: 230, y: 1370, s: taruh(t, 31.4, 0.35) }} w={560} h={120}><Plakat w={560} h={120} ukuran={54} sorot>Dari: Anonim</Plakat></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.25}>
    <Benda p={{ x: 745, y: 880, s: 1.05 }} w={240} h={420} asal="50% 100%"><LampuMeja nyala={maju01(t, 33.9, 0.3)} /></Benda>
    <SariPanggung t={t} p={{ x: 90, y: 870, s: 1.35 }} raut="senang" lirik={0.8} lirikY={0.3} />
    <MejaRendah y={1290} />
    <Benda p={{ x: 400, y: 920 }} w={420} h={380}><KotakSaran /></Benda>
    {[0, 1].map((i) => { const d = 35.2 + i * 0.9; const p = lintasan(t, [[d, { x: 460, y: -250, s: 0.55, r: -12 }], [d + 0.5, { x: 460, y: 790, s: 0.55, r: 0 }], [d + 0.7, { x: 460, y: 850, s: 0.55, r: 0, o: 0 }]]); return t > d && t < d + 0.7 ? <Benda key={i} z={4} p={p} w={300} h={190}><AmplopAnonim teks="" /></Benda> : null; })}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.26], ["kertas", 1.55, 0.4], ["sedot", 3.2, 0.2], ["ketuk", 3.45, 0.22], ["ketuk", 3.65, 0.22, 1.1], ["salah", 4.85, 0.24], ["bip", 6.1, 0.26], ["bip", 7.3, 0.28, 1.2], ["sedot", 9.8, 0.2], ["kertas", 10.05, 0.32], ["jatuh", 11.25, 0.4], ["jatuh", 11.95, 0.42], ["ketuk", 12.4, 0.2], ["kertas", 13.65, 0.4],
  ["sedot", 15.4, 0.22], ["jatuh", 16.85, 0.34], ["kertas", 18.05, 0.34], ["kertas", 19.15, 0.44, 1.2], ["ketuk", 20.5, 0.3], ["jatuh", 21.4, 0.3, 1.4], ["sedot", 21.8, 0.2], ["ketuk", 22.3, 0.3, 1.1], ["ketuk", 22.5, 0.3, 1.3], ["kertas", 23.9, 0.3], ["ketuk", 24.55, 0.42], ["bip", 25.6, 0.34, 1.2], ["bip", 25.8, 0.3, 1.4], ["sedot", 27.1, 0.2], ["kertas", 27.6, 0.4], ["kertas", 30.55, 0.28], ["ketuk", 31.45, 0.3], ["sedot", 33.25, 0.2], ["saklar", 33.9, 0.3], ["kertas", 35.75, 0.3], ["kertas", 36.65, 0.26],
];

export const ResellerKecewaDiam: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R64-reseller-kecewa-tapi-diam" ajakan={36.82} mundur={36.9} efek={EFEK}
    getar={(t) => sentakan(t, 11.28, 6) + sentakan(t, 11.98, 6)}
    judul={[
      [-1, 3.1, ["Reseller kecewa,", "tapi diam saja?"], 104, "diam"],
      [3.5, 5.95, ["Bulan ini", "tidak pesan"]],
      [6.05, 9.7, ["Ditanya", "kenapa"]],
      [10.1, 12.2, ["Paketnya", "dua kali telat"]],
      [12.3, 15.3, ["Mau bilang,", "tapi tidak enak"]],
      [15.8, 19.0, ["Di Kelolify, ada", "Kritik & Saran"]],
      [19.11, 21.7, ["Bisa kirim", "sebagai Anonim"]],
      [22.0, 24.35, ["Bisa kasih bintang", "dan foto"]],
      [24.48, 27.0, ["Sari dapat", "notifikasinya"]],
      [27.35, 29.85, ["Dibalas", "dari situ juga"]],
      [30.01, 33.15, ["Tetap tanpa", "tahu siapa"]],
      [33.55, AKHIR + 1, ["Reseller Anda pernah", "bilang alasannya?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Ditanya t={t} /><Telat t={t} /><Kotak t={t} /><Form t={t} /><Balas t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
