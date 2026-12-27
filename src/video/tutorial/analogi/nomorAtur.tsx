import { gayaSemiPadat, warna } from "../../../brand";
import { Kertas } from "../../../komponen";
import {
  Barang,
  Benda,
  BukuNota,
  Kalender,
  KresekKirim,
  LabelBenda,
  LabelKresek,
  lintasan,
  maju01,
  MobilKurir,
  NotaMungil,
  RakDinding,
  Silang,
  StempelNomor,
  StikerResi,
  TagNomor,
  tampilSelama,
  taruh,
  type NomorDokumen,
} from "../../../komponen/analogi";
import { denyut, halus, LANTAI, Panah, type Adegan } from "./bersama";
import { ChatNabila, EmpatBenda, GambarBenda, INV, KRM, PO } from "./nomor";

/** Adegan analogi A35, bagian mengatur bentuk nomor, simulasi pesanan Nabila, dan ringkasannya. */

// ─── 7. Stempel nomor ───────────────────────────────────────────────────────────────────────────────
export const NomorStempel: Adegan = ({ t }) => {
  const K = [0, 4.42, 8.6];
  const CAP = 3.1;
  const y = lintasan(t, [
    [0.9, { x: 0, y: 372 }],
    [1.4, { x: 0, y: 440 }],
    [CAP - 0.35, { x: 0, y: 440 }],
    [CAP, { x: 0, y: 622 }],
    [CAP + 0.25, { x: 0, y: 622 }],
    [CAP + 0.7, { x: 0, y: 400 }],
  ]).y;
  const pisah = maju01(t, K[1] + 0.05, 0.4, halus) * (1 - maju01(t, K[2] - 0.1, 0.4, halus));
  const ruas = [
    { isi: "INV", nama: "Huruf", mulai: K[1] + 0.5, w: 190 },
    { isi: "261227", nama: "Tanggal", mulai: K[1] + 2.0, w: 330 },
    { isi: "0001", nama: "Nomor urut", mulai: K[1] + 3.2, w: 230 },
  ];
  const tinta = maju01(t, CAP, 0.12);
  const pasangan = [
    { cx: 290, mulai: K[2] + 1.5, sebut: K[2] + 3.1, n: INV, isi: <Benda p={{ x: -100, y: -240, s: 1.2 }} w={200} h={240} asal="50% 100%"><NotaMungil /></Benda> },
    { cx: 734, mulai: K[2] + 2.1, sebut: K[2] + 3.75, n: KRM, isi: <GambarBenda id="kresek" /> },
  ];
  return (
    <>
      <Benda p={{ x: 70, y: 900 - 460 * maju01(t, CAP + 0.75, 0.5, halus) }} w={884} h={170}>
        <Kertas style={{ width: 884, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {ruas.map((r, i) => (
            <span key={r.nama} style={{ ...gayaSemiPadat, fontWeight: i ? 700 : 800, position: "relative", fontSize: 88, lineHeight: 1, fontVariantNumeric: "tabular-nums", color: i ? warna.tinta : warna.navy, opacity: tinta, margin: `0 ${pisah * 17}px`, transform: `scale(${1 + 0.1 * denyut(t, r.mulai, 0.6)})` }}>
              {i === 0 ? <span style={{ position: "absolute", inset: "-10px -10px -12px", backgroundColor: warna.stabilo, zIndex: 0, transform: `scaleX(${maju01(t, K[2] + 0.3, 0.45)})`, transformOrigin: "0 50%" }} /> : null}
              <span style={{ position: "relative" }}>{r.isi}</span>
              <span style={{ position: "absolute", left: "50%", top: 160, transform: `translateX(-50%) translateY(${(1 - taruh(t, r.mulai, 0.35)) * 24}px)`, opacity: maju01(t, r.mulai, 0.25) * (1 - maju01(t, K[2] - 0.15, 0.3)), display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ width: 6, height: 34, backgroundColor: warna.kertas, borderRadius: 3 }} />
                <LabelBenda ukuran={44}>{r.nama}</LabelBenda>
              </span>
            </span>
          ))}
        </Kertas>
      </Benda>
      {t < CAP + 0.8 ? (
        <Benda p={{ x: 512 - 130 * 1.25, y: y, s: 1.25, o: maju01(t, 0.9, 0.3) * (1 - maju01(t, CAP + 0.45, 0.3)) }} w={260} h={300} asal="0 0">
          <StempelNomor tekan={maju01(t, CAP - 0.05, 0.1) * (1 - maju01(t, CAP + 0.15, 0.2))} angka="0001" />
        </Benda>
      ) : null}
      {pasangan.map((b) => {
        const p = taruh(t, b.mulai, 0.45);
        return p <= 0 ? null : (
          <div key={b.cx} style={{ position: "absolute", left: b.cx, top: LANTAI, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -60}px)` }}>
            {b.isi}
            <div style={{ position: "absolute", left: 0, top: 38 }}><TagNomor n={b.n} ukuran={42} besarHuruf={denyut(t, b.sebut, 0.7)} /></div>
          </div>
        );
      })}
    </>
  );
};

// ─── 8. Huruf depan dibuat beda ─────────────────────────────────────────────────────────────────────
export const NomorHuruf: Adegan = ({ t }) => {
  const saat = (i: number) => 0.7 + i * 0.7;
  return <EmpatBenda huruf={(i) => maju01(t, saat(i), 0.3) * (1 - maju01(t, 3.5, 0.4))} nyala={(i) => denyut(t, saat(i), 0.6)} />;
};

// ─── 9. Nomor urut mulai dari 1 lagi ────────────────────────────────────────────────────────────────
const AKHIR_DES: NomorDokumen = { huruf: "INV", tengah: "2612", urut: "0148" };
const AWAL_JAN: NomorDokumen = { huruf: "INV", tengah: "2701", urut: "0001" };
export const NomorUlang: Adegan = ({ t }) => {
  const K = [0, 3.52];
  const GANTI = 2.3;
  const geser = maju01(t, GANTI, 0.6, halus);
  const baru = taruh(t, GANTI + 0.5, 0.5);
  return (
    <>
      <Benda p={{ x: 417, y: 376 }} w={190} h={210}>
        <Kalender kepala="BULAN" kini={{ hari: "Des", keterangan: "2026" }} berikut={{ hari: "Jan", keterangan: "2027" }} sobek={maju01(t, GANTI - 0.3, 0.45, (n) => n * n)} />
      </Benda>
      <Benda p={{ x: 362 - 222 * geser, y: LANTAI - 380, s: 1.2, o: 1 - 0.45 * geser }} w={300} h={380} asal="50% 100%"><BukuNota sub="Buku nota" judul="Desember" /></Benda>
      <Benda p={{ x: 362 - 222 * geser, y: LANTAI + 38, o: 1 - 0.3 * geser }} w={300} h={1} asal="50% 0"><div style={{ position: "absolute", left: 150 }}><TagNomor n={AKHIR_DES} ukuran={42} /></div></Benda>
      {baru > 0 ? (
        <>
          <Benda p={{ x: 584 + (1 - baru) * 420, y: LANTAI - 380, s: 1.2 }} w={300} h={380} asal="50% 100%"><BukuNota sub="Buku nota" judul="Januari" /></Benda>
          <div style={{ position: "absolute", left: 734, top: LANTAI + 38 }}><TagNomor n={AWAL_JAN} ukuran={42} kosong p={taruh(t, K[1] + 0.9, 0.4)} sorot={maju01(t, K[1] + 1.7, 0.4)} /></div>
        </>
      ) : null}
    </>
  );
};

// ─── 10. Lanjutkan nomor yang lama ──────────────────────────────────────────────────────────────────
export const NomorLanjut: Adegan = ({ t }) => {
  const K = [0, 3.19];
  const satu = taruh(t, K[1], 0.35);
  const silang = maju01(t, K[1] + 0.4, 0.45, (n) => n);
  const TERUS = K[1] + 1.4;
  return (
    <>
      <Benda p={{ x: 130, y: LANTAI - 380, s: 1.2 }} w={300} h={380} asal="50% 100%"><BukuNota sub="Buku nota" judul="Yang lama" /></Benda>
      <div style={{ position: "absolute", left: 280, top: LANTAI + 38 }}><TagNomor n={{ huruf: "", urut: "Nota ke-500" }} ukuran={42} p={taruh(t, 1.9, 0.4)} /></div>
      <Benda p={{ x: 584 + (1 - maju01(t, 2.45, 0.55)) * 640, y: LANTAI - 380, s: 1.2 }} w={300} h={380} asal="50% 100%"><BukuNota sub="Di Kelolify" judul="Nota baru" /></Benda>
      {satu > 0 && t < TERUS ? (
        <div style={{ position: "absolute", left: 734, top: LANTAI + 38, opacity: 1 - maju01(t, TERUS - 0.15, 0.15) }}>
          <TagNomor n={{ huruf: "", urut: "Nota ke-1" }} ukuran={42} p={satu} />
          <div style={{ position: "absolute", left: -60, top: -196 }}><Silang p={silang} sisi={120} /></div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 734, top: LANTAI + 38 }}>{t > TERUS ? <TagNomor n={{ huruf: "", urut: "Nota ke-501" }} ukuran={42} p={taruh(t, TERUS, 0.4)} sorot={maju01(t, TERUS + 0.5, 0.4)} /> : null}</div>
      <Panah d="M300 660 C360 520 650 520 716 650" panjang={510} p={maju01(t, TERUS - 0.3, 0.6, halus)} ujung={{ x: 716, y: 650, arah: 64 }} isi={warna.kertas} />
    </>
  );
};

// ─── 11. Bulan Romawi ───────────────────────────────────────────────────────────────────────────────
export const NomorRomawi: Adegan = ({ t }) => {
  const ruas = ["0001", "/", "INV", "/", "XII", "/", "2026"];
  const GARIS_MIRING = 2.1;
  const BULAN = 3.4;
  const sorot = maju01(t, BULAN, 0.45);
  return (
    <>
      <Benda p={{ x: 70, y: 742 }} w={884} h={430}>
        <Kertas style={{ width: 884, height: 430 }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, backgroundColor: warna.tinta, color: warna.kertas, padding: "20px 36px", borderRadius: "4px 4px 0 0", display: "flex", justifyContent: "space-between" }}><span>Nota</span><span>Nabila</span></div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 74 }}>
            {ruas.map((r, i) => (
              <span key={i} style={{ ...gayaSemiPadat, fontWeight: r === "INV" ? 800 : 700, position: "relative", fontSize: 88, lineHeight: 1, color: r === "INV" ? warna.navy : warna.tinta, transform: r === "/" ? `scale(${1 + 0.35 * denyut(t, GARIS_MIRING + i * 0.1, 0.6)})` : undefined }}>
                {r === "XII" ? <span style={{ position: "absolute", inset: "-8px -6px -10px", backgroundColor: warna.stabilo, transform: `scaleX(${sorot})`, transformOrigin: "0 50%" }} /> : null}
                <span style={{ position: "relative" }}>{r}</span>
              </span>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 44, opacity: maju01(t, BULAN + 0.4, 0.3) }}><LabelBenda gelap ukuran={44}>XII = Desember</LabelBenda></div>
        </Kertas>
      </Benda>
    </>
  );
};

// ─── 12. Perjalanan pesanan Nabila ──────────────────────────────────────────────────────────────────
export const NomorPerjalanan: Adegan = ({ t }) => {
  const K = [0, 3.34, 7.0, 10.61, 14.42];
  const NOMOR = [K[1] + 2.7, K[2] + 2.1, K[3] + 2.2, K[4] + 2.1];
  const TEMPAT = [
    { cx: 270, alas: 745, n: PO, isi: <GambarBenda id="buku" /> },
    { cx: 714, alas: 745, n: INV, isi: <GambarBenda id="nota" /> },
    { cx: 270, alas: LANTAI, n: KRM, isi: <GambarBenda id="kresek" /> },
    { cx: 714, alas: LANTAI, n: null, isi: <Benda p={{ x: -280, y: -306, s: 0.74 }} w={560} h={320} asal="50% 100%"><MobilKurir putar={maju01(t, K[4], 0.8) * 400} /></Benda> },
  ];
  const DI = (cx: number, alas: number) => ({ x: cx + 78, y: alas - 178, s: 0.86 });
  const gamis = lintasan(t, [
    [K[1] + 0.2, { x: 437, y: LANTAI - 243, s: 1.7 }],
    [K[1] + 0.9, DI(270, 745)],
    [K[2] + 0.1, DI(270, 745)],
    [K[2] + 0.8, DI(714, 745), 50],
    [K[3] + 0.1, DI(714, 745)],
    [K[3] + 0.75, { x: 480, y: 850, s: 0.8 }],
    [K[3] + 1.15, { x: 215, y: 900, s: 0.6, o: 0 }],
  ]);
  const ada = (i: number) => (i === 0 ? taruh(t, K[1] - 0.1, 0.45) : taruh(t, K[i + 1] - 0.1, 0.45));
  return (
    <>
      <Benda p={{ x: 80, y: 745, o: maju01(t, K[1] - 0.3, 0.3) }} w={864} h={70}><RakDinding lebar={864} /></Benda>
      {TEMPAT.map((b, i) => {
        const p = ada(i);
        const tag = taruh(t, NOMOR[i], 0.4);
        const n = denyut(t, NOMOR[i], 0.7);
        return p <= 0 ? null : (
          <div key={i} style={{ position: "absolute", left: b.cx, top: b.alas, opacity: Math.min(1, p * 2) }}>
            <div style={{ transform: `translate${i === 3 ? "X" : "Y"}(${(1 - p) * (i === 3 ? 420 : -70)}px)` }}>{b.isi}</div>
            {tag > 0 ? (
              <div style={{ position: "absolute", left: 0, top: 38, transform: `scale(${1 + 0.12 * n})` }}>
                {b.n ? <TagNomor n={b.n} ukuran={42} p={tag} /> : <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${1.5 - 0.5 * tag})`, opacity: Math.min(1, tag * 2) }}><StikerResi /></div>}
              </div>
            ) : null}
          </div>
        );
      })}
      <Benda p={gamis} w={150} h={180}><Barang warnaKain="navy" nama="Nabila" stiker={taruh(t, 2.2, 0.4)} /></Benda>
    </>
  );
};

// ─── 13. Ringkasnya ─────────────────────────────────────────────────────────────────────────────────
export const NomorRingkas: Adegan = ({ t }) => {
  const K = [0, 5.35, 10.43, 13.3];
  const SEBUT = [0.9, 3.4, K[1] + 0.15, K[1] + 2.8];
  const pergi = maju01(t, K[3] - 0.1, 0.35, halus);
  const S = 1.1;
  const kresek = taruh(t, K[3] + 0.2, 0.5);
  const lompat = denyut(t, K[3] + 3.2, 0.45);
  return (
    <>
      {pergi < 1 ? (
        <div style={{ opacity: 1 - pergi }}>
          <EmpatBenda
            nomor={(i) => taruh(t, SEBUT[i], 0.4)}
            kosong
            nyala={(i) => denyut(t, SEBUT[i], 0.8) + (i === 2 ? 0.8 * denyut(t, K[2] + 0.4, 0.8) : 0)}
            redup={(i) => (i === 2 ? 0 : tampilSelama(t, K[2] + 0.1, K[3] + 1, 0.35))}
            labelKresek={<LabelKresek nama="Nabila" resi={taruh(t, K[2] + 0.4, 0.4)} />}
          />
          {t > K[2] + 1.6 ? <div style={{ position: "absolute", left: 392, top: 1016, opacity: maju01(t, K[2] + 1.6, 0.3) }}><LabelBenda ukuran={36}>Dari kurir</LabelBenda></div> : null}
        </div>
      ) : null}
      <ChatNabila t={t} pesan="Ini KRM2612270001, Kak" jam="09.14" mulai={K[3] + 1.0} y={390} />
      {kresek > 0 ? (
        <Benda p={{ x: 330, y: LANTAI + 8 - 470 * S - (1 - kresek) * 120 - 30 * lompat, s: S, o: Math.min(1, kresek * 2) }} w={330} h={470} asal="0 0">
          <KresekKirim tutup={1} lakban={1} label={<LabelKresek nama="Nabila" n={KRM} resi={1} sorot={maju01(t, K[3] + 2.1, 0.5)} />} />
        </Benda>
      ) : null}
    </>
  );
};
