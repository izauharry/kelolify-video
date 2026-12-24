import { Lock } from "lucide-react";
import { gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import { Stabilo } from "../../../komponen";
import {
  Barang,
  Benda,
  BukuPO,
  Cap,
  ChatMasuk,
  Kresek,
  KresekKirim,
  LabelAlamat,
  LabelBenda,
  lintasan,
  maju01,
  mataPena,
  matApcs,
  MesinJahit,
  NotaDP,
  Orang,
  Pena,
  Rekap,
  taruh,
  type BarisBuku,
} from "../../../komponen/analogi";
import { DEWI, halus, LANTAI, letakBuku, PRODUK, RINA, RUPA, SARI, type Adegan } from "./bersama";

/** Adegan 0–4: pembuka, buku PO dibuka dan ditutup, nota DP, pesan ke supplier. */

/** Foto profil bundar pelanggan di chat. */
const Foto: React.FC<{ siapa: keyof typeof RUPA }> = ({ siapa }) => (
  <div style={{ width: 96, height: 96, borderRadius: 48, overflow: "hidden", backgroundColor: warna.navyLembut, flexShrink: 0 }}>
    <div style={{ transform: "scale(0.5) translate(-112px, -118px)", width: 220 }}>
      <Orang {...RUPA[siapa]} />
    </div>
  </div>
);

/** Pesanan lewat chat: beginilah toko sebelum punya website. */
const CHAT = [
  { nama: "Rina", pesan: "Kak, Gamis Aisyah masih PO?", jam: "09.12" },
  { nama: "Sari", pesan: "Aku mau 1 yang Mocca M ya", jam: "09.15" },
  { nama: "Dewi", pesan: "Pesananku sudah datang, Kak?", jam: "09.21" },
] as const;

// ─── Pembuka ────────────────────────────────────────────────────────────────────────────────────────
export const Pembuka: Adegan = ({ t }) => {
  const jatuh = (mulai: number) => {
    const p = taruh(t, mulai, 0.5);
    return { dy: (1 - p) * -260, o: Math.min(1, maju01(t, mulai, 0.18)) };
  };
  const a = jatuh(4.1);
  const b = jatuh(5.1);
  const c = jatuh(6.3);
  const label = (mulai: number) => maju01(t, mulai + 0.35, 0.25);
  const chatPergi = maju01(t, 3.5, 0.4, halus);
  return (
    <>
      {chatPergi < 1 ? (
        <div style={{ position: "absolute", left: 60, top: 606, opacity: 1 - chatPergi, transform: `translateY(${chatPergi * -50}px)` }}>
          {CHAT.map((c, i) => (
            <div key={c.nama} style={{ position: "absolute", left: i % 2 ? 150 : 0, top: i * 186, width: 760 }}>
              <ChatMasuk nama={c.nama} pesan={c.pesan} jam={c.jam} p={taruh(t, 0.7 + i * 0.75, 0.45)} foto={<Foto siapa={c.nama} />} />
            </div>
          ))}
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 60, top: 236, width: 900 }}>
        <div style={{ ...gayaSemiPadat, fontSize: 40, color: "rgba(255,255,255,0.78)" }}>Tutorial admin, episode 3</div>
        <div style={{ ...gayaJudul, fontSize: 116, color: warna.kertas, marginTop: 26 }}>
          Fundamental <Stabilo gelap mulai={18} durasi={14}>alur order</Stabilo>
        </div>
      </div>
      <Benda p={{ ...letakBuku(200, LANTAI, 0.56), y: letakBuku(200, LANTAI, 0.56).y + a.dy, o: a.o }} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={0} baris={[]} />
      </Benda>
      <Benda p={{ x: 382, y: LANTAI - 410 * 0.86 + b.dy, s: 0.86, o: b.o }} w={300} h={410} asal="0 0">
        <Kresek nama="Rina">
          <Benda p={{ x: 34, y: 146, r: -6 }} w={150} h={180}><Barang warnaKain="olive" nama="Rina" /></Benda>
          <Benda p={{ x: 116, y: 158, r: 7 }} w={150} h={180}><Barang warnaKain="olive" nama="Rina" /></Benda>
        </Kresek>
      </Benda>
      <Benda p={{ x: 700, y: LANTAI - 470 * 0.76 + c.dy, s: 0.76, o: c.o }} w={330} h={470} asal="0 0">
        <KresekKirim tutup={1} lakban={1} label={<LabelAlamat nama="Rina" alamat="Melati 12, Bandung" resi={1} />} />
      </Benda>
      {(
        [
          ["Buku PO", 200, 4.1],
          ["Kresek pesanan", 511, 5.1],
          ["Kresek kirim", 825, 6.3],
        ] as const
      ).map(([isi, cx, mulai]) => (
        <div key={isi} style={{ position: "absolute", left: cx - 200, width: 400, top: 736, display: "flex", justifyContent: "center", opacity: label(mulai), transform: `translateY(${(1 - label(mulai)) * 14}px)` }}>
          <LabelBenda ukuran={36}>{isi}</LabelBenda>
        </div>
      ))}
    </>
  );
};

// ─── 1. Open PO ─────────────────────────────────────────────────────────────────────────────────────
const BUKU = { x: 60, y: 546 } as const;
const penaDiBuku = (p: { x: number; y: number }) => ({ x: BUKU.x + p.x, y: BUKU.y + p.y });

export const OpenPO: Adegan = ({ t }) => {
  const buka = maju01(t, 0.5, 1.0, (n) => n * n * (3 - 2 * n));
  const pRina = maju01(t, 2.0, 2.0, (n) => n);
  const pSari = maju01(t, 10.4, 2.0, (n) => n);
  const coret = maju01(t, 5.7, 0.3);
  const ganti = maju01(t, 6.3, 0.35);
  const baris: BarisBuku[] = [
    { ...RINA, tulis: pRina, ralat: { lama: "1", coret, ganti } },
    { ...SARI, tulis: pSari },
  ];
  const pojok = { x: 1130, y: 1010 };
  // Pena Rina: menulis, menyingkir, lalu kembali untuk mengubah jumlah.
  const n0 = penaDiBuku(mataPena(RINA, 0, 0));
  const nKini = penaDiBuku(mataPena(RINA, 0, pRina));
  const jumlah = penaDiBuku(matApcs(0));
  const rina =
    t < 2.0
      ? lintasan(t, [[1.4, pojok], [2.0, n0]])
      : t < 4.0
        ? nKini
        : lintasan(t, [
            [4.0, penaDiBuku(mataPena(RINA, 0, 1))],
            [4.7, { x: 800, y: 1010 }],
            [5.1, { x: 800, y: 1010 }],
            [5.65, { x: jumlah.x - 14, y: jumlah.y + 8 }],
            [6.0, { x: jumlah.x + 20, y: jumlah.y - 4 }],
            [6.25, { x: jumlah.x + 30, y: jumlah.y - 4 }],
            [6.7, { x: jumlah.x + 52, y: jumlah.y + 8 }],
            [7.5, pojok],
          ]);
  const s0 = penaDiBuku(mataPena(SARI, 1, 0));
  const anda = t < 10.4 ? lintasan(t, [[9.7, pojok], [10.4, s0]]) : t < 12.4 ? penaDiBuku(mataPena(SARI, 1, pSari)) : lintasan(t, [[12.4, penaDiBuku(mataPena(SARI, 1, 1))], [13.2, { x: 800, y: 1040 }]]);
  return (
    <>
      <Benda p={BUKU} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={buka} baris={baris} />
      </Benda>
      {t > 1.4 && t < 7.5 ? (
        <Benda p={rina} w={0} h={0}>
          <Pena nama="Rina" />
        </Benda>
      ) : null}
      {t > 9.7 ? (
        <Benda p={anda} w={0} h={0}>
          <Pena nama="Anda" anda />
        </Benda>
      ) : null}
      <div style={{ position: "absolute", left: 40, top: 508 }}>
        <ChatMasuk nama="Sari" pesan="Kak, tolong catatkan Gamis Aisyah Mocca M, 1 pcs ya" jam="10.24" p={taruh(t, 8.1, 0.45)} foto={<Foto siapa="Sari" />} />
      </div>
    </>
  );
};

// ─── 2. Closed PO ───────────────────────────────────────────────────────────────────────────────────
export const ClosedPO: Adegan = ({ t }) => {
  const buka = 1 - maju01(t, 0.6, 0.9, halus) + maju01(t, 7.3, 0.8, halus) - maju01(t, 10.3, 0.8, halus);
  const cap = taruh(t, 1.7, 0.35);
  const coret = maju01(t, 8.8, 0.3);
  const ganti = maju01(t, 9.3, 0.35);
  // Pena Rina mental saat menyentuh sampul yang sudah ditutup.
  const rina = lintasan(t, [
    [3.7, { x: 1130, y: 700 }],
    [4.6, { x: 640, y: 852 }],
    [4.85, { x: 742, y: 790, r: 9 }],
    [5.15, { x: 716, y: 812, r: 3 }],
    [5.9, { x: 716, y: 812, r: 3 }],
    [6.7, { x: 1130, y: 700 }],
  ]);
  const goyang = t > 4.6 && t < 5.1 ? Math.sin((t - 4.6) * 50) * 1.1 * (5.1 - t) * 2 : 0;
  const gembok = taruh(t, 4.65, 0.35) * (1 - maju01(t, 6.9, 0.25));
  const j = penaDiBuku(matApcs(2));
  const anda = lintasan(t, [
    [7.7, { x: 1130, y: 1010 }],
    [8.7, { x: j.x - 14, y: j.y + 8 }],
    [9.05, { x: j.x + 20, y: j.y - 4 }],
    [9.3, { x: j.x + 30, y: j.y - 4 }],
    [9.7, { x: j.x + 52, y: j.y + 8 }],
    [10.4, { x: 1130, y: 1010 }],
  ]);
  return (
    <>
      <Benda p={{ ...BUKU, r: goyang }} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={buka} cap={{ teks: "Closed PO", p: cap }} baris={[RINA, SARI, { ...DEWI, ralat: { lama: "3", coret, ganti } }]} />
      </Benda>
      {gembok > 0 ? (
        <Benda p={{ x: 450, y: 1034, s: gembok }} w={120} h={120}>
          <div style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 34px -10px rgba(8,6,40,0.7)" }}>
            <Lock size={68} strokeWidth={2.4} color={warna.navy} />
          </div>
        </Benda>
      ) : null}
      {t > 3.7 && t < 6.7 ? (
        <Benda p={rina} w={0} h={0}>
          <Pena nama="Rina" />
        </Benda>
      ) : null}
      {t > 7.7 && t < 10.4 ? (
        <Benda p={anda} w={0} h={0}>
          <Pena nama="Anda" anda />
        </Benda>
      ) : null}
    </>
  );
};

// ─── 3. Nota DP ─────────────────────────────────────────────────────────────────────────────────────
const PEMESAN = [
  { nama: "Rina", varian: "Olive M, 2 pcs", dp: "Rp100.000" },
  { nama: "Sari", varian: "Mocca M, 1 pcs", dp: "Rp50.000" },
  { nama: "Dewi", varian: "Mocca M, 2 pcs", dp: "Rp100.000" },
] as const;

export const TagihanDP: Adegan = ({ t }) => {
  const turun = maju01(t, 2.7, 0.7, halus);
  return (
    <>
      {/* dipotong di tepi meja: orang dan buku muncul/turun dari balik meja */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
      {PEMESAN.map((o, i) => {
        const naik = taruh(t, 3.0 + i * 0.16, 0.5);
        return (
          <Benda key={o.nama} p={{ x: 90 + i * 310, y: LANTAI - 246 + (1 - naik) * 300, o: Math.min(1, naik * 3) }} w={220} h={250}>
            <Orang {...RUPA[o.nama]} />
          </Benda>
        );
      })}
      <Benda p={{ ...letakBuku(510, LANTAI, 0.86), y: letakBuku(510, LANTAI, 0.86).y + turun * 620 }} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={0} cap={{ teks: "Closed PO", p: 1 }} baris={[]} />
      </Benda>
      </div>
      {PEMESAN.map((o, i) => {
        const p = lintasan(t, [
          [0.9 + i * 0.35, { x: 375, y: 760, s: 0.5, o: 0 }],
          [1.0 + i * 0.35, { x: 375, y: 740, s: 0.55, o: 1 }],
          [1.7 + i * 0.35, { x: 65 + i * 310, y: 552, r: [-3, 1.5, 3][i] }, 60],
        ]);
        return (
          <Benda key={o.nama} p={p} w={270} h={330}>
            <NotaDP nama={o.nama} varian={o.varian} nominal={o.dp} lunas={taruh(t, 5.4 + i * 0.4, 0.35)} />
          </Benda>
        );
      })}
    </>
  );
};

// ─── 4. Pesan ke supplier ───────────────────────────────────────────────────────────────────────────
export const PesanSupplier: Adegan = ({ t }) => {
  const jalan = Math.max(0, t - 5.1);
  const surat = lintasan(t, [
    [0.6, { x: 60, y: 760, s: 0.4, o: 0 }],
    [0.75, { x: 60, y: 740, s: 0.45, o: 1 }],
    [1.5, { x: 74, y: 486, r: -2 }, 40],
    [3.9, { x: 74, y: 486, r: -2 }],
    [4.8, { x: 560, y: 610, r: 4, s: 0.42 }, 70],
  ]);
  return (
    <>
      <Benda p={letakBuku(196, LANTAI, 0.5)} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={0} cap={{ teks: "Closed PO", p: 1 }} baris={[]} />
      </Benda>
      <Benda p={{ x: 492, y: LANTAI - 374 }} w={460} h={380}>
        <MesinJahit putar={jalan * 260} jarum={jalan > 0 ? (1 - Math.cos(jalan * 18)) / 2 : 0} geserKain={jalan * 70} />
      </Benda>
      <div style={{ position: "absolute", left: 492, width: 460, top: 1194, display: "flex", justifyContent: "center" }}>
        <LabelBenda ukuran={40}>Supplier</LabelBenda>
      </div>
      <Benda p={surat} w={380} h={400}>
        <Rekap produk={PRODUK} baris={[{ varian: "Olive M", pcs: 2 }, { varian: "Mocca M", pcs: 3 }]} />
      </Benda>
      <div style={{ position: "absolute", left: 90, width: 840, top: 540, display: "flex", justifyContent: "center" }}>
        <Cap p={taruh(t, 5.2, 0.35)} ukuran={84} terang miring={-5}>
          Dalam produksi
        </Cap>
      </div>
    </>
  );
};
