import { Check } from "lucide-react";
import { gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import {
  Barang,
  Benda,
  BukuPO,
  Cap,
  keluarWadah,
  Kresek,
  KresekKirim,
  LabelAlamat,
  LabelBenda,
  LenganPegang,
  lintasan,
  maju01,
  MobilKurir,
  NotaKecil,
  Orang,
  Rak,
  taruh,
  type Pose,
  type Wadah,
} from "../../../komponen/analogi";
import { DiPanggung, DiWadah, halus, KresekDi, kresekDiMeja, LANTAI, PRODUK, RUPA, TEMPAT, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/** Adegan 11–12: kresek kirim, lakban, kurir, sampai; lalu ringkasan peta alurnya. */

const { w: BW, h: BH } = UKURAN_BARANG.baju;

const Beres: React.FC<{ isi: string; p: number }> = ({ isi, p }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * -60}px)` }}>
    <span style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Check size={42} strokeWidth={3.6} color={warna.navy} />
    </span>
    <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.kertas }}>{isi}</span>
  </div>
);

// ─── 11. Kresek kirim dan lakban ────────────────────────────────────────────────────────────────────
export const Kirim: Adegan = ({ t }) => {
  const pesanan = kresekDiMeja(60, 1.05);
  const S = 1.1;
  const kirimY = LANTAI + 8 - 470 * S;
  // Paket: kanan → tengah (dilakban) → kanan (menunggu kurir) → masuk mobil → tiba di pelanggan.
  const paket = lintasan(t, [
    [5.0, { x: 560, y: kirimY, s: S }],
    [5.8, { x: 440, y: kirimY, s: S }],
    [10.7, { x: 440, y: kirimY, s: S }],
    [11.5, { x: 590, y: kirimY, s: S }],
    [13.0, { x: 590, y: kirimY, s: S }],
    [13.55, { x: 156, y: 690, s: 0.42 }, 70],
    [13.9, { x: 156, y: 930, s: 0.42 }],
    [15.4, { x: 156, y: 930, s: 0.42 }],
    [16.6, { x: 96, y: 930, s: 0.42 }],
    [17.0, { x: 96, y: 680, s: 0.46 }],
    [17.6, { x: 632, y: LANTAI + 8 - 470 * 0.6, s: 0.6 }, 60],
  ]);
  const k: Wadah = { x: paket.x, y: paket.y, s: paket.s };
  const asal: Wadah = { x: 560, y: kirimY, s: S };
  const pindah = (i: number, jenis: "baju" | "hijab", tempat: Pose): Pindah & { keluar: number; masuk: number } => {
    const m = 1.1 + i * 0.85;
    const { w, h } = UKURAN_BARANG[jenis];
    const p0 = keluarWadah(pesanan, tempat, w, h);
    const atasAsal = pesanan.y + 122 * pesanan.s - h - 22;
    const atasTujuan = asal.y + 96 * asal.s - h - 14;
    const tengah = asal.x + 165 * asal.s - w / 2;
    return {
      jenis,
      keluar: m + 0.42,
      masuk: m + 0.98,
      jalan: [
        [m, p0],
        [m + 0.42, { x: p0.x, y: atasAsal, s: pesanan.s }],
        [m + 0.98, { x: tengah, y: atasTujuan, s: pesanan.s }, 34],
        [m + 1.35, { x: tengah, y: atasTujuan + 280, s: pesanan.s }],
      ],
    };
  };
  const barang = [
    { b: pindah(2, "baju", TEMPAT.kiri), isi: <Barang warnaKain="olive" nama="Rina" lunas={1} /> },
    { b: pindah(1, "baju", TEMPAT.kanan), isi: <Barang warnaKain="olive" nama="Rina" lunas={1} /> },
    { b: pindah(0, "hijab", TEMPAT.depan), isi: <Barang jenis="hijab" warnaKain="dusty" lunas={1} /> },
  ];
  const kresekPergi = lintasan(t, [
    [4.5, { x: 0, y: 0 }],
    [5.2, { x: -520, y: 0 }],
  ]).x;
  const label = taruh(t, 6.1, 0.4);
  const hilang = 1 - maju01(t, 10.4, 0.3);
  // Mobil kurir: datang kosong, berangkat membawa paket, lalu tiba di rumah pelanggan.
  const mobil =
    t < 15.3
      ? lintasan(t, [
          [11.0, { x: -640, y: 0 }],
          [12.2, { x: 24, y: 0 }],
          [14.0, { x: 24, y: 0 }],
          [15.2, { x: 1160, y: 0 }],
        ]).x
      : lintasan(t, [
          [15.4, { x: -640, y: 0 }],
          [16.6, { x: -36, y: 0 }],
        ]).x;
  const mobilTampak = t > 11.0;
  const MASUK_MOBIL = 13.55;
  const KELUAR_MOBIL = 17.0;
  const diMobil = t >= MASUK_MOBIL && t < KELUAR_MOBIL;
  // Selama di dalam mobil, paket ikut bergerak bersama mobilnya.
  const ikut = diMobil && t >= 13.9 && t < 16.6 ? mobil - (t < 15.3 ? 24 : -36) : 0;
  const rina = taruh(t, 15.7, 0.55);
  const Paket = (
    <Benda p={{ ...paket, x: paket.x + ikut }} w={330} h={470} asal="0 0">
      <KresekKirim
        tutup={maju01(t, 7.4, 0.6, halus)}
        lakban={maju01(t, 8.0, 0.9, halus)}
        label={label > 0 ? <div style={{ transform: `scale(${1.5 - 0.5 * label})`, opacity: Math.min(1, label * 2) }}><LabelAlamat nama="Rina" alamat="Melati 12, Bandung" resi={maju01(t, 12.1, 0.4)} /></div> : null}
      >
        {barang.map(({ b, isi }, i) => (t >= b.masuk && t < 5 ? <DiWadah key={i} t={t} b={b} k={k}>{isi}</DiWadah> : null))}
      </KresekKirim>
    </Benda>
  );
  return (
    <>
      {t < 5.2 ? (
        <KresekDi k={pesanan} nama="Rina" geser={kresekPergi}>
          {barang.map(({ b, isi }, i) => (t < b.keluar ? <DiWadah key={i} t={t} b={b} k={pesanan}>{isi}</DiWadah> : null))}
        </KresekDi>
      ) : null}
      {t > 15.7 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
          <Benda p={{ x: 555, y: LANTAI + 8 - 325 * 1.6 + (1 - rina) * 540, s: 1.6 }} w={220} h={325} asal="0 0">
            <Orang {...RUPA.Rina} badan={75} />
          </Benda>
        </div>
      ) : null}
      {t < MASUK_MOBIL || t >= KELUAR_MOBIL ? null : Paket}
      {mobilTampak ? (
        <Benda p={{ x: mobil, y: LANTAI - 306 }} w={560} h={320}>
          <MobilKurir putar={mobil * 1.15} />
        </Benda>
      ) : null}
      {t < MASUK_MOBIL || t >= KELUAR_MOBIL ? Paket : null}
      {t > 17.45 ? (
        <Benda p={{ x: 555, y: LANTAI + 8 - 325 * 1.6, s: 1.6 }} w={220} h={325} asal="0 0">
          <LenganPegang baju={RUPA.Rina.baju} p={maju01(t, 17.45, 0.3)} />
        </Benda>
      ) : null}
      {barang.map(({ b, isi }, i) => (t >= b.keluar && t < b.masuk ? <DiPanggung key={i} t={t} b={b}>{isi}</DiPanggung> : null))}
      {t > 6.4 && t < 10.7 ? (
        <div style={{ position: "absolute", left: 84, top: 810, display: "flex", flexDirection: "column", gap: 26, opacity: hilang }}>
          <Beres isi="Alamat" p={taruh(t, 6.5, 0.35)} />
          <Beres isi="Ongkir" p={taruh(t, 6.95, 0.35)} />
        </div>
      ) : null}
      {t > 9.1 && t < 10.7 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 500, display: "flex", justifyContent: "center", opacity: hilang }}>
          <Cap p={taruh(t, 9.15, 0.35)} ukuran={88} terang miring={-5}>
            Siap kirim
          </Cap>
        </div>
      ) : null}
      {t > 17.7 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 490, display: "flex", justifyContent: "center" }}>
          <Cap p={taruh(t, 17.8, 0.35)} ukuran={88} terang miring={-5}>
            Terkirim
          </Cap>
        </div>
      ) : null}
    </>
  );
};

// ─── 12. Ringkasnya ─────────────────────────────────────────────────────────────────────────────────
/** Satu tempat di peta. `ada` 0..1 = muncul redup, `p` 0..1 = menyala saat disebut. */
const Titik: React.FC<{ x: number; y: number; nama: string; menu: string; ada: number; p: number; lebar?: number; children: React.ReactNode }> = ({ x, y, nama, menu, ada, p, lebar = 260, children }) => (
  <div style={{ position: "absolute", left: x, top: y, height: 220, display: "flex", alignItems: "center", gap: 26, opacity: ada * (0.3 + 0.7 * Math.min(1, p * 1.5)), transform: `scale(${0.94 + 0.06 * p})`, transformOrigin: "80px 50%" }}>
    <div style={{ width: 168, height: 220, position: "relative", flexShrink: 0 }}>{children}</div>
    <div style={{ width: lebar }}>
      <div style={{ ...gayaJudul, fontSize: 44, lineHeight: 1.08, color: warna.kertas, marginBottom: 14 }}>{nama}</div>
      <LabelBenda ukuran={34}>{menu}</LabelBenda>
    </div>
  </div>
);

/** Panah putih yang digambar bertahap. `ujung` = arah kepala panah (derajat, 0 = kanan). */
const Panah: React.FC<{ d: string; panjang: number; p: number; ujung: { x: number; y: number; arah: number } }> = ({ d, panjang, p, ujung }) =>
  p <= 0 ? null : (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
      <path d={d} fill="none" stroke={warna.stabilo} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={panjang} strokeDashoffset={panjang * (1 - p)} />
      <path d="M-20 -17 L4 0 L-20 17" transform={`translate(${ujung.x} ${ujung.y}) rotate(${ujung.arah})`} fill="none" stroke={warna.stabilo} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </svg>
  );

export const Ringkas: Adegan = ({ t }) => {
  const muncul = (mulai: number) => taruh(t, mulai, 0.4);
  const ada = (i: number) => maju01(t, 0.45 + i * 0.08, 0.35);
  const garis = (mulai: number, lama = 0.5) => maju01(t, mulai, lama, halus);
  return (
    <>
      <Titik x={70} y={392} nama="Buku PO" ada={ada(0)} menu="PreOrder" p={muncul(1.9)}>
        <Benda p={{ x: 84 - 450, y: 110 - 310, s: 0.35 }} w={900} h={620}>
          <BukuPO produk={PRODUK} buka={0} cap={{ teks: "Closed PO", p: 1 }} baris={[]} />
        </Benda>
      </Titik>
      <Titik x={70} y={706} nama="Kresek pesanan" ada={ada(2)} menu="Keep" p={muncul(2.8)}>
        <Benda p={{ x: 2, y: -4, s: 0.55 }} w={300} h={410} asal="0 0">
          <Kresek nama="Rina">
            <Benda p={TEMPAT.kiri} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
            <Benda p={TEMPAT.kanan} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
          </Kresek>
        </Benda>
      </Titik>
      <Titik x={70} y={1020} nama="Kresek kirim" ada={ada(4)} menu="Pengiriman" p={muncul(3.8)}>
        <Benda p={{ x: 6, y: -4, s: 0.48 }} w={330} h={470} asal="0 0">
          <KresekKirim tutup={1} lakban={1} label={<LabelAlamat nama="Rina" alamat="Melati 12, Bandung" resi={1} />} />
        </Benda>
      </Titik>
      <Titik x={536} y={392} nama="Rak" ada={ada(1)} menu="Ready Stock" lebar={230} p={muncul(7.5)}>
        <Benda p={{ x: 10, y: -6, s: 0.355 }} w={420} h={640} asal="0 0">
          <Rak stok={4} lapisDusty={4} />
        </Benda>
      </Titik>
      <Titik x={536} y={706} nama="Nota" ada={ada(3)} menu="Tagihan" lebar={230} p={muncul(3.3)}>
        <Benda p={{ x: -4, y: 40, s: 0.74, r: -3 }} w={236} h={190} asal="0 0">
          <NotaKecil nama="Rina" nominal="Rp335.000" />
        </Benda>
      </Titik>
      <Titik x={536} y={1020} nama="Pelanggan" ada={ada(5)} menu="Terkirim" lebar={240} p={muncul(4.4)}>
        <Benda p={{ x: 0, y: 22, s: 0.78 }} w={220} h={250} asal="0 0">
          <Orang {...RUPA.Rina} />
        </Benda>
      </Titik>
      {/* PO: buku → kresek pesanan → kresek kirim → pelanggan */}
      <Panah d="M154 634 L154 692" panjang={58} p={garis(5.7)} ujung={{ x: 154, y: 692, arah: 90 }} />
      <Panah d="M154 946 L154 1006" panjang={60} p={garis(6.2)} ujung={{ x: 154, y: 1006, arah: 90 }} />
      <Panah d="M484 1160 L530 1160" panjang={46} p={garis(6.6)} ujung={{ x: 530, y: 1160, arah: 0 }} />
      {/* ready stock: rak → kresek pesanan */}
      <Panah d="M620 634 L620 662 L230 662 L230 692" panjang={448} p={garis(8.0, 0.8)} ujung={{ x: 230, y: 692, arah: 90 }} />
    </>
  );
};
