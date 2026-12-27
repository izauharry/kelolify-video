/**
 * R15 · Dropship, nama toko pusat kelihatan? — naskah: `naskah/R15-dropship-nama-toko-pusat.md`. Episode 15 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: label Toko Sari terkelupas berganti label Butik Aisyah,
 * lalu dusnya jadi bening dan harga di surat jalannya hilang baris demi baris.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, kain, Kardus, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Sakelar } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R15-dropship-nama-toko-pusat-narasi-laras.mp3` (37,15 dtk). */
const A = { masalah: 2.75, puncak: 8.15, cara: 14.95, balik: 21.0, bening: 26.15, ajakan: 32.0, akhir: 37.5 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_DROPSHIP = durasiDenganOutro(DURASI_ISI);

const HARGA = 120_000;
const PCS = 2;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Label alamat di dus, 316 × 200. Nomor HP selalu titik (aturan data pribadi). `sorot` = pengirimnya distabilo. */
const LabelKirim = memo<{ pengirim: string; kepada?: string; sorot?: number }>(({ pengirim, kepada = "Rina, Bandung", sorot = 0 }) => (
  <div style={{ width: 316, height: 200, boxSizing: "border-box", borderRadius: 4, backgroundColor: warna.kertas, padding: "14px 18px", boxShadow: "0 6px 14px rgba(8,6,40,0.35)" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 25, color: tintaPudar(0.75) }}>Pengirim</div>
    <div style={{ position: "relative", ...gayaJudul, fontSize: 43, lineHeight: 1.2, whiteSpace: "nowrap" }}>
      <span style={{ position: "absolute", left: -8, top: 0, height: 52, width: `${sorot * 100}%`, maxWidth: 296, backgroundColor: warna.stabilo }} />
      <span style={{ position: "relative" }}>{pengirim}</span>
    </div>
    <div style={{ borderTop: `3px solid ${warna.mailerTua}`, margin: "10px 0 8px" }} />
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 25.5, whiteSpace: "nowrap" }}>Kepada: {kepada}</div>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 26 }}>0899•••••••</div>
  </div>
));
LabelKirim.displayName = "LabelKirim";

/** Dus berlabel, skala lewat `s`; titik tumpu pojok kiri atas. */
const Dus: React.FC<{ pengirim?: string; kepada?: string; sorot?: number; buka?: number; tembus?: number; label?: React.ReactNode; children?: React.ReactNode }> = ({ pengirim, kepada, sorot, buka = 0, tembus = 0, label, children }) => (
  <Kardus buka={buka} isi="" judul="" tembus={tembus} muka={<div style={{ position: "absolute", left: 62, top: 132, opacity: 1 - 0.75 * tembus }}>{label ?? (pengirim ? <LabelKirim pengirim={pengirim} kepada={kepada} sorot={sorot} /> : null)}</div>}>{children}</Kardus>
);

/** Surat jalan, 620 × 700. Tiap bagian rahasia memudar bersama sapuannya (`hilang` 0..1). */
const SuratJalan: React.FC<{ hHarga?: number; hTagihan?: number; hAdmin?: number; sorotHarga?: number }> = ({ hHarga = 0, hTagihan = 0, hAdmin = 0, sorotHarga = 0 }) => {
  const Hapus: React.FC<{ u: number; children: React.ReactNode }> = ({ u, children }) => (
    <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
      <span style={{ clipPath: `inset(0 0 0 ${u * 100}%)`, display: "inline-block" }}>{children}</span>
      {u > 0 && u < 1 ? <span style={{ position: "absolute", left: `${u * 100}%`, top: -6, bottom: -6, width: 26, marginLeft: -13, borderRadius: 6, backgroundColor: warna.stabilo }} /> : null}
    </span>
  );
  const baris = [["Gamis Nayra, L", PCS, HARGA], ["Khimar Adiba", 1, 45_000]] as const;
  return (
    <div style={{ width: 620, height: 700, boxSizing: "border-box", borderRadius: 4, backgroundColor: warna.kertas, padding: "30px 36px", boxShadow: "0 30px 50px -20px rgba(8,6,40,0.8)", ...gayaSemiPadat, fontWeight: 700 }}>
      <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.1 }}>Surat Jalan</div>
      <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, marginTop: 6 }}>Kepada: Rina, Bandung</div>
      <div style={{ borderTop: `4px solid ${warna.tinta}`, margin: "20px 0 6px" }} />
      {baris.map(([nama, pcs, harga], i) => (
        <div key={nama} style={{ height: 142, borderBottom: `3px solid ${warna.mailer}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 40, lineHeight: 1.2, whiteSpace: "nowrap" }}>{nama}<div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38 }}>{pcs} pcs</div></div>
          <div style={{ ...gayaJudul, fontSize: 45, padding: "4px 10px", marginRight: -10, backgroundColor: i === 0 && sorotHarga > 0 ? `rgba(255,228,0,${sorotHarga})` : undefined }}><Hapus u={hHarga}>{rp(harga)}</Hapus></div>
        </div>
      ))}
      <div style={{ height: 96, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 44 }}><Hapus u={hTagihan}>Tagihan</Hapus><span style={{ ...gayaJudul, fontSize: 50 }}><Hapus u={hTagihan}>{rp(HARGA * PCS + 45_000)}</Hapus></span></div>
      <div style={{ fontSize: 38, marginTop: 6 }}><Hapus u={hAdmin}>Admin: Sari, Toko Sari</Hapus></div>
    </div>
  );
};

/** Muka toko dengan papan nama dan tenda bergaris, 640 × 760; orangnya di balik meja. */
const MukaToko: React.FC<{ nama: string; tenda: WarnaKain; children: React.ReactNode }> = ({ nama, tenda, children }) => (
  <div style={{ position: "relative", width: 640, height: 760 }}>
    <div style={{ position: "absolute", left: 20, right: 20, top: 150, bottom: 0, backgroundColor: "#3B35A8", borderRadius: "0 0 12px 12px", overflow: "hidden" }}>{children}</div>
    <svg width="640" height="760" viewBox="0 0 640 760" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 80} 130 L${i * 80 + 80} 130 L${i * 80 + 80} 214 A40 34 0 0 1 ${i * 80} 214 Z`} fill={i % 2 ? warna.kertas : kain[tenda].utama} />)}
      <rect x="0" y="590" width="640" height="170" rx="10" fill={bahan.kardus} /><rect x="0" y="590" width="640" height="24" rx="10" fill={bahan.kardusTerang} />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 40, right: 40, top: 0, height: 128, borderRadius: 12, backgroundColor: warna.kertas, color: warna.navy, fontSize: 76, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", boxShadow: "0 20px 34px -18px rgba(8,6,40,0.8)" }}>{nama}</div>
  </div>
);

/** Pintu rumah pembeli yang terbuka, 480 × 760. */
const Pintu: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: 480, height: 760 }}>
    <svg width="480" height="760" viewBox="0 0 480 760" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M-90 40 L240 -150 L570 40 Z" fill={kain.mocca.utama} /><rect x="-40" y="40" width="560" height="720" fill="#3B35A8" />
      <rect x="40" y="90" width="400" height="670" rx="8" fill={bahan.kardusDalam} /><rect x="66" y="116" width="348" height="644" fill="#120E4A" />
      <path d="M414 116 L500 150 L500 790 L414 760 Z" fill={bahan.kardus} /><circle cx="484" cy="470" r="11" fill={warna.stabilo} />
    </svg>
    <div style={{ position: "absolute", left: 66, top: 116, width: 348, height: 644, overflow: "hidden" }}>{children}</div>
  </div>
);

// ───────────────────────── Hook: label pengirim disorot ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.2) return null;
  const pergi = maju01(t, 2.6, 0.4, cepat);
  const dekat = 1 + 0.05 * maju01(t, 0, 2.6, lurus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1300 * pergi}px)` }}>
      <Meja />
      <Benda p={{ x: 40, y: 600, s: 2.14 * dekat }} w={440} h={360} asal="0 0"><Dus pengirim="Toko Sari" sorot={0.72 * maju01(t, 0.95, 0.45)} /></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: perjalanan paket ─────────────────────────

const Perjalanan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.6 || t > 8.8) return null;
  const masuk = maju01(t, 2.75, 0.4);
  const pergi = maju01(t, 8.05, 0.4, cepat);
  const kamera = 1080 * maju01(t, 4.15, 0.5, halus) + 1080 * maju01(t, 5.95, 0.85, halus);
  const dus = lintasan(t, [[4.75, { x: 1370, y: 1500, s: 0.9 }], [5.15, { x: 1390, y: 1075, s: 0.9 }], [5.85, { x: 1390, y: 1075, s: 0.9 }], [6.95, { x: 2560, y: 1190, s: 0.9 }, 130]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - masuk) - kamera - 1200 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -2600, width: 8000, top: 1310, height: 1200, backgroundColor: "#120E4A" }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
      <Benda p={{ x: 190, y: 560 }} w={640} h={760}><MukaToko nama="Butik Aisyah" tenda="olive"><div style={{ position: "absolute", left: 190, top: 150, transform: "scale(1.1)", transformOrigin: "0 0" }}><Orang warnaKain="olive" baju="krem" badan={300} /></div></MukaToko></Benda>
      <Benda z={3} p={{ x: 180, y: 1215, s: taruh(t, 3.75, 0.35) }} w={660} h={150}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 130, borderRadius: 26, backgroundColor: warna.kertas, fontSize: 54, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px -12px rgba(8,6,40,0.8)" }}>Stoknya dari Toko Sari</div></Benda>
      <Benda p={{ x: 1270, y: 560 }} w={640} h={760}><MukaToko nama="Toko Sari" tenda="dusty"><div style={{ position: "absolute", left: 170, top: 130 }}><SariPanggung t={t} p={{ x: 0, y: 0, s: 1 }} raut="senang" /></div></MukaToko></Benda>
      <Benda p={{ x: 2430, y: 560, s: 0.86 }} w={480} h={760} asal="50% 100%"><Pintu><div style={{ position: "absolute", left: 50, top: 210, transform: "scale(1.15)", transformOrigin: "0 0" }}><Orang warnaKain="mocca" baju="sage" badan={500} /></div></Pintu></Benda>
      <Benda z={3} p={{ x: 2200, y: 660, s: taruh(t, 7.0, 0.3) }} w={240} h={96}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 96, borderRadius: 14, backgroundColor: warna.kertas, color: warna.navy, fontSize: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>Pembeli</div></Benda>
      {t > 4.7 ? <Benda z={4} p={dus} w={440} h={360} asal="0 0"><Dus pengirim="Toko Sari" /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Puncak: dus dibuka ─────────────────────────

const Dibuka: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8 || t > 15.5) return null;
  const masuk = maju01(t, 8.2, 0.45);
  const pergi = maju01(t, 14.75, 0.4, cepat);
  const surat = maju01(t, 11.75, 0.6, halus);
  const maju = maju01(t, 12.25, 0.4);
  const besar = 1 + 0.18 * (maju01(t, 9.4, 0.4, halus) - maju01(t, 11.1, 0.4, halus));
  const kaget = t > 13.6;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - masuk)}px) translateY(${1500 * pergi}px)` }}>
      <Benda p={{ x: 345 - 285 * maju01(t, 11.6, 0.4), y: 620 + (kaget ? Math.sin(t * 20) * 3 : 0), s: 1.45 }} w={220} h={250} asal="0 0"><Orang warnaKain="mocca" baju="sage" badan={400} kesal={kaget} /></Benda>
      {/* mejanya naik dari lantai adegan sebelumnya, tidak ikut bergeser dari kanan */}
      {t > 8.36 ? <div style={{ position: "absolute", inset: 0, transform: `translate(${-1200 * (1 - masuk)}px, ${190 * (1 - maju01(t, 8.36, 0.3, halus))}px)` }}><Meja /></div> : null}
      <Benda z={3} p={{ x: 180, y: 940, s: 1.5 * besar }} w={440} h={360} asal="50% 60%"><Dus pengirim="Toko Sari" sorot={0.72 * maju01(t, 10.2, 0.35)} buka={maju01(t, 8.75, 0.5)} /></Benda>
      {surat > 0 ? <Benda z={6} p={{ x: 90 + 240 * surat, y: 660 - 130 * surat, s: 0.18 + 0.72 * surat + 0.1 * maju, r: 14 * (1 - surat) + 1.5, o: Math.min(1, surat * 5) }} w={620} h={700}><SuratJalan sorotHarga={maju01(t, 13.65, 0.25)} /></Benda> : null}
      {kaget ? <Benda z={7} p={{ x: 70, y: 1290, s: taruh(t, 13.95, 0.3) }} w={600} h={130} asal="10% 0"><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 130, borderRadius: "8px 30px 30px 30px", backgroundColor: warna.stabilo, fontSize: 58, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px -12px rgba(8,6,40,0.8)" }}>Kok lebih murah?</div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: HP Butik Aisyah ─────────────────────────

const KLIK = 17.6;
const KETIK = [19.65, 20.5] as const;
const LayarKirim: React.FC<{ t: number }> = ({ t }) => {
  const nyala = maju01(t, KLIK, 0.2);
  const isi = maju01(t, KLIK + 0.3, 0.35);
  const huruf = Math.round(12 * maju01(t, KETIK[0], KETIK[1] - KETIK[0], lurus));
  const kotak: React.CSSProperties = { ...gayaSemiPadat, fontWeight: 700, height: 118, borderRadius: 14, boxSizing: "border-box", border: `4px solid ${warna.navy}`, backgroundColor: warna.kertas, padding: "0 26px", fontSize: 54, display: "flex", alignItems: "center" };
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <KepalaToko judul="Request Kirim" />
      <div style={{ padding: "26px 28px" }}>
        <div style={{ height: 150, borderRadius: 16, backgroundColor: warna.kertas, padding: "0 26px", display: "flex", alignItems: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>Kirim ke Rina, Bandung</div>
        <div style={{ position: "relative", marginTop: 22, height: 190, borderRadius: 16, backgroundColor: nyala > 0.5 ? warna.stabilo : warna.kertas, padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between", ...gayaSemiPadat, fontWeight: 700, fontSize: 56, lineHeight: 1.15 }}><span>Kirim sebagai<br />dropship</span><Sakelar nyala={nyala} /><div style={{ position: "absolute", right: 92, top: 100 }}><TitikKlik t={t} klik={KLIK} /></div></div>
        <div style={{ opacity: isi, transform: `translateY(${(1 - isi) * 40}px)` }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, margin: "30px 0 14px" }}>Nama pengirim</div>
          <div style={kotak}>{"Butik Aisyah".slice(0, huruf)}{t > KETIK[0] - 0.5 && t % 0.7 < 0.42 ? <span style={{ width: 5, height: 62, marginLeft: 4, backgroundColor: warna.navy }} /> : null}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, margin: "30px 0 14px" }}>Nomor HP pengirim</div>
          <div style={{ ...kotak, borderColor: warna.mailerTua }}>0899•••••••</div>
          <TombolHP tinggi={118} style={{ marginTop: 30, fontSize: 50 }}>Request Kirim</TombolHP>
        </div>
      </div>
    </div>
  );
};

const HpAisyah: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.9 || t > 21.7) return null;
  const p = lintasan(t, [[15.05, { x: 420, y: 2000, s: 0.86, r: 5 }], [15.7, { x: 384, y: 520, s: 0.86 }], [20.9, { x: 384, y: 520, s: 0.86 }], [21.45, { x: 1300, y: 620, s: 0.86, r: 8 }]]);
  const orang = 700 * (1 - maju01(t, 15.3, 0.45) + maju01(t, 20.85, 0.4, cepat));
  return (
    <>
      <Benda p={{ x: 50 - orang, y: 770, s: 1.42 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={300} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1000 * (1 - maju01(t, 15.05, 0.45))}px)` }}><Meja /></div>
      <Benda z={5} p={{ x: 38 - orang, y: 1200 }} w={320} h={92}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 92, borderRadius: 14, backgroundColor: warna.kertas, color: warna.navy, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>Butik Aisyah</div></Benda>
      <Benda z={6} p={p} w={660} h={1360} asal="0 0"><LayarHP jam="10.05" latarLayar={warna.mailer}><LayarKirim t={t} /></LayarHP></Benda>
    </>
  );
};

// ───────────────────────── Kejutan: label berganti, dus bening, harga hilang ─────────────────────────

const LEPAS = 21.75;
const TEMPEL = 22.95;
const HAPUS = [28.2, 28.95, 29.75];
const GantiLabel: React.FC<{ t: number }> = ({ t }) => {
  if (t < 20.9 || t > 32.5) return null;
  const masuk = maju01(t, 21.05, 0.45);
  const pergi = maju01(t, 31.75, 0.4, cepat);
  const kelupas = maju01(t, LEPAS, 0.4, halus);
  const lama = lintasan(t, [[LEPAS + 0.35, { x: 62, y: 132, r: 0 }], [LEPAS + 0.95, { x: 560, y: -60, r: 70 }, 40]]);
  const baru = maju01(t, TEMPEL - 0.35, 0.35, cepat);
  const tembus = 0.92 * maju01(t, 26.4, 0.55, halus);
  const keluar = maju01(t, 27.25, 0.55, halus);
  const coret = taruh(t, 24.05, 0.35) * (1 - maju01(t, 26.05, 0.25));
  const turun = 1500 * pergi;
  // surat di dalam dus lalu maju ke depan; koordinat panggung supaya tulisannya tajam saat besar
  const surat = { x: 200, y: 790 - 235 * keluar, s: 0.62 + 0.5 * keluar };
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${turun}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1000 * (1 - maju01(t, 21.0, 0.4))}px)` }}><Meja /></div>
      <Benda z={2} p={{ x: 70 + 1100 * (1 - masuk), y: 580, s: 2 }} w={440} h={360} asal="0 0">
        <Dus tembus={tembus} label={baru > 0 ? <div style={{ transform: `scale(${1 + 1.1 * (1 - baru)}) rotate(${-12 * (1 - baru)}deg)`, opacity: Math.min(1, baru * 3) }}><LabelKirim pengirim="Butik Aisyah" sorot={maju01(t, 23.1, 0.35)} /></div> : <span />} />
        {t < LEPAS + 1 ? (
          <Benda p={{ ...lama, s: 1 }} w={316} h={200} asal="50% 50%">
            {/* terkelupas: ditarik dari pojok kanan bawah */}
            <div style={{ transform: `perspective(700px) rotate3d(1, -1, 0, ${kelupas * 48}deg)`, transformOrigin: "0 0" }}><LabelKirim pengirim="Toko Sari" sorot={0.72 * (1 - kelupas)} /></div>
          </Benda>
        ) : null}
      </Benda>
      {coret > 0 ? <Benda z={5} p={{ x: 130, y: 1330, s: coret }} w={760} h={140}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 140, borderRadius: 16, backgroundColor: warna.kertas, fontSize: 54, display: "flex", alignItems: "center", justifyContent: "center", gap: 30, boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)" }}><span style={{ position: "relative" }}>Toko Sari<span style={{ position: "absolute", left: -8, top: 32, height: 9, width: `${108 * maju01(t, 24.75, 0.35)}%`, backgroundColor: "#A33A2C", borderRadius: 5 }} /></span><span style={{ color: warna.navy, opacity: maju01(t, 25.0, 0.25) }}>tidak dicetak</span></div></Benda> : null}
      {tembus > 0 ? <Benda z={4} p={{ ...surat, o: maju01(t, 26.45, 0.4) }} w={620} h={700} asal="50% 0"><SuratJalan hHarga={maju01(t, HAPUS[0], 0.55, lurus)} hTagihan={maju01(t, HAPUS[1], 0.55, lurus)} hAdmin={maju01(t, HAPUS[2], 0.55, lurus)} /></Benda> : null}
      {["harga", "tagihan", "nama admin"].map((s, i) => {
        const p = taruh(t, HAPUS[i] + 0.35, 0.3);
        return p > 0 ? <Benda key={s} z={6} p={{ x: [60, 330, 620][i], y: 1390, s: p }} w={[250, 270, 340][i]} h={104}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 104, borderRadius: 14, backgroundColor: warna.navyLembut, color: warna.navy, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", boxShadow: "0 18px 30px -12px rgba(8,6,40,0.8)" }}>Tanpa {s}</div></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Ajakan: deretan dus atas nama reseller ─────────────────────────

const RESELLER = [["Butik Aisyah", "Rina, Bandung"], ["Gamis Nia", "Wati, Solo"], ["Rumah Sekar", "Dewi, Medan"], ["Hijab Dara", "Lina, Malang"], ["Tunik Mela", "Yuni, Bogor"], ["Butik Rosa", "Tari, Jambi"]];
const Deretan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.8) return null;
  return (
    <>
      <Meja />
      {RESELLER.map(([nama, kepada], i) => {
        const d = 32.15 + i * 0.22;
        const p = maju01(t, d, 0.36);
        return p <= 0 ? null : <Benda key={nama} z={i < 3 ? 2 : 3} p={{ x: 30 + (i % 2) * 500 + (i % 2 ? 1100 : -900) * (1 - p), y: 600 + Math.floor(i / 2) * 300, s: 1.04 }} w={440} h={360} asal="0 0"><Dus pengirim={nama} kepada={kepada} /></Benda>;
      })}
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 33.4, 1.6, halus);
  const getar = sentakan(t, 7.0, 7) + sentakan(t, TEMPEL, 18) + RESELLER.reduce((n, _, i) => n + sentakan(t, 32.47 + i * 0.22, 6), 0) + sentakan(t, 13.95, 6);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Perjalanan t={t} />
      <Dibuka t={t} />
      <HpAisyah t={t} />
      <GantiLabel t={t} />
      <Deretan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["cap", 0.05, 0.3], ["sedot", 0.95, 0.16, 1.2], ["sedot", 2.65, 0.16], ["ketuk", 3.75, 0.28], ["sedot", 4.15, 0.14], ["jatuh", 5.1, 0.32, 1.1], ["sedot", 5.95, 0.2, 0.85], ["jatuh", 6.95, 0.45], ["langkah", 7.05, 0.26],
  ["kertas", 8.75, 0.45, 0.8], ["ketuk", 10.2, 0.3], ["kertas", 11.75, 0.45], ["cap", 13.65, 0.34], ["salah", 13.95, 0.2],
  ["sedot", 14.8, 0.16], ["saklar", KLIK, 0.5], ...Array.from({ length: 8 }, (_, i) => ["ketuk", KETIK[0] + i * 0.105, 0.24, 1.35] as EfekSuara),
  ["sedot", 20.95, 0.16], ["kertas", LEPAS, 0.6, 0.75], ["sedot", LEPAS + 0.4, 0.2, 1.2], ["cap", TEMPEL, 0.65], ["langkah", 24.05, 0.26], ["kertas", 24.75, 0.32, 1.2],
  ["sedot", 26.4, 0.22, 0.8], ["kertas", 27.25, 0.34], ...HAPUS.flatMap((d, i) => [["kertas", d, 0.38, 1.25] as EfekSuara, ["bip", d + 0.4, 0.22, 1 + i * 0.1] as EfekSuara]),
  ["sedot", 31.75, 0.16], ...RESELLER.map((_, i) => ["jatuh", 32.45 + i * 0.22, 0.32, 1 + i * 0.05] as EfekSuara),
];

export const DropshipNamaTokoPusat: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.6} baris={["Dropship, nama", "toko pusat kelihatan?"]} stabilo="pusat" ukuran={84} />
      <Judul t={t} dari={2.9} sampai={8.0} baris={["Barang toko Sari,", "dijual Butik Aisyah"]} ukuran={94} />
      <Judul t={t} dari={8.35} sampai={14.75} baris={["Dibuka pembeli,", "harga grosir terlihat"]} stabilo="terlihat" ukuran={90} />
      <Judul t={t} dari={15.15} sampai={20.85} baris={["Nyalakan dropship,", "isi nama pengirim"]} ukuran={94} />
      <Judul t={t} dari={21.2} sampai={26.0} baris={["Labelnya jadi", "Butik Aisyah"]} ukuran={104} />
      <Judul t={t} dari={26.35} sampai={31.7} baris={["Surat jalannya", "juga aman"]} stabilo="aman" ukuran={104} />
      <Judul t={t} dari={32.2} sampai={A.akhir + 1} baris={["Kirim atas", "nama reseller"]} stabilo="reseller" ukuran={104} />
      <BarisAjakan t={t} pada={34.95} />
      <Audio src={staticFile("suara/konten/R15-dropship-nama-toko-pusat-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
