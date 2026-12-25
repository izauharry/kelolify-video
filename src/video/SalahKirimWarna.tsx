/**
 * R06 · Salah kirim warna — naskah: `naskah/R06-salah-kirim-warna.md`. Episode 6 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dus jadi tembus pandang, gamis Navy melompat masuk,
 * layar merah berbunyi, lalu gamisnya terpental keluar dan diganti yang Black.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Barang, Benda, Kardus, LabelBenda, LabelOrang, Lakban, lintasan, maju01, MobilKurir, Orang, type RautSari, Silang, taruh, type WarnaKain } from "../komponen/analogi";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, Meja, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R06-salah-kirim-warna-narasi-laras.mp3` (39,26 dtk). */
const A = { masalah: 2.2, puncak: 8.87, balik: 14.14, cara: 19.4, ganti: 25.85, hasil: 31.4, ajakan: 35.43, akhir: 39.7 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SALAH_KIRIM = durasiDenganOutro(DURASI_ISI);
/** Merah hanya untuk layar HP yang menolak barang, seperti di aplikasinya. */
const MERAH = "#C9252D";
const BIP = { hijab: 20.95, navy: 22.85, black: 28.0 } as const;

/** Gamis bernama warnanya, supaya Navy dan Black terbaca walau layarnya kecil. */
const GamisWarna: React.FC<{ nama: "Navy" | "Black" }> = ({ nama }) => <Barang warnaKain={nama === "Navy" ? "navy" : "hitam"} nama={nama} />;

const LabelDus: React.FC<{ baris: [string, string] }> = ({ baris }) => (
  <Kertas style={{ position: "absolute", left: 48, top: 150, width: 344, padding: "20px 24px 24px", boxSizing: "border-box" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 32, color: tintaPudar(0.7) }}>{baris[0]}</div>
    <div style={{ ...gayaJudul, fontSize: baris[1].length > 8 ? 48 : 60, lineHeight: 1.1, whiteSpace: "nowrap" }}>{baris[1]}</div>
  </Kertas>
);

// ───────────────────────── Hook (adegan 1) ─────────────────────────

const DusHook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.8) return null;
  const pergi = maju01(t, 2.1, 0.4, cepat);
  const naik = maju01(t, -0.35, 0.75, halus);
  const goyang = Math.sin(t * 9) * 5 * Math.max(0, 1 - t / 1.5);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 400, y: 905, s: 1.3 }} w={440} h={360} asal="0 0">
        <Kardus buka={1} isi="" judul="" muka={<LabelDus baris={["Pesanan", "Black"]} />}>
          <Benda p={{ x: 128, y: 60 - 235 * naik, s: 1.5, r: goyang }} w={150} h={180}><GamisWarna nama="Navy" /></Benda>
        </Kardus>
      </Benda>
      {t > 0.75 ? <Benda p={{ x: 850, y: 620 }} w={130} h={130}><Silang p={maju01(t, 0.75, 0.3)} sisi={130} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Jalan ke luar kota (adegan 2–3) ─────────────────────────

/** Jalan dari meja Sari (kiri bawah) ke Rumah Sekar (kanan atas). */
const titikJalan = (u: number) => {
  const [a, b, c] = [{ x: 230, y: 1330 }, { x: 250, y: 780 }, { x: 560, y: 960 }];
  return { x: (1 - u) ** 2 * a.x + 2 * u * (1 - u) * b.x + u * u * c.x, y: (1 - u) ** 2 * a.y + 2 * u * (1 - u) * b.y + u * u * c.y };
};
/** Letak dus di jalan: 0 = meja Sari, 1 = Rumah Sekar. Kirim, kembali, kirim ulang, lalu dibalik cepat saat waktu diputar. */
const posisiDus = (t: number) => {
  const r: [number, number, number][] = [[2.5, 4.35, 1], [8.95, 9.85, 0], [10.1, 11.0, 1], [11.35, 12.1, 0], [12.3, 13.05, 1], [14.1, 14.75, 0]];
  let dari = 0;
  for (const [a, b, ke] of r) {
    if (t < a) return dari;
    if (t < b) return dari + (ke - dari) * halus((t - a) / (b - a));
    dari = ke;
  }
  return dari;
};
const ONGKIR = [10.0, 10.6, 11.2, 11.75, 12.3, 12.85].map((pada, i) => ({ pada, x: 520 + (i % 2) * 46 - (i % 3) * 14, y: 1425 - i * 34, r: [-4, 5, -2, 6, -6, 3][i] }));

const Jalan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.4 || t > 15.2) return null;
  const masuk = maju01(t, 2.4, 0.3);
  const keluar = maju01(t, 14.65, 0.35, cepat);
  const mundur = t > 14.05 ? 1 - maju01(t, 14.1, 0.5) : 1;
  const u = posisiDus(t);
  const d = titikJalan(u);
  const buka = maju01(t, 4.5, 0.3) - maju01(t, 8.6, 0.25);
  const besar = 0.42 + 0.33 * (maju01(t, 4.3, 0.3) - maju01(t, 8.7, 0.2));
  const isi = maju01(t, 5.0, 0.45, halus) - maju01(t, 8.45, 0.3);
  const kesal = t > 12.7 ? Math.sin(t * 26) * 3 * Math.max(0, 1 - (t - 12.7) / 1) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: masuk * (1 - keluar) }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M230 1330 Q250 780 560 960" fill="none" stroke={warna.navyTerang} strokeWidth="12" strokeLinecap="round" strokeDasharray="4 34" />
      </svg>
      <Benda p={{ x: 640 + kesal, y: 560 + (1 - masuk) * 80, s: 1.5 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" kesal={t > 5.35 && t < 14.4} /></Benda>
      <div style={{ position: "absolute", left: 805, top: 945, transform: "translateX(-50%)", zIndex: 1 }}><LabelOrang nama="Rumah Sekar" /></div>
      <div style={{ position: "absolute", left: 230, top: 1400, opacity: 1 - maju01(t, 5.0, 0.2) + maju01(t, 8.7, 0.2), transform: "translateX(-50%)" }}><LabelOrang nama="Sari" anda /></div>
      <Benda z={2} p={{ x: d.x - 220 * besar - (besar - 0.42) * 330, y: d.y - 200 * besar + (besar - 0.42) * 560, s: besar }} w={440} h={360} asal="0 0">
        <Kardus buka={buka} isi="" judul="">
          {isi > 0 ? <Benda p={{ x: 110, y: 90 - 250 * isi, s: 0.9 + 0.75 * isi }} w={150} h={180}><GamisWarna nama="Navy" /></Benda> : null}
        </Kardus>
      </Benda>
      {t > 5.2 && t < 8.9 ? (
        <Benda p={{ x: 70, y: 1285 + 700 * maju01(t, 8.5, 0.35, cepat), s: taruh(t, 5.25, 0.3), r: -2 }} w={400} h={150} asal="50% 100%">
          <Kertas style={{ width: 400, padding: "20px 28px 24px", boxSizing: "border-box" }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38, color: tintaPudar(0.7) }}>Isinya</div><div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1 }}>Navy</div></Kertas>
        </Benda>
      ) : null}
      {t > 7.3 && t < 8.9 ? (
        <Benda p={{ x: 510, y: 1300 + 700 * maju01(t, 8.5, 0.35, cepat), s: taruh(t, 7.35, 0.3), r: 2 }} w={400} h={150} asal="50% 100%">
          <Kertas style={{ width: 400, padding: "20px 28px 24px", boxSizing: "border-box" }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38, color: tintaPudar(0.7) }}>Dipesan</div><div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1 }}>Black</div></Kertas>
        </Benda>
      ) : null}
      {t > 6.1 && t < 8.9 ? <Benda z={3} p={{ x: 70, y: 560, s: taruh(t, 6.15, 0.3) * (1 - maju01(t, 8.5, 0.3)), r: -2 }} w={500} h={160} asal="100% 100%"><ChatBesar pesan="Kak, kok Navy?" w={540} ukuran={62} /></Benda> : null}
      {t > 12.6 ? <Benda z={3} p={{ x: 60, y: 560, s: taruh(t, 12.7, 0.3) * mundur, r: -2 }} w={560} h={160} asal="100% 100%"><ChatBesar pesan="Kok bisa salah, Kak?" w={600} ukuran={50} /></Benda> : null}
      {ONGKIR.map((o) => {
        if (t < o.pada - 0.25) return null;
        const p = maju01(t, o.pada - 0.25, 0.25, cepat);
        return (
          <Benda key={o.pada} p={{ x: o.x + (1 - p) * 700, y: o.y + (1 - mundur) * 600, r: o.r + (1 - p) * 30 }} w={420} h={150}>
            <Kertas style={{ width: 420, height: 150, boxSizing: "border-box", padding: "26px 32px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", border: `2px solid ${warna.mailerTua}` }}>
              <span style={{ ...gayaJudul, fontSize: 50 }}>Ongkir</span><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>Rp18.000</span>
            </Kertas>
          </Benda>
        );
      })}
    </div>
  );
};

/** Garis waktu yang ditarik mundur. */
const PutarBalik: React.FC<{ t: number }> = ({ t }) => {
  const p = Math.sin(Math.min(1, Math.max(0, (t - 14.1) / 0.95)) * Math.PI);
  if (p <= 0) return null;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: p }} aria-hidden>
      {Array.from({ length: 9 }, (_, i) => {
        const x = 1300 - (((t - 14.1) * (2400 + (i % 4) * 500) + i * 260) % 1700);
        return <line key={i} x1={x} x2={x + 320} y1={560 + i * 100} y2={560 + i * 100} stroke={warna.kertas} strokeWidth="8" strokeLinecap="round" opacity="0.5" />;
      })}
      <g transform={`translate(510 960) rotate(${-(t - 14.1) * 520})`} fill="none" stroke={warna.kertas} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-120 -70 A139 139 0 1 1 -138 20" />
        <path d="M-128 -150 L-122 -66 L-38 -72" />
      </g>
    </svg>
  );
};

// ───────────────────────── Scan sebelum masuk dus (adegan 4–6) ─────────────────────────

const HP = { x: 618, y: 505, w: 380, h: 790 } as const;
const DUS = { x: 34, y: 1030, s: 1.1 } as const;
/** Koordinat panggung → koordinat di dalam dus. */
const keDus = (x: number, y: number) => ({ x: (x - DUS.x) / DUS.s, y: (y - DUS.y) / DUS.s });
const SCAN = keDus(385, 640);

const LayarScan: React.FC<{ t: number }> = ({ t }) => {
  const dipindai: { jenis?: "hijab"; kain: WarnaKain } | null = t > 20.35 && t < 21.05 ? { jenis: "hijab", kain: "dusty" } : t > 22.1 && t < 23.4 ? { kain: "navy" } : t > 27.4 && t < 28.1 ? { kain: "hitam" } : null;
  const salah = t > BIP.navy && t < 25.75;
  const hitung = (t >= BIP.hijab ? 1 : 0) + (t >= BIP.black ? 1 : 0);
  const lengkap = hitung === 2;
  const lonjak = 1 + 0.35 * (Math.max(0, 1 - Math.abs(t - BIP.hijab - 0.08) / 0.16) + Math.max(0, 1 - Math.abs(t - BIP.black - 0.08) / 0.16));
  const kedip = salah && t < 23.9 ? 0.5 + 0.5 * Math.cos((t - BIP.navy) * 18) : 1;
  return (
    <div style={{ position: "absolute", inset: "58px 0 0 0", backgroundColor: warna.kertas, overflow: "hidden" }}>
      <div style={{ ...gayaJudul, height: 78, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: warna.kertas, backgroundColor: warna.navy }}>Scan Packing</div>
      <div style={{ position: "relative", height: 268, backgroundColor: warna.tinta, overflow: "hidden" }}>
        {dipindai ? <Benda p={{ x: 115, y: dipindai.jenis ? 78 : 44, s: 1.35 }} w={150} h={180}><Barang jenis={dipindai.jenis} warnaKain={dipindai.kain} nama={dipindai.jenis ? "Dusty" : dipindai.kain === "navy" ? "Navy" : "Black"} /></Benda> : null}
        <svg width="380" height="268" viewBox="0 0 380 268" style={{ position: "absolute", inset: 0 }} aria-hidden>
          <path d="M60 80 V40 H100 M280 40 H320 V80 M320 190 V230 H280 M100 230 H60 V190" fill="none" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" />
          <rect x="60" y={135 + Math.sin(t * 5) * 76} width="260" height="7" rx="3" fill={salah ? MERAH : warna.stabilo} />
        </svg>
      </div>
      <div style={{ position: "relative", height: 390, backgroundColor: salah ? MERAH : lengkap ? warna.navy : warna.kertas, color: salah || lengkap ? warna.kertas : warna.tinta, textAlign: "center" }}>
        {salah ? (
          <div style={{ paddingTop: 34, opacity: 0.55 + 0.45 * kedip }}>
            <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden><circle cx="48" cy="48" r="46" fill={warna.kertas} /><path d="M31 31 L65 65 M65 31 L31 65" stroke={MERAH} strokeWidth="12" strokeLinecap="round" /></svg>
            <div style={{ ...gayaJudul, fontSize: 54, lineHeight: 1.1, marginTop: 14 }}>Bukan isi<br />paket ini</div>
          </div>
        ) : (
          <div style={{ paddingTop: 24 }}>
            <div style={{ ...gayaJudul, fontSize: 170, lineHeight: 1.05, fontVariantNumeric: "tabular-nums", transform: `scale(${lonjak})` }}>{hitung}/2</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: lengkap ? 44 : 38, marginTop: 6, whiteSpace: "nowrap" }}>{lengkap ? "Paket lengkap ✓" : "pcs sudah discan"}</div>
          </div>
        )}
      </div>
    </div>
  );
};

const HpScan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.1 || (t > 31.6 && t < 34.9)) return null;
  const p = t < 33 ? lintasan(t, [[15.15, { x: HP.x, y: 2000, r: 8 }], [15.75, { x: HP.x, y: HP.y }], [31.1, { x: HP.x, y: HP.y }], [31.55, { x: HP.x + 600, y: HP.y, r: 6 }]]) : lintasan(t, [[34.95, { x: 1200, y: 620, s: 0.86 }], [35.5, { x: 600, y: 620, s: 0.86 }]]);
  const guncang = t > BIP.navy && t < BIP.navy + 0.6 ? Math.sin((t - BIP.navy) * 70) * 14 * (1 - (t - BIP.navy) / 0.6) : 0;
  const nyala = t > BIP.navy && t < 24 ? 1 - (t - BIP.navy) / 1.15 : 0;
  return (
    <Benda p={{ ...p, x: p.x + guncang }} w={HP.w} h={HP.h} asal="0 0">
      {nyala > 0 ? <div style={{ position: "absolute", inset: -26, borderRadius: 100, border: `16px solid ${MERAH}`, opacity: nyala, transform: `scale(${1 + (1 - nyala) * 0.12})` }} /> : null}
      <LayarHP lebar={HP.w} tinggi={HP.h} jam="13.20" latarLayar={warna.kertas}><LayarScan t={t} /></LayarHP>
    </Benda>
  );
};

/** Sinar kamera dari HP ke barang yang sedang discan. */
const Sinar: React.FC<{ t: number }> = ({ t }) => {
  const p = [[20.35, 21.05], [22.05, 22.5], [27.45, 28.1]].reduce((s, [a, b]) => s + (t > a && t < b ? Math.min(1, (t - a) / 0.12, (b - t) / 0.1) : 0), 0);
  if (p <= 0) return null;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: p }} aria-hidden>
      <polygon points="622,740 375,640 375,860" fill={warna.stabilo} opacity="0.35" />
      <line x1="372" x2="372" y1="636" y2="864" stroke={warna.stabilo} strokeWidth="8" strokeLinecap="round" transform={`translate(${Math.sin(t * 16) * 60 + 90} 0)`} />
    </svg>
  );
};

const DusScan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.75 || t > 34.3) return null;
  const tembus = maju01(t, 18.9, 0.6) - maju01(t, 29.15, 0.35);
  const buka = 1 - maju01(t, 29.0, 0.4, halus);
  const dus = lintasan(t, [
    [14.8, { x: 150, y: 1240, s: 0.45 }], [15.3, { x: DUS.x, y: DUS.y, s: DUS.s }], [32.15, { x: DUS.x, y: DUS.y, s: DUS.s }], [32.75, { x: 520, y: 985, s: 0.5 }, 330],
  ]);
  const tunggu = (i: number) => ({ ...keDus([558, 708, 853][i], [1395, 1330, 1330][i]), s: 0.88 });
  const datang = (i: number) => ({ x: tunggu(i).x + 500, y: tunggu(i).y, s: 0.88 });
  const hijab = lintasan(t, [[15.9, datang(0)], [16.4, tunggu(0)], [19.95, tunggu(0)], [20.4, { x: SCAN.x, y: SCAN.y + 50, s: 1.35 }, 60], [21.0, { x: SCAN.x, y: SCAN.y + 50, s: 1.35 }], [21.4, { x: 62, y: 214, s: 1.05 }, 90]]);
  const navy = lintasan(t, [
    [16.1, datang(1)], [16.6, tunggu(1)], [21.65, tunggu(1)], [22.1, { ...SCAN, s: 1.35 }, 60], [22.45, { ...SCAN, s: 1.35 }], [22.85, { x: 220, y: 60, s: 1.1, r: 6 }, 40],
    [23.5, { x: -520, y: -420, r: -400, s: 1.3 }, 160],
  ]);
  const black = lintasan(t, [[16.3, datang(2)], [16.8, tunggu(2)], [26.85, tunggu(2)], [27.4, { ...SCAN, s: 1.35 }, 60], [28.05, { ...SCAN, s: 1.35 }], [28.45, { x: 232, y: 152, s: 1.05 }, 60]]);
  return (
    <Benda p={dus} w={440} h={360} asal="0 0">
      <Kardus buka={buka} isi="" judul="" tembus={tembus} muka={<><div style={{ opacity: 1 - tembus }}><LabelDus baris={["Kepada", "Rumah Sekar"]} /></div>{t > 29.45 ? <div style={{ position: "absolute", left: 20, top: 78 }}><Lakban p={maju01(t, 29.5, 0.95, halus)} lebar={400} /></div> : null}</>}>
        {t > 15.85 ? <><Benda p={hijab} w={150} h={118}><Barang jenis="hijab" warnaKain="dusty" nama="Dusty" /></Benda>
        <Benda p={black} w={150} h={180}><GamisWarna nama="Black" /></Benda></> : null}
        {t > 15.85 && t < 23.6 ? <Benda p={navy} w={150} h={180}><GamisWarna nama="Navy" /></Benda> : null}
      </Kardus>
    </Benda>
  );
};

const Mobil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.5 || t > 35.2) return null;
  const p = lintasan(t, [[31.5, { x: 1200, y: 960 }], [32.1, { x: 440, y: 960 }], [34.0, { x: 440, y: 960 }], [34.9, { x: 1400, y: 960 }]]);
  const loncat = 14 * Math.sin(maju01(t, 32.7, 0.3) * Math.PI);
  return (
    <Benda p={{ ...p, y: p.y + loncat }} w={560} h={320} asal="0 0">
      <MobilKurir putar={p.x * 1.2}>
        {t > 32.75 ? <div style={{ position: "absolute", left: 10, top: -58, transform: `scale(${taruh(t, 32.8, 0.3)})` }}><LabelBenda ukuran={44}>Black ✓ Dusty ✓</LabelBenda></div> : null}
      </MobilKurir>
    </Benda>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = t < 10 ? lintasan(t, [[0, { x: 90, y: 560, s: 1.35 }], [2.1, { x: 90, y: 560, s: 1.35 }], [2.5, { x: -600, y: 560, s: 1.35 }]]) : lintasan(t, [[15.1, { x: 40, y: 1150, s: 1.2 }], [15.5, { x: 40, y: 600, s: 1.2 }], [34.9, { x: 40, y: 600, s: 1.2 }], [35.5, { x: 120, y: 580, s: 1.3 }]]);
  let raut: RautSari = t < 3 || (t > BIP.navy && t < 25.9) ? "kaget" : "lelah";
  if (t > 14 && t < BIP.navy) raut = "senang";
  if (t > 28) raut = "senang";
  const lirik = t < 3 ? 1 : t > 15 && t < 31 ? 0.9 : t > 31.5 && t < 35 ? 1 : 0;
  const diMeja = t < 2.6 || t > 15.1;
  const getar = sentakan(t, 0, 10) + ONGKIR.reduce((s, o) => s + sentakan(t, o.pada, 7), 0) + sentakan(t, BIP.navy, 16);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.12 * mundur})`, transformOrigin: "510px 1180px" }}>
      {diMeja ? <SariPanggung t={t} p={sari} raut={raut} lirik={lirik} lirikY={t < 3 ? 0 : 0.3} /> : null}
      <div style={{ position: "absolute", inset: 0, opacity: t < 8 ? 1 - maju01(t, 2.4, 0.25) : maju01(t, 14.7, 0.4) }}><Meja /></div>
      <DusHook t={t} />
      <Jalan t={t} />
      <PutarBalik t={t} />
      <HpScan t={t} />
      <Sinar t={t} />
      <DusScan t={t} />
      <Mobil t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.0, 0.4], ["salah", 0.75, 0.32],
  ["sedot", 2.6, 0.14, 0.9], ["langkah", 4.35, 0.3, 0.8], ["kertas", 4.55, 0.4],
  ["jatuh", 5.3, 0.3], ["langkah", 6.2, 0.4], ["jatuh", 7.4, 0.35],
  ["kertas", 8.95, 0.3, 0.8], ["kertas", 10.1, 0.3, 0.9], ["kertas", 11.35, 0.3, 1], ["kertas", 12.3, 0.3, 1.1],
  ...ONGKIR.map((o, i) => ["jatuh", o.pada, 0.3, 1 + i * 0.05] as EfekSuara), ["langkah", 12.75, 0.4, 0.8],
  ["sedot", 14.05, 0.22, 1.6],
  ["langkah", 15.65, 0.3, 0.9], ["kertas", 16.2, 0.25], ["langkah", 18.95, 0.25, 1.2],
  ["bip", BIP.hijab, 0.4], ["jatuh", 21.38, 0.3, 1.2],
  ["salah", BIP.navy, 0.6], ["kertas", 23.0, 0.3, 0.8],
  ["bip", BIP.black, 0.4], ["jatuh", 28.43, 0.3, 1.2], ["langkah", 28.55, 0.25, 1.2],
  ["kertas", 29.0, 0.3], ["kertas", 29.55, 0.4, 0.7], ["cap", 30.45, 0.35],
  ["sedot", 31.45, 0.1, 1.6], ["jatuh", 32.75, 0.35], ["sedot", 33.6, 0.14, 1.3],
];

export const SalahKirimWarna: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.15} baris={["Pernah salah", "kirim warna?"]} stabilo="warna?" ukuran={108} />
      <Judul t={t} dari={2.35} sampai={4.9} baris={["Paketnya sampai", "di luar kota"]} ukuran={98} />
      <Judul t={t} dari={5.1} sampai={8.7} baris={["Dipesan Black,", "isinya Navy"]} stabilo="Navy" ukuran={102} />
      <Judul t={t} dari={8.95} sampai={14.0} baris={["Kirim ulang,", "bayar ongkir lagi"]} stabilo="lagi" ukuran={96} />
      <Judul t={t} dari={14.9} sampai={19.2} baris={["Scan dulu sebelum", "masuk dus"]} stabilo="Scan" ukuran={92} />
      <Judul t={t} dari={19.5} sampai={21.6} baris={["Barang benar,", "hitungannya naik"]} ukuran={94} />
      <Judul t={t} dari={21.75} sampai={25.75} baris={["Salah warna,", "langsung bunyi"]} stabilo="bunyi" ukuran={98} />
      <Judul t={t} dari={25.95} sampai={28.3} baris={["Ganti yang Black,", "scan lagi"]} ukuran={96} />
      <Judul t={t} dari={28.45} sampai={31.3} baris={["Paket lengkap,", "baru dilakban"]} stabilo="lengkap," ukuran={98} />
      <Judul t={t} dari={31.5} sampai={35.3} baris={["Ketahuan sebelum", "berangkat"]} stabilo="sebelum" ukuran={96} />
      <Judul t={t} dari={35.55} sampai={A.akhir + 1} baris={["Mau paket Anda", "dicek seperti ini?"]} stabilo="dicek" ukuran={94} />
      <BarisAjakan t={t} pada={37.3} />
      <Audio src={staticFile("suara/konten/R06-salah-kirim-warna-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
