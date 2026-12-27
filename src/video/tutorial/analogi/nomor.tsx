import { gayaBadan, gayaSemiPadat, warna } from "../../../brand";
import { Kertas } from "../../../komponen";
import {
  Barang,
  Benda,
  BukuPesananMungil,
  BukuNomor,
  ChatAnda,
  ChatMasuk,
  Kalender,
  KresekKirim,
  LabelBenda,
  LabelKelolify,
  LabelKresek,
  lintasan,
  maju01,
  MobilKurir,
  NotaMungil,
  NotaNomor,
  Orang,
  Pena,
  penaBukuNomor,
  Pencetak,
  RakDinding,
  Slip,
  StikerResi,
  Struk,
  StrukMungil,
  TagNomor,
  taruh,
  type BarisNomor,
  type NomorDokumen,
  type Wadah,
} from "../../../komponen/analogi";
import { denyut, DiPanggung, DiWadah, Foto, halus, LANTAI, RUPA, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/**
 * Adegan analogi A35 "Penomoran Dokumen", bagian mengenal nomornya. Data fiktif, sama di semua adegan: Nabila pesan
 * Gamis Navy 27 Des 2026 (PO, INV, KRM bertanggal 261227) dan Khimar besoknya. Resi disamarkan titik.
 * Detik tiap kalimat ada di `K` tiap adegan; suara jadi = angka itu yang disesuaikan, geraknya ikut.
 */
export const PO: NomorDokumen = { huruf: "PO", tengah: "261227", urut: "0001" };
export const PO2: NomorDokumen = { huruf: "PO", tengah: "261228", urut: "0001" };
export const INV: NomorDokumen = { huruf: "INV", tengah: "261227", urut: "0001" };
export const INV2: NomorDokumen = { huruf: "INV", tengah: "261228", urut: "0001" };
export const KRM: NomorDokumen = { huruf: "KRM", tengah: "261227", urut: "0001" };
export const KRM2: NomorDokumen = { huruf: "KRM", tengah: "261227", urut: "0002" };
export const TRX: NomorDokumen = { huruf: "TRX", tengah: "261227", urut: "0001" };

const Letak: React.FC<{ x: number; y: number; o?: number; s?: number; children: React.ReactNode }> = ({ x, y, o = 1, s = 1, children }) =>
  o <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, opacity: o, transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>;

/** Chat Nabila di atas panggung; `pergi` = detik ia bergeser keluar. */
export const ChatNabila: React.FC<{ t: number; pesan: string; jam: string; mulai: number; pergi?: number; y?: number }> = ({ t, pesan, jam, mulai, pergi = 1e6, y = 380 }) => {
  const u = maju01(t, pergi, 0.35, halus);
  return t < mulai || u >= 1 ? null : (
    <div style={{ position: "absolute", left: 60, top: y, opacity: 1 - u, transform: `translateX(${u * -260}px)` }}>
      <ChatMasuk nama="Nabila" pesan={pesan} jam={jam} p={taruh(t, mulai, 0.45)} foto={<Foto siapa="Nabila" />} />
    </div>
  );
};

// ─── Pembuka: tiga pesanan tanpa nomor, lalu bernomor ───────────────────────────────────────────────
const PESANAN = [
  { barang: "Tunik", kain: "sage", n: { huruf: "PO", tengah: "261222", urut: "0004" } },
  { barang: "Khimar", kain: "dusty", n: { huruf: "PO", tengah: "261224", urut: "0002" } },
  { barang: "Gamis", kain: "navy", n: PO },
] as const;

export const NomorPembuka: Adegan = ({ t }) => {
  const K = [0, 4.44, 8.41, 12.43, 16.96];
  const NOMOR = K[3] + 0.75;
  const KETEMU = K[3] + 3.6;
  const label = taruh(t, K[4] + 0.35, 0.45);
  return (
    <>
      <ChatNabila t={t} pesan="Kak, pesananku sampai mana?" jam="09.12" mulai={0.25} pergi={K[3] + 0.1} y={400} />
      <ChatNabila t={t} pesan="Nomornya PO2612270001, Kak" jam="09.13" mulai={K[3] + 2.1} pergi={K[4] - 0.1} y={400} />
      {label > 0 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 440, display: "flex", justifyContent: "center", opacity: Math.min(1, label * 2), transform: `translateY(${(1 - label) * 40}px) scale(1.08)` }}>
          <LabelKelolify layar="Penomoran Dokumen" />
        </div>
      ) : null}
      {PESANAN.map((b, i) => {
        const p = taruh(t, K[1] + 2.1 + i * 0.5, 0.45);
        if (p <= 0) return null;
        const pilih = i === 2 ? maju01(t, KETEMU, 0.4, halus) * (1 - maju01(t, K[4], 0.4, halus)) : 0;
        const redup = i === 2 ? 0 : maju01(t, KETEMU, 0.4) * (1 - maju01(t, K[4], 0.4));
        const tanya = t > K[2] + 0.2 + i * 0.3 && t < NOMOR ? denyut(t, K[2] + 0.2 + i * 0.3, 0.6) + denyut(t, K[2] + 2.4 + i * 0.4, 0.6) : 0;
        const ubah = denyut(t, K[4] + 3.4 + i * 0.25, 0.7);
        return (
          <Benda key={b.barang} p={{ x: 60 + i * 308, y: LANTAI - 430 - (1 - p) * 90 - 50 * pilih, o: Math.min(1, p * 2) * (1 - 0.6 * redup), s: 1 + 0.03 * pilih }} w={284} h={430} asal="50% 100%">
            <Kertas style={{ width: 284, height: 430, boxSizing: "border-box", padding: "24px 0 0", textAlign: "center" }}>
              <div style={{ ...gayaBadan, fontSize: 32 }}>Pesanan Nabila</div>
              <div style={{ width: 150, height: 180, margin: "18px auto 8px", display: "flex", alignItems: "center" }}><Barang jenis={i === 1 ? "hijab" : "baju"} warnaKain={b.kain} /></div>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: warna.navy }}>{b.barang}</div>
            </Kertas>
            <div style={{ position: "absolute", left: 142, top: 384, transform: `scale(${1 + 0.05 * tanya})` }}>
              <TagNomor n={b.n} ukuran={31} kosong p={taruh(t, NOMOR + i * 0.25, 0.4)} sorot={i === 2 ? maju01(t, KETEMU + 0.2, 0.4) : 0} besarHuruf={ubah} />
            </div>
          </Benda>
        );
      })}
    </>
  );
};

// ─── Empat benda yang bernomor (dipakai beberapa adegan) ────────────────────────────────────────────
export const EMPAT = [
  { id: "buku", n: PO, cx: 290, alas: 745 },
  { id: "nota", n: INV, cx: 734, alas: 745 },
  { id: "kresek", n: KRM, cx: 290, alas: LANTAI },
  { id: "struk", n: TRX, cx: 734, alas: LANTAI },
] as const;
type IdBenda = (typeof EMPAT)[number]["id"];

export const GambarBenda: React.FC<{ id: IdBenda; label?: React.ReactNode }> = ({ id, label }) => {
  if (id === "buku") return <Benda p={{ x: -100, y: -250 }} w={200} h={250} asal="50% 100%"><BukuPesananMungil /></Benda>;
  if (id === "nota") return <Benda p={{ x: -100, y: -240, s: 1.08 }} w={200} h={240} asal="50% 100%"><NotaMungil /></Benda>;
  if (id === "struk") return <Benda p={{ x: -95, y: -270, s: 1.05 }} w={190} h={270} asal="50% 100%"><StrukMungil /></Benda>;
  return <Benda p={{ x: -165, y: -464, s: 0.68 }} w={330} h={470} asal="50% 100%"><KresekKirim tutup={1} lakban={1} label={label ?? <LabelKresek nama="Nabila" />} /></Benda>;
};

/** Empat benda di rak dan meja, label nomornya di tepi papan seperti label harga. Semua fungsi menerima urutan bendanya. */
export const EmpatBenda: React.FC<{
  ada?: (i: number) => number;
  nomor?: (i: number) => number;
  kosong?: boolean;
  nyala?: (i: number) => number;
  huruf?: (i: number) => number;
  redup?: (i: number) => number;
  labelKresek?: React.ReactNode;
}> = ({ ada = () => 1, nomor = () => 1, kosong = false, nyala = () => 0, huruf, redup = () => 0, labelKresek }) => (
  <>
    <Letak x={80} y={745}><RakDinding lebar={864} /></Letak>
    {EMPAT.map((b, i) => {
      const p = ada(i);
      const o = Math.min(1, p * 2) * (1 - 0.62 * redup(i));
      return p <= 0 ? null : (
        <div key={b.id} style={{ position: "absolute", left: b.cx, top: b.alas, opacity: o }}>
          <div style={{ transform: `translateY(${(1 - p) * -70}px) scale(${1 + 0.1 * nyala(i)})` }}><GambarBenda id={b.id} label={labelKresek} /></div>
          <div style={{ position: "absolute", left: 0, top: 38, transform: `scale(${1 + 0.05 * nyala(i)})` }}>
            <TagNomor n={b.n} ukuran={42} kosong={kosong} p={nomor(i)} besarHuruf={huruf?.(i)} />
          </div>
        </div>
      );
    })}
  </>
);

// ─── 1. Empat benda ─────────────────────────────────────────────────────────────────────────────────
export const NomorEmpat: Adegan = ({ t }) => {
  const K = [0, 3.73, 6.48];
  const MUNCUL = [0.5, K[1] + 0.3, 2.4, K[1] + 0.65];
  const SEBUT = [K[2] + 0.6, K[2] + 1.7, K[2] + 2.5, K[2] + 3.7];
  return <EmpatBenda kosong ada={(i) => taruh(t, MUNCUL[i], 0.45)} nomor={(i) => taruh(t, SEBUT[i], 0.4)} nyala={(i) => denyut(t, SEBUT[i], 0.7)} />;
};

// ─── 2. Nomor pesanan: baris di buku ────────────────────────────────────────────────────────────────
export const NomorBuku: Adegan = ({ t }) => {
  const K = [0, 3.62, 7.86];
  const TULIS1 = [K[1] + 1.6, 1.3] as const;
  const TULIS2 = [K[2] + 1.5, 1.2] as const;
  const p1 = maju01(t, ...TULIS1, (n) => n);
  const p2 = maju01(t, ...TULIS2, (n) => n);
  const baris: BarisNomor[] = [
    { nomor: { huruf: "PO", tengah: "261226", urut: "0007" }, nama: "Rina", barang: "Khimar Sage" },
    { nomor: { huruf: "PO", tengah: "261226", urut: "0008" }, nama: "Dewi", barang: "Tunik Olive" },
    { nomor: PO, nama: "Nabila", barang: "Gamis Navy", tulis: p1, cap: taruh(t, K[1] + 3.3, 0.4) },
    { nomor: PO2, nama: "Nabila", barang: "Khimar", tulis: p2, cap: taruh(t, K[2] + 2.9, 0.4) },
  ];
  const X = 60;
  const Y = LANTAI - 556;
  const menulis = (ke: number, p: number, mulai: number) => {
    const m = penaBukuNomor(baris[ke], ke, p);
    const o = Math.min(maju01(t, mulai - 0.25, 0.2), 1 - maju01(t, mulai + 1.7, 0.25));
    return o > 0 ? <Benda p={{ x: X + m.x, y: Y + m.y, o }} w={0} h={0}><Pena nama="Anda" anda labelKiri={p > 0.7} /></Benda> : null;
  };
  return (
    <>
      <Benda p={{ x: X, y: Y }} w={900} h={560}><BukuNomor baris={baris} sorotKolom={maju01(t, 1.3, 0.6)} /></Benda>
      <Benda p={{ x: 768, y: 380 }} w={190} h={210}>
        <Kalender kepala="DES" kini={{ hari: "27" }} berikut={{ hari: "28" }} sobek={maju01(t, K[2] + 0.1, 0.45, (n) => n * n)} />
      </Benda>
      <ChatNabila t={t} pesan="Gamis Navy satu, Kak" jam="09.20" mulai={K[1] + 0.05} pergi={K[2] - 0.1} y={384} />
      <ChatNabila t={t} pesan="Tambah khimarnya, Kak" jam="10.05" mulai={K[2] + 0.45} y={384} />
      {menulis(2, p1, TULIS1[0])}
      {menulis(3, p2, TULIS2[0])}
    </>
  );
};

// ─── 3. Nomor tagihan: nomor nota ───────────────────────────────────────────────────────────────────
export const NomorNota: Adegan = ({ t }) => {
  const K = [0, 2.79, 6.75];
  const TIBA = [K[1] + 1.9, K[1] + 3.0];
  const baris = [
    { n: PO, isi: "Gamis Navy", nilai: "185.000" },
    { n: PO2, isi: "Khimar", nilai: "65.000" },
  ];
  const pergi = maju01(t, K[2], 0.4, halus);
  const slip = taruh(t, K[2] + 0.35, 0.5);
  return (
    <>
      <Benda p={{ x: 470, y: 392, s: 1 + 0.02 * denyut(t, 0.4) }} w={490} h={480} asal="50% 0">
        <NotaNomor n={INV} nama="Nabila" lebar={490} baris={baris} total="Rp250.000" tampak={maju01(t, TIBA[0], 0.25) + maju01(t, TIBA[1], 0.25)} sorot={maju01(t, 1.1, 0.5)} denyutNomor={denyut(t, K[2] + 3.1, 0.8)} />
      </Benda>
      <Benda p={{ x: 130 - 500 * pergi, y: LANTAI - 250, s: 1.15 }} w={200} h={250} asal="50% 100%"><BukuPesananMungil /></Benda>
      {baris.map((b, i) => {
        const berangkat = K[1] + 0.45 + i * 1.1;
        if (t < berangkat || t > TIBA[i] + 0.2) return null;
        const p = lintasan(t, [
          [berangkat, { x: 70, y: 860, o: 0 }],
          [berangkat + 0.35, { x: 70, y: 610, o: 1 }],
          [berangkat + 0.9, { x: 70, y: 610, o: 1 }],
          [TIBA[i], { x: 480, y: 530 + i * 58, o: 1, s: 0.9 }],
          [TIBA[i] + 0.2, { x: 480, y: 530 + i * 58, o: 0, s: 0.9 }],
        ]);
        return (
          <Benda key={b.isi} p={p} w={370} h={120} asal="0 0">
            <Kertas style={{ width: 370, padding: "16px 22px", boxSizing: "border-box" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.navy }}>{b.n.huruf}{b.n.tengah}{b.n.urut}</div>
              <div style={{ ...gayaBadan, fontSize: 32 }}>{b.isi}</div>
            </Kertas>
          </Benda>
        );
      })}
      {slip > 0 ? <Benda p={{ x: 60 - (1 - slip) * 500, y: 560 }} w={390} h={150}><Slip judul="Transfer" dari="Nabila" nominal="Rp250.000" lebar={390} /></Benda> : null}
      <div style={{ position: "absolute", right: 120, top: 930 }}><ChatAnda pesan="Nota nomor berapa, Kak?" p={taruh(t, K[2] + 2.2, 0.45)} /></div>
    </>
  );
};

// ─── 4. Nomor kirim: nomor kresek ───────────────────────────────────────────────────────────────────
export const NomorKresek: Adegan = ({ t }) => {
  const K = [0, 3.52, 8.21];
  const S = 1.15;
  const Y = LANTAI + 8 - 470 * S;
  const x1 = lintasan(t, [[K[1] + 0.1, { x: 320, y: 0 }], [K[1] + 0.7, { x: 64, y: 0 }], [K[2], { x: 64, y: 0 }], [K[2] + 0.55, { x: 320, y: 0 }]]).x;
  const x2 = 570 + (1 - maju01(t, K[1] + 0.45, 0.6)) * 560 + maju01(t, K[2] - 0.05, 0.5, halus) * 560;
  const k: Wadah = { x: x1, y: Y, s: S };
  const buka = maju01(t, K[2] + 0.55, 0.4, halus);
  const isi = [
    { jenis: "baju" as const, kain: "navy" as const, n: INV, x: 60, mulai: K[2] + 1.4 },
    { jenis: "hijab" as const, kain: "dusty" as const, n: INV2, x: 620, mulai: K[2] + 2.0 },
  ];
  const pindah = isi.map((b): Pindah & { masuk: number } => {
    const { w, h } = UKURAN_BARANG[b.jenis];
    const x = 320 + 165 * S - w / 2;
    const atas = Y + 96 * S - h - 8;
    return { jenis: b.jenis, masuk: b.mulai + 0.5, jalan: [[b.mulai, { x: b.x + 170 - w / 2, y: 560, s: 1, o: 1 }], [b.mulai + 0.5, { x, y: atas, s: 1.05 }, 60], [b.mulai + 0.85, { x, y: atas + 300, s: 1.05 }]] };
  });
  const barang = isi.map((b) => <Barang jenis={b.jenis} warnaKain={b.kain} />);
  return (
    <>
      <Benda p={{ x: x1, y: Y, s: S }} w={330} h={470} asal="0 0">
        <KresekKirim tutup={1 - buka} lakban={t < K[2] + 0.5 ? 1 : 0} label={<LabelKresek nama="Nabila" n={KRM} sorot={maju01(t, 1.6, 0.5)} besar={denyut(t, K[1] + 1.9, 0.6)} />}>
          {pindah.map((b, i) => (t >= b.masuk && t < b.masuk + 0.4 ? <DiWadah key={i} t={t} b={b} k={k}>{barang[i]}</DiWadah> : null))}
        </KresekKirim>
      </Benda>
      {x2 < 1100 ? (
        <Benda p={{ x: x2, y: Y, s: S }} w={330} h={470} asal="0 0">
          <KresekKirim tutup={1} lakban={1} label={<LabelKresek nama="Nabila" n={KRM2} besar={denyut(t, K[1] + 2.4, 0.6)} />} />
        </Benda>
      ) : null}
      {isi.map((b, i) => {
        const p = taruh(t, K[2] + 0.6 + i * 0.35, 0.45);
        return p <= 0 ? null : (
          <Benda key={b.n.tengah} p={{ x: b.x, y: 392 + (1 - p) * 60, o: Math.min(1, p * 2) }} w={340} h={150}>
            <Kertas style={{ width: 340, overflow: "hidden", paddingBottom: 20 }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, backgroundColor: warna.tinta, color: warna.kertas, padding: "12px 22px" }}>Nota</div>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, padding: "18px 22px 0" }}><span style={{ color: warna.navy }}>INV</span>{b.n.tengah}{b.n.urut}</div>
            </Kertas>
          </Benda>
        );
      })}
      {pindah.map((b, i) => (t >= b.masuk - 1.0 && t < b.masuk ? <DiPanggung key={i} t={t} b={b}><div style={{ opacity: maju01(t, b.masuk - 1.0, 0.25) }}>{barang[i]}</div></DiPanggung> : null))}
    </>
  );
};

// ─── 5. Nomor resi: dari kurir ──────────────────────────────────────────────────────────────────────
export const NomorResi: Adegan = ({ t }) => {
  const K = [0, 3.59];
  const S = 1.05;
  const XK = 612;
  const Y = LANTAI + 8 - 470 * S;
  const mobil = -640 + 664 * maju01(t, 0.3, 1.0);
  const TEMPEL = 3.15;
  const stiker = lintasan(t, [
    [2.1, { x: 250, y: 860, s: 0.4, o: 0 }],
    [2.4, { x: 230, y: 700, s: 1.25, o: 1 }],
    [2.85, { x: 230, y: 700, s: 1.25, o: 1 }],
    [TEMPEL, { x: XK + 38 * S, y: Y + (216 + 142) * S, s: S, r: -2 }, 40],
  ]);
  const papan = [
    { judul: "Dari toko Anda", isi: "KRM2612270001", mulai: K[1] + 2.9, x: 60, w: 430 },
    { judul: "Dari kurir", isi: "Resi JX•••••••", mulai: K[1] + 0.5, x: 520, w: 440 },
  ];
  return (
    <>
      <Benda p={{ x: XK, y: Y, s: S }} w={330} h={470} asal="0 0">
        <KresekKirim tutup={1} lakban={1} label={<LabelKresek nama="Nabila" n={KRM} resi={t >= TEMPEL ? 1 : 0} />} />
      </Benda>
      <Benda p={{ x: mobil, y: LANTAI - 306 }} w={560} h={320}><MobilKurir putar={mobil * 1.15} /></Benda>
      {t > 2.1 && t < TEMPEL ? <Benda p={stiker} w={250} h={88} asal="0 0"><StikerResi /></Benda> : null}
      {papan.map((b) => {
        const p = taruh(t, b.mulai, 0.45);
        return p <= 0 ? null : (
          <Benda key={b.judul} p={{ x: b.x, y: 400 + (1 - p) * 40, o: Math.min(1, p * 2), s: 1 + 0.05 * denyut(t, b.mulai + 0.9, 0.7) }} w={b.w} h={180}>
            <Kertas style={{ width: b.w, boxSizing: "border-box", padding: "22px 26px 26px" }}>
              <div style={{ ...gayaBadan, fontSize: 34 }}>{b.judul}</div>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.navy, whiteSpace: "nowrap" }}>{b.isi}</div>
            </Kertas>
          </Benda>
        );
      })}
    </>
  );
};

// ─── 6. Nomor kasir: nomor struk ────────────────────────────────────────────────────────────────────
export const NomorStruk: Adegan = ({ t }) => {
  const K = [0, 3.92];
  const cetak = maju01(t, 1.2, 1.4, (n) => n);
  const LEPAS = 2.9;
  const orang = maju01(t, 2.4, 0.6);
  const p = lintasan(t, [
    [LEPAS, { x: 110, y: LANTAI - 206 - 440 }],
    [LEPAS + 0.6, { x: 90, y: 400 }],
    [K[1] + 2.0, { x: 90, y: 400 }],
    [K[1] + 2.5, { x: 100, y: 420, s: 1.12 }],
  ]);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
        <Benda p={{ x: 610 + (1 - orang) * 600, y: LANTAI + 8 - 325 * 1.55, s: 1.55 }} w={220} h={325} asal="0 0"><Orang {...RUPA.Dewi} badan={75} /></Benda>
      </div>
      {t < LEPAS ? (
        <div style={{ position: "absolute", left: 110, top: LANTAI - 206 - 440, width: 380, height: 440, overflow: "hidden" }}>
          <div style={{ transform: `translateY(${(1 - cetak) * 440}px)` }}><Struk n={TRX} /></div>
        </div>
      ) : null}
      <Benda p={{ x: 90, y: LANTAI - 236 }} w={420} h={240}><div style={{ transform: "scale(1.4, 1.25)", transformOrigin: "0 0" }}><Pencetak /></div></Benda>
      {t >= LEPAS ? <Benda p={p} w={380} h={440}><Struk n={TRX} sorot={maju01(t, K[1] + 2.9, 0.5)} /></Benda> : null}
      {t > K[1] ? (
        <div style={{ position: "absolute", left: 560, top: 500, width: 400, display: "flex", justifyContent: "center", opacity: taruh(t, K[1] + 0.2, 0.4) }}><LabelBenda ukuran={40}>Tukar ukuran L, ya</LabelBenda></div>
      ) : null}
    </>
  );
};
