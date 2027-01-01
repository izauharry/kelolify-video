/**
 * R40 · Masih kirim format order? — naskah: `naskah/R40-masih-kirim-format-order.md`.
 * Episode 40 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: isian format
 * berdiri jadi pagar di depan toko, lalu rebah beruntun sampai rata jadi jalan.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, IkonBank, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, JamDinding, Kardus, lintasan, maju01, Orang, taruh, TitikKlik, Uang, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R40-masih-kirim-format-order-narasi-laras.mp3` selesai di 41,1 dtk. */
const A = { akhir: 41.65 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_FORMAT_ORDER = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const HARGA = 195000;
const ONGKIR = 12000;
const TOTAL = HARGA + ONGKIR;
const FORMAT = ["Nama:", "No. HP:", "Alamat:", "Kecamatan:", "Kota:", "Kode pos:", "Produk:", "Warna:", "Ukuran:", "Jumlah:", "Kurir:", "Catatan:"] as const;

// ───────────────────────── Benda ─────────────────────────

/** Toko kertas dari depan, 620 × 760. `buka` 0..1 = pintu kanannya; `children` = isi etalase (kotak 320 × 330). */
const Toko: React.FC<{ buka: number; children?: React.ReactNode }> = ({ buka, children }) => (
  <div style={{ position: "relative", width: 620, height: 760 }}>
    <svg width="620" height="760" viewBox="0 0 620 760" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="20" y="90" width="580" height="670" fill={warna.mailer} />
      <rect x="40" y="250" width="330" height="340" rx="6" fill={warna.navyGelap} />
      <rect x="410" y="250" width="166" height="510" fill="#3A349F" />
      <path d="M410 760 L576 760 L576 640 L410 640 Z" fill={warna.navyGelap} opacity="0.5" />
    </svg>
    <div style={{ position: "absolute", left: 40, top: 250, width: 330, height: 340, overflow: "hidden" }}>{children}</div>
    <svg width="620" height="760" viewBox="0 0 620 760" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="40" y="250" width="330" height="340" rx="6" fill="none" stroke={warna.kertas} strokeWidth="12" />
      <rect x="28" y="590" width="354" height="26" rx="6" fill={warna.kertas} />
      <rect x="48" y="640" width="314" height="96" rx="6" fill={warna.mailerTua} />
      {/* daun pintu, engsel di kanan */}
      <g transform={`translate(576 0) scale(${1 - 0.82 * buka} 1) translate(-576 0)`}>
        <rect x="410" y="250" width="166" height="510" rx="4" fill={warna.navyTerang} />
        <rect x="434" y="284" width="118" height="190" rx="4" fill={warna.navyLembut} opacity="0.85" />
        <circle cx="432" cy="530" r="11" fill={warna.stabilo} />
      </g>
      <rect x="404" y="244" width="178" height="516" fill="none" stroke={warna.kertas} strokeWidth="12" />
      {/* awning */}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${14 + i * 74} 0 h74 L${i * 77.5 + 77.5} 104 a38.75 30 0 0 1 -77.5 0 Z`} fill={i % 2 ? warna.kertas : warna.navyTerang} />
      ))}
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 40, width: 330, top: 152, textAlign: "center", fontSize: 58, lineHeight: 1.2, color: warna.navy, whiteSpace: "nowrap" }}>Toko Sari</div>
  </div>
);

/** Selembar format pesanan; `baris` = isian yang sudah tampak. */
const Format: React.FC<{ baris: readonly string[]; isi?: number; w?: number }> = ({ baris, isi = 99, w = 430 }) => (
  <Kertas style={{ width: w, boxSizing: "border-box", padding: "24px 32px 34px" }}>
    <div style={{ ...gayaJudul, fontSize: 46, lineHeight: 1.2, color: warna.navy, whiteSpace: "nowrap" }}>Format order</div>
    {baris.map((b, i) => (
      <div key={b} style={{ ...gayaSemiPadat, fontSize: 46, height: 92, display: "flex", alignItems: "flex-end", gap: 14, color: warna.tinta, whiteSpace: "nowrap", opacity: i < isi ? 1 : 0 }}>
        {b}
        <span style={{ flex: 1, height: 4, marginBottom: 12, backgroundColor: warna.mailerTua }} />
      </div>
    ))}
  </Kertas>
);

/** Papan pagar 150 × 250 bertulisan isian format, kakinya di dasar kotak. */
const Pagar = memo<{ label: string }>(({ label }) => (
  <svg width="150" height="250" viewBox="0 0 150 250" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M6 40 L75 0 L144 40 L144 250 L6 250 Z" fill={warna.kertas} stroke={warna.mailerTua} strokeWidth="6" strokeLinejoin="round" />
    <path d="M6 216 L144 216" stroke={warna.mailerTua} strokeWidth="14" />
    <text x="75" y="134" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="36" fill={warna.navy}>{label}</text>
  </svg>
));
Pagar.displayName = "Pagar";

/** HP kecil di tangan pembeli. */
const HpTangan: React.FC = () => (
  <svg width="70" height="118" viewBox="0 0 70 118" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect width="70" height="118" rx="13" fill="#0E0D12" stroke={bahan.logam} strokeWidth="3" />
    <rect x="8" y="10" width="54" height="98" rx="6" fill={warna.kertas} />
    <rect x="14" y="76" width="42" height="20" rx="5" fill={warna.navy} />
    <rect x="14" y="20" width="42" height="46" rx="5" fill="#D79DA8" />
  </svg>
);

/** Pembeli berdiri, bergoyang saat jalan. Kakinya di `y + 340 * s`. */
const Pembeli: React.FC<{ t: number; x: number; kaki: number; s?: number; jalan?: boolean; kesal?: boolean; balik?: boolean; kain?: WarnaKain; baju?: WarnaKain; hp?: boolean; z?: number; r?: number; melayang?: boolean }> = ({ t, x, kaki, melayang, s = 1, jalan, kesal, balik, kain = "olive", baju = "krem", hp, z = 5, r = 0 }) => {
  const ayun = jalan ? Math.sin(t * 13) : 0;
  return (
    <Benda z={z} p={{ x, y: kaki - 340 * s - Math.abs(ayun) * 14, r: r + ayun * 3, s }} w={220} h={340} asal="0 0">
      <div style={{ transform: balik ? "scaleX(-1)" : undefined }}>
        <svg width="220" height="340" viewBox="0 0 220 340" style={{ position: "absolute", overflow: "visible" }} aria-hidden>
          {melayang ? null : <ellipse cx="110" cy="338" rx="116" ry="11" fill="rgba(8,6,40,0.4)" />}
        </svg>
        <Orang warnaKain={kain} baju={baju} badan={86} kesal={kesal} />
        {hp ? <div style={{ position: "absolute", left: 150, top: 196, transform: "rotate(8deg)" }}><HpTangan /></div> : null}
      </div>
    </Benda>
  );
};

/** Isi etalase: gamis tergantung dan Sari di belakangnya. */
const Etalase: React.FC<{ t: number; sari?: boolean; raut?: "senang" | "biasa" | "lelah" }> = ({ t, sari = true, raut = "senang" }) => (
  <>
    {sari ? <SariPanggung t={t} p={{ x: 140, y: 70, s: 0.82 }} raut={raut} lirik={-1} /> : null}
    <div style={{ position: "absolute", left: 6, top: -10, transformOrigin: "50% 8%", transform: `rotate(${2 * Math.sin(t * 2)}deg)` }}><Gamis w={200} warnaKain="maroon" /></div>
  </>
);

// ───────────────────────── Hook: format yang tak ada habisnya ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.6) return null;
  const pergi = maju01(t, 2.02, 0.4, cepat);
  const panjang = 330 + 1150 * maju01(t, 0.05, 1.5, halus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 40, y: 760, s: 1.6 }} raut={t > 0.9 ? "kaget" : "lelah"} lirik={1} lirikY={0.2 + 0.8 * maju01(t, 0.3, 0.9)} />
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 485, y: 545, r: 1.4 * Math.sin(t * 9) }} w={470} h={panjang} asal="50% 0">
        <div style={{ height: panjang, overflow: "hidden", borderRadius: 4, boxShadow: "0 30px 40px -14px rgba(8,6,40,0.8)" }}><Format baris={FORMAT} w={470} /></div>
        {/* gulungan di ujung bawah kertas */}
        <div style={{ position: "absolute", left: -10, top: panjang - 30, width: 490, height: 58, borderRadius: 29, background: `linear-gradient(${warna.kertas}, ${warna.mailerTua})` }} />
      </Benda>
      <Benda z={6} p={{ x: 462, y: 500 }} w={516} h={74}><div style={{ width: 516, height: 74, borderRadius: 37, backgroundColor: "#0E0D12", border: `4px solid ${bahan.logam}`, boxSizing: "border-box" }} /></Benda>
    </div>
  );
};

// ───────────────────────── Awal: pembeli baru datang, disodori format ─────────────────────────

const ISIAN = ["Nama:", "Alamat:", "Warna:", "Ukuran:"] as const;
const ISIAN_PADA = [6.45, 7.25, 7.87, 8.43] as const;
const Datang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.0 || t > 10.4) return null;
  const m = maju01(t, 2.12, 0.42);
  const pergi = maju01(t, 9.7, 0.4, cepat);
  const sampai = maju01(t, 2.5, 1.0, lurus);
  const sodor = maju01(t, 5.15, 0.5, halus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1380} />
      <Benda z={2} p={{ x: 385, y: 545, s: 1.1 }} w={620} h={760} asal="0 0"><Toko buka={0}><Etalase t={t} raut={t > 4.7 ? "biasa" : "senang"} /></Toko></Benda>
      <Pembeli t={t} x={-260 + 310 * sampai} kaki={1400} s={1.35} jalan={sampai < 1} z={6} kesal={t > 8.4} />
      {t > 3.5 && t < 5.6 ? <Benda z={7} p={{ x: 60, y: 735, s: taruh(t, 3.55, 0.3) * (1 - maju01(t, 5.2, 0.25, cepat)) }} w={380} h={170} asal="30% 100%"><ChatBesar pesan="Mau gamis" w={370} /></Benda> : null}
      {sodor > 0 ? <Benda z={8} p={{ x: 560 - 155 * sodor, y: 980 - 110 * sodor, s: 0.25 + 0.95 * sodor, r: 18 * (1 - sodor) + 1.2 * Math.sin(t * 5) }} w={430} h={480} asal="0 0"><Format baris={ISIAN} isi={ISIAN_PADA.filter((d) => t >= d).length} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Masalah dan kejutan: isian jadi pagar, lalu rebah jadi jalan ─────────────────────────

const PAGAR = ["Nama", "Alamat", "Warna", "Ukuran"] as const;
const PX = (i: number) => 120 + i * 140;
const LANTAI = 1290;
const REBAH = [17.25, 17.42, 17.57, 17.7] as const;
const KLIK_BELI = 18.6;
const ISI_SENDIRI = [["Nama", 19.9], ["Alamat", 20.5], ["Kurir", 20.98]] as const;

const Pagaran: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.6 || t > 23.3) return null;
  const m = maju01(t, 9.8, 0.42);
  const pergi = maju01(t, 22.65, 0.4, cepat);
  const s = 0.86;
  // lompat dua pagar, kelelahan di depan pagar ketiga, lalu pulang
  const lompat = lintasan(t, [[10.0, { x: -40, y: LANTAI }], [10.55, { x: -14, y: LANTAI }], [11.25, { x: 180, y: LANTAI }, 360], [11.6, { x: 180, y: LANTAI }], [12.45, { x: 320, y: LANTAI }, 330]]);
  const pulang = maju01(t, 14.7, 0.95, cepat);
  const masuk = maju01(t, 17.95, 2.3, halus);
  const kedua = t > 16.9;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={LANTAI - 6} />
      <Benda z={1} p={{ x: 690, y: LANTAI - 760 * 0.62 + 4, s: 0.62 }} w={620} h={760} asal="0 0"><Toko buka={maju01(t, 18.3, 0.5)}><Etalase t={t} raut={t > 14.8 && t < 17.3 ? "lelah" : "senang"} /></Toko></Benda>
      {PAGAR.map((label, i) => {
        const naik = taruh(t, 10.05 + i * 0.12, 0.3);
        const p = maju01(t, REBAH[i], 0.34, cepat);
        return naik > 0 ? <Benda key={label} z={p > 0.9 ? 2 : 4} p={{ x: PX(i), y: LANTAI - 250 + 6 * p, r: 88 * p }} w={150} h={250} asal="100% 100%"><div style={{ transform: `scale(${1 - 0.8 * p}, ${naik})`, transformOrigin: "100% 100%" }}><Pagar label={label} /></div></Benda> : null;
      })}
      {!kedua && pulang < 1 ? <Pembeli t={t} x={lompat.x - 20 - 900 * pulang + (t > 12.6 && t < 14.6 ? 3 * Math.sin(t * 9) : 0)} kaki={lompat.y} melayang={lompat.y < LANTAI - 2} s={s} kesal={t > 12.5} balik={t > 14.35} jalan={t > 14.7} z={6} /> : null}
      {kedua && masuk < 1 ? <Pembeli t={t} x={-260 + 1180 * masuk} kaki={LANTAI - 24} s={s * (1 - 0.12 * maju01(masuk, 0.8, 0.2))} jalan hp z={6} /> : null}
      {/* masalah: semalam berlalu, lalu sepi */}
      {t < 12.4 ? <Benda z={3} p={{ x: 60, y: 560, s: 1.15 * taruh(t, 10.1, 0.3) * (1 - maju01(t, 12.05, 0.25, cepat)) }} w={210} h={210}><JamDinding jam={16 + 17 * maju01(t, 10.2, 1.2, halus)} detik={t * 20} /></Benda> : null}
      {t < 16.6 ? <Benda z={7} p={{ x: 135, y: 1370 + 600 * maju01(t, 14.0, 0.3, cepat), s: taruh(t, 12.0, 0.3) }} w={750} h={116}><Plakat w={750} ukuran={58} h={116} merah>Alamatnya belum lengkap</Plakat></Benda> : null}
      {t < 17.0 ? <Benda z={7} p={{ x: 260, y: 1370 + 600 * maju01(t, 16.5, 0.3, cepat), s: taruh(t, 14.95, 0.3) }} w={500} h={116}><Plakat w={500} ukuran={58} h={116} merah>Belum dibalas</Plakat></Benda> : null}
      {/* kejutan: satu tombol, tanpa akun */}
      {t > 18.0 ? (
        <>
          <Benda z={7} p={{ x: 130, y: 600, s: taruh(t, 18.2, 0.32) * (1 - 0.07 * Math.sin(maju01(t, KLIK_BELI - 0.08, 0.25) * Math.PI)) }} w={500} h={130}><Plakat w={500} h={130} ukuran={54} navy>Beli tanpa akun</Plakat></Benda>
          <Benda z={9} p={{ x: 540, y: 690 }} w={1} h={1}><TitikKlik t={t} klik={KLIK_BELI} /></Benda>
        </>
      ) : null}
      {ISI_SENDIRI.map(([isi, d], i) => <Benda key={isi} z={7} p={{ x: 50 + i * 308, y: 1390, s: taruh(t, d, 0.3) }} w={292} h={112}><Plakat w={292} h={112} ukuran={46}><Centang s={50} />{isi}</Plakat></Benda>)}
    </div>
  );
};

// ───────────────────────── Caranya: total tampak, transfer, bukti menempel ─────────────────────────

const TEMPEL = 27.6;
const KIRIM = 28.45;
const Rincian: React.FC<{ kiri: React.ReactNode; kanan: React.ReactNode; nyala?: boolean }> = ({ kiri, kanan, nyala }) => (
  <div style={{ ...gayaSemiPadat, display: "flex", justifyContent: "space-between", alignItems: "center", height: 74, margin: "0 -14px", padding: "0 14px", borderRadius: 10, fontSize: 42, backgroundColor: nyala ? warna.navyLembut : undefined, whiteSpace: "nowrap" }}><span>{kiri}</span><span>{kanan}</span></div>
);
const Bukti: React.FC = () => (
  <Kertas style={{ width: 250, height: 250, boxSizing: "border-box", padding: "20px 22px", textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}><Centang s={74} /></div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, marginTop: 12, whiteSpace: "nowrap" }}>Transfer berhasil</div>
    <div style={{ ...gayaJudul, fontSize: 40, marginTop: 6, color: warna.navy }}>{rp(TOTAL)}</div>
  </Kertas>
);

const LayarBayar: React.FC<{ t: number }> = ({ t }) => {
  const total = maju01(t, 23.45, 0.55, lurus);
  return (
    <LayarHP jam="21.10" latarLayar={warna.mailer}>
      <KepalaToko judul="Ringkasan" />
      <div style={{ padding: "26px 28px 0", color: warna.tinta }}>
        <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "20px 28px" }}>
          <div style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.7) }}>Nama penerima</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>Dewi</div>
          <div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.75), marginTop: 4 }}>Alamat ••••••••••</div>
        </div>
        <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "16px 28px 20px", marginTop: 24 }}>
          <Rincian kiri="Gamis, 1 pcs" kanan={rp(HARGA)} />
          <Rincian kiri="Ongkir" kanan={rp(ONGKIR)} nyala={t > 24.9} />
          <div style={{ ...gayaJudul, display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `4px solid ${warna.navy}`, marginTop: 8, paddingTop: 12, fontSize: 52, color: warna.navy, whiteSpace: "nowrap" }}><span>Total</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{rp(TOTAL * total)}</span></div>
        </div>
        <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "18px 28px 24px", marginTop: 24 }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Bukti transfer</div>
          <div style={{ marginTop: 14, height: 250, borderRadius: 14, border: `5px dashed ${warna.mailerTua}` }} />
        </div>
        <TombolHP aktif={t > TEMPEL + 0.1} tinggi={110} style={{ marginTop: 22, transform: `scale(${1 - 0.07 * Math.sin(maju01(t, KIRIM - 0.08, 0.25) * Math.PI)})` }}>Kirim Pesanan</TombolHP>
      </div>
    </LayarHP>
  );
};

const Bayar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.5 || t > 29.5) return null;
  const m = maju01(t, 22.72, 0.42);
  const pergi = maju01(t, 28.85, 0.4, cepat);
  const s = 0.72;
  const hx = 40;
  const hy = 500;
  const tr = maju01(t, 26.15, 0.65, halus);
  const tempel = maju01(t, TEMPEL - 0.4, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <Benda z={4} p={{ x: hx, y: hy, s, r: sentakan(t, TEMPEL, 1.2) }} w={660} h={1360} asal="0 0"><LayarBayar t={t} /></Benda>
      <Benda z={6} p={{ x: 556, y: 690, s: taruh(t, 23.55, 0.35) * (1 + 0.06 * Math.sin(maju01(t, 25.2, 0.4) * Math.PI)) }} w={400} h={250}>
        <div style={{ width: 400, height: 250, boxSizing: "border-box", borderRadius: 18, backgroundColor: warna.kertas, boxShadow: "0 26px 44px -18px rgba(8,6,40,0.9)", padding: "24px 0", textAlign: "center", color: warna.tinta, whiteSpace: "nowrap" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>Gamis + ongkir</div>
          <div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.6, color: warna.navy }}>{rp(TOTAL)}</div>
        </div>
      </Benda>
      {/* transfer ke rekening toko */}
      <Benda z={5} p={{ x: 590, y: 1160, s: taruh(t, 25.95, 0.32) }} w={330} h={230}>
        <div style={{ width: 330, height: 230, borderRadius: 18, backgroundColor: warna.navyTerang, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}><IkonBank ukuran={96} /><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.kertas, whiteSpace: "nowrap" }}>Rekening toko</div></div>
      </Benda>
      {tr > 0 && tr < 1 ? <Benda z={7} p={{ x: 300 + 340 * tr, y: 1000 + 160 * tr - 420 * tr * (1 - tr), r: -14 + 20 * tr, s: 1.1 - 0.4 * tr }} w={220} h={120}><Uang nominal={rp(TOTAL)} /></Benda> : null}
      {t > TEMPEL - 0.4 ? <Benda z={8} p={{ x: hx + 330 * s - 125 + 420 * (1 - tempel), y: hy + 925 * s - 125 + 160 * (1 - tempel), r: 26 * (1 - tempel) - 4, s: 1.3 - 0.58 * tempel }} w={250} h={250}><Bukti /></Benda> : null}
      <Benda z={9} p={{ x: hx + 480 * s, y: hy + 1158 * s }} w={1} h={1}><TitikKlik t={t} klik={KIRIM} /></Benda>
    </div>
  );
};

// ───────────────────────── Hasil: cek uang, Konfirmasi, lunas, masuk dus ─────────────────────────

const KONFIRMASI = 31.45;
const LUNAS = 32.72;
const MASUK_DUS = 33.75;
const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.7 || t > 36.0) return null;
  const m = maju01(t, 28.95, 0.42);
  const pergi = maju01(t, 35.2, 0.4, cepat);
  const masuk = maju01(t, MASUK_DUS - 0.45, 0.5, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 30, y: 850, s: 1.32 }} raut={t > LUNAS ? "senang" : "biasa"} lirik={t > 33.2 ? 1 : 0.6} lirikY={t > 33.2 ? 0.4 : -0.9} />
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 60, y: 500 }} w={900} h={350}>
        <div style={{ position: "relative", width: 900, height: 350, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, padding: "26px 36px", color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 30px 50px -18px rgba(8,6,40,0.85)" }}>
          <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7) }}>Tagihan, Pembeli umum</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.3 }}>Dewi</span><span style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.3, color: warna.navy }}>{rp(TOTAL)}</span></div>
          <div style={{ display: "flex", gap: 24, marginTop: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, display: "flex", alignItems: "center", gap: 16, opacity: maju01(t, 30.05, 0.25) }}><Centang s={58} />Uangnya masuk</div>
            <div style={{ opacity: 1 - maju01(t, LUNAS - 0.1, 0.15) }}><TombolHP tinggi={112} style={{ width: 360, fontSize: 52, transform: `scale(${1 - 0.07 * Math.sin(maju01(t, KONFIRMASI - 0.08, 0.25) * Math.PI)})` }}>Konfirmasi</TombolHP></div>
          </div>
          <div style={{ position: "absolute", right: 60, bottom: 22 }}><Cap p={maju01(t, LUNAS - 0.12, 0.22, cepat)} ukuran={92}>Lunas</Cap></div>
        </div>
      </Benda>
      <Benda z={9} p={{ x: 820, y: 780 }} w={1} h={1}><TitikKlik t={t} klik={KONFIRMASI} /></Benda>
      <Benda z={5} p={{ x: 510, y: 950 + 400 * (1 - maju01(t, 29.3, 0.4)), r: sentakan(t, MASUK_DUS + 0.05, 2) }} w={440} h={360} asal="50% 100%">
        <Kardus buka={1 - maju01(t, 34.25, 0.45, halus)} judul="Siap dikirim" isi="Untuk Dewi">
          {masuk > 0.05 ? <div style={{ position: "absolute", left: 120, top: -60 + 110 * masuk - 240 * (1 - masuk), clipPath: "inset(-400px -100px 60px -100px)" }}><Gamis w={200} warnaKain="maroon" /></div> : null}
        </Kardus>
      </Benda>
    </div>
  );
};

// ───────────────────────── Ajakan: format lama jadi ganjal pintu ─────────────────────────

const TAMU = [["olive", "krem", 36.5], ["dusty", "navy", 37.7], ["mocca", "sage", 38.9], ["olive", "mocca", 40.3]] as const;
const Ganjal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 35.1) return null;
  const m = maju01(t, 35.35, 0.45);
  const lipat = maju01(t, 36.0, 0.55, halus);
  const s = 1.06;
  const tx = 320;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <MejaRendah y={1372} />
      <Benda z={2} p={{ x: tx, y: 1380 - 760 * s, s }} w={620} h={760} asal="0 0"><Toko buka={maju01(t, 35.8, 0.4)}><Etalase t={t} /></Toko></Benda>
      {TAMU.map(([k, b, d], i) => {
        const p = maju01(t, d - 0.6, 1.7, lurus);
        return p > 0 && p < 1 ? <Pembeli key={i} t={t + i} x={-280 + 1050 * p} kaki={1440 - 60 * maju01(p, 0.7, 0.3)} s={1.2 - 0.38 * maju01(p, 0.62, 0.38)} jalan kain={k} baju={b} z={4} /> : null;
      })}
      {/* format terlipat jadi ganjal */}
      <Benda z={6} p={{ x: 850, y: 1340 - 560 * (1 - lipat), r: 40 * (1 - lipat) }} w={120} h={84} asal="50% 50%">
        {lipat > 0 ? (
          <svg width="120" height="84" viewBox="0 0 120 84" style={{ display: "block", overflow: "visible", transform: `scale(${2.2 - 1.05 * lipat})` }} aria-hidden>
            <path d="M0 78 L112 18 L116 78 Z" fill={warna.kertas} stroke="#8D8FA8" strokeWidth="4" strokeLinejoin="round" />
            <path d="M14 78 L113 34 M40 78 L114 50" stroke="#8D8FA8" strokeWidth="3" />
          </svg>
        ) : null}
      </Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 39.0, 1.7, halus);
  const getar = sentakan(t, 11.28, 10) + sentakan(t, 12.48, 10) + REBAH.reduce((n, d) => n + sentakan(t, d + 0.32, 14), 0) + sentakan(t, TEMPEL, 10) + sentakan(t, LUNAS + 0.05, 18) + sentakan(t, MASUK_DUS + 0.05, 10);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Datang t={t} />
      <Pagaran t={t} />
      <Bayar t={t} />
      <Hasil t={t} />
      <Ganjal t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 7 }, (_, i) => ["kertas", 0.1 + i * 0.2, 0.3, 0.9 + i * 0.05] as EfekSuara), ["sedot", 2.05, 0.18],
  ...[2.6, 2.84, 3.08, 3.32].map((d) => ["langkah", d, 0.4] as EfekSuara), ["ketuk", 3.6, 0.28, 1.2], ["kertas", 5.2, 0.46], ...ISIAN_PADA.map((d, i) => ["ketuk", d, 0.26, 1 + i * 0.07] as EfekSuara), ["sedot", 9.7, 0.18],
  ...[0, 1, 2, 3].map((i) => ["ketuk", 10.15 + i * 0.12, 0.36, 0.7 + i * 0.06] as EfekSuara), ["sedot", 10.7, 0.24, 1.2], ["jatuh", 11.24, 0.34, 1.4], ["sedot", 11.75, 0.24, 1.2], ["jatuh", 12.44, 0.34, 1.4], ["salah", 12.05, 0.26], ["salah", 15.0, 0.26, 0.9], ...[14.8, 15.05, 15.3].map((d) => ["langkah", d, 0.34] as EfekSuara),
  ...REBAH.map((d, i) => ["jatuh", d + 0.3, 0.46, 1.1 + i * 0.1] as EfekSuara), ...Array.from({ length: 8 }, (_, i) => ["langkah", 18.15 + i * 0.24, 0.24] as EfekSuara), ["saklar", KLIK_BELI, 0.5], ...ISI_SENDIRI.map(([, d], i) => ["bip", d, 0.3, 1.1 + i * 0.1] as EfekSuara), ["sedot", 22.65, 0.18],
  ["bip", 24.0, 0.36, 1.2], ["sedot", 26.15, 0.3], ["bip", 26.8, 0.28, 1.3], ["kertas", TEMPEL - 0.3, 0.3], ["cap", TEMPEL, 0.4, 1.2], ["saklar", KIRIM, 0.5], ["sedot", 28.85, 0.18],
  ["bip", 30.1, 0.34, 1.2], ["saklar", KONFIRMASI, 0.5], ["cap", LUNAS + 0.06, 0.62], ["jatuh", MASUK_DUS, 0.4, 1.2], ["kertas", 34.35, 0.4, 0.8], ["sedot", 35.3, 0.18],
  ["kertas", 36.05, 0.46, 0.9], ["ketuk", 36.5, 0.36, 0.8], ...Array.from({ length: 9 }, (_, i) => ["langkah", 36.7 + i * 0.28, 0.16] as EfekSuara),
];

export const MasihKirimFormatOrder: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.1} baris={["Masih kirim", "format order?"]} stabilo="format" ukuran={112} />
      <Judul t={t} dari={2.35} sampai={4.6} baris={["Ada pembeli baru"]} ukuran={104} />
      <Judul t={t} dari={4.7} sampai={9.75} baris={["Sari kirim", "formatnya"]} ukuran={106} />
      <Judul t={t} dari={10.0} sampai={12.85} baris={["Dibalas", "besoknya"]} ukuran={106} />
      <Judul t={t} dari={12.95} sampai={14.35} baris={["Sari tanya lagi"]} ukuran={106} />
      <Judul t={t} dari={14.45} sampai={16.15} baris={["Sudah tidak", "membalas"]} ukuran={106} />
      <Judul t={t} dari={16.4} sampai={19.7} baris={["Di Kelolify, bisa", "beli tanpa akun"]} ukuran={100} />
      <Judul t={t} dari={19.85} sampai={22.65} baris={["Datanya", "diisi sendiri"]} ukuran={106} />
      <Judul t={t} dari={23.05} sampai={25.95} baris={["Totalnya", "langsung kelihatan"]} ukuran={94} />
      <Judul t={t} dari={26.05} sampai={28.85} baris={["Transfer,", "kirim buktinya"]} ukuran={106} />
      <Judul t={t} dari={29.3} sampai={30.55} baris={["Sari cek uangnya"]} ukuran={100} />
      <Judul t={t} dari={30.65} sampai={32.15} baris={["Klik Konfirmasi"]} ukuran={106} />
      <Judul t={t} dari={32.25} sampai={35.2} baris={["Lunas, tinggal", "disiapkan"]} ukuran={106} />
      <Judul t={t} dari={35.6} sampai={A.akhir + 1} baris={["Pembeli baru", "masih isi format?"]} ukuran={102} />
      <BarisAjakan t={t} pada={39.05} />
      <Audio src={staticFile("suara/konten/R40-masih-kirim-format-order-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
