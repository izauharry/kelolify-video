/**
 * R70 · Toko libur, chat tetap ramai? — naskah: `naskah/R70-toko-libur-chat-tetap-ramai.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: pengumuman libur berupa balok es yang meleleh,
 * lalu kotak kejutan terbuka dan papan infonya melompat keluar; lewat tanggalnya, papan itu melipat sendiri.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kalender, maju01, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { HpMini, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, Isian, KertasPesanan, ketik, RakitReels, TokoKertas } from "./reels/panggung";

const AKHIR = 37.4;
export const DURASI_TOKO_LIBUR = durasiDenganOutro(detik(AKHIR));

/** Topi pantai, 300 × 120. */
const Topi: React.FC = () => <svg width="300" height="120" viewBox="0 0 300 120" style={{ display: "block", overflow: "visible" }} aria-hidden><ellipse cx="150" cy="92" rx="150" ry="26" fill="#D9B46A" /><path d="M76 90 Q80 4 150 4 Q220 4 224 90 Q150 108 76 90 Z" fill="#F0D08C" /><path d="M77 74 Q150 96 223 74 L224 92 Q150 110 76 92 Z" fill={warna.navyTerang} /></svg>;

/** Sari bertopi pantai. */
const SariTopi: React.FC<{ t: number; p: Pose; raut: "biasa" | "lelah" | "senang" | "kaget"; lirik?: number; lirikY?: number; lepas?: number }> = ({ t, p, raut, lirik, lirikY, lepas = 0 }) => {
  const s = p.s ?? 1;
  return <><SariPanggung t={t} p={p} raut={raut} lirik={lirik} lirikY={lirikY} />{lepas < 1 ? <Benda p={{ x: p.x - 20 * s - 500 * lepas, y: p.y - 62 * s - 200 * lepas + Math.sin(t * 1.7) * 3, s, r: -5 - 60 * lepas }} w={300} h={120} asal="0 0"><Topi /></Benda> : null}</>;
};

const Pantai: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
    <circle cx="850" cy="660" r="92" fill={warna.stabilo} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x="842" y="524" width="16" height="36" rx="8" fill={warna.stabilo} transform={`rotate(${i * 36 + t * 14} 850 660)`} />)}
    <rect x="-400" y={y - 260} width="1900" height="400" fill="#3F8FC4" opacity="0.75" />
    {[0, 1].map((b) => <path key={b} d={`M-400 ${y - 250 + b * 90} ${Array.from({ length: 20 }, () => `q50 ${16 * Math.sin(t * 2 + b * 2)} 100 0`).join(" ")}`} fill="none" stroke="#DDF0FA" strokeWidth="9" opacity={0.9 - b * 0.4} />)}
    <path d={`M-400 ${y} Q100 ${y - 50} 540 ${y - 6} T1500 ${y - 20} V2400 H-400 Z`} fill="#E3C58E" /><path d={`M-400 ${y + 90} Q300 ${y + 40} 800 ${y + 96} T1500 ${y + 80}`} fill="none" stroke="#CDAA6C" strokeWidth="9" />
  </svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const g = 5 * Math.sin(t * 55) * (Math.sin(t * 5) > -0.3 ? 1 : 0);
  return (
    <Adegan t={t} dari={-1} sampai={2.45}>
      <Pantai t={t} y={1230} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden><path d="M110 800 L60 1290 M470 800 L560 1290" stroke="#7A4E2C" strokeWidth="24" strokeLinecap="round" /><path d="M100 790 H480 L545 1210 H70 Z" fill={warna.kertas} />{[0, 1, 2].map((i) => <path key={i} d={`M${158 + i * 118} 790 L${150 + i * 142} 1210 h58 L${212 + i * 118} 790 Z`} fill={warna.navyTerang} />)}</svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1300, overflow: "hidden" }}><SariTopi t={t} p={{ x: 125, y: 810, s: 1.35 }} raut={t < 0.9 ? "senang" : "kaget"} lirik={t < 0.9 ? 0 : 0.9} lirikY={0.3} /></div>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden><path d="M60 1190 H560 L640 1330 H20 Z" fill={warna.kertas} /><path d="M150 1190 H250 L236 1330 H112 Z M350 1190 H450 L500 1330 H376 Z" fill={warna.navyTerang} /><path d="M50 1330 L30 1440 M610 1330 L640 1440" stroke="#7A4E2C" strokeWidth="24" strokeLinecap="round" /></svg>
      <Benda z={3} p={{ x: 690 + g, y: 950, r: 6 + g * 0.5 }} w={230} h={400}><HpMini w={230} h={400}><div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12, marginTop: 26 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 62, borderRadius: "14px 14px 14px 4px", backgroundColor: warna.kertas, padding: "13px 14px", boxSizing: "border-box" }}><div style={{ height: 11, width: `${[86, 60, 76, 50][i]}%`, borderRadius: 6, backgroundColor: warna.navyTerang }} /><div style={{ height: 9, width: "54%", borderRadius: 5, marginTop: 7, backgroundColor: warna.mailerTua }} /></div>)}</div></HpMini></Benda>
      <Benda z={4} p={{ x: 850 + g, y: 890, s: 1 + 0.1 * Math.abs(Math.sin(t * 6)) }} w={120} h={120}><div style={{ ...gayaJudul, width: 120, height: 120, borderRadius: 60, textAlign: "center", fontSize: 58, lineHeight: "112px", color: warna.kertas, backgroundColor: "#C2402F", fontVariantNumeric: "tabular-nums" }}>{12 + Math.floor((t + 0.1) * 6)}</div></Benda>
    </Adegan>
  );
};

/** Balok es pengumuman, 620 × 420. `leleh` 0..1. */
const Es: React.FC<{ leleh: number; t: number }> = ({ leleh, t }) => {
  const h = 420 * (1 - 0.86 * leleh);
  const y = 420 - h;
  return (
    <div style={{ position: "relative", width: 620, height: 420 }}>
      <svg width="620" height="420" viewBox="0 0 620 420" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="310" cy="420" rx={320 + 110 * leleh} ry={12 + 22 * leleh} fill="#8CCBEF" opacity="0.75" />
        <path d={`M${20 + 50 * leleh} ${y + 50 * (1 - leleh)} L${80 + 40 * leleh} ${y} H${540 - 40 * leleh} L${600 - 50 * leleh} ${y + 50 * (1 - leleh)} Q${612 + 20 * leleh} ${(y + 420) / 2} ${606 + 14 * leleh} 418 H${14 - 14 * leleh} Q${8 - 20 * leleh} ${(y + 420) / 2} ${20 + 50 * leleh} ${y + 50 * (1 - leleh)} Z`} fill="#BFE4F8" stroke="#F2FBFF" strokeWidth="8" strokeLinejoin="round" />
        {h > 200 ? <path d={`M60 ${y + 80} V${y + h * 0.55} M88 ${y + 70} V${y + 130}`} stroke="#fff" strokeWidth="14" strokeLinecap="round" opacity="0.8" /> : null}
        {leleh > 0.03 && leleh < 1 ? [0, 1, 2, 3].map((i) => { const u = (t * 1.3 + i * 0.27) % 1; return <ellipse key={i} cx={70 + i * 160} cy={y + 60 + (350 - y) * u} rx="9" ry="14" fill="#F2FBFF" opacity={1 - u * 0.5} />; }) : null}
      </svg>
      <div style={{ ...gayaJudul, position: "absolute", left: 60, right: 60, top: y, height: h, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: warna.navy, opacity: Math.max(0, 1 - leleh * 1.7), transform: `scaleY(${1 - 0.5 * leleh})` }}><div style={{ fontSize: 88 }}>Libur</div><div style={{ fontSize: 66, marginTop: 10, whiteSpace: "nowrap" }}>9–11 Januari</div></div>
    </div>
  );
};

const EsMeleleh: React.FC<{ t: number }> = ({ t }) => {
  const ciut = maju01(t, 9.35, 0.4, halus);
  return (
  <Adegan t={t} dari={2.5} sampai={13.3} keluar="atas">
    <Benda p={{ x: 100, y: 540, s: taruh(t, 3.3, 0.35), o: 1 - maju01(t, 9.5, 0.2) }} w={190} h={210} asal="50% 0%"><div style={{ transform: "scale(1.15)", transformOrigin: "0 0" }}><Kalender kepala="JANUARI" kini={{ hari: "9", keterangan: "libur" }} berikut={{ hari: "10", keterangan: "libur" }} sobek={maju01(t, 7.9, 0.45)} /></div></Benda>
    <SariTopi t={t} p={{ x: 617 - 27 * ciut, y: 640 + 384 * ciut, s: 1.35 - 0.4 * ciut }} raut={t < 8 ? "senang" : t < 11 ? "kaget" : "lelah"} lirik={-0.6} lirikY={0.8} />
    <MejaRendah y={1310} />
    <Benda z={3} p={{ x: 60, y: 905 + 300 * (1 - taruh(t, 4.7, 0.45)) * (t < 5.3 ? 1 : 0), s: t < 4.6 ? 0 : 1 }} w={620} h={420} asal="50% 100%"><Es t={t} leleh={maju01(t, 7.8, 1.5, halus)} /></Benda>
    {t > 6.1 ? <Benda z={4} p={{ x: 180, y: 1370, s: taruh(t, 6.25, 0.3) }} w={380} h={96}><Plakat w={380} h={96} ukuran={50}>Status WA</Plakat></Benda> : null}
    {([["Kak, masih buka?", 9.75, 90, 520, 535], ["Resi saya mana, Kak?", 10.2, 90, 600, 672]] as const).map(([p, d, x, w, y]) => t > d ? <Benda key={p} z={5} p={{ x, y: y - 20, s: taruh(t, d, 0.3) }} w={w} h={124} asal="10% 100%"><ChatBesar w={w} ukuran={50} pesan={p} /></Benda> : null)}
    {t > 10.9 ? <Benda z={6} p={{ x: 90, y: 792, s: taruh(t, 11.0, 0.35) + 0.05 * Math.sin(maju01(t, 11.9, 0.5, lurus) * Math.PI) }} w={850} h={150} asal="10% 100%"><ChatBesar w={850} ukuran={62} pesan="Kak, hari ini kirim tidak?" /></Benda> : null}
  </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={13.35} sampai={20.05} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Popup Toko" />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 10 }}>Isi popup</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 250, boxSizing: "border-box", borderRadius: 14, border: `5px solid ${t > 15.8 && t < 17.5 ? warna.navy : warna.mailerTua}`, backgroundColor: warna.kertas, padding: "20px 24px", fontSize: 46, lineHeight: 1.35, color: warna.tinta, whiteSpace: "pre" }}>{ketik(t, 15.95, 1.3, "Libur 9–11 Januari.\nPesanan dikirim lagi\n12 Januari.")}</div>
        <Isian style={{ marginTop: 28 }} label="Mulai tampil" aktif={t > 17.7 && t < 18.7} isi={ketik(t, 18.15, 0.4, "9 Jan, 00.00")} />
        <Isian style={{ marginTop: 24 }} label="Berakhir" aktif={t > 18.7 && t < 19.5} isi={ketik(t, 18.8, 0.4, "11 Jan, 23.59")} />
        <TombolHP tinggi={112} style={{ marginTop: 30 }}>Simpan</TombolHP>
        <div style={{ position: "absolute", left: 330, top: 800 }}><TitikKlik t={t} klik={19.65} /></div>
      </div>
    </HpDi>
  </Adegan>
);

/** Kotak kejutan, 420 × 300, tutup di atas; `buka` 0..1. Pegasnya memanjang setinggi `naik` px membawa `children`. */
const KotakKejutan: React.FC<{ buka: number; naik: number; goyang?: number; children?: React.ReactNode }> = ({ buka, naik, goyang = 0, children }) => (
  <div style={{ position: "relative", width: 420, height: 300 }}>
    <svg width="420" height="300" viewBox="0 0 420 300" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="210" cy="298" rx="226" ry="12" fill="rgba(8,6,40,0.45)" />
      <g transform={`rotate(${-96 * buka} 12 20)`}><rect x="0" y="0" width="420" height="40" rx="8" fill={warna.stabilo} /><rect x="180" y="-10" width="60" height="20" rx="10" fill="#C9B000" /></g>
      {naik > 20 ? <path d={`M${210} 60 ${Array.from({ length: 8 }, (_, i) => `Q${210 + (i % 2 ? -66 : 66)} ${60 - ((i + 0.5) * naik) / 8} ${210 + (goyang * (i + 1)) / 8} ${60 - ((i + 1) * naik) / 8}`).join(" ")}`} fill="none" stroke="#B7BACA" strokeWidth="16" strokeLinecap="round" /> : null}
    </svg>
    {naik > 20 ? <div style={{ position: "absolute", left: 210 + goyang, top: 60 - naik, transform: `translate(-50%, -100%) rotate(${goyang * 0.12}deg) scale(${Math.min(1, naik / 190)})`, transformOrigin: "50% 100%" }}>{children}</div> : null}
    <svg width="420" height="300" viewBox="0 0 420 300" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><rect x="12" y="38" width="396" height="260" rx="8" fill={warna.navyTerang} /><rect x="330" y="38" width="78" height="260" rx="8" fill="rgba(8,6,40,0.18)" /><path d="M170 38 H250 V298 H170 Z" fill={warna.stabilo} /></svg>
  </div>
);

const PapanInfo: React.FC = () => (
  <div style={{ width: 720, height: 330, borderRadius: 24, backgroundColor: warna.kertas, border: `12px solid ${warna.stabilo}`, boxSizing: "border-box", boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>
    <div style={{ ...gayaJudul, fontSize: 78, lineHeight: 1.15, color: warna.navy }}>Libur 9–11 Januari</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, lineHeight: 1.4, color: warna.tinta, marginTop: 10 }}>Kirim lagi 12 Januari</div>
  </div>
);

const Melompat: React.FC<{ t: number }> = ({ t }) => {
  const buka = taruh(t, 20.75, 0.25);
  const e = Math.max(0, t - 20.85);
  const naik = t < 20.85 ? 0 : 190 * (1 - Math.exp(-7 * e) * Math.cos(15 * e));
  return (
    <Adegan t={t} dari={20.1} sampai={22.95}>
      <Benda p={{ x: 62, y: 1050, s: 1.05 }} w={240} h={230} asal="0 0"><TokoKertas nama="Toko Sari" /></Benda>
      <SariTopi t={t} p={{ x: 785, y: 1070, s: 0.7 }} raut="senang" lirik={-0.7} lirikY={-0.6} />
      <MejaRendah y={1290} />
      <Benda p={{ x: 355, y: 1000, r: t < 20.75 ? 3 * Math.sin(t * 45) : 0 }} w={420} h={300} asal="50% 100%"><KotakKejutan buka={buka} naik={naik} goyang={26 * Math.exp(-1.6 * e) * Math.sin(e * 11)}><PapanInfo /></KotakKejutan></Benda>
    </Adegan>
  );
};

/** Di HP pembeli: infonya terbaca, lalu pesanan tetap jalan. */
const DiHP: React.FC<{ t: number }> = ({ t }) => {
  const tutup = maju01(t, 23.75, 0.25, halus);
  return (
    <Adegan t={t} dari={23.0} sampai={25.9}>
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Toko Sari" />
        <div style={{ padding: 30, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>{(["dusty", "olive", "navy", "mocca"] as const).map((k, i) => <div key={k} style={{ height: 380, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 24, boxSizing: "border-box" }}><Gamis w={220} warnaKain={k} /><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: warna.navy, marginTop: 20 }}>{["Rp180.000", "Rp165.000", "Rp190.000", "Rp172.000"][i]}</div></div>)}</div>
        {tutup < 1 ? <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(8,6,40,${0.6 * (1 - tutup)})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 560, height: 420, marginTop: -300, borderRadius: 22, backgroundColor: warna.kertas, position: "relative", transform: `scale(${1 - tutup})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}><div style={{ ...gayaJudul, fontSize: 56, color: warna.navy }}>Libur 9–11 Januari</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42, color: warna.tinta, margin: "14px 0 34px" }}>Kirim lagi 12 Januari</div><TombolHP style={{ width: 320 }}>Tutup</TombolHP><div style={{ position: "absolute", left: 280, top: 330 }}><TitikKlik t={t} klik={23.7} /></div></div>
        </div> : null}
      </HpDi>
      {[0, 1].map((i) => { const d = 24.15 + i * 0.4; return t > d ? <Benda key={i} z={6} p={{ x: 110 + i * 130 + 900 * (1 - maju01(t, d, 0.35)), y: 1130 + i * 170, r: i ? 2 : -2 }} w={640} h={150}><KertasPesanan w={640} ukuran={50} nama={["Butik Aisyah", "Gamis Nia"][i]} isi={["Pesan 4 pcs", "Pesan 6 pcs"][i]}><div style={{ position: "absolute", right: 22, top: 32 }}><Centang s={78} /></div></KertasPesanan></Benda> : null; })}
    </Adegan>
  );
};

/** Tanggalnya lewat: papan melipat sendiri, Sari kerja lagi. */
const Lewat: React.FC<{ t: number }> = ({ t }) => {
  const lipat = maju01(t, 27.45, 0.6, halus);
  return (
    <Adegan t={t} dari={25.95} sampai={31.3}>
      <Benda p={{ x: 655, y: 540, s: 1.1 }} w={190} h={210} asal="0 0"><Kalender kepala="JANUARI" kini={{ hari: "11", keterangan: "terakhir libur" }} berikut={{ hari: "12", keterangan: "buka lagi" }} sobek={maju01(t, 26.75, 0.5)} /></Benda>
      <SariTopi t={t} p={{ x: 610, y: 880 - 30 * maju01(t, 29.0, 0.4), s: 1.2 }} raut={t < 29 ? "biasa" : "senang"} lirik={t < 29 ? -0.8 : -0.2} lirikY={0.6} lepas={maju01(t, 29.0, 0.5, halus)} />
      <MejaRendah y={1290} />
      <Benda z={2} p={{ x: 130, y: 1000 }} w={420} h={300}><KotakKejutan buka={1 - maju01(t, 27.95, 0.3, halus)} naik={190 * (1 - lipat)} goyang={6 * Math.sin(t * 2) * (1 - lipat)}><div style={{ transform: `scale(0.62) scaleY(${1 - lipat})`, transformOrigin: "50% 100%" }}><PapanInfo /></div></KotakKejutan></Benda>
      {t > 29.3 ? [0, 1].map((i) => <Benda key={i} z={4} p={{ x: 560 + i * 190 + 500 * (1 - maju01(t, 29.4 + i * 0.25, 0.35)), y: 1240 + i * 14, r: i ? 4 : -3 }} w={230} h={220}><Lembar judul={["Siap kirim", "Tagihan"][i]} w={230} h={220} ukuran={38} baris={3} /></Benda>) : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={31.35}>
    <SariTopi t={t} p={{ x: 130, y: 830, s: 1.4 }} raut="senang" lirik={0.7} lirikY={0.1} />
    <MejaRendah y={1290} />
    <Benda z={2} p={{ x: 500, y: 1000, r: t > 33.5 && t < 34.3 ? 2.5 * Math.sin(t * 40) : 0 }} w={420} h={300} asal="50% 100%"><KotakKejutan buka={0} naik={0} /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ...[0.1, 0.45, 0.8, 1.15, 1.5, 1.85, 2.2].map((d, i) => ["bip", d, 0.24, 1.1 + (i % 3) * 0.12] as EfekSuara), ["sedot", 2.5, 0.2], ["ketuk", 3.35, 0.26], ["jatuh", 4.9, 0.42], ["ketuk", 6.3, 0.3], ["kertas", 7.95, 0.38], ["sedot", 8.1, 0.34, 0.6], ["bip", 9.75, 0.28], ["bip", 10.2, 0.28, 1.1], ["bip", 11.0, 0.34, 1.25],
  ["sedot", 13.35, 0.22], ...[16.0, 16.25, 16.5, 16.75, 17.0].map((d) => ["ketuk", d, 0.16, 1.5] as EfekSuara), ["ketuk", 18.2, 0.26, 1.3], ["ketuk", 18.85, 0.26, 1.3], ["ketuk", 19.65, 0.42], ["sedot", 20.1, 0.2], ["cap", 20.8, 0.4, 1.4], ["sedot", 20.88, 0.44, 1.5], ["bip", 21.1, 0.3, 1.3], ["sedot", 23.0, 0.2], ["ketuk", 23.7, 0.42], ["kertas", 24.25, 0.36], ["kertas", 24.65, 0.36, 1.1],
  ["sedot", 25.95, 0.2], ["kertas", 26.8, 0.42], ["kertas", 27.5, 0.38, 0.9], ["jatuh", 28.2, 0.38, 1.2], ["sedot", 29.0, 0.24, 1.3], ["kertas", 29.5, 0.3], ["kertas", 29.75, 0.3, 1.1], ["sedot", 31.35, 0.2], ["ketuk", 33.6, 0.18], ["ketuk", 33.85, 0.18],
];

export const TokoLiburChatRamai: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R70-toko-libur-chat-tetap-ramai" ajakan={34.78} mundur={34.8} efek={EFEK}
    getar={(t) => sentakan(t, 4.95, 8) + sentakan(t, 20.85, 8)}
    judul={[
      [-1, 2.4, ["Toko libur,", "chat tetap ramai?"], 104, "ramai?"],
      [2.93, 7.6, ["Libur", "tiga hari"]],
      [7.78, 9.55, ["Besoknya", "sudah hilang"]],
      [9.7, 13.25, ["Chat", "masuk lagi"]],
      [13.7, 15.8, ["Di Kelolify, buat", "Popup Toko"]],
      [15.91, 17.5, ["Tulis", "info liburnya"]],
      [17.63, 20.0, ["Isi tanggal mulai", "dan berakhir"]],
      [20.4, 22.9, ["Yang buka toko", "langsung lihat"]],
      [23.2, 25.85, ["Pesanan", "tetap masuk"]],
      [26.2, 29.0, ["Lewat tanggalnya,", "tidak tampil lagi"]],
      [29.13, 31.25, ["Sari tinggal", "kerja"]],
      [31.65, AKHIR + 1, ["Libur nanti, pembeli", "tahunya dari mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><EsMeleleh t={t} /><Form t={t} /><Melompat t={t} /><DiHP t={t} /><Lewat t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
