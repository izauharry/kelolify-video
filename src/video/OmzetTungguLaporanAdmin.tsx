/**
 * R78 · Mau tahu omzet, tunggu laporan admin? — naskah: `naskah/R78-omzet-tunggu-laporan-admin.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: ketikan pendek "Laporan minggu ini" membuka diri jadi lembar laporan.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, JamDinding, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { KartuHp, Muncul, Pemilik } from "./reels/kas";
import { BarisData, Dus, HpMini, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, ketik, RakitReels, TokoKertas } from "./reels/panggung";

const AKHIR = 37.2;
export const DURASI_OMZET_TUNGGU = durasiDenganOutro(detik(AKHIR));

/** Koper beroda 260 × 380. */
const Koper: React.FC = () => (
  <svg width="260" height="380" viewBox="0 0 260 380" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="130" cy="376" rx="130" ry="10" fill="rgba(8,6,40,0.45)" /><path d="M84 110 V14 Q84 4 94 4 H166 Q176 4 176 14 V110" fill="none" stroke="#8B8FA3" strokeWidth="13" />
    <circle cx="52" cy="362" r="15" fill={warna.tinta} /><circle cx="208" cy="362" r="15" fill={warna.tinta} /><rect x="8" y="100" width="244" height="256" rx="26" fill="#B4553F" /><path d="M200 100 h26 a26 26 0 0 1 26 26 v204 a26 26 0 0 1 -26 26 h-26 Z" fill="#8F3F2D" />
    {[60, 104, 148].map((x) => <path key={x} d={`M${x} 124 V332`} stroke="#8F3F2D" strokeWidth="7" strokeLinecap="round" />)}<rect x="96" y="84" width="68" height="22" rx="11" fill="#8F3F2D" />
  </svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.75}>
    <Benda p={{ x: 90, y: 575, s: 1.25 }} w={210} h={210} asal="0 0"><JamDinding jam={14 + (t + 1) * 2.1} detik={t * 20} /></Benda>
    <Benda z={2} p={{ x: 400, y: 600 }} w={540} h={130}><ChatBesar w={540} ukuran={52} pesan="Omzet minggu ini?" /><svg width="44" height="34" viewBox="0 0 24 18" style={{ position: "absolute", right: 16, bottom: 30 }} aria-hidden><path d="M3 9 L9 15 L21 3" fill="none" stroke="#8B8FA3" strokeWidth="3" strokeLinecap="round" /></svg></Benda>
    <Pemilik t={t} p={{ x: 320, y: 860, s: 1.5 }} raut="lelah" lirik={0.9 * Math.sin(t * 3)} lirikY={-0.6} />
    <MejaRendah y={1340} />
    <Muncul t={t} d={-0.5} x={280} y={1380} w={460} h={100} z={4}><Plakat w={460} h={100} ukuran={50}>Belum dibalas{".".repeat(1 + (Math.floor((t + 2) * 3) % 3))}</Plakat></Muncul>
  </Adegan>
);

/** Pemilik di stasiun, chat terkirim. */
const Luar: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.8} sampai={7.7}>
    <div style={{ position: "absolute", left: 120, top: 560, width: 780, height: 110, borderRadius: 16, backgroundColor: warna.navyTerang, ...gayaJudul, fontSize: 60, color: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 34px -14px rgba(8,6,40,0.8)" }}>Stasiun</div>
    {[200, 800].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 480, width: 14, height: 84, backgroundColor: "#8B8FA3" }} />)}
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-420 * (1 - maju01(t, 2.9, 1.2))}px)` }}>
      <Pemilik t={t} p={{ x: 250, y: 900 - 10 * Math.abs(Math.sin(t * 9)) * (t < 4.1 ? 1 : 0), s: 1.45 }} raut="biasa" lirik={t > 4.9 ? 0.8 : 0.4} lirikY={t > 4.9 ? 0.5 : 0} />
      <Benda z={3} p={{ x: 20, y: 1040, r: 3 }} w={260} h={380} asal="50% 100%"><Koper /></Benda>
    </div>
    <MejaRendah y={1365} />
    <Muncul t={t} d={4.95} x={700} y={1040} w={210} h={370} z={5} r={5}><HpMini w={210} h={370}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, height: 74, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: warna.navy, color: warna.kertas }}>Sari</div><div style={{ margin: "18px 14px", height: 46, width: 120, borderRadius: 12, backgroundColor: warna.kertas }} /><div style={{ margin: "0 14px 0 52px", height: 46, borderRadius: 12, backgroundColor: warna.stabilo, opacity: t > 6.1 ? 1 : 0 }} /></HpMini></Muncul>
    <Muncul t={t} d={6.0} x={270} y={730} w={690} h={130} z={6} asal="80% 100%"><ChatBesar w={690} ukuran={54} pesan="Minggu ini omzet berapa?" /></Muncul>
  </Adegan>
);

/** Meja Sari penuh kardus. */
const Packing: React.FC<{ t: number }> = ({ t }) => {
  const malam = maju01(t, 11.3, 0.7, halus);
  return (
    <Adegan t={t} dari={7.75} sampai={12.25} keluar="atas">
      <div style={{ position: "absolute", left: -200, top: -100, width: 1600, height: 2200, backgroundColor: "rgba(6,4,30,0.5)", opacity: malam }} />
      <Benda p={{ x: 740, y: 560 }} w={210} h={210}><JamDinding jam={15 + 6 * malam} detik={t} /></Benda>
      <SariPanggung t={t} p={{ x: 330, y: 800, s: 1.35 }} raut="lelah" lirik={0.9 * Math.sin(t * 5)} lirikY={0.7} />
      <MejaRendah y={1230} />
      {Array.from({ length: 9 }, (_, i) => { const d = 8.1 + i * 0.14; const kol = i % 3; return <Benda key={i} z={3 + i} p={lintasan(t, [[d, { x: kol ? 1120 : -260, y: 900 }], [d + 0.3, { x: [60, 720, 540][kol] + (i % 2) * 14, y: [1260, 1260, 1330][kol] - Math.floor(i / 3) * (kol === 2 ? 20 : 158) - (kol === 2 ? 0 : 20) }, 40]])} w={220} h={176}><Dus w={220} /></Benda>; })}
      <Muncul t={t} d={9.3} x={290} y={1380} w={400} h={96} z={14}><Plakat w={400} h={96} ukuran={50}>30 paket dulu</Plakat></Muncul>
      <Muncul t={t} d={10.6} x={80} y={570} w={500} h={130} z={14} asal="60% 100%"><ChatBesar w={500} ukuran={56} pesan="Nanti malam, ya" /></Muncul>
    </Adegan>
  );
};

const Sambung: React.FC<{ t: number }> = ({ t }) => {
  const menu = t < 16.9;
  const nyambung = maju01(t, 17.75, 0.5, halus);
  return (
    <Adegan t={t} dari={12.3} sampai={18.7} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={menu ? "Pengaturan" : "Integrasi AI"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {menu ? <>
            {["Pengaturan Website", "Ekspedisi", "Integrasi AI", "Rekening"].map((n) => <KartuHp key={n} judul={n} aktif={n === "Integrasi AI" && t > 15.9} sorot={n === "Integrasi AI" && t > 15.9} />)}
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={16.75} /></div>
          </> : <>
            <div style={{ position: "relative", height: 420, borderRadius: 18, backgroundColor: warna.navyLembut }}>
              <div style={{ position: "absolute", left: 24, top: 110, transform: "scale(0.82)", transformOrigin: "0 0" }}><TokoKertas /></div>
              <div style={{ position: "absolute", right: 34, top: 92, width: 156, height: 230, borderRadius: 24, border: `10px solid ${warna.tinta}`, boxSizing: "border-box", backgroundColor: warna.kertas, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 64, color: warna.navy }}>AI</div>
              <svg width="568" height="420" viewBox="0 0 568 420" style={{ position: "absolute", inset: 0 }} aria-hidden><path d={`M214 260 C250 340 300 340 ${300 + 76 * nyambung} ${330 - 90 * nyambung}`} fill="none" stroke={nyambung > 0.95 ? "#33723F" : warna.navyTerang} strokeWidth="13" strokeLinecap="round" /></svg>
              {nyambung > 0.95 ? <div style={{ position: "absolute", left: 250, top: 190, transform: `scale(${taruh(t, 18.2, 0.3)})` }}><Centang s={84} /></div> : null}
              <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 40, top: 345, fontSize: 36, color: warna.tinta }}>Toko Anda</div><div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", right: 26, top: 345, fontSize: 36, color: warna.tinta }}>Aplikasi AI</div>
            </div>
            <TombolHP tinggi={116} style={{ marginTop: 30 }}>{nyambung > 0.95 ? "Tersambung" : "Sambungkan"}</TombolHP>
            <div style={{ position: "absolute", left: 330, top: 535 }}><TitikKlik t={t} klik={17.65} /></div>
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Ketikan pendek jadi lembar laporan. */
const Jawab: React.FC<{ t: number }> = ({ t }) => {
  const kirim = maju01(t, 20.85, 0.35, halus);
  const buka = taruh(t, 21.1, 0.5);
  return (
    <Adegan t={t} dari={18.75} sampai={25.5}>
      <PemilikMengetik t={t} />
      <MejaRendah y={1440} />
      <Benda z={3} p={{ x: 110, y: 1270 - 700 * kirim }} w={800} h={130}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 800, height: 130, boxSizing: "border-box", borderRadius: 65, backgroundColor: kirim > 0.5 ? warna.stabilo : warna.kertas, color: warna.tinta, fontSize: 58, display: "flex", alignItems: "center", padding: "0 48px", whiteSpace: "nowrap", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.85)" }}>{ketik(t, 19.4, 1.1, "Laporan minggu ini")}</div>
      </Benda>
      {t > 21.1 ? <Benda z={2} p={{ x: 110, y: 740, s: 1 }} w={800} h={660} asal="50% 0">
        <div style={{ transform: `scaleY(${buka})`, transformOrigin: "50% 0" }}>
          <Lembar judul="Minggu ini" w={800} h={660} ukuran={58}>
            <BarisData kiri="Omzet" kanan={t > 21.3 ? "Rp48.500.000" : ""} ukuran={54} tinggi={128} sorot={t > 21.24 && t < 21.95} style={{ margin: "0 -24px", padding: "0 24px" }} />
            <BarisData kiri="Laba rugi" kanan={t > 21.95 ? "Rp9.200.000" : ""} ukuran={54} tinggi={128} sorot={t > 21.95 && t < 23.1} style={{ margin: "0 -24px", padding: "0 24px" }} />
            <div style={{ borderTop: `3px solid ${warna.mailerTua}`, margin: "0 -24px", padding: "20px 24px", display: "flex", alignItems: "center", gap: 30, height: 270, boxSizing: "border-box", backgroundColor: t > 23.1 ? warna.stabilo : undefined, opacity: maju01(t, 23.0, 0.25) }}>
              <Gamis w={190} /><div style={{ whiteSpace: "nowrap" }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 44, color: tintaPudar(0.85) }}>Merek paling laku</div><div style={{ ...gayaJudul, fontSize: 84, color: warna.tinta, lineHeight: 1.2 }}>Zafira</div></div>
            </div>
          </Lembar>
        </div>
      </Benda> : null}
    </Adegan>
  );
};
const PemilikMengetik: React.FC<{ t: number }> = ({ t }) => <div style={{ position: "absolute", inset: 0, opacity: 1 - maju01(t, 20.85, 0.25) }}><Pemilik t={t} p={{ x: 325, y: 760, s: 1.5 }} raut="biasa" lirikY={0.9} /></div>;

/** Dua HP: izinnya berbeda. */
const Izin: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={25.55} sampai={31.5}>
    {[0, 1].map((i) => {
      const d = i ? 28.35 : 25.95;
      return (
        <div key={i}>
          <Benda z={2} p={{ x: i ? 540 : 70, y: 560, s: i ? 0.9 + 0.1 * taruh(t, 25.95, 0.35) : 1 }} w={410} h={600}>
            <HpMini w={410} h={600}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, height: 88, display: "flex", alignItems: "center", justifyContent: "center", color: warna.kertas, backgroundColor: warna.navy }}>{i ? "Admin" : "Pemilik"}</div>
              <div style={{ padding: "22px 20px" }}>
                {[["Pesanan", 1], ["Omzet", 0], ["Laba rugi", 0]].map(([n, bebas]) => { const kunci = !!i && !bebas; return <div key={n} style={{ height: 124, borderRadius: 14, marginBottom: 16, padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: kunci ? warna.mailerTua : warna.kertas, opacity: maju01(t, d, 0.3) }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: kunci ? tintaPudar(0.6) : warna.tinta }}>{n}</span>{kunci ? <svg width="52" height="64" viewBox="0 0 130 170" aria-hidden style={{ transform: `scale(${taruh(t, 29.65, 0.35)})`, overflow: "visible" }}><path d="M30 80 V52 a35 35 0 0 1 70 0 V80" fill="none" stroke="#6C7085" strokeWidth="18" /><rect x="6" y="76" width="118" height="92" rx="14" fill={warna.navy} /></svg> : <Centang s={58} />}</div>; })}
              </div>
            </HpMini>
          </Benda>
        </div>
      );
    })}
    <Pemilik t={t} p={{ x: 145, y: 1185, s: 1 }} raut="senang" lirikY={-0.8} />
    <SariPanggung t={t} p={{ x: 615, y: 1185, s: 1 }} raut={t > 29.7 ? "biasa" : "senang"} lirikY={-0.8} />
    <MejaRendah y={1470} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={31.55}>
    <Benda p={{ x: 660, y: 620, s: 1.3 }} w={210} h={210} asal="0 0"><JamDinding jam={10} detik={t} /></Benda>
    <Pemilik t={t} p={{ x: 260, y: 840, s: 1.5 }} raut="senang" lirik={0.5} lirikY={-0.2} />
    <MejaRendah y={1320} />
    <Benda z={3} p={{ x: 60, y: 1000, r: -2 }} w={260} h={380} asal="50% 100%"><Koper /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.1, 0.3], ["ketuk", 0.6, 0.16, 1.8], ["ketuk", 1.0, 0.16, 1.8], ["ketuk", 1.4, 0.16, 1.8], ["ketuk", 1.8, 0.16, 1.8], ["sedot", 2.8, 0.2], ["langkah", 3.1, 0.3], ["langkah", 3.5, 0.3], ["langkah", 3.9, 0.3], ["bip", 6.05, 0.34], ["sedot", 7.75, 0.2], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ["jatuh", 8.4 + i * 0.14, 0.22, 1 + (i % 3) * 0.1] as EfekSuara), ["bip", 10.65, 0.3, 1.1], ["saklar", 11.5, 0.3],
  ["sedot", 12.3, 0.22], ["ketuk", 16.75, 0.44], ["ketuk", 17.65, 0.44], ["saklar", 18.2, 0.5, 1.2], ["bip", 18.3, 0.26, 1.3], ["sedot", 18.75, 0.2], ...[0, 1, 2, 3, 4].map((i) => ["ketuk", 19.45 + i * 0.22, 0.2, 1.4 + (i % 2) * 0.1] as EfekSuara), ["sedot", 20.85, 0.34, 1.2], ["kertas", 21.1, 0.6], ["ketuk", 21.35, 0.3], ["ketuk", 21.95, 0.3, 1.1], ["cap", 23.1, 0.4], ["sedot", 25.55, 0.2], ["bip", 26.0, 0.2, 1.3], ["ketuk", 28.4, 0.3], ["saklar", 29.7, 0.5, 0.8], ["sedot", 31.55, 0.2],
];

export const OmzetTungguLaporanAdmin: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R78-omzet-tunggu-laporan-admin" ajakan={34.7} mundur={34.72} efek={EFEK}
    getar={(t) => sentakan(t, 21.3, 7)}
    judul={[
      [-1, 2.7, ["Mau tahu omzet,", "tunggu admin?"], 104, "tunggu"],
      [3.2, 5.9, ["Pemilik lagi", "di luar kota"]],
      [6.05, 7.65, ["Tanya omzet", "ke Sari"]],
      [8.2, 10.3, ["Sari lagi packing", "30 paket"]],
      [10.42, 12.2, ["Laporannya", "baru malam"]],
      [12.86, 15.85, ["Di Kelolify, toko", "tersambung ke AI"]],
      [16.0, 18.65, ["Lewat menu", "Integrasi AI"]],
      [19.1, 21.0, ["Tinggal", "ketik ini"]],
      [21.15, 25.45, ["Langsung", "dijawab"]],
      [25.98, 28.25, ["Mengikuti", "izin akunnya"]],
      [28.41, 31.45, ["Tanpa izin keuangan,", "tetap tidak bisa"]],
      [32.0, AKHIR + 1, ["Anda tunggu", "sampai jam berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Luar t={t} /><Packing t={t} /><Sambung t={t} /><Jawab t={t} /><Izin t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
