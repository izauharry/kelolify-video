/**
 * R43 · Pagi-pagi, mulai dari mana? — naskah: `naskah/R43-pagi-pagi-mulai-dari-mana.md`.
 * Episode 43 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dua belas
 * weker yang berebut minta dikerjakan turun berbaris di tiga jalur, lalu tidur satu per satu.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, JamDinding, Kardus, kain, lintasan, maju01, MobilKurir, type Pose, RakDinding, taruh } from "../komponen/analogi";
import { LenganJangkau, MejaDalam, TutupTelinga, UKURAN_WEKER, Weker } from "./reels/alat";
import { MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R43-pagi-pagi-mulai-dari-mana-narasi-laras.mp3` selesai di 41,6 dtk. */
const A = { akhir: 41.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PAGI_MULAI = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const JALUR = [
  { label: "Cek transfer", kartu: "Pembayaran Perlu Dikonfirmasi", n: 5, badan: kain.navy.utama, gelap: kain.navy.gelap, sebut: 6.6 },
  { label: "Tagih", kartu: "Keep Sudah Ready", n: 4, badan: kain.dusty.utama, gelap: kain.dusty.gelap, sebut: 7.99 },
  { label: "Siapkan", kartu: "Siap Packing", n: 3, badan: kain.olive.utama, gelap: kain.olive.gelap, sebut: 9.5 },
] as const;
/** Waktu tiap weker ditekan, per jalur. */
const TEKAN = [[25.8, 26.15, 26.5, 26.85, 27.2], [28.5, 28.85, 29.2, 29.55], [30.1, 30.5, 30.95]] as const;
const SEMUA_TEKAN = TEKAN.flat();

/** Sebelas weker di meja saat kacau: [x, dasar, skala, jalur]. Yang kedua belas ada di kolong. */
const KACAU = [
  [405, 1452, 1.08, 0], [60, 1315, 0.92, 1], [770, 1315, 0.92, 2], [170, 1452, 1.05, 2], [640, 1452, 1.05, 1], [290, 1315, 0.9, 0],
  [560, 1315, 0.9, 1], [-30, 1190, 0.8, 0], [880, 1190, 0.8, 0], [-60, 1452, 1.05, 1], [870, 1452, 1.05, 0],
] as const;
const URUT = KACAU.map((k, i) => KACAU.slice(0, i).filter((q) => q[3] === k[3]).length);
const BARIS_Y = [1178, 1322, 1466] as const;
const letakJalur = (j: number, k: number): Pose => ({ x: 340 + k * 128 - 32, y: BARIS_Y[j] - 220, s: 0.64 });

// ───────────────────────── Meja Sari: kacau → berbaris → tidur ─────────────────────────

const MUNCUL = (i: number) => (i === 0 ? -1 : 0.55 + i * 0.1);
const DIAM = 19.3;
const KEJAR: [number, number][] = [[12.35, 3], [13.0, 4], [13.6, 0]];
const KOLONG = 14.25;
const NAIK = 17.95;

const HpPusat: React.FC<{ t: number }> = ({ t }) => {
  const sisa = TEKAN.map((d) => d.filter((x) => t < x).length);
  const total = sisa.reduce((a, b) => a + b, 0);
  return (
    <LayarHP jam={t < 31.5 ? "08.00" : "10.30"} latarLayar={warna.mailer}>
      <KepalaToko judul="Pusat Tindakan" />
      <div style={{ padding: "18px 22px 0", color: warna.tinta }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "space-between", height: 110, padding: "0 28px", borderRadius: 16, fontSize: 44, color: warna.kertas, backgroundColor: warna.navyTerang }}>
          <span>Perlu ditindak</span>
          <span style={{ ...gayaJudul, fontSize: 82, fontVariantNumeric: "tabular-nums" }}>{total}</span>
        </div>
        {JALUR.map((j, i) => {
          const hilang = maju01(t, 32.5 + i * 0.32, 0.35, halus);
          const aktif = t > TEKAN[i][0] - 0.5 && sisa[i] > 0 && (i === 0 || sisa[i - 1] === 0);
          return (
            <div key={j.kartu} style={{ height: 104 * (1 - hilang), marginTop: 14 * (1 - hilang), opacity: 1 - hilang, transform: `translateX(${hilang * 500}px)`, overflow: "hidden", boxSizing: "border-box", borderRadius: 14, backgroundColor: warna.kertas, border: `5px solid ${aktif ? warna.navy : warna.kertas}`, display: "flex", alignItems: "center", gap: 16, padding: "0 20px" }}>
              <span style={{ width: 26, height: 60, borderRadius: 8, backgroundColor: j.badan, flexShrink: 0 }} />
              <span style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, fontSize: 36, lineHeight: 1.1 }}>{j.kartu}</span>
              <span style={{ ...gayaJudul, fontSize: 60, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{sisa[i]}</span>
            </div>
          );
        })}
        {t > 33.3 ? <div style={{ ...gayaBadan, fontWeight: 600, marginTop: 60, textAlign: "center", fontSize: 44, color: tintaPudar(0.75), opacity: maju01(t, 33.5, 0.3) }}>Tugas yang sudah beres hilang sendiri dari daftar.</div> : null}
      </div>
    </LayarHP>
  );
};

const MejaSari: React.FC<{ t: number }> = ({ t }) => {
  if (t > 34.7) return null;
  const pergi = maju01(t, 34.15, 0.42, cepat);
  const turun = maju01(t, KOLONG, 0.6, halus) - maju01(t, NAIK, 0.55, halus);
  const ramai = 26 + 60 * maju01(t, 3, 8, lurus);
  const telinga = taruh(t, 0.75, 0.3) - maju01(t, 2.95, 0.3);
  const geser = maju01(t, 18.5, 0.6, halus);
  const hp = taruh(t, 18.85, 0.5);
  const tahap = t < 12.1 ? -1 : t < 12.75 ? 0 : t < 13.35 ? 1 : 2;
  const incar = tahap < 0 ? 0 : KEJAR[tahap][1];
  const lirik = t < 3 ? 0 : t < 11.3 ? Math.sin(t * 2.6) : t < 14.2 ? (KACAU[incar][0] > 400 ? 0.8 : -0.8) : t > 19 ? 0.9 : 0;
  const sariX = 290 - 245 * geser + (t > 11.5 && t < 14.5 ? 70 * Math.sin((t - 11.5) * 4.6) : 0);
  const sariS = 1.75 - 0.4 * geser;
  const sariY = 590 + 138 * geser;
  const bahu: [number, number] = [sariX + 215 * sariS, sariY + 262 * sariS];
  const k = SEMUA_TEKAN.findIndex((d) => t < d + 0.17);
  const sasaran = (i: number): [number, number] => {
    let j = 0;
    let n = i;
    while (n >= TEKAN[j].length) { n -= TEKAN[j].length; j++; }
    const p = letakJalur(j, n);
    return [p.x + 32 + 20, p.y + 220 - 148];
  };
  const tekan = (() => {
    if (t < 25.2 || t > 31.7) return null;
    const i = k < 0 ? SEMUA_TEKAN.length - 1 : k;
    const ke = sasaran(i);
    const dari = i > 0 ? sasaran(i - 1) : ke;
    const u = i > 0 ? maju01(t, Math.max(SEMUA_TEKAN[i - 1] + 0.17, SEMUA_TEKAN[i] - 0.32), 0.24, halus) : 1;
    const angkat = Math.abs(t - SEMUA_TEKAN[i]) < 0.12 ? 0 : 26;
    return [dari[0] + (ke[0] - dari[0]) * u, dari[1] + (ke[1] - dari[1]) * u - angkat] as [number, number];
  })();
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-1300 * pergi}px, ${-1400 * turun}px)` }}>
      <SariPanggung t={t} p={{ x: sariX, y: sariY, s: sariS }} raut={t < 18.9 ? (t < 3 ? "kaget" : t < 11.3 ? "lelah" : "kaget") : t > 31.5 ? "senang" : "biasa"} lirik={lirik} lirikY={t > 11.3 ? 0.9 : 0.3} miring={t < 11.3 && t > 3 ? 5 * Math.sin(t * 2.6) : 0} />
      {telinga > 0 ? <Benda p={{ x: sariX, y: sariY + Math.sin(t * 1.7) * 3, s: sariS }} w={260} h={340} asal="0 0"><TutupTelinga p={telinga} /></Benda> : null}
      {hp > 0 ? <Benda p={{ x: 426, y: 520 + 700 * (1 - hp), s: 0.8 }} w={660} h={1360} asal="0 0"><HpPusat t={t} /></Benda> : null}
      <MejaDalam atas={1070} bawah={1480} kolong={2600} />
      {KACAU.map(([x, dasar, s, j], i) => {
        const masuk = taruh(t, MUNCUL(i), 0.3);
        if (masuk <= 0) return null;
        const sebut = JALUR[j].sebut;
        const dipanggil = Math.max(0, 1 - Math.abs(t - sebut - 0.45) / 0.6);
        const incaran = tahap >= 0 && t < 14.2 && incar === i ? 1 : 0;
        const redam = 1 - maju01(t, DIAM - 0.15, 0.25);
        const lompat = Math.abs(Math.sin(t * (5.4 + (i % 4) * 0.55) + i * 1.3)) * (ramai + 90 * dipanggil + 80 * incaran) * redam * (i === 0 && t < 0.6 ? 0.7 : 1);
        const mulai = DIAM + 0.25 + j * 0.28 + URUT[i] * 0.07;
        const p = lintasan(t, [[mulai, { x, y: dasar - 220, s }], [mulai + 0.5, letakJalur(j, URUT[i]), 120]]);
        const d = TEKAN[j][URUT[i]];
        const tidur = maju01(t, d, 0.14);
        const gepeng = Math.max(0, 1 - Math.abs(t - d) / 0.13);
        return (
          <Benda key={i} z={Math.round(p.y / 10)} p={{ ...p, y: p.y - lompat }} w={UKURAN_WEKER.w} h={UKURAN_WEKER.h} asal="50% 100%">
            <div style={{ transform: `scale(${masuk}, ${masuk * (1 - 0.16 * gepeng)})`, transformOrigin: "50% 100%" }}>
              <Weker t={t} fase={i * 2} warnaBadan={JALUR[j].badan} gelap={JALUR[j].gelap} dering={(t < DIAM ? 1 : 0.28) * (1 - tidur)} tidur={tidur} label={i === 0 || i === 3 || i === 4 ? JALUR[j].label : undefined} pLabel={taruh(t, sebut + URUT[i] * 0.05, 0.3) * (1 - maju01(t, mulai, 0.2))} />
            </div>
          </Benda>
        );
      })}
      {/* weker kuning: paket Gamis Nia, di kolong sejak kemarin, lalu memanjat ke jalur ketiga */}
      {(() => {
        const p = lintasan(t, [[20.95, { x: 420, y: 2570 - 220, s: 1.9 }], [21.0, { x: 980, y: 1700, s: 0.8 }], [21.75, { x: 760, y: 1262, s: 0.8, r: -14 }, 130], [22.2, letakJalur(2, 2), 60]]);
        const d = TEKAN[2][2];
        const tidur = maju01(t, d, 0.14);
        return (
          <>
            <Benda z={170} p={{ ...p, y: p.y - (t < 20 ? Math.abs(Math.sin(t * 5)) * 26 : 0) }} w={UKURAN_WEKER.w} h={UKURAN_WEKER.h} asal="50% 100%">
              <div style={{ transform: `scaleY(${1 - 0.16 * Math.max(0, 1 - Math.abs(t - d) / 0.13)})`, transformOrigin: "50% 100%" }}>
                <Weker t={t} warnaBadan={warna.stabilo} gelap="#C9B000" dering={(t < 21 ? 0.55 : 0.28) * (1 - tidur)} tidur={tidur} />
              </div>
            </Benda>
            {t > 21 && t < 24.7 ? <Benda z={175} p={{ x: 690, y: 1378, s: taruh(t, 22.25, 0.3) * (1 - maju01(t, 24.3, 0.2)) }} w={250} h={76} asal="0 50%"><Plakat w={250} h={76} ukuran={42}>Gamis Nia</Plakat></Benda> : null}
          </>
        );
      })()}
      {/* kolong meja */}
      {t > KOLONG && t < 18.6 ? (
        <>
          <svg width="260" height="230" viewBox="0 0 260 230" style={{ position: "absolute", left: 74, top: 1900, overflow: "visible" }} aria-hidden>
            <path d="M0 0 L240 20 M0 0 L170 130 M0 0 L20 220 M70 6 Q72 50 54 42 Q40 70 6 72 M140 12 Q138 84 106 82 Q72 128 13 142 M214 18 Q206 130 152 116 Q100 186 18 204" fill="none" stroke={warna.mailerTua} strokeWidth="4" opacity="0.6" />
          </svg>
          <Benda z={180} p={{ x: 250, y: 2640, s: taruh(t, 15.6, 0.32) }} w={520} h={110}><Plakat w={520} h={110} ukuran={58}>Paket Gamis Nia</Plakat></Benda>
          <Benda z={181} p={{ x: 330, y: 2766, s: taruh(t, 16.4, 0.32) }} w={360} h={88}><Plakat w={360} h={88} ukuran={46} navy>dari kemarin</Plakat></Benda>
        </>
      ) : null}
      {/* nama jalur di meja */}
      {JALUR.map((j, i) => <Benda key={j.label} z={BARIS_Y[i] / 10} p={{ x: 56, y: BARIS_Y[i] - 96, s: taruh(t, 20.1 + i * 0.25, 0.3) }} w={250} h={80} asal="0 50%"><Plakat w={250} h={80} ukuran={39}>{j.label}</Plakat></Benda>)}
      {/* Sari mengejar yang paling ramai */}
      {tahap >= 0 && t < 14.3 ? (() => {
        const [d, i] = KEJAR[tahap];
        const [x, dasar, s] = KACAU[i];
        return <LenganJangkau z={190} dari={[x > 400 ? bahu[0] : sariX + 50 * sariS, bahu[1]]} ke={[x + 60, dasar - 190 * s]} p={maju01(t, d - 0.22, 0.25) - 0.45 * maju01(t, d + 0.18, 0.2)} tebal={70} lengkung={x > 400 ? -60 : 60} />;
      })() : null}
      {tekan ? <LenganJangkau z={190} dari={[bahu[0] - 20, bahu[1] + 10]} ke={[tekan[0] - 60, tekan[1] - 8]} p={maju01(t, 25.2, 0.4) - maju01(t, 31.25, 0.4)} tebal={56} lengkung={-50} /> : null}
    </div>
  );
};

// ───────────────────────── Hasil: paket Gamis Nia berangkat, hari masih siang ─────────────────────────

const Berangkat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.1 || t > 37.6) return null;
  const m = maju01(t, 34.3, 0.42);
  const jalan = maju01(t, 36.1, 1.1, cepat);
  const dus = lintasan(t, [[34.95, { x: 560, y: 870, s: 0.64 }], [35.4, { x: 130, y: 470, s: 0.64 }, 60], [35.62, { x: 130, y: 800, s: 0.64 }]]);
  const masuk = t > 35.4;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m + maju01(t, 37.1, 0.45))}px)` }}>
      <Benda p={{ x: 660, y: 560, s: 1.15 }} w={210} h={210}><JamDinding jam={14} detik={t} /></Benda>
      <MejaRendah y={1240} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1250 * jalan}px)` }}>
        {masuk ? <Benda z={0} p={dus} w={440} h={360}><Kardus buka={0} judul="GAMIS NIA" isi="" /></Benda> : null}
        <Benda z={1} p={{ x: 60, y: 776 + sentakan(t, 35.6, 8) + (jalan > 0 ? 3 * Math.sin(t * 40) : 0), s: 1.45 }} w={560} h={320} asal="0 0"><MobilKurir putar={jalan * 900} /></Benda>
      </div>
      {!masuk ? <Benda z={3} p={dus} w={440} h={360}><Kardus buka={0} judul="GAMIS NIA" isi="" /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: dua belas weker tidur di rak ─────────────────────────

const Tenang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 36.9) return null;
  const m = maju01(t, 37.1, 0.45);
  const isi = JALUR.flatMap((j, a) => Array.from({ length: j.n }, (_, k) => (a === 2 && k === 2 ? { badan: warna.stabilo as string, gelap: "#C9B000" } : { badan: j.badan as string, gelap: j.gelap as string })));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * (1 - m)}px)` }}>
      {[752, 942].map((y) => <Benda key={y} p={{ x: 50, y }} w={920} h={70}><RakDinding lebar={920} /></Benda>)}
      {isi.map((w, i) => {
        const napas = 1 + 0.025 * Math.sin(t * 2.4 + i * 0.5);
        return (
          <Benda key={i} p={{ x: 32 + (i % 6) * 150, y: (i < 6 ? 756 : 946) - 220, s: 0.62 }} w={UKURAN_WEKER.w} h={UKURAN_WEKER.h} asal="50% 100%">
            <div style={{ transform: `scaleY(${napas})`, transformOrigin: "50% 100%" }}><Weker t={t} warnaBadan={w.badan} gelap={w.gelap} dering={0} tidur={1} /></div>
          </Benda>
        );
      })}
      <SariPanggung t={t} p={{ x: 340, y: 985, s: 1.3 }} raut="senang" lirik={t > 39.5 ? 0 : 0.5} lirikY={t > 39.5 ? 0 : -0.8} />
      <MejaRendah y={1330} />
      <Benda z={4} p={{ x: 700, y: 1130 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 39.4, 1.7, halus);
  const getar = sentakan(t, 19.3, 14) + SEMUA_TEKAN.reduce((n, d) => n + sentakan(t, d, 4), 0) + (t < 2.6 ? Math.sin(t * 50) * 2.5 : 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1100px" }}>
      <MejaSari t={t} />
      <Berangkat t={t} />
      <Tenang t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["bip", 0.05, 0.3, 1.3], ["bip", 0.3, 0.3, 1.3], ...Array.from({ length: 10 }, (_, i) => ["bip", 0.65 + i * 0.1, 0.16, 1.1 + (i % 4) * 0.12] as EfekSuara), ["bip", 1.9, 0.14, 1.4], ["bip", 2.2, 0.14, 1.2],
  ...JALUR.map((j, i) => ["ketuk", j.sebut + 0.05, 0.42, 1 + i * 0.1] as EfekSuara), ...Array.from({ length: 7 }, (_, i) => ["ketuk", 3.4 + i * 0.42, 0.14, 1.3 + (i % 3) * 0.1] as EfekSuara),
  ...KEJAR.map(([d]) => ["sedot", d - 0.15, 0.26, 1.2] as EfekSuara), ["sedot", KOLONG, 0.24, 0.8], ["bip", 15.0, 0.16, 0.9], ["ketuk", 15.65, 0.34], ["ketuk", 16.45, 0.34], ["sedot", NAIK, 0.24],
  ["jatuh", 19.15, 0.5], ...Array.from({ length: 11 }, (_, i) => ["ketuk", 20.0 + i * 0.1, 0.24, 1 + i * 0.03] as EfekSuara), ["langkah", 21.3, 0.3], ["ketuk", 22.2, 0.36, 1.3],
  ...SEMUA_TEKAN.map((d, i) => ["saklar", d, 0.42, 1 + i * 0.02] as EfekSuara), ...[32.5, 32.82, 33.14].map((d) => ["sedot", d, 0.2, 1.3] as EfekSuara), ["bip", 33.5, 0.34, 1.2],
  ["sedot", 34.2, 0.18], ["jatuh", 35.6, 0.34, 1.2], ["sedot", 36.15, 0.34, 0.8], ["sedot", 37.1, 0.18],
];

export const PagiMulaiDariMana: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["Pagi-pagi,", "mulai dari mana?"]} stabilo="mana?" ukuran={100} />
      <Judul t={t} dari={2.95} sampai={6.35} baris={["Semuanya minta", "dikerjakan"]} ukuran={106} />
      <Judul t={t} dari={6.5} sampai={7.9} baris={["Transfer", "belum dicek"]} ukuran={106} />
      <Judul t={t} dari={7.98} sampai={9.4} baris={["Barang", "belum ditagih"]} ukuran={106} />
      <Judul t={t} dari={9.48} sampai={11.35} baris={["Paket", "belum disiapkan"]} ukuran={106} />
      <Judul t={t} dari={11.55} sampai={14.2} baris={["Yang dikerjakan,", "yang paling ramai"]} ukuran={96} />
      <Judul t={t} dari={14.5} sampai={17.95} baris={["Yang penting", "ketinggalan"]} ukuran={106} />
      <Judul t={t} dari={18.25} sampai={20.4} baris={["Di Kelolify, buka", "Pusat Tindakan"]} ukuran={100} />
      <Judul t={t} dari={20.5} sampai={24.7} baris={["Yang belum beres,", "di satu halaman"]} ukuran={96} />
      <Judul t={t} dari={24.95} sampai={27.75} baris={["Cek pembayaran", "dulu"]} ukuran={106} />
      <Judul t={t} dari={27.9} sampai={29.9} baris={["Lalu tagih", "yang ready"]} ukuran={106} />
      <Judul t={t} dari={30.0} sampai={31.5} baris={["Terakhir,", "siapkan paket"]} ukuran={106} />
      <Judul t={t} dari={31.7} sampai={34.2} baris={["Yang beres", "hilang sendiri"]} ukuran={106} />
      <Judul t={t} dari={34.4} sampai={37.15} baris={["Paket Gamis Nia", "ikut berangkat"]} ukuran={104} />
      <Judul t={t} dari={37.5} sampai={A.akhir + 1} baris={["Anda mulai", "dari mana?"]} ukuran={106} />
      <BarisAjakan t={t} pada={39.73} />
      <Audio src={staticFile("suara/konten/R43-pagi-pagi-mulai-dari-mana-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
