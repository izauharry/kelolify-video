import { Fragment } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../../brand";
import { IkonKelolify, Kertas } from "../../../komponen";
import { Benda, Cap, ChatMasuk, kain, LabelBenda, lintasan, maju01, Orang, Sari, Silang, taruh, type RautSari, type WarnaKain } from "../../../komponen/analogi";
import { Centang, KartuAngka, Koin, Plakat } from "../../reels/benda";
import { rp } from "../../reels/bersama";
import { denyut, halus, type Adegan } from "./bersama";

/**
 * Adegan animasi F01 (program affiliate). Tokohnya sama dengan rekaman layarnya: Maya (affiliator), Ratih (Gamis Ratih),
 * Bu Sari (Sari Hijab). Detiknya dari scripts/rekam/F01-waktu-kata.json, 0 = kalimat pertama adegannya.
 * `AffAjak` dan `AffAlamat` dipakai lagi di versi promosi pendek (src/video/AjakTemanDapatFee.tsx).
 */
const MEJA = 1168;
const TENGAH = 510;
const ORANG = { Maya: { kerudung: "krem" }, Ratih: { kerudung: "maroon", atasan: "dusty" }, "Bu Sari": { kerudung: "sage", atasan: "mocca" } } as const satisfies Record<string, { kerudung: WarnaKain; atasan?: WarnaKain }>;

/** Tokoh setengah badan di belakang meja; `cx` = tengahnya. */
const Tokoh: React.FC<{ siapa: keyof typeof ORANG; t: number; cx: number; s?: number; raut?: RautSari; lirik?: number; lirikY?: number; p?: number }> = ({ siapa, t, cx, s = 1.15, raut = "senang", lirik = 0, lirikY = 0, p = 1 }) =>
  p <= 0 ? null : (
    <Benda p={{ x: cx - 130 * s, y: MEJA - 330 * s + (1 - p) * 420 + Math.sin(t * 1.7 + cx) * 3, s }} w={260} h={340} asal="0 0">
      <Sari raut={raut} lirik={lirik} lirikY={lirikY} {...ORANG[siapa]} kedip={Math.max(0, 1 - Math.abs(((t + cx / 300) % 2.8) - 1.9) / 0.08)} />
    </Benda>
  );

/** Meja di depan tokoh: menutup ujung badannya. */
const MejaDepan: React.FC = () => <div style={{ position: "absolute", left: 0, right: 0, top: MEJA, height: 1000, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />;

/** Satu babak: naik masuk pada `dari`, terangkat pergi pada `sampai`. */
const Babak: React.FC<{ t: number; dari: number; sampai: number; meja?: boolean; children: React.ReactNode }> = ({ t, dari, sampai, children }) => {
  if (t < dari - 0.05 || t > sampai + 0.3) return null;
  const pergi = maju01(t, sampai - 0.05, 0.3, halus);
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - pergi, transform: `translateX(${-220 * pergi}px)` }}>{children}</div>;
};

/** Taruhan di titik tengah (cx, cy), muncul membesar pada `pada`. */
const Muncul: React.FC<{ t: number; pada: number; cx: number; cy: number; z?: number; besar?: number; children: React.ReactNode }> = ({ t, pada, cx, cy, z, besar = 1, children }) => {
  const p = taruh(t, pada, 0.4);
  return p <= 0 ? null : (
    <div style={{ position: "absolute", left: cx, top: cy, zIndex: z, opacity: Math.min(1, p * 2), transform: `translate(-50%, -50%) scale(${(0.72 + 0.28 * p) * besar})` }}>{children}</div>
  );
};

/** Bangunan toko kecil 170 × 170; `tenda` = warna tokonya. */
const Toko: React.FC<{ w?: number; tenda?: WarnaKain | "kelolify" }> = ({ w = 170, tenda = "kelolify" }) => {
  const isi = tenda === "kelolify" ? { utama: warna.navyTerang, gelap: warna.navy } : kain[tenda];
  return (
    <svg width={w} height={w} viewBox="0 0 170 170" aria-hidden style={{ display: "block" }}>
      <rect x="18" y="60" width="134" height="102" fill={warna.mailer} />
      <rect x="32" y="92" width="56" height="44" fill={warna.navyLembut} stroke={isi.gelap} strokeWidth="5" />
      <rect x="102" y="92" width="34" height="70" fill={isi.gelap} />
      <circle cx="128" cy="128" r="4" fill={warna.kertas} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${10 + i * 30} 26 L${40 + i * 30} 26 L${40 + i * 30} 70 A15 15 0 0 1 ${10 + i * 30} 70 Z`} fill={i % 2 ? warna.kertas : isi.utama} />
      ))}
      <rect x="6" y="16" width="158" height="12" rx="4" fill={isi.gelap} />
      <rect x="8" y="160" width="154" height="8" rx="3" fill={warna.mailerTua} />
    </svg>
  );
};

/** Koin yang melompat dari satu titik ke titik lain pada [`dari`, `dari` + `lama`]. */
const KoinPindah: React.FC<{ t: number; dari: number; lama?: number; a: [number, number]; b: [number, number]; busur?: number; s?: number }> = ({ t, dari, lama = 0.6, a, b, busur = 160, s = 86 }) => {
  if (t < dari || t > dari + lama) return null;
  const p = lintasan(t, [[dari, { x: a[0], y: a[1] }], [dari + lama, { x: b[0], y: b[1], r: 200 }, busur]]);
  return (
    <div style={{ position: "absolute", left: p.x - s / 2, top: p.y - s / 2, zIndex: 8 }}>
      <Koin s={s} />
    </div>
  );
};

/** Kartu putih dengan judul dan keterangan. */
const Kartu: React.FC<{ judul: string; isi?: string; w: number; ukuran?: number; gambar?: React.ReactNode }> = ({ judul, isi, w, ukuran = 58, gambar }) => (
  <Kertas style={{ width: w, boxSizing: "border-box", padding: "26px 34px 30px", display: "flex", alignItems: "center", gap: 28 }}>
    {gambar}
    <div>
      <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.1, color: warna.navy }}>{judul}</div>
      {isi ? <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, lineHeight: 1.25, marginTop: 10 }}>{isi}</div> : null}
    </div>
  </Kertas>
);

// ───────────────────────── k1–10: ajakan, fee, dan tugas affiliator ─────────────────────────

const CHAT_RATIH = [
  { nama: "Dina", pesan: "Kak, gamis M masih ada?", jam: "20.14", mulai: 4.75 },
  { nama: "Bu Endah", pesan: "Pesananku kemarin berapa ya?", jam: "20.16", mulai: 5.85 },
  { nama: "Tari", pesan: "Tambah 2 lagi, warna mocca", jam: "20.21", mulai: 6.75 },
] as const;
const SAMPUL: Record<string, { warnaKain: WarnaKain; baju: WarnaKain }> = { Dina: { warnaKain: "olive", baju: "krem" }, "Bu Endah": { warnaKain: "navy", baju: "mocca" }, Tari: { warnaKain: "dusty", baju: "sage" } };
const FotoChat: React.FC<{ siapa: string }> = ({ siapa }) => (
  <div style={{ width: 96, height: 96, borderRadius: 48, overflow: "hidden", backgroundColor: warna.navyLembut, flexShrink: 0 }}>
    <div style={{ transform: "scale(0.5) translate(-112px, -118px)", width: 220 }}><Orang {...SAMPUL[siapa]} /></div>
  </div>
);

const LIMA: { nama: string; tenda: WarnaKain }[] = [{ nama: "Toko 1", tenda: "maroon" }, { nama: "Toko 2", tenda: "sage" }, { nama: "Toko 3", tenda: "mocca" }, { nama: "Toko 4", tenda: "navy" }, { nama: "Toko 5", tenda: "olive" }];

/** Bulan-bulan sesudah fee awal: tiap pembayaran langganan memberi 2%. */
const BULAN = [2, 3, 4, 5, 6, 7, 8] as const;
const FeeBulanan: React.FC<{ t: number }> = ({ t }) => {
  const jalan = maju01(t, 21.5, 3.4, (n) => n) * 640; // k6: bulannya terus berjalan
  return (
    <Babak t={t} dari={16.5} sampai={25.0}>
      <Muncul t={t} pada={18.2} cx={TENGAH} cy={545} besar={1 + 0.05 * denyut(t, 22.3, 0.5)}>
        <KartuAngka judul={t < 21.5 ? "Fee tiap bulan" : "Selama tokonya berlangganan"} angka="2%" w={760} h={300} ukuran={180} ukuranJudul={46} />
      </Muncul>
      {BULAN.map((b, i) => {
        const x = 206 + i * 304 - jalan;
        const muncul = i < 3 ? 16.75 + i * 0.35 : 20;
        const bayar = i < 3 ? 19.25 + i * 0.6 : 21.9 + (i - 3) * 0.72;
        return x < -200 || x > 1300 ? null : (
          <Fragment key={b}>
            <Muncul t={t} pada={muncul} cx={x} cy={930}>
              <Kertas style={{ width: 284, height: 330, textAlign: "center", overflow: "hidden" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: warna.kertas, backgroundColor: warna.navy, padding: "12px 0 14px" }}>Bulan ke-{b}</div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}><Toko w={126} tenda="maroon" /></div>
                <div style={{ height: 88, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ ...gayaJudul, fontSize: 56, color: warna.navy, opacity: maju01(t, bayar, 0.15), transform: `scale(${1.5 - 0.5 * taruh(t, bayar, 0.3)})` }}>+2%</span>
                </div>
              </Kertas>
            </Muncul>
            <KoinPindah t={t} dari={bayar} a={[x, 900]} b={[TENGAH, 560]} busur={60} s={72} lama={0.5} />
          </Fragment>
        );
      })}
    </Babak>
  );
};

export const AffAjak: Adegan = ({ t }) => {
  const total = 1_000_000 * maju01(t, 28.45, 0.75, halus);
  return (
    <>
      {/* k1: punya teman yang jualan? */}
      <Babak t={t} dari={-1} sampai={4.2}>
        <Tokoh siapa="Maya" t={t} cx={TENGAH} s={1.3} lirik={t < 1.4 ? 0 : t < 3 ? -1 : 1} />
        <Tokoh siapa="Ratih" t={t} cx={200} s={1.05} p={taruh(t, 1.15, 0.45)} lirik={0.6} />
        <Tokoh siapa="Bu Sari" t={t} cx={820} s={1.05} p={taruh(t, 2.9, 0.45)} lirik={-0.6} />
        <Muncul t={t} pada={1.62} cx={230} cy={640}><LabelBenda ukuran={44}>Online shop</LabelBenda></Muncul>
        <Muncul t={t} pada={3.34} cx={790} cy={640}><LabelBenda ukuran={44}>Brand sendiri</LabelBenda></Muncul>
        <Muncul t={t} pada={1.7} cx={230} cy={510}><Toko w={170} tenda="maroon" /></Muncul>
        <Muncul t={t} pada={3.42} cx={790} cy={510}><Toko w={170} tenda="sage" /></Muncul>
        <MejaDepan />
      </Babak>

      {/* k2: pesanannya masih dari chat */}
      <Babak t={t} dari={4.4} sampai={7.95}>
        <Tokoh siapa="Ratih" t={t} cx={TENGAH} s={0.9} raut="lelah" lirik={Math.sin(t * 3)} lirikY={-1} p={taruh(t, 4.4, 0.4)} />
        {CHAT_RATIH.map((c, i) => (
          <div key={c.nama} style={{ position: "absolute", left: [60, 230, 110][i], top: 388 + i * 152, width: 760 }}>
            <ChatMasuk nama={c.nama} pesan={c.pesan} jam={c.jam} p={taruh(t, c.mulai, 0.4)} foto={<FotoChat siapa={c.nama} />} />
          </div>
        ))}
        <MejaDepan />
      </Babak>

      {/* k3: kenalkan Kelolify, tokonya berlangganan, Anda dapat fee */}
      <Babak t={t} dari={8.1} sampai={12.6}>
        <Tokoh siapa="Maya" t={t} cx={235} p={taruh(t, 8.1, 0.4)} lirik={0.9} />
        <Tokoh siapa="Ratih" t={t} cx={785} p={taruh(t, 8.2, 0.4)} lirik={-0.9} raut={t < 9.6 ? "biasa" : "senang"} />
        <MejaDepan />
        <div style={{ position: "absolute", inset: 0, opacity: 1 - maju01(t, 10.0, 0.25) }}>
          {(() => {
            const p = lintasan(t, [[8.72, { x: 235, y: 700, s: 0.4, o: 0 }], [8.95, { x: 260, y: 640, s: 1, o: 1 }], [9.6, { x: 785, y: 640 }, 90]]);
            return <div style={{ position: "absolute", left: p.x, top: p.y, opacity: p.o, transform: `translate(-50%, -50%) scale(${p.s})`, borderRadius: 34, border: `5px solid ${warna.kertas}` }}><IkonKelolify ukuran={150} /></div>;
          })()}
        </div>
        <Muncul t={t} pada={10.05} cx={785} cy={560}><Toko w={230} tenda="maroon" /></Muncul>
        <div style={{ position: "absolute", left: 560, width: 450, top: 710, display: "flex", justifyContent: "center", zIndex: 6 }}><span style={{ backgroundColor: warna.kertas, borderRadius: 8, opacity: maju01(t, 10.6, 0.1), padding: 12 }}><Cap p={maju01(t, 10.6, 0.22)} ukuran={42} miring={-4}>Berlangganan</Cap></span></div>
        <KoinPindah t={t} dari={11.45} a={[785, 560]} b={[235, 620]} busur={90} s={96} />
        <Muncul t={t} pada={12.0} cx={235} cy={620}><LabelBenda ukuran={56}>Anda dapat fee</LabelBenda></Muncul>
      </Babak>

      {/* k4: fee awal */}
      <Babak t={t} dari={12.7} sampai={16.45}>
        <Muncul t={t} pada={12.95} cx={TENGAH} cy={570} besar={1 + 0.05 * denyut(t, 14.0, 0.5)}>
          <KartuAngka judul="Fee awal" angka={rp(200_000 * maju01(t, 13.7, 0.6, halus))} w={840} h={330} ukuran={140} ukuranJudul={54} />
        </Muncul>
        {LIMA.slice(0, 3).map((k, i) => (
          <Fragment key={k.nama}>
            <Muncul t={t} pada={14.95 + i * 0.22} cx={210 + i * 300} cy={905}><Toko w={200} tenda={k.tenda} /></Muncul>
            <Muncul t={t} pada={15.25 + i * 0.22} cx={210 + i * 300} cy={1070}><LabelBenda ukuran={42}>+Rp200.000</LabelBenda></Muncul>
          </Fragment>
        ))}
      </Babak>

      <FeeBulanan t={t} />

      {/* k7: lima toko = Rp1.000.000 */}
      <Babak t={t} dari={25.0} sampai={29.85}>
        {LIMA.map((k, i) => (
          <Fragment key={k.nama}>
            <Muncul t={t} pada={25.85 + i * 0.2} cx={140 + i * 185} cy={500}><Toko w={160} tenda={k.tenda} /></Muncul>
            <Muncul t={t} pada={27.0 + i * 0.13} cx={140 + i * 185} cy={640}><LabelBenda ukuran={27}>Rp200.000</LabelBenda></Muncul>
            <KoinPindah t={t} dari={28.0 + i * 0.1} lama={0.5} a={[140 + i * 185, 650]} b={[TENGAH, 900]} busur={40} s={72} />
          </Fragment>
        ))}
        <Muncul t={t} pada={27.7} cx={TENGAH} cy={930} besar={1 + 0.06 * denyut(t, 29.1, 0.45)}>
          <KartuAngka judul="Fee awal dari 5 toko" angka={rp(total)} w={880} h={330} ukuran={124} ukuranJudul={50} sorot={t > 29.15} />
        </Muncul>
      </Babak>

      {/* k8: gratis, tidak harus punya toko */}
      <Babak t={t} dari={29.9} sampai={33.65}>
        <Muncul t={t} pada={30.05} cx={TENGAH} cy={600}><Kartu judul="Daftar affiliate" isi="Untuk siapa saja" w={860} ukuran={76} /></Muncul>
        <div style={{ position: "absolute", left: 600, top: 700, zIndex: 5 }}><span style={{ display: "inline-block", backgroundColor: warna.kertas, borderRadius: 8, opacity: maju01(t, 30.62, 0.1), padding: 14 }}><Cap p={maju01(t, 30.62, 0.22)} ukuran={86} miring={-6}>Gratis</Cap></span></div>
        <Muncul t={t} pada={31.85} cx={250} cy={980}><Toko w={250} /></Muncul>
        <div style={{ position: "absolute", left: 135, top: 865 }}><Silang p={maju01(t, 32.25, 0.4)} sisi={230} /></div>
        <Muncul t={t} pada={32.35} cx={670} cy={980}><div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.12, color: warna.kertas, whiteSpace: "nowrap" }}>Tidak harus<br />punya toko</div></Muncul>
      </Babak>

      {/* k9: pembagian tugas */}
      <Babak t={t} dari={33.7} sampai={38.65}>
        <Tokoh siapa="Maya" t={t} cx={250} s={1.05} p={taruh(t, 33.8, 0.4)} />
        <MejaDepan />
        <Muncul t={t} pada={34.2} cx={250} cy={560}>
          <Kertas style={{ width: 380, padding: "24px 20px 28px", boxSizing: "border-box", textAlign: "center" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: tintaPudar(0.75) }}>Tugas Anda</div>
            <div style={{ ...gayaJudul, fontSize: 54, color: warna.navy, marginTop: 10, opacity: maju01(t, 34.5, 0.2) }}>Kenalkan</div>
          </Kertas>
        </Muncul>
        <Muncul t={t} pada={35.55} cx={725} cy={760}>
          <Kertas style={{ position: "relative", width: 480, height: 640, boxSizing: "border-box", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "24px 28px", backgroundColor: warna.navy }}><IkonKelolify ukuran={84} /><span style={{ ...gayaJudul, fontSize: 46, color: warna.kertas, whiteSpace: "nowrap" }}>Tim Kelolify</span></div>
            {([["Menjelaskan", 36.55], ["Menyiapkan tokonya", 37.42]] as const).map(([isi, d]) => (
              <div key={isi} style={{ display: "flex", alignItems: "center", gap: 20, padding: "34px 24px 0", opacity: maju01(t, d, 0.2), transform: `translateX(${40 * (1 - maju01(t, d, 0.3))}px)` }}><Centang s={54} /><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, whiteSpace: "nowrap" }}>{isi}</span></div>
            ))}
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 28, display: "flex", justifyContent: "center", transform: `translateY(${240 * (1 - taruh(t, 37.95, 0.45))}px)` }}><Toko w={220} tenda="maroon" /></div>
          </Kertas>
        </Muncul>
      </Babak>

      {/* k10: tiga isian saja */}
      <Babak t={t} dari={38.7} sampai={99}>
        <Tokoh siapa="Maya" t={t} cx={TENGAH} s={1.1} p={taruh(t, 38.8, 0.4)} lirikY={-1} />
        <MejaDepan />
        <Muncul t={t} pada={38.95} cx={TENGAH} cy={600}>
          <Kertas style={{ width: 760, padding: "30px 40px 34px", boxSizing: "border-box" }}>
            <div style={{ ...gayaJudul, fontSize: 60, color: warna.navy }}>Isi tiga data</div>
            {(["Nama", "Nomor WhatsApp", "Password"] as const).map((isi, i) => (
              <div key={isi} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, opacity: maju01(t, 39.35 + i * 0.35, 0.2) }}><Centang s={50} /><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>{isi}</span></div>
            ))}
          </Kertas>
        </Muncul>
      </Babak>
    </>
  );
};

// ───────────────────────── k19–22: siapa yang diajak ─────────────────────────

const Gelembung: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ ...gayaSemiPadat, fontWeight: 600, fontSize: 40, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.kertas, borderRadius: "26px 26px 26px 6px", padding: "16px 26px 20px", boxShadow: "0 18px 34px -14px rgba(8,6,40,0.75)" }}>{children}</div>;
const KENALAN: { kain: WarnaKain; baju: WarnaKain }[] = [{ kain: "maroon", baju: "dusty" }, { kain: "olive", baju: "krem" }, { kain: "sage", baju: "mocca" }, { kain: "navy", baju: "sage" }];
const Wajah: React.FC<{ i: number; nyala: number }> = ({ i, nyala }) => (
  <div style={{ width: 200, height: 230, borderRadius: 24, overflow: "hidden", backgroundColor: nyala > 0.5 ? warna.navyTerang : "rgba(255,255,255,0.09)" }}><div style={{ opacity: 0.45 + 0.55 * nyala, transform: "translate(-10px, 14px)" }}><Orang warnaKain={KENALAN[i].kain} baju={KENALAN[i].baju} /></div></div>
);

export const AffPilih: Adegan = ({ t }) => (
  <>
    <Babak t={t} dari={-1} sampai={3.8}>
      <Tokoh siapa="Maya" t={t} cx={TENGAH} s={1.1} lirik={Math.sin(t * 2)} lirikY={-1} raut={t < 2 ? "biasa" : "senang"} />
      <MejaDepan />
      {KENALAN.map((_, i) => {
        const giliran = denyut(t, 2.1 + i * 0.35, 0.5);
        return <Muncul key={i} t={t} pada={0.1 + i * 0.12} cx={166 + i * 230} cy={530} besar={1 + 0.07 * giliran}><Wajah i={i} nyala={giliran > 0.2 ? 1 : 0} /></Muncul>;
      })}
      <Muncul t={t} pada={1.4} cx={TENGAH} cy={715}><LabelBenda ukuran={52}>Siapa yang mau diajak?</LabelBenda></Muncul>
    </Babak>

    <Babak t={t} dari={3.9} sampai={8.2}>
      <Muncul t={t} pada={4.85} cx={TENGAH} cy={490}><Kartu judul="1. Pemilik online shop" w={880} ukuran={62} /></Muncul>
      <Tokoh siapa="Ratih" t={t} cx={TENGAH} s={1.25} raut={t < 6.4 ? "biasa" : "lelah"} lirik={t < 6.4 ? 0 : Math.sin(t * 4)} p={taruh(t, 4.0, 0.4)} />
      <MejaDepan />
      <Muncul t={t} pada={6.55} cx={225} cy={720}><Gelembung>Gamis M ada?</Gelembung></Muncul>
      <Muncul t={t} pada={7.0} cx={800} cy={680}><Gelembung>Mau 2, Kak</Gelembung></Muncul>
      <Muncul t={t} pada={7.4} cx={810} cy={850}><Gelembung>Totalnya?</Gelembung></Muncul>
    </Babak>

    <Babak t={t} dari={8.3} sampai={12.6}>
      <Muncul t={t} pada={9.2} cx={TENGAH} cy={490}><Kartu judul="2. Pemilik brand" w={880} ukuran={62} /></Muncul>
      <Tokoh siapa="Bu Sari" t={t} cx={TENGAH} s={1.25} p={taruh(t, 8.4, 0.4)} />
      <MejaDepan />
      {([[175, "Reseller", 11.0, 1], [845, "Agen", 11.7, 3]] as const).map(([cx, nama, d, i]) => (
        <Fragment key={nama}>
          <Muncul t={t} pada={d - 0.25} cx={cx} cy={800} ><Wajah i={i} nyala={1} /></Muncul>
          <Muncul t={t} pada={d} cx={cx} cy={945}><LabelBenda ukuran={44}>{nama}</LabelBenda></Muncul>
        </Fragment>
      ))}
    </Babak>

    <Babak t={t} dari={12.7} sampai={99}>
      {KENALAN.map((_, i) => {
        const pilih = i === 0 ? maju01(t, 13.4, 0.35, halus) : 0;
        const redup = i === 0 ? 0 : maju01(t, 13.4, 0.3);
        return (
          <div key={i} style={{ position: "absolute", inset: 0, opacity: 1 - 0.6 * redup, zIndex: i === 0 ? 3 : 1 }}>
            <Muncul t={t} pada={12.75 + i * 0.08} cx={166 + i * 230 + (TENGAH - 166) * pilih} cy={560 + 230 * pilih} besar={1 + 0.7 * pilih}><Wajah i={i} nyala={i === 0 ? 1 : 0} /></Muncul>
          </div>
        );
      })}
      <Muncul t={t} pada={13.9} cx={TENGAH} cy={1070} z={5}><LabelBenda ukuran={56}>Mulai dari satu orang</LabelBenda></Muncul>
    </Babak>
  </>
);

// ───────────────────────── k86–90: aturan ─────────────────────────

const ATURAN = [
  { judul: "Toko sendiri", isi: "Tidak dihitung", pada: 3.8, cap: 5.1, batal: true },
  { judul: "Sudah pernah hubungi Kelolify", isi: "Tidak dihitung", pada: 6.5, cap: 9.0, batal: true },
  { judul: "Dua orang, toko yang sama", isi: "Yang tercatat duluan dapat", pada: 10.3, cap: 12.8, batal: false },
  { judul: "Besar fee bisa berubah", isi: "Cek di halaman affiliate", pada: 14.5, cap: 16.6, batal: false },
] as const;

export const AffAturan: Adegan = ({ t }) => {
  const naik = taruh(t, 0.0, 0.45);
  return (
    <div style={{ position: "absolute", left: 60, top: 392 + (1 - naik) * 60, width: 900, opacity: Math.min(1, naik * 2) }}>
      <Kertas style={{ width: 900, height: 790, boxSizing: "border-box", padding: "28px 36px" }}>
        <div style={{ ...gayaJudul, fontSize: 58, color: warna.navy, paddingBottom: 18, borderBottom: `4px solid ${warna.navy}` }}>Supaya fee tidak terlewat</div>
        {ATURAN.map((a, i) => {
          const p = maju01(t, a.pada, 0.35);
          const c = taruh(t, a.cap, 0.3);
          const kini = t >= a.pada && (i === ATURAN.length - 1 || t < ATURAN[i + 1].pada);
          return (
            <div key={a.judul} style={{ display: "flex", alignItems: "center", gap: 26, height: 158, borderBottom: i < 3 ? `2px solid ${warna.mailerTua}` : undefined, opacity: kini || p === 0 ? 1 : 0.6 }}>
              <div style={{ opacity: 0.45 * maju01(t, 0.35 + i * 0.35, 0.3) + 0.55 * p, transform: `scale(${taruh(t, 0.35 + i * 0.35, 0.35)})`, width: 84, height: 84, borderRadius: 42, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 48, color: warna.kertas, backgroundColor: warna.navy }}>{i + 1}</div>
              <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * 70}px)` }}>
                <div style={{ ...gayaJudul, fontSize: 43, lineHeight: 1.1, whiteSpace: "nowrap" }}>{a.judul}</div>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, marginTop: 8, color: a.batal ? "#A33A2C" : warna.navy, opacity: maju01(t, a.cap, 0.15), transform: `translateX(${(1 - Math.min(1, c)) * 30}px)` }}>{a.isi}</div>
              </div>
            </div>
          );
        })}
      </Kertas>
    </div>
  );
};

// ───────────────────────── k91–93: mulai dari satu teman ─────────────────────────

/** Alamat halaman affiliate besar; `pada` = detik kata alamatnya disebut. */
export const AffAlamat: React.FC<{ t: number; pada: number; tanpaJudul?: boolean }> = ({ t, pada, tanpaJudul = false }) => (
  <>
    <Tokoh siapa="Maya" t={t} cx={250} s={1.1} p={taruh(t, pada - 1.05, 0.4)} lirik={0.4} lirikY={-1} />
    <Tokoh siapa="Ratih" t={t} cx={770} s={1.1} p={taruh(t, pada - 0.95, 0.4)} lirik={-0.4} lirikY={-1} />
    <MejaDepan />
    {tanpaJudul ? null : <Muncul t={t} pada={pada - 0.95} cx={TENGAH} cy={500}><div style={{ ...gayaJudul, fontSize: 72, color: warna.kertas, whiteSpace: "nowrap" }}>Daftar gratis di</div></Muncul>}
    <Muncul t={t} pada={pada} cx={TENGAH} cy={650} besar={1 + 0.04 * denyut(t, pada + 1.6, 0.5)}><Plakat w={900} h={150} ukuran={70} sorot>kelolify.com/affiliate</Plakat></Muncul>
  </>
);

export const AffMulai: Adegan = ({ t }) => (
  <>
    <Babak t={t} dari={-1} sampai={7.85}>
      <Tokoh siapa="Maya" t={t} cx={235} lirik={0.9} raut="senang" />
      <Tokoh siapa="Ratih" t={t} cx={785} lirik={-0.9} raut={t < 3.4 ? "biasa" : "senang"} />
      <MejaDepan />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - maju01(t, 4.2, 0.25) }}>
        <Muncul t={t} pada={0.88} cx={235} cy={490}><LabelBenda ukuran={50}>1. Daftar dulu</LabelBenda></Muncul>
        <Muncul t={t} pada={2.32} cx={740} cy={490}><LabelBenda ukuran={50}>2. Kirim link</LabelBenda></Muncul>
        {t > 2.4 ? (() => {
          const p = lintasan(t, [[2.4, { x: 250, y: 660, s: 0.5, o: 0 }], [2.65, { x: 330, y: 660, s: 1, o: 1 }], [3.4, { x: 700, y: 660 }]]);
          return <div style={{ position: "absolute", left: p.x, top: p.y, opacity: p.o, transform: `translate(-50%, -50%) scale(${p.s})` }}><LabelBenda ukuran={42} gelap>kelolify.com/r/MAYA01</LabelBenda></div>;
        })() : null}
      </div>
      <Muncul t={t} pada={4.75} cx={785} cy={560}><Toko w={220} tenda="maroon" /></Muncul>
      <div style={{ position: "absolute", left: 560, width: 450, top: 700, display: "flex", justifyContent: "center" }}><span style={{ backgroundColor: warna.kertas, borderRadius: 8, opacity: maju01(t, 5.3, 0.1), padding: 12 }}><Cap p={maju01(t, 5.3, 0.22)} ukuran={42} miring={-4}>Berlangganan</Cap></span></div>
      <Muncul t={t} pada={5.9} cx={290} cy={580} besar={1 + 0.05 * denyut(t, 7.0, 0.4)}><KartuAngka judul="Saldo Anda" angka={rp(200_000 * maju01(t, 6.85, 0.4, halus))} w={440} h={210} ukuran={72} ukuranJudul={42} /></Muncul>
      <KoinPindah t={t} dari={6.25} a={[785, 560]} b={[300, 600]} busur={110} s={92} />
    </Babak>
    {t > 7.9 ? <AffAlamat t={t} pada={9.15} /> : null}
  </>
);
