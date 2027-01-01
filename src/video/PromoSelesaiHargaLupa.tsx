/**
 * R48 · Promo selesai, harganya lupa dikembalikan? — naskah: `naskah/R48-promo-selesai-harga-lupa-dikembalikan.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dua belas label harga berdandan seperti Cinderella,
 * lalu jam berdentang dua belas kali dan tiap dentang melepas satu pita.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { bahan, Benda, JamDinding, Kalender, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan } from "./reels/bersama";
import { Adegan, HpDi, Isian, ketik, Pita, RakitReels } from "./reels/panggung";

const AKHIR = 37.0;
export const DURASI_PROMO_SELESAI = durasiDenganOutro(detik(AKHIR));
const NORMAL = "Rp200.000";
const PROMO = "Rp170.000";

/** Label harga bertali, 210 × 150. `pesta` 0..1 = pitanya terpasang. */
const LabelHarga: React.FC<{ pesta: number; ayun?: number; tanpaPita?: boolean }> = ({ pesta, ayun = 0, tanpaPita }) => {
  const promo = pesta > 0.5;
  return (
    <div style={{ position: "relative", width: 210, height: 150, transform: `rotate(${ayun}deg)`, transformOrigin: "50% 0%" }}>
      <svg width="210" height="150" viewBox="0 0 210 150" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <path d="M105 32 Q96 4 105 -14" fill="none" stroke={bahan.lakbanTerang} strokeWidth="5" />
        <path d="M34 20 L176 20 L206 52 L206 140 Q206 148 198 148 L12 148 Q4 148 4 140 L4 52 Z" fill={promo ? warna.navyLembut : warna.kertas} stroke={promo ? warna.navyTerang : warna.mailerTua} strokeWidth="5" />
        <circle cx="105" cy="40" r="9" fill={warna.navyGelap} />
      </svg>
      {promo ? <div style={{ ...gayaSemiPadat, position: "absolute", left: 0, right: 0, top: 56, textAlign: "center", fontSize: 24, color: tintaPudar(0.65), textDecoration: "line-through" }}>{NORMAL}</div> : null}
      <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: promo ? 86 : 78, textAlign: "center", fontSize: 34, color: promo ? warna.navy : warna.tinta, letterSpacing: "-0.02em" }}>{promo ? PROMO : NORMAL}</div>
      {pesta > 0 && !tanpaPita ? <div style={{ position: "absolute", left: 50, top: -26, transform: `scale(${pesta})` }}><Pita w={110} /></div> : null}
    </div>
  );
};

const N = 12;
const PASANG = Array.from({ length: N }, (_, i) => 4.3 + i * 0.335);
const petak = (i: number) => ({ x: 62 + (i % 4) * 230, y: 520 + Math.floor(i / 4) * 178 });
const petakKanan = (i: number) => ({ x: 548 + (i % 2) * 206, y: 520 + Math.floor(i / 2) * 158, s: 0.9 });
const DENTANG = Array.from({ length: N }, (_, i) => 23.95 + i * 0.19);
const SEKALIGUS = 19.5;

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.1}>
    <Benda p={{ x: 20, y: 500, r: 1.5 * Math.sin(t * 1.6) }} w={640} h={725} asal="50% 5%"><Gamis w={640} warnaKain="dusty" /></Benda>
    <Benda z={3} p={{ x: 232, y: 770, s: 1.9 }} w={210} h={150}><LabelHarga pesta={1} ayun={7 * Math.sin(t * 2.6)} /></Benda>
    <Benda p={{ x: 720, y: 560, s: 1.25 + 0.1 * Math.sin(maju01(t, 0.32, 0.5, lurus) * Math.PI) }} w={190} h={210}><Kalender kepala="HARI" kini={{ hari: "4", keterangan: "promo 3 hari" }} /></Benda>
    <SariPanggung t={t} p={{ x: 610, y: 905, s: 1.3 }} raut="kaget" lirik={-0.9} lirikY={-0.5} />
    <MejaRendah y={1310} />
  </Adegan>
);

/** Dua belas label: dipasangi pita satu-satu, lalu lewat harinya. */
const SatuSatu: React.FC<{ t: number }> = ({ t }) => {
  const i = Math.min(N - 1, Math.max(0, PASANG.findIndex((d) => t < d + 0.1)));
  const aktif = t < PASANG[N - 1] + 0.1;
  const a = petak(Math.max(0, i - 1));
  const b = petak(i);
  const u = i ? maju01(t, PASANG[i - 1] + 0.1, 0.2, halus) : 1;
  const ke: [number, number] = [a.x + (b.x - a.x) * u + 30, a.y + (b.y - a.y) * u + 70];
  const ganti = maju01(t, 8.75, 0.5, halus);
  return (
    <Adegan t={t} dari={3.1} sampai={14.85} keluar="atas">
      {PASANG.map((d, k) => <Benda key={k} p={{ ...petak(k), s: taruh(t, 3.35 + k * 0.04, 0.3) }} w={210} h={150}><LabelHarga pesta={taruh(t, d, 0.25)} ayun={(t > 9 ? 3 : 1.5) * Math.sin(t * 3 + k)} /></Benda>)}
      <SariPanggung t={t} p={{ x: 330, y: 1062, s: 1.08 }} raut={t < 8.6 ? "lelah" : t < 12 ? "biasa" : "kaget"} lirik={aktif ? (ke[0] > 480 ? 0.7 : -0.7) : t > 12 ? 0.8 : 0} lirikY={aktif ? -1 : t > 12 ? 0.4 : -0.6} />
      <MejaRendah y={1400} />
      {aktif && t > 3.9 ? <LenganJangkau z={6} dari={[590, 1350]} ke={ke} p={maju01(t, 3.9, 0.3)} tebal={50} lengkung={50} /> : null}
      <Benda p={{ x: 730 + 500 * ganti, y: 1110, s: 1.05 }} w={210} h={210}><JamDinding jam={9 + maju01(t, 4.3, 4, lurus) * 7} detik={t} /></Benda>
      <Benda p={{ x: 72 - 400 * (1 - taruh(t, 5.45, 0.35)), y: 1130 }} w={250} h={96}>{t < 8.75 ? <Plakat w={250} h={96} ukuran={48} sorot>12 model</Plakat> : null}</Benda>
      {ganti > 0 ? <Benda p={{ x: 86, y: 1090 + 30 * (1 - ganti), s: 1.25 * ganti }} w={190} h={210}><Kalender kepala="HARI" kini={{ hari: "3", keterangan: "promo terakhir" }} berikut={{ hari: "4", keterangan: "sudah lewat" }} sobek={maju01(t, 9.3, 0.45)} /></Benda> : null}
      {[0, 1, 2].map((k) => {
        const d = 12.3 + k * 0.55;
        const p = lintasan(t, [[d, { x: 1100, y: 1000, r: 20 }], [d + 0.4, { x: 556 + (k % 2) * 12, y: 1330 - k * 96, r: k % 2 ? 2 : -2 }, 60]]);
        return t > d ? <Benda key={k} z={7 + k} p={p} w={410} h={130}><Kertas style={{ width: 410, height: 130, boxSizing: "border-box", padding: "14px 24px", borderLeft: `12px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Butik Aisyah</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: warna.navy }}>{[6, 4, 8][k]} pcs × {PROMO}</div></Kertas></Benda> : null;
      })}
    </Adegan>
  );
};

/** Jam besar di menara, 440 × 760. */
const JamBesar: React.FC<{ t: number; pukul: number }> = ({ t, pukul }) => (
  <div style={{ position: "relative", width: 440, height: 860 }}>
    <svg width="440" height="860" viewBox="0 0 440 860" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M40 190 L220 20 L400 190 Z" fill={warna.navyTerang} />
      <rect x="56" y="186" width="328" height="674" fill="#574FCB" />
      <rect x="28" y="182" width="384" height="26" rx="6" fill={warna.kertas} />
      <rect x="120" y="590" width="200" height="270" rx="100" fill={warna.navyGelap} />
      <g transform={`rotate(${Math.sin(t * 3.6) * 16} 220 590)`}><rect x="215" y="590" width="10" height="150" fill={bahan.logam} /><circle cx="220" cy="752" r="34" fill={warna.stabilo} stroke="#C9B000" strokeWidth="6" /></g>
    </svg>
    <div style={{ position: "absolute", left: 80, top: 250, width: 280, height: 280, transform: `scale(${1 + 0.07 * pukul}) rotate(${4 * pukul}deg)` }}>
      <svg width="280" height="280" viewBox="0 0 210 210" aria-hidden><circle cx="105" cy="105" r="102" fill={warna.stabilo} /><circle cx="105" cy="105" r="88" fill={warna.kertas} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x="102" y="25" width="6" height={i % 3 ? 11 : 19} rx="2" fill={warna.tinta} transform={`rotate(${i * 30} 105 105)`} />)}<rect x="100" y="52" width="10" height="58" rx="5" fill={warna.tinta} transform={`rotate(${-28 * (1 - maju01(t, 23.1, 0.8, halus))} 105 105)`} /><rect x="101.5" y="32" width="7" height="78" rx="3.5" fill={warna.navy} transform={`rotate(${-330 * (1 - maju01(t, 23.1, 0.8, halus))} 105 105)`} /><circle cx="105" cy="105" r="9" fill={warna.tinta} /></svg>
    </div>
  </div>
);

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  const jam = maju01(t, 23.0, 0.5, halus);
  const ke = DENTANG.filter((d) => t >= d).length;
  const pukul = ke ? Math.max(0, 1 - (t - DENTANG[ke - 1]) / 0.17) : 0;
  const pulih = t > 26.15;
  const rapat = maju01(t, 27.9, 0.45, halus);
  return (
    <Adegan t={t} dari={15.0} sampai={31.05} masuk="bawah">
      {jam < 1 ? (
        <HpDi x={40 - 640 * jam} y={510} s={0.72}>
          <KepalaToko judul="Promo / Cuci Gudang" />
          <div style={{ padding: "24px 30px", position: "relative" }}>
            {t < 20.55 ? (
              <>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, display: "flex", justifyContent: "space-between", color: warna.tinta }}><span>Pilih produk</span><span style={{ color: warna.navy }}>{Math.round(12 * maju01(t, 17.85, 0.35, lurus))} dipilih</span></div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, margin: "22px 0 30px" }}>
                  {PASANG.map((_, k) => <div key={k} style={{ position: "relative", height: 142, borderRadius: 12, backgroundColor: warna.kertas, display: "flex", justifyContent: "center", alignItems: "center" }}><Gamis w={108} warnaKain={(["dusty", "olive", "navy", "mocca"] as const)[(k + Math.floor(k / 4)) % 4]} /><div style={{ position: "absolute", right: -6, top: -6, transform: `scale(${taruh(t, 17.85 + k * 0.03, 0.2)})` }}><Centang s={52} /></div></div>)}
                </div>
                <Isian label="Potongan" aktif={t > 19} isi={<><span style={{ flex: 1 }}>{ketik(t, 19.2, 0.25, "15%")}</span></>} />
                <div style={{ position: "absolute", left: 130, top: 130 }}><TitikKlik t={t} klik={17.8} /></div>
              </>
            ) : (
              <>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta, marginBottom: 30 }}>12 produk · 15%</div>
                <Isian label="Mulai" aktif={t > 21.3 && t < 22} isi={ketik(t, 21.5, 0.4, "1 Jan, 00.00")} />
                <Isian style={{ marginTop: 34 }} label="Berakhir" aktif={t >= 22} isi={ketik(t, 22.15, 0.4, "3 Jan, 23.59")} />
              </>
            )}
          </div>
        </HpDi>
      ) : null}
      {jam > 0 ? <Benda p={{ x: 40 - 700 * (1 - jam) - 700 * rapat, y: 560 }} w={440} h={860}><JamBesar t={t} pukul={pukul} /></Benda> : null}
      <MejaRendah y={1410} />
      {PASANG.map((_, k) => {
        const d = DENTANG[k];
        const ada = taruh(t, SEKALIGUS + k * 0.012, 0.3);
        const lepas = t > d;
        const p = petakKanan(k);
        const g = petak(k);
        const u = rapat;
        const lompat = pulih ? Math.max(0, Math.sin(maju01(t, 26.2 + k * 0.03, 0.35, lurus) * Math.PI)) * 26 : 0;
        const x = p.x + (g.x - p.x) * u;
        const y = p.y + (g.y - p.y) * u;
        const jatuh = t - d;
        return (
          <div key={k}>
            <Benda p={{ x, y: y - lompat, s: p.s + 0.1 * u, r: lepas && jatuh < 0.35 ? Math.sin(jatuh * 40) * 7 * (1 - jatuh / 0.35) : 0 }} w={210} h={150}><LabelHarga pesta={lepas ? 0 : ada} ayun={1.5 * Math.sin(t * 3 + k)} /></Benda>
            {lepas && jatuh < 1 ? <Benda z={9} p={{ x: x + 50 + (k % 2 ? 160 : -120) * jatuh, y: y - 26 - 260 * jatuh + 1500 * jatuh * jatuh, r: (k % 2 ? 1 : -1) * jatuh * 300 }} w={110} h={82}><Pita w={110} /></Benda> : null}
          </div>
        );
      })}
      {ke > 0 && t < 27.7 ? <Benda z={10} p={{ x: 190, y: 1060 }} w={140} h={120}><div style={{ ...gayaJudul, width: 140, textAlign: "center", fontSize: 120, color: warna.kertas, transform: `scale(${1 + 0.25 * pukul})`, textShadow: "0 8px 20px rgba(8,6,40,0.8)", fontVariantNumeric: "tabular-nums" }}>{ke}</div></Benda> : null}
      {t > 28.2 ? (
        <Benda z={12} p={{ x: 190, y: 1100 + 420 * (1 - taruh(t, 28.4, 0.45)), r: -2 }} w={640} h={250}>
          <Kertas style={{ position: "relative", width: 640, height: 250, boxSizing: "border-box", padding: "26px 36px", whiteSpace: "nowrap" }}>
            <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7) }}>Pesanan waktu promo</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.25, color: warna.tinta }}>Butik Aisyah</div>
            <div style={{ ...gayaJudul, fontSize: 74, lineHeight: 1.15, color: warna.navy }}><span style={{ backgroundColor: t > 29.65 ? warna.stabilo : undefined, color: t > 29.65 ? warna.tinta : undefined, padding: "0 12px", marginLeft: -12 }}>{PROMO}</span></div>
            <div style={{ position: "absolute", right: 30, top: -34, transform: `rotate(10deg) scale(${taruh(t, 29.0, 0.3)})` }}><Pita w={170} /></div>
          </Kertas>
        </Benda>
      ) : null}
    </Adegan>
  );
};

/** Tangga istana: Sari pulang, satu pita tertinggal. */
const Tangga: React.FC<{ t: number }> = ({ t }) => {
  const naik = maju01(t, 31.9, 2.6, halus);
  const kilau = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <Adegan t={t} dari={31.1}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <rect x="570" y="600" width="300" height="360" rx="150" fill={warna.navyTerang} opacity="0.5" />
        <rect x="600" y="640" width="240" height="330" rx="120" fill="#FFF3A0" opacity="0.9" />
      </svg>
      <SariPanggung t={t} p={{ x: 470 + 110 * naik, y: 720 - 20 * Math.abs(Math.sin(naik * 12)) * (naik < 1 ? 1 : 0), s: 1.05 }} raut={t < 33.9 ? "senang" : "kaget"} lirik={t < 33.9 ? 0.6 : -0.9} lirikY={t < 33.9 ? 0 : 0.9} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={430 - i * 150} y={960 + i * 110} width={2200} height="1100" fill={["#2A2488", "#251F7C", "#201B70", "#1B1664", "#161258", "#120E4A"][i]} /><rect x={430 - i * 150} y={960 + i * 110} width="2200" height="12" fill={warna.navyTerang} /></g>)}
      </svg>
      <Benda p={{ x: 190, y: 1122, s: 1.35, r: -8 + 2 * Math.sin(t * 3) }} w={170} h={128}><Pita w={170} /></Benda>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {[[170, 1090, 1], [392, 1080, 0.7], [410, 1200, 0.5]].map(([x, y, s], i) => <path key={i} d={`M${x} ${y - 34 * s} Q${x} ${y} ${x + 34 * s} ${y} Q${x} ${y} ${x} ${y + 34 * s} Q${x} ${y} ${x - 34 * s} ${y} Q${x} ${y} ${x} ${y - 34 * s}`} fill={warna.kertas} opacity={i % 2 ? 1 - kilau : kilau} />)}
      </svg>
      {t > 32.5 ? <Benda p={{ x: 90, y: 1330, s: taruh(t, 33.45, 0.35) }} w={520} h={100}><Plakat w={520} h={100} ukuran={44}>Satu lagi masih promo</Plakat></Benda> : null}
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["bip", 0.1, 0.22, 1.3], ["kertas", 0.35, 0.3], ["sedot", 3.1, 0.2], ...PASANG.map((d, i) => ["ketuk", d, 0.24, 1 + i * 0.03] as EfekSuara), ["kertas", 9.3, 0.45], ["salah", 11.0, 0.24], ...[12.65, 13.2, 13.75].map((d) => ["kertas", d, 0.36] as EfekSuara),
  ["sedot", 15.0, 0.22], ["ketuk", 17.8, 0.4], ["ketuk", 19.25, 0.24, 1.4], ["cap", SEKALIGUS, 0.34, 1.2], ["ketuk", 21.55, 0.24, 1.3], ["ketuk", 22.2, 0.24, 1.3], ["sedot", 23.0, 0.24],
  ...DENTANG.flatMap((d) => [["bip", d, 0.3, 0.55], ["ketuk", d, 0.2, 0.8]] as EfekSuara[]), ["bip", 26.25, 0.26, 1.3], ["sedot", 27.95, 0.2], ["kertas", 28.45, 0.36], ["ketuk", 29.05, 0.26], ["sedot", 31.1, 0.2], ["langkah", 31.95, 0.3], ["langkah", 33.0, 0.24], ["bip", 33.5, 0.22, 1.5],
];

export const PromoSelesaiHargaLupa: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R48-promo-selesai-harga-lupa-dikembalikan" ajakan={34.62} mundur={34.7} efek={EFEK}
    getar={(t) => DENTANG.reduce((n, d) => n + sentakan(t, d, 5), 0)}
    judul={[
      [-1, 3.05, ["Promo selesai,", "harganya lupa", "dikembalikan?"], 84, "lupa"],
      [3.6, 6.45, ["Promo tiga hari,", "dua belas model"]],
      [6.6, 8.75, ["Harganya diganti", "satu-satu"]],
      [9.06, 11.9, ["Hari keempat,", "masih harga promo"], 98],
      [12.0, 14.85, ["Sudah dipesan", "banyak"]],
      [15.26, 17.0, ["Di Kelolify,", "buka Promo"]],
      [17.1, 20.5, ["Pilih sekaligus,", "isi potongannya"]],
      [20.73, 22.9, ["Isi Mulai", "dan Berakhir"]],
      [23.0, 26.0, ["Promonya", "berhenti sendiri"]],
      [26.19, 28.1, ["Harganya kembali", "seperti biasa"]],
      [28.25, 31.05, ["Yang sudah pesan", "tetap harga promo"], 98],
      [31.56, AKHIR + 1, ["Harganya sudah", "kembali semua?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><SatuSatu t={t} /><Caranya t={t} /><Tangga t={t} /></>}
  </RakitReels>
);
