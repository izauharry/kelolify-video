/**
 * R72 · Harga grosir nyasar ke pembeli biasa? — naskah: `naskah/R72-harga-grosir-nyasar.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: satu link yang sama dibuka dua HP, harganya berbeda sendiri.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, KepalaToko, SariPanggung, sentakan } from "./reels/bersama";
import { Muncul } from "./reels/kas";
import { BarisData, HpMini, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 37.6;
export const DURASI_HARGA_NYASAR = durasiDenganOutro(detik(AKHIR));

const DaftarHarga: React.FC<{ agen?: boolean; w?: number }> = ({ agen, w = 400 }) => (
  <div style={{ borderTop: `18px solid ${agen ? warna.stabilo : warna.navyTerang}`, borderRadius: 6 }}>
    <Lembar judul={agen ? "Harga agen" : "Harga biasa"} w={w} h={w * 0.9} ukuran={w * 0.13}>
      {([["Gamis Raya", "140.000", "200.000"], ["Khimar Zola", "45.500", "65.000"], ["Tunik Nara", "98.000", "140.000"]] as const).map(([n, a, b]) => <BarisData key={n} kiri={n} kanan={agen ? a : b} ukuran={w * 0.085} tinggi={w * 0.2} />)}
    </Lembar>
  </div>
);

/** Kepala chat di layar HP kecil. */
const KepalaChat: React.FC<{ nama: string }> = ({ nama }) => <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, padding: "22px 22px", color: warna.kertas, backgroundColor: warna.navy, whiteSpace: "nowrap" }}>{nama}</div>;

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [[-0.3, { x: 60, y: 900, r: -12, s: 1 }], [1.15, { x: 560, y: 800, r: 4, s: 0.72 }, 150]]);
  const kena = t > 1.15;
  return (
    <Adegan t={t} dari={-1} sampai={2.75}>
      <SariPanggung t={t} p={{ x: 90, y: 790, s: 1.4 }} raut="kaget" lirik={kena ? 0.9 : 0.5} lirikY={kena ? 0 : 0.4} />
      <MejaRendah y={1260} />
      <Benda z={2} p={{ x: 545, y: 620, r: 3 + (kena ? 3 * Math.sin(t * 40) * Math.max(0, 1 - (t - 1.15) * 2) : 0) }} w={400} h={780}><HpMini w={400} h={780}><KepalaChat nama="Pembeli biasa" /></HpMini></Benda>
      <Benda z={3} p={p} w={400} h={378} asal="50% 50%"><DaftarHarga agen /></Benda>
      <Muncul t={t} d={1.3} x={610} y={1190} w={270} h={96} z={4} r={-4}><Plakat w={270} h={96} ukuran={48} merah>Terkirim</Plakat></Muncul>
    </Adegan>
  );
};

const DuaDaftar: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.8} sampai={8.1}>
    <SariPanggung t={t} p={{ x: 355, y: 970, s: 1.25 }} raut={t < 5 ? "biasa" : "lelah"} lirik={t < 5.7 ? 0 : t < 6.8 ? -0.8 : 0.8} lirikY={-0.6} />
    <MejaRendah y={1370} />
    {[true, false].map((agen, i) => {
      const d = i ? 6.15 : 4.95;
      return <Benda key={i} z={3} p={lintasan(t, [[3.5 + i * 0.3, { x: i ? 1100 : -460, y: 560, r: i ? 14 : -14 }], [4.1 + i * 0.3, { x: i ? 530 : 90, y: 560, r: i ? 3 : -3 }], [d, { x: i ? 530 : 90, y: 560, r: i ? 3 : -3 }], [d + 0.25, { x: i ? 530 : 90, y: 545, r: 0, s: 1.05 }], [d + 0.9, { x: i ? 530 : 90, y: 555, r: i ? 2 : -2, s: 1.02 }]])} w={400} h={378}><DaftarHarga agen={agen} /></Benda>;
    })}
  </Adegan>
);

const SalahKirim: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [[8.35, { x: 80, y: 560, r: -4 }], [8.95, { x: 570, y: 640, r: 3, s: 0.72 }, 60]]);
  return (
    <Adegan t={t} dari={8.15} sampai={14.3} keluar="atas">
      <SariPanggung t={t} p={{ x: 90, y: 880, s: 1.35 }} raut={t > 9 ? "kaget" : "biasa"} lirik={0.9} lirikY={-0.2} tepuk={maju01(t, 12.2, 0.3)} />
      <MejaRendah y={1330} />
      <Benda z={2} p={{ x: 560, y: 560, r: 2 + Math.sin(t * 45) * 2 * (1 - maju01(t, 10.1, 0.6)) * (t > 10 ? 1 : 0) }} w={390} h={760}><HpMini w={390} h={760}><KepalaChat nama="Pembeli biasa" /></HpMini></Benda>
      <Benda z={3} p={p} w={400} h={378}><DaftarHarga agen /></Benda>
      <Muncul t={t} d={11.9} x={250} y={1010} w={700} h={130} z={5} asal="90% 0%"><ChatBesar w={700} ukuran={52} pesan="Kak, kok aku tidak dapat" /></Muncul>
      <Muncul t={t} d={13.35} x={470} y={1160} w={480} h={130} z={5} asal="90% 0%"><ChatBesar w={480} ukuran={60} pesan="harga segini?" /></Muncul>
    </Adegan>
  );
};

const LEVEL = [["Agen", "Butik Aisyah", "30%", 17.45], ["Distributor", "Gamis Nia", "40%", 17.8], ["Biasa", "Tanpa level", "0%", 18.1]] as const;
const Grup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={14.35} sampai={20.15} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Grup Pelanggan" />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        {LEVEL.map(([n, k, persen, d], i) => (
          <div key={n} style={{ borderRadius: 16, backgroundColor: warna.kertas, border: `5px solid ${i === 0 && t > 17.3 ? warna.navy : "transparent"}`, padding: "20px 24px", marginBottom: 22, opacity: maju01(t, 15.3 + i * 0.3, 0.3), transform: `translateX(${(1 - maju01(t, 15.3 + i * 0.3, 0.35)) * 120}px)` }}>
            <div style={{ ...gayaJudul, fontSize: 52, lineHeight: 1.15, color: warna.navy }}>{n}</div>
            <div style={{ ...gayaBadan, fontWeight: 500, fontSize: 34, color: tintaPudar(0.75) }}>{k}</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, paddingTop: 12, borderTop: `3px solid ${warna.mailerTua}`, ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta }}>
              <span>Diskon</span><span style={{ ...gayaJudul, fontSize: 58, minWidth: 150, textAlign: "center", padding: "2px 10px 8px", borderRadius: 10, backgroundColor: i === 0 && t > d ? warna.stabilo : warna.mailer, transform: `scale(${t > d ? taruh(t, d, 0.3) : 0})` }}>{persen}</span>
            </div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 520, top: 205 }}><TitikKlik t={t} klik={17.4} /></div>
      </div>
    </HpDi>
  </Adegan>
);

const LinkToko: React.FC<{ w?: number }> = ({ w = 640 }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: w, height: 104, boxSizing: "border-box", borderRadius: 52, backgroundColor: warna.stabilo, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 48, whiteSpace: "nowrap", boxShadow: "0 20px 34px -14px rgba(8,6,40,0.85)" }}>
    <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke={warna.tinta} strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" /></svg>
    Link toko Sari
  </div>
);

/** Link yang sama di dua HP. */
const DuaHp: React.FC<{ t: number }> = ({ t }) => {
  const hp = (i: number) => {
    const agen = i === 0;
    const buka = agen ? 24.55 : 26.95;
    return (
      <Benda key={i} z={2} p={lintasan(t, [[20.9 + i * 0.15, { x: agen ? -460 : 1120, y: 700 }], [21.5 + i * 0.15, { x: agen ? 85 : 545, y: 700 }]])} w={400} h={740}>
        <HpMini w={400} h={740}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, height: 84, display: "flex", alignItems: "center", justifyContent: "center", color: warna.kertas, backgroundColor: agen && t > 23.1 ? "#33723F" : warna.navy, whiteSpace: "nowrap" }}>{agen ? (t > 23.1 ? "Butik Aisyah" : "Toko Sari") : t > 25.7 ? "Belum masuk" : "Toko Sari"}</div>
          <div style={{ margin: "24px auto 0", width: 250, height: 290, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", justifyContent: "center", alignItems: "center" }}><Gamis w={215} /></div>
          <div style={{ textAlign: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 40, marginTop: 20, color: warna.tinta }}>Gamis Raya</div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
            {t > buka
              ? <div style={{ ...gayaJudul, fontSize: 54, padding: "4px 14px 12px", borderRadius: 10, color: warna.tinta, backgroundColor: agen ? warna.stabilo : warna.kertas, transform: `scale(${taruh(t, buka, 0.35)})`, whiteSpace: "nowrap" }}>{agen ? "Rp140.000" : "Rp200.000"}</div>
              : <div style={{ width: 250, height: 60, borderRadius: 30, backgroundColor: warna.mailerTua, marginTop: 10 }} />}
          </div>
        </HpMini>
      </Benda>
    );
  };
  return (
    <Adegan t={t} dari={20.2} sampai={27.75}>
      <Muncul t={t} d={20.75} x={190} y={535} w={640} h={104} z={5}><LinkToko /></Muncul>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden>{[285, 745].map((x, i) => <path key={x} d={`M${i ? 620 : 400} 630 Q${x} 640 ${x} ${640 + 70 * maju01(t, 21.3, 0.4)}`} fill="none" stroke={warna.stabilo} strokeWidth="12" strokeDasharray="4 22" strokeLinecap="round" strokeDashoffset={-t * 60} opacity={maju01(t, 21.3, 0.3)} />)}</svg>
      {[0, 1].map(hp)}
      {t > 24.55 ? <Muncul t={t} d={24.75} x={170} y={1395} w={230} h={80} z={6}><Plakat w={230} h={80} ukuran={42}>Agen</Plakat></Muncul> : null}
      {t > 26.9 ? <Muncul t={t} d={27.1} x={630} y={1395} w={230} h={80} z={6}><Plakat w={230} h={80} ukuran={42}>Biasa</Plakat></Muncul> : null}
    </Adegan>
  );
};

const ORANG: WarnaKain[] = ["sage", "navy", "maroon", "mocca"];
/** Daftar harga dibuang, tinggal satu link. */
const Buang: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={27.8} sampai={32.5}>
    <Benda z={4} p={{ x: 190, y: 540 }} w={640} h={104}><LinkToko /></Benda>
    {ORANG.map((c, i) => {
      const d = 28.95 + i * 0.16;
      return <div key={c}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden><path d={`M510 640 L${510 + (185 + i * 220 - 510) * maju01(t, d, 0.35)} ${640 + 100 * maju01(t, d, 0.35)}`} stroke={warna.stabilo} strokeWidth="10" strokeLinecap="round" /></svg>
        <Benda z={2} p={{ x: 75 + i * 220, y: 735, s: 0.86 * taruh(t, 28.3 + i * 0.1, 0.35) }} w={220} h={250}><Orang warnaKain={c} /></Benda>
      </div>;
    })}
    <SariPanggung t={t} p={{ x: 70, y: 1000, s: 1.1 }} raut="senang" lirik={0.8} lirikY={t > 30.4 ? 0.5 : -0.3} />
    <MejaRendah y={1350} />
    {[0, 1].map((i) => <Benda key={i} z={3} p={lintasan(t, [[30.5 + i * 0.4, { x: 380 + i * 60, y: 1010, r: i ? 6 : -6, s: 0.62 }], [31.15 + i * 0.4, { x: 585, y: 1130, r: 40 + i * 30, s: 0.34 }, 130]])} w={400} h={378}><DaftarHarga agen={!i} /></Benda>)}
    <div style={{ position: "absolute", left: 675, top: 1210, zIndex: 4, transform: `rotate(${sentakan(t, 31.2, 4) + sentakan(t, 31.6, 4)}deg)`, transformOrigin: "50% 100%" }}>
      <svg width="220" height="270" viewBox="0 0 220 270" style={{ overflow: "visible", display: "block" }} aria-hidden><ellipse cx="110" cy="266" rx="100" ry="9" fill="rgba(8,6,40,0.45)" /><path d="M10 26 H210 L190 256 Q189 266 178 266 H42 Q31 266 30 256 Z" fill="#8B8FA3" /><path d="M170 26 H210 L190 256 Q189 266 178 266 H150 Z" fill="#6C7085" /><path d="M62 60 L70 236 M110 60 V236 M158 60 L150 236" stroke="#6C7085" strokeWidth="9" strokeLinecap="round" /><rect x="0" y="8" width="220" height="28" rx="12" fill="#B7BACA" /></svg>
    </div>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.55}>
    <SariPanggung t={t} p={{ x: 325, y: 740, s: 1.55 }} raut="senang" lirikY={0.5} lirik={0.3 * Math.sin(t * 1.4)} />
    <MejaRendah y={1240} />
    <Benda z={3} p={{ x: 190, y: 1190, s: 1 + 0.015 * Math.sin(t * 2.4) }} w={640} h={104}><LinkToko /></Benda>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 60, width: 900, top: 1340, textAlign: "center", fontSize: 50, color: warna.kertas, zIndex: 4 }}>Satu link untuk semua</div>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.05, 0.4], ["bip", 1.15, 0.34], ["salah", 1.35, 0.26], ["sedot", 2.8, 0.2], ["kertas", 3.6, 0.34], ["kertas", 3.9, 0.34, 1.1], ["ketuk", 5.0, 0.3], ["ketuk", 6.2, 0.3], ["sedot", 8.15, 0.2], ["kertas", 8.4, 0.4, 1.2], ["bip", 8.95, 0.3], ["bip", 10.1, 0.26, 1.2], ["bip", 11.9, 0.3], ["bip", 13.35, 0.3, 1.1],
  ["sedot", 14.35, 0.22], ["ketuk", 15.35, 0.24, 1.2], ["ketuk", 15.65, 0.24, 1.2], ["ketuk", 15.95, 0.24, 1.2], ["ketuk", 17.4, 0.44], ["ketuk", 17.85, 0.24, 1.3], ["ketuk", 18.15, 0.24, 1.3], ["sedot", 20.2, 0.2], ["ketuk", 20.8, 0.34], ["bip", 23.1, 0.26, 1.3], ["cap", 24.6, 0.5], ["cap", 27.0, 0.34], ["sedot", 27.8, 0.2], ["bip", 29.0, 0.22, 1.2], ["kertas", 30.6, 0.4], ["jatuh", 31.15, 0.3], ["kertas", 31.0, 0.34], ["jatuh", 31.55, 0.3, 1.1], ["sedot", 32.55, 0.2],
];

export const HargaGrosirNyasar: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R72-harga-grosir-nyasar" ajakan={35.3} mundur={35.32} efek={EFEK}
    getar={(t) => sentakan(t, 24.65, 6)}
    judul={[
      [-1, 2.7, ["Harga grosir nyasar", "ke pembeli biasa?"], 104, "nyasar"],
      [3.15, 8.05, ["Dua daftar harga", "di meja Sari"]],
      [8.5, 10.05, ["Salah kirim", "sekali"]],
      [10.1, 14.25, ["Pembeli biasa", "langsung tanya"]],
      [14.7, 17.15, ["Di Kelolify, tiap", "pelanggan berlevel"]],
      [17.31, 20.1, ["Diskonnya", "diatur sekali"]],
      [20.66, 22.1, ["Link tokonya", "sama"]],
      [22.28, 25.45, ["Agen lihat", "harga agen"]],
      [25.61, 27.7, ["Yang lain,", "harga normal"]],
      [28.09, 30.3, ["Cukup kirim", "satu link"]],
      [30.46, 32.45, ["Tidak ada lagi", "dua daftar"]],
      [32.9, AKHIR + 1, ["Daftar harga Anda,", "pernah salah kirim?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><DuaDaftar t={t} /><SalahKirim t={t} /><Grup t={t} /><DuaHp t={t} /><Buang t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
