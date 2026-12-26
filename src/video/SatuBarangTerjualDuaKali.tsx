/**
 * R10 · Satu barang, terjual dua kali — naskah: `naskah/R10-satu-barang-terjual-dua-kali.md`. Episode 10 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: layar terbelah toko dan online, lalu garis tengahnya
 * tergulung dan kedua sisi jadi satu rak dengan satu angka stok.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, LayarLaptop, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, Cap, JamDinding, Kardus, LampuMeja, lintasan, maju01, Orang, type RautSari, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { Gamis, KartuAngka, Lengan, MERAH } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R10-satu-barang-terjual-dua-kali-narasi-laras.mp3` (36,73 dtk). */
const A = { masalah: 2.7, puncak: 10.35, balik: 16.25, cara: 20.1, hasil: 25.4, ajakan: 31.7, akhir: 37.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SATU_BARANG = durasiDenganOutro(DURASI_ISI);

const PRODUK = { nama: "Gamis Safira", varian: "Dusty, L", harga: 150_000 } as const;
const TENGAH = 510; // tengah zona aman
const SCAN = 21.05;
const BAYAR = 22.4;

// ───────────────────────── Layar terbelah ─────────────────────────

/** Dua sisi layar. `gulung` 0..1 = garis tengah tergulung dari bawah ke atas. */
const Belah: React.FC<{ t: number }> = ({ t }) => {
  if (t > 19.2) return null;
  const g = maju01(t, 17.95, 0.7, halus);
  const o = 1 - maju01(t, 18.5, 0.5);
  const tinggi = 1920 * (1 - g);
  return (
    <>
      <div style={{ position: "absolute", left: -200, width: TENGAH + 200, top: -200, height: 2400, backgroundColor: warna.navyTerang, opacity: 0.42 * o }} />
      <div style={{ position: "absolute", left: TENGAH - 6, width: 12, top: 490, height: Math.max(0, tinggi - 490), borderRadius: 6, backgroundColor: warna.kertas }} />
      {g > 0 && tinggi > 500 ? <div style={{ position: "absolute", left: TENGAH - 44, top: tinggi - 44, width: 88, height: 88, boxSizing: "border-box", borderRadius: 44, border: `14px solid ${warna.kertas}`, backgroundColor: warna.mailerTua, transform: `rotate(${-g * 900}deg)` }}><div style={{ width: 30, height: 12, marginLeft: 28, marginTop: 24, backgroundColor: warna.kertas }} /></div> : null}
    </>
  );
};

const LabelSisi: React.FC<{ children: string; p: number; x: number; y: number }> = ({ children, p, x, y }) =>
  p <= 0 ? null : (
    <Benda p={{ x, y, s: p }} w={380} h={92} z={6}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 92, borderRadius: 14, backgroundColor: warna.kertas, color: warna.navy, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 34px -16px rgba(8,6,40,0.85)" }}>{children}</div>
    </Benda>
  );

/** Hook: satu gamis ditarik dua tangan. */
const Rebutan: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3) return null;
  const tarik = Math.sin(t * 7.5) * 34 * (1 - maju01(t, 2.3, 0.2));
  const lepas = maju01(t, 2.35, 0.4, cepat);
  const w = 640;
  return (
    <>
      <div style={{ position: "absolute", left: TENGAH - w / 2 + tarik, top: 560, transform: `skewX(${-tarik * 0.13}deg) rotate(${tarik * 0.07}deg)`, opacity: 1 - lepas }}><Gamis w={w} /></div>
      <Benda z={4} p={{ x: -236 + tarik * 1.05 - 600 * lepas, y: 862, r: 3 }} w={560} h={130}><Lengan baju="olive" /></Benda>
      <Benda z={4} p={{ x: 696 + tarik * 1.05 + 600 * lepas, y: 862, r: -3 }} w={560} h={130}><Lengan baju="mocca" kiri /></Benda>
      <LabelSisi x={90} y={1370} p={1 - lepas}>Di toko</LabelSisi>
      <LabelSisi x={550} y={1370} p={1 - lepas}>Di online</LabelSisi>
    </>
  );
};

// ───────────────────────── Halaman produk di HP ─────────────────────────

const LayarProduk: React.FC<{ stok: number; klik: number; t: number }> = ({ stok, klik, t }) => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.kertas, overflow: "hidden" }}>
    <KepalaToko judul="Toko online" />
    <div style={{ height: 520, display: "flex", justifyContent: "center", backgroundColor: "#EFE7DC" }}><Gamis w={450} /></div>
    <div style={{ padding: "26px 34px" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 60 }}>{PRODUK.nama}</div>
      <div style={{ ...gayaJudul, fontSize: 64, color: warna.navy }}>{rp(PRODUK.harga)}</div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, marginTop: 20, whiteSpace: "nowrap", color: stok ? "#33723F" : MERAH }}>{stok ? `Stok tersedia: ${stok} pcs` : "Stok varian ini habis"}</div>
      <div style={{ position: "relative", marginTop: 26, transform: `scale(${1 - 0.05 * Math.sin(maju01(t, klik, 0.25, lurus) * Math.PI)})` }}>
        <TombolHP aktif={stok > 0} tinggi={120} style={{ fontSize: 50 }}>Tambah ke Keranjang</TombolHP>
        <div style={{ position: "absolute", left: "70%", top: "60%" }}><TitikKlik t={t} klik={klik} /></div>
      </div>
    </div>
  </div>
);

// ───────────────────────── Masalah: laku di toko, lima menit kemudian dipesan di online ─────────────────────────

const DuaSisi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 10.9) return null;
  const pergi = maju01(t, 10.2, 0.4, cepat);
  const masuk = maju01(t, 2.75, 0.45);
  const orang = lintasan(t, [[4.2, { x: -330, y: 900 }], [4.8, { x: 128, y: 900 }], [5.35, { x: 128, y: 900 }], [6.35, { x: -420, y: 900 }]]);
  const diambil = maju01(t, 4.85, 0.35, halus);
  const gamis = t < 4.85 ? { x: 110, y: 606 } : { x: 110 + (orang.x - 128), y: 606 + 500 * diambil };
  const jam = maju01(t, 6.55, 1.05, halus);
  const pJam = taruh(t, 6.3, 0.35) - maju01(t, 7.75, 0.25);
  const chat = taruh(t, 8.95, 0.35);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-700 * pergi - 700 * (1 - masuk)}px)` }}>
        <div style={{ position: "absolute", left: 60, width: 400, top: 634, height: 14, borderRadius: 7, backgroundColor: warna.mailerTua }} />
        <Benda p={{ x: 110, y: 606, r: t > 4.85 && t < 6.5 ? Math.sin((t - 4.85) * 16) * 9 * (1 - (t - 4.85) / 1.65) : 0 }} w={300} h={340} asal="50% 8%"><Gamis baju={false} /></Benda>
        <div style={{ position: "absolute", left: 0, top: 0, width: TENGAH - 6, height: 1920, overflow: "hidden" }}>
          <Benda p={orang} w={220} h={250} asal="0 0"><div style={{ transform: "scale(1.25)", transformOrigin: "50% 0" }}><Orang warnaKain="olive" baju="mocca" badan={500} /></div></Benda>
          {t < 6.5 ? <Benda z={2} p={gamis} w={300} h={340}><Gamis /></Benda> : null}
        </div>
      </div>
      <Benda z={2} p={{ x: 548 + 700 * pergi + 700 * (1 - masuk), y: 560, s: 0.6 }} w={660} h={1360} asal="0 0"><LayarHP jam={t > 7.55 ? "14.05" : "14.00"} latarLayar={warna.kertas}><LayarProduk stok={1} klik={8.8} t={t} /></LayarHP></Benda>
      {pJam > 0 ? <Benda z={8} p={{ x: TENGAH - 105, y: 860, s: 1.35 * pJam }} w={210} h={210}><JamDinding jam={14 + jam / 12} detik={jam * 300} /></Benda> : null}
      {pJam > 0.5 ? <Benda z={8} p={{ x: TENGAH - 220, y: 1125, s: Math.min(1, pJam) }} w={440} h={84}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 84, borderRadius: 12, backgroundColor: warna.stabilo, color: warna.tinta, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>5 menit kemudian</div></Benda> : null}
      {chat > 0 ? <Benda z={7} p={{ x: 536 + 700 * pergi, y: 700, s: 0.5 + 0.5 * chat, o: Math.min(1, chat * 3) }} w={420} h={170}><div style={{ width: 420, boxSizing: "border-box", padding: "20px 26px 24px", borderRadius: 20, backgroundColor: warna.stabilo, boxShadow: "0 26px 44px -16px rgba(8,6,40,0.9)" }}><div style={{ ...gayaJudul, fontSize: 50 }}>Pesanan baru</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 4 }}>{PRODUK.nama}, 1 pcs</div></div></Benda> : null}
      <LabelSisi x={70 - 700 * pergi} y={1390} p={taruh(t, 5.6, 0.3)}>Sudah laku</LabelSisi>
      <LabelSisi x={556 + 700 * pergi} y={1390} p={taruh(t, 9.35, 0.3)}>Dipesan lagi</LabelSisi>
    </>
  );
};

// ───────────────────────── Puncak: dua pembeli, satu barang ─────────────────────────

const Protes: React.FC<{ baris: string[]; kiri?: boolean }> = ({ baris, kiri }) => (
  <div style={{ width: 300, boxSizing: "border-box", padding: "16px 0 22px", textAlign: "center", backgroundColor: warna.kertas, borderRadius: kiri ? "30px 30px 30px 8px" : "30px 30px 8px 30px", boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)", ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.12 }}>{baris.map((b) => <div key={b}>{b}</div>)}</div>
);

const KEMBALI = [14.75, 15.05, 15.35];
const DuaPembeli: React.FC<{ t: number }> = ({ t }) => {
  if (t < 10.2 || t > 16.9) return null;
  const turun = maju01(t, 16.05, 0.5, cepat) * 1300;
  const gerak = t > 11.8 ? Math.sin(t * 13) * 5 : 0;
  const k1 = taruh(t, 11.95, 0.3);
  const k2 = taruh(t, 12.35, 0.3);
  const minta = maju01(t, 13.7, 0.3) * (1 - maju01(t, 14.6, 0.3));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${turun}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1120, overflow: "hidden" }}>
        <Benda p={{ x: 70 - 500 * (1 - maju01(t, 10.4, 0.4)) + gerak, y: 790 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="mocca" badan={300} kesal={t > 11.8} /></Benda>
        <Benda p={{ x: 730 + 600 * (1 - maju01(t, 11.5, 0.4)) - gerak, y: 790 }} w={220} h={250} asal="0 0"><Orang warnaKain="sage" baju="krem" badan={300} kesal={t > 11.8} /></Benda>
      </div>
      <SariPanggung t={t} p={{ x: 335, y: 690 + 30 * minta + 700 * (1 - maju01(t, 10.4, 0.4)), s: 1.28 }} raut={t < 13.4 ? "kaget" : "lelah"} lirik={t < 13.4 ? Math.sin(t * 9) : 0.8} miring={10 * minta} tepuk={maju01(t, 12.6, 0.25) * (1 - maju01(t, 13.5, 0.25))} />
      <Meja />
      {k1 > 0 ? <Benda z={4} p={{ x: 62, y: 580, s: k1 }} w={300} h={150}><Protes baris={["Sudah saya", "bayar"]} kiri /></Benda> : null}
      {k2 > 0 ? <Benda z={4} p={{ x: 660, y: 580, s: k2 }} w={300} h={150}><Protes baris={["Saya juga", "sudah bayar"]} /></Benda> : null}
      <Benda z={3} p={{ x: 290, y: 1000 - (1 - maju01(t, 10.55, 0.3, cepat)) * 60, s: 0.74, o: maju01(t, 10.5, 0.12) }} w={440} h={360} asal="50% 0"><Kardus buka={1} isi="" judul="KOSONG" /></Benda>
      <Benda z={4} p={{ x: 70, y: 1290, s: taruh(t, 10.7, 0.35) }} w={400} h={200}><KartuAngka judul="Barangnya" angka="1" w={400} h={200} ukuran={120} /></Benda>
      <Benda z={4} p={{ x: 550, y: 1290, s: taruh(t, 11.85, 0.35) }} w={400} h={200}><KartuAngka judul="Yang beli" angka="2" w={400} h={200} ukuran={120} merah /></Benda>
      {KEMBALI.map((d, i) => {
        const u = maju01(t, d, 0.5, halus);
        return u > 0 && u < 1 ? <Benda key={d} z={6} p={{ x: 400 + 330 * u, y: 1080 - 190 * u - 180 * Math.sin(u * Math.PI), r: 14 * (i - 1) + 20 * u, s: 1.1 - 0.35 * u }} w={220} h={120}><Uang nominal="Rp50.000" /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Kejutan: satu rak, satu angka ─────────────────────────

const RAK_Y = 560;
const SATU = 18.65;
const SatuRak: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.3 || t > 20.7) return null;
  const masuk = maju01(t, 16.45, 0.5);
  const rapat = maju01(t, 18.3, 0.4, cepat);
  const naik = maju01(t, 19.95, 0.45, cepat);
  const celah = 46 * (1 - rapat);
  const angka = taruh(t, SATU + 0.35, 0.35);
  const gs = [{ x: 100, pada: 16.7 }, { x: 670, pada: 16.85 }, { x: 385, pada: SATU }];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1500 * naik}px)` }}>
      <div style={{ position: "absolute", left: 60 - 600 * (1 - masuk), width: 450 - celah, top: RAK_Y + 26, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />
      <div style={{ position: "absolute", left: TENGAH + celah + 600 * (1 - masuk), width: 450 - celah, top: RAK_Y + 26, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />
      {gs.map((g, i) => {
        const m = i === 2 ? maju01(t, g.pada, 0.3, cepat) : masuk;
        if (m <= 0) return null;
        const ayun = Math.sin((t - SATU) * 11) * 8 * Math.max(0, 1 - (t - SATU) / 1.1) * (t > SATU ? 1 : 0);
        return <Benda key={i} p={{ x: g.x + (i === 2 ? 0 : (i ? 600 : -600) * (1 - m)), y: RAK_Y - (i === 2 ? 700 * (1 - m) : 0), r: ayun }} w={250} h={283} asal="50% 10%"><Gamis w={250} /></Benda>;
      })}
      {rapat < 1 ? (
        <>
          <Benda p={{ x: 90 + 145 * rapat, y: 930, s: taruh(t, 17.5, 0.3), o: 1 - rapat * 0.6 }} w={380} h={300}><KartuAngka judul="Stok di kasir" angka="1" w={380} h={300} ukuran={180} ukuranJudul={48} /></Benda>
          <Benda p={{ x: 550 - 145 * rapat, y: 930, s: taruh(t, 17.9, 0.3), o: 1 - rapat * 0.6 }} w={380} h={300}><KartuAngka judul="Stok di online" angka="4" w={380} h={300} ukuran={180} ukuranJudul={48} /></Benda>
        </>
      ) : (
        <Benda z={5} p={{ x: 160, y: 930, s: 0.9 + 0.1 * angka }} w={700} h={400}><KartuAngka judul="Stok kasir dan online" angka="3" w={700} h={400} ukuran={270} ukuranJudul={58} sorot /></Benda>
      )}
    </div>
  );
};

// ───────────────────────── Caranya: scan, Bayar, dua angka turun ─────────────────────────

const LayarKasir: React.FC<{ t: number }> = ({ t }) => {
  const isi = maju01(t, SCAN + 0.05, 0.2);
  const sudah = t > BAYAR + 0.1;
  return (
    <div style={{ padding: "18px 24px", backgroundColor: warna.mailer, height: 480, boxSizing: "border-box" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 72, borderRadius: 10, backgroundColor: warna.kertas, border: `3px solid ${warna.navy}`, padding: "0 20px", display: "flex", alignItems: "center", fontSize: 38, color: isi ? warna.tinta : tintaPudar(0.5) }}>{isi ? "GS-DUSTY-L" : "Scan barang"}</div>
      <div style={{ marginTop: 16, height: 158, borderRadius: 10, backgroundColor: warna.kertas, padding: "16px 22px", boxSizing: "border-box", opacity: isi, transform: `translateY(${(1 - isi) * 26}px)` }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, whiteSpace: "nowrap" }}>{PRODUK.nama}</div>
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42, display: "flex", justifyContent: "space-between" }}><span>{PRODUK.varian} · 1 pcs</span><b>{rp(PRODUK.harga)}</b></div>
      </div>
      <div style={{ position: "relative", marginTop: 18, transform: `scale(${1 - 0.05 * Math.sin(maju01(t, BAYAR, 0.25, lurus) * Math.PI)})` }}>
        <TombolHP tinggi={118} style={{ fontSize: 58, backgroundColor: sudah ? "#33723F" : warna.navy }}>{sudah ? "Terbayar" : "Bayar"}</TombolHP>
        <div style={{ position: "absolute", left: "66%", top: "58%" }}><TitikKlik t={t} klik={BAYAR} /></div>
      </div>
    </div>
  );
};

const Scan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 20 || t > 25.9) return null;
  const naik = maju01(t, 20.05, 0.45);
  const pergi = maju01(t, 25.3, 0.45, cepat);
  const kena = 24.35;
  const stok = t > kena ? 2 : 3;
  const denyut = 0.09 * Math.sin(maju01(t, kena, 0.4, lurus) * Math.PI);
  const gamis = lintasan(t, [[20.1, { x: -400, y: 640 }], [20.6, { x: 10, y: 640 }], [21.5, { x: 10, y: 640 }], [22.0, { x: -420, y: 640 }]]);
  const sinar = t > SCAN - 0.25 && t < SCAN + 0.15;
  const garis = maju01(t, 22.95, 1.3, lurus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - naik) * 1500 + pergi * 1500}px)` }}>
      <Benda p={{ x: 130, y: 510 }} w={760} h={600}><LayarLaptop lebar={760} tinggi={590} situs="Kasir"><LayarKasir t={t} /></LayarLaptop></Benda>
      <Benda z={4} p={gamis} w={250} h={283}><Gamis w={250} /><div style={{ position: "absolute", left: 82, top: 150, width: 96, height: 62, borderRadius: 6, backgroundColor: warna.kertas, padding: 8, boxSizing: "border-box", display: "flex", gap: 4 }}>{[6, 3, 8, 3, 5, 8, 3, 6, 4].map((w, i) => <span key={i} style={{ width: w, height: 46, backgroundColor: warna.tinta }} />)}</div>{sinar ? <div style={{ position: "absolute", left: 66, top: 176, width: 128, height: 9, borderRadius: 5, backgroundColor: "#E0322B" }} /> : null}</Benda>
      {/* dua angka stok, tersambung garis yang menyala bersamaan */}
      <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
        {[270, 750].map((x) => <path key={x} d={`M510 1130 L510 1180 L${x} 1180 L${x} 1240`} fill="none" stroke={warna.stabilo} strokeWidth="10" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - garis} opacity={garis > 0 ? 1 : 0} />)}
      </svg>
      <Benda z={3} p={{ x: 60, y: 1230, s: 1 + denyut }} w={420} h={270}><KartuAngka judul="Stok di kasir" angka={stok} w={420} h={270} ukuran={170} ukuranJudul={46} sorot={t > kena} /></Benda>
      <Benda z={3} p={{ x: 540, y: 1230, s: 1 + denyut }} w={420} h={270}><KartuAngka judul="Stok di online" angka={stok} w={420} h={270} ukuran={170} ukuranJudul={46} sorot={t > kena} /></Benda>
    </div>
  );
};

// ───────────────────────── Hasil: barang terakhir laku, di online langsung habis ─────────────────────────

const HABIS = 28.5;
const Terakhir: React.FC<{ t: number }> = ({ t }) => {
  if (t < 25.4 || t > 32.4) return null;
  const hp = lintasan(t, [[25.55, { x: 470, y: 2000, s: 0.74, r: 5 }], [26.1, { x: 470, y: 540, s: 0.74 }], [31.55, { x: 470, y: 540, s: 0.74 }], [32.1, { x: 1300, y: 640, s: 0.74, r: 8 }]]);
  const rak = maju01(t, 25.6, 0.45) * (1 - maju01(t, 31.55, 0.35, cepat));
  const tangan = lintasan(t, [[26.3, { x: -760, y: 690 }], [26.75, { x: -420, y: 690 }], [26.95, { x: -420, y: 690 }], [27.6, { x: -900, y: 690 }]]);
  const ambil = Math.max(0, tangan.x < -420 && t > 26.95 ? tangan.x + 420 : 0) || (t > 26.95 ? tangan.x + 420 : 0);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-600 * (1 - rak)}px)` }}>
        <div style={{ position: "absolute", left: -40, width: 470, top: 576, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />
        <Benda p={{ x: 130, y: 550, r: t > 26.95 ? Math.sin((t - 26.95) * 15) * 9 * Math.max(0, 1 - (t - 26.95) / 1.4) : 0 }} w={250} h={283} asal="50% 10%"><Gamis w={250} baju={false} /></Benda>
        {t < 27.7 ? <Benda p={{ x: 130 + ambil, y: 550 }} w={250} h={283}><Gamis w={250} /></Benda> : null}
        <Benda z={3} p={tangan} w={560} h={130}><Lengan baju="mocca" /></Benda>
      </div>
      <Benda z={4} p={hp} w={660} h={1360} asal="0 0"><LayarHP jam="15.10" latarLayar={warna.kertas}><LayarProduk stok={t > HABIS ? 0 : 1} klik={30.55} t={t} /></LayarHP></Benda>
      {t > HABIS && t < 31.7 ? <Benda z={6} p={{ x: 560, y: 760, s: 1 }} w={320} h={120}><div style={{ display: "inline-block", padding: "16px 20px", backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 10, transform: `scale(${1.9 - 0.9 * maju01(t, HABIS, 0.18, cepat)})` }}><Cap p={1} miring={-6} ukuran={92}>Habis</Cap></div></Benda> : null}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = lintasan(t, [[27.7, { x: 70, y: 1700, s: 1.2 }], [28.3, { x: 70, y: 760, s: 1.2 }], [31.6, { x: 70, y: 760, s: 1.2 }], [32.2, { x: 335, y: 650, s: 1.32 }]]);
  const raut: RautSari = t > 28.6 ? "senang" : "biasa";
  const getar = sentakan(t, 10.85, 8) + sentakan(t, SATU + 0.3, 16) + sentakan(t, HABIS + 0.15, 9);
  const meja = 1000 * (1 - maju01(t, 27.7, 0.5));
  const gamisLipat = maju01(t, 32.5, 0.5);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Belah t={t} />
      <Rebutan t={t} />
      <DuaSisi t={t} />
      <DuaPembeli t={t} />
      <SatuRak t={t} />
      <Scan t={t} />
      {t > 27.6 ? (
        <>
          {t > 31.7 ? <Benda p={lintasan(t, [[31.8, { x: 1500, y: 704 }], [32.4, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
          <SariPanggung t={t} p={sari} raut={raut} lirik={t < 31.6 ? 1 : 0} />
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${meja}px)` }}><Meja /></div>
        </>
      ) : null}
      <Terakhir t={t} />
      {gamisLipat > 0 ? (
        <>
          <Benda z={1} p={{ x: 90 - 500 * (1 - gamisLipat), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
          <Benda z={2} p={{ x: 160, y: 1240 + 700 * (1 - gamisLipat) }} w={700} h={240}><KartuAngka judul="Stok kasir dan online" angka="Satu stok" w={700} h={240} ukuran={110} ukuranJudul={50} /></Benda>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 5 }, (_, i) => ["kertas", 0.05 + i * 0.42, 0.3, 0.75 + (i % 2) * 0.12] as EfekSuara),
  ["sedot", 2.4, 0.16], ["langkah", 4.8, 0.26, 0.9], ["kertas", 4.95, 0.35], ["langkah", 5.6, 0.32],
  ...Array.from({ length: 7 }, (_, i) => ["ketuk", 6.55 + i * 0.15, 0.2, 1.3] as EfekSuara), ["bip", 8.8, 0.2], ["langkah", 8.95, 0.42, 1.1], ["langkah", 9.35, 0.32],
  ["jatuh", 10.8, 0.5], ["langkah", 11.85, 0.36, 0.8], ["langkah", 11.95, 0.3], ["langkah", 12.35, 0.3, 1.15], ...KEMBALI.map((d) => ["kertas", d, 0.36, 1.15] as EfekSuara),
  ["sedot", 16.1, 0.2], ["langkah", 17.5, 0.28], ["langkah", 17.9, 0.28, 1.1], ["sedot", 18.0, 0.22, 0.9], ["jatuh", SATU + 0.25, 0.6, 0.85], ["cap", SATU + 0.4, 0.3],
  ["bip", SCAN, 0.4], ["ketuk", BAYAR, 0.5], ["cap", 24.35, 0.3], ["sedot", 25.35, 0.14],
  ["kertas", 26.95, 0.36], ["cap", HABIS + 0.15, 0.55], ["ketuk", 30.55, 0.3], ["salah", 30.62, 0.12], ["jatuh", 32.9, 0.2, 1.2],
];

export const SatuBarangTerjualDuaKali: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.45} baris={["Satu barang,", "terjual dua kali?"]} stabilo="dua" ukuran={104} />
      <Judul t={t} dari={2.7} sampai={10.1} baris={["Laku di toko,", "dipesan di online"]} ukuran={96} />
      <Judul t={t} dari={A.puncak} sampai={16.0} baris={["Barangnya satu,", "yang beli dua"]} stabilo="dua" ukuran={100} />
      <Judul t={t} dari={16.4} sampai={19.95} baris={["Kasir dan online,", "satu stok"]} ukuran={98} />
      <Judul t={t} dari={20.15} sampai={25.25} baris={["Scan, lalu Bayar,", "stok ikut turun"]} ukuran={98} />
      <Judul t={t} dari={25.55} sampai={31.5} baris={["Laku di kasir,", "habis di online"]} stabilo="habis" ukuran={100} />
      <Judul t={t} dari={31.8} sampai={A.akhir + 1} baris={["Stoknya masih", "dicatat terpisah?"]} stabilo="terpisah?" ukuran={98} />
      <BarisAjakan t={t} pada={34.6} />
      <Audio src={staticFile("suara/konten/R10-satu-barang-terjual-dua-kali-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
