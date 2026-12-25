/**
 * R04 · "Kak, barangku sampai mana?" — naskah: `naskah/R04-barangku-sampai-mana.md`. Episode 4 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: satu klik Submit ke Produksi, lalu semua gelembung
 * pertanyaan yang mengepung Sari meletus bergantian.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Baju, Benda, BukuKecil, CangkirTeh, Karung, LabelOrang, LampuMeja, lintasan, maju01, taruh, TitikKlik, type RautSari } from "../komponen/analogi";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Lonceng, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R04-barangku-sampai-mana-narasi-laras.mp3` (40,07 dtk). */
const A = { masalah: 3.6, puncak: 10.65, balik: 14.5, notif: 19.7, datang: 25.1, hasil: 30.9, ajakan: 36.0, akhir: 40.4 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_BARANGKU = durasiDenganOutro(DURASI_ISI);
const KLIK = { submit: 18.0, ready: 27.0, keep: 33.75 } as const;
const PRODUK = "Gamis Safira";

// ───────────────────────── Gelembung pertanyaan (adegan 1–4) ─────────────────────────

const LEBAR_TANYA = 424;
const TINGGI_TANYA = 210;
const Tanya = memo<{ nama: string; kanan?: boolean }>(({ nama, kanan = false }) => (
  <div style={{ width: LEBAR_TANYA, height: TINGGI_TANYA, boxSizing: "border-box", padding: "18px 30px 0", backgroundColor: warna.kertas, borderRadius: kanan ? "34px 34px 8px 34px" : "34px 34px 34px 8px", boxShadow: "0 26px 46px -18px rgba(8,6,40,0.85)" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 32, color: warna.navy }}>{nama}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.12, marginTop: 6, whiteSpace: "nowrap" }}>Kak, barangku<br />sampai mana?</div>
  </div>
));
Tanya.displayName = "Tanya";

/** `tepi` = geser saat HP admin naik di tengah, supaya layarnya tidak tertutup. */
type IsiTanya = { nama: string; x: number; y: number; r: number; pada: number; pergi?: number; tepi?: [number, number] };
/** Tiga yang sudah ada sejak frame 0, lalu tersapu. */
const TANYA_HOOK: IsiTanya[] = [
  { nama: "Butik Aisyah", x: 24, y: 560, r: -5, pada: -1, pergi: 2.95 },
  { nama: "Omah Batik", x: 640, y: 640, r: 4, pada: -1, pergi: 3.03 },
  { nama: "Kios Melati", x: 330, y: 1060, r: -2, pada: 0.9, pergi: 3.11 },
];
/** Satu orang dulu, lalu lima orang lagi; sisanya menumpuk di puncak masalah. Urutan letus = urutan daftar. */
const TANYA: IsiTanya[] = [
  { nama: "Gamis Nia", x: 20, y: 560, r: -4, pada: 3.75, tepi: [-154, 0] },
  { nama: "Rumah Sekar", x: 640, y: 540, r: 4, pada: 7.95, tepi: [164, 0] },
  { nama: "Griya Hana", x: 648, y: 780, r: -3, pada: 8.35, tepi: [156, 0] },
  { nama: "Toko Salma", x: 10, y: 800, r: 3, pada: 8.75, tepi: [-144, 0] },
  { nama: "Dinda Store", x: 600, y: 1010, r: 4, pada: 9.15, tepi: [204, 20] },
  { nama: "Hijab Rania", x: 60, y: 1030, r: -4, pada: 9.55, tepi: [-194, 20] },
  { nama: "Kios Melati", x: 336, y: 820, r: 2, pada: 11.1, tepi: [-190, 470] },
  { nama: "Omah Batik", x: 320, y: 466, r: -3, pada: 11.4, tepi: [0, -4] },
  { nama: "Butik Aisyah", x: 330, y: 1190, r: -2, pada: 11.7, tepi: [100, 130] },
  { nama: "Toko Mutiara", x: -60, y: 1240, r: 5, pada: 12.0, tepi: [-74, 20] },
  { nama: "Azka Store", x: 690, y: 1230, r: -5, pada: 12.3, tepi: [124, 20] },
];
const letus = (i: number) => KLIK.submit + 0.14 + i * 0.125;

/** Percikan saat gelembung meletus: garis pendek melebar dari tengahnya. */
const Letusan: React.FC<{ t: number; pada: number; x: number; y: number }> = ({ t, pada, x, y }) => {
  const p = maju01(t, pada, 0.32);
  if (t < pada || p >= 1) return null;
  return (
    <svg width="600" height="500" viewBox="-300 -250 600 500" style={{ position: "absolute", left: x - 300, top: y - 250, overflow: "visible" }} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const dalam = 70 + 130 * p;
        const luar = dalam + 62 * (1 - p);
        return <line key={i} x1={Math.cos(a) * dalam * 1.35} y1={Math.sin(a) * dalam} x2={Math.cos(a) * luar * 1.35} y2={Math.sin(a) * luar} stroke={i % 3 ? warna.kertas : warna.stabilo} strokeWidth="13" strokeLinecap="round" />;
      })}
    </svg>
  );
};

const SemuaTanya: React.FC<{ t: number; daftar: IsiTanya[] }> = ({ t, daftar }) => (
  <>
    {daftar.map((c, i) => {
      if (t < c.pada) return null;
      const muncul = taruh(t, c.pada, 0.3);
      if (c.pergi) {
        const u = maju01(t, c.pergi, 0.4, cepat);
        if (u >= 1) return null;
        return <Benda key={i} p={{ x: c.x + (c.x < 300 ? -900 : 900) * u, y: c.y, r: c.r + 12 * u, s: 0.4 + 0.6 * muncul }} w={LEBAR_TANYA} h={TINGGI_TANYA}><Tanya nama={c.nama} kanan={c.x > 500} /></Benda>;
      }
      const pada = letus(i);
      const besar = maju01(t, pada - 0.09, 0.09);
      const ayun = Math.sin(t * 2.2 + i * 1.7) * 4;
      // HP admin naik lewat tengah: gelembung menepi
      const minggir = maju01(t, A.balik + 0.1, 0.55, halus);
      const [gx, gy] = (c.tepi ?? [0, 0]).map((n) => n * minggir);
      return (
        <div key={i}>
          {t < pada ? <Benda p={{ x: c.x + gx, y: c.y + gy + ayun, r: c.r, s: (0.4 + 0.6 * muncul) * (1 + 0.13 * besar), o: Math.min(1, muncul * 3) }} w={LEBAR_TANYA} h={TINGGI_TANYA}><Tanya nama={c.nama} kanan={c.x > 500} /></Benda> : null}
          <Letusan t={t} pada={pada} x={c.x + gx + LEBAR_TANYA / 2} y={c.y + gy + TINGGI_TANYA / 2} />
        </div>
      );
    })}
  </>
);

/** Buku catatan produksi terbuka di meja, 760 × 330. `balik` = lembar yang sudah dibalik (pecahan = sedang bergerak). */
const Catatan: React.FC<{ balik: number }> = ({ balik }) => {
  const u = balik % 1;
  const baris = (x: number) => [0, 1, 2, 3, 4].map((i) => <rect key={i} x={x} y={96 + i * 42} width={[250, 190, 270, 220, 160][(i + Math.floor(balik)) % 5]} height="13" rx="6" fill={warna.mailerTua} />);
  return (
    <svg width="760" height="330" viewBox="0 0 760 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx="380" cy="324" rx="390" ry="16" fill="rgba(8,6,40,0.5)" />
      <rect x="-12" y="6" width="784" height="312" rx="12" fill={warna.navyTerang} />
      <rect x="8" y="0" width="372" height="304" rx="4" fill={warna.kertas} />
      <rect x="380" y="0" width="372" height="304" rx="4" fill={warna.kertas} />
      <rect x="372" y="0" width="16" height="304" fill={warna.mailer} />
      <text x="44" y="60" {...{ style: { ...gayaSemiPadat, fontSize: 38, fontWeight: 700 } }} fill={warna.tinta}>Catatan produksi</text>
      {baris(44)}
      {baris(424)}
      {u > 0 ? <g transform={`translate(380 0) scale(${Math.cos(u * Math.PI)} 1)`}><path d={`M0 0 L366 ${-40 * Math.sin(u * Math.PI)} L366 ${304 - 40 * Math.sin(u * Math.PI)} L0 304 Z`} fill={u < 0.5 ? warna.kertas : warna.mailer} stroke={warna.mailerTua} strokeWidth="2" /></g> : null}
    </svg>
  );
};

/** Kolom ketik: jawaban yang sama diketik berulang, makin cepat. */
const Ketikan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 12.1 || t > 14.9) return null;
  const JAWAB = "Masih diproduksi, Kak";
  const mulai = [12.25, 13.0, 13.55, 13.95];
  const ke = mulai.filter((m) => t >= m).length - 1;
  const p = ke < 0 ? 0 : Math.min(1, (t - mulai[ke]) / ((mulai[ke + 1] ?? 14.3) - mulai[ke] - 0.08));
  const masuk = maju01(t, 12.1, 0.25) - maju01(t, 14.5, 0.3, cepat);
  return (
    <div style={{ position: "absolute", left: 90, top: 1424 + (1 - masuk) * 560, width: 840, height: 118, boxSizing: "border-box", borderRadius: 59, padding: "0 44px", display: "flex", alignItems: "center", backgroundColor: warna.kertas, border: `6px solid ${warna.navyTerang}`, boxShadow: "0 26px 46px -14px rgba(8,6,40,0.9)", ...gayaSemiPadat, fontSize: 56, whiteSpace: "nowrap" }}>
      {JAWAB.slice(0, Math.round(p * JAWAB.length))}
      <span style={{ width: 5, height: 62, marginLeft: 5, backgroundColor: warna.navy }} />
    </div>
  );
};

// ───────────────────────── HP admin (adegan 4 dan 6) ─────────────────────────

const Badge: React.FC<{ isi: string; terang?: boolean; ukuran?: number }> = ({ isi, terang = false, ukuran = 40 }) => (
  <span style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", fontSize: ukuran, lineHeight: 1, padding: "0.36em 0.55em 0.4em", borderRadius: 8, whiteSpace: "nowrap", color: terang ? warna.kertas : warna.navy, backgroundColor: terang ? warna.navy : warna.navyLembut }}>{isi}</span>
);

const KartuProduk: React.FC<{ badge: string; terang?: boolean; info: string }> = ({ badge, terang, info }) => (
  <div style={{ margin: "30px 26px 0", padding: "28px 28px 30px", borderRadius: 18, backgroundColor: warna.kertas, display: "flex", gap: 28, alignItems: "center" }}>
    <div style={{ transform: "scale(0.95)", flexShrink: 0 }}><Baju warnaKain="sage" /></div>
    <div>
      <div style={{ ...gayaJudul, fontSize: 50, whiteSpace: "nowrap" }}>{PRODUK}</div>
      <div style={{ ...gayaBadan, fontSize: 38, color: tintaPudar(0.7), margin: "8px 0 18px" }}>{info}</div>
      <Badge isi={badge} terang={terang} />
    </div>
  </div>
);

const LayarSubmit: React.FC<{ t: number }> = ({ t }) => {
  const sudah = t >= KLIK.submit + 0.08;
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <KepalaToko judul="PreOrder" />
      <div style={{ display: "flex", gap: 18, padding: "26px 26px 0" }}><Badge isi="Closed PO" terang={!sudah} /><Badge isi="Produksi" terang={sudah} /></div>
      <KartuProduk badge={sudah ? "Dalam Produksi" : "PO Ditutup"} terang={sudah} info="40 pemesan" />
      <TombolHP tinggi={128} style={{ margin: "40px 26px 0", fontSize: 50, transform: `scale(${1 - 0.05 * Math.max(0, 1 - Math.abs(t - KLIK.submit) / 0.1)})`, ...(sudah ? { color: warna.navy, backgroundColor: warna.navyLembut } : {}) }}>{sudah ? "Sudah disubmit" : "Submit ke Produksi"}</TombolHP>
    </div>
  );
};

const HpAdmin: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.balik || t > 20.6) return null;
  const p = lintasan(t, [[A.balik + 0.1, { x: 276, y: 1980, s: 0.8, r: 5 }], [15.35, { x: 276, y: 560, s: 0.8 }], [19.75, { x: 276, y: 560, s: 0.8 }], [20.4, { x: 276, y: 2000, s: 0.8, r: -4 }]]);
  return (
    <Benda p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="09.10" latarLayar={warna.kertas}><LayarSubmit t={t} /></LayarHP>
      <div style={{ position: "absolute", left: 330, top: 776, transform: "scale(1.5)" }}><TitikKlik t={t} klik={KLIK.submit} /></div>
    </Benda>
  );
};

// ───────────────────────── Enam HP pelanggan (adegan 5) ─────────────────────────

const PELANGGAN = ["Gamis Nia", "Rumah Sekar", "Griya Hana", "Toko Salma", "Dinda Store", "Hijab Rania"];

const LayarPelanggan: React.FC<{ t: number; nama: string; i: number }> = ({ t, nama, i }) => {
  const notif = taruh(t, 21.15 + i * 0.05, 0.35);
  const ganti = t >= 23.55 + i * 0.05;
  const loncat = maju01(t, 23.55 + i * 0.05, 0.25);
  return (
    <div style={{ position: "absolute", inset: "64px 0 0 0", backgroundColor: warna.mailer }}>
      <div style={{ height: 92, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: warna.navy, color: warna.kertas, ...gayaJudul, fontSize: 48, whiteSpace: "nowrap" }}>
        {nama}
        <Lonceng ukuran={58} warnaIsi={notif > 0.3 ? warna.stabilo : warna.kertas} goyang={t > 21.15 && t < 22.6 ? Math.sin(t * 34) * 20 * (1 - (t - 21.15) / 1.45) : 0} />
      </div>
      <div style={{ margin: "22px 20px 0", height: 172, boxSizing: "border-box", borderRadius: 18, padding: "20px 26px", backgroundColor: warna.stabilo, opacity: Math.min(1, notif * 2), transform: `translateY(${(1 - notif) * -90}px)` }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 48, whiteSpace: "nowrap" }}>Produksi Dimulai</div>
        <div style={{ ...gayaBadan, fontSize: 42, marginTop: 6 }}>{PRODUK}</div>
      </div>
      <div style={{ margin: "22px 20px 0", borderRadius: 18, padding: "24px 26px 30px", backgroundColor: warna.kertas }}>
        <div style={{ ...gayaJudul, fontSize: 48, marginBottom: 20 }}>{PRODUK}</div>
        <div style={{ transform: `scale(${ganti ? 1.25 - 0.25 * loncat : 1})`, transformOrigin: "0 50%" }}><Badge isi={ganti ? "Sedang Produksi" : "PO Ditutup"} terang={ganti} ukuran={48} /></div>
      </div>
    </div>
  );
};

const EnamHp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 19.75 || t > 25.9) return null;
  return (
    <>
      {PELANGGAN.map((nama, i) => {
        const x = 54 + (i % 3) * 306;
        const y = 530 + Math.floor(i / 3) * 410;
        const p = lintasan(t, [[19.85 + i * 0.07, { x, y: 2000, s: 0.5, r: 6 }], [20.45 + i * 0.07, { x, y, s: 0.5 }], [24.95 + i * 0.04, { x, y, s: 0.5 }], [25.45 + i * 0.04, { x, y: 2000, s: 0.5, r: -6 }]]);
        return <Benda key={nama} p={p} w={580} h={740} asal="0 0"><LayarHP lebar={580} tinggi={740} jam="09.11" latarLayar={warna.kertas}><LayarPelanggan t={t} nama={nama} i={i} /></LayarHP></Benda>;
      })}
    </>
  );
};

// ───────────────────────── Barang datang (adegan 6) ─────────────────────────

const Datang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 25 || t > 31.5) return null;
  const hp = lintasan(t, [[25.45, { x: 70, y: 1990, s: 0.66, r: -6 }], [26.0, { x: 70, y: 590, s: 0.66 }], [30.7, { x: 70, y: 590, s: 0.66 }], [31.2, { x: 70, y: 1990, s: 0.66 }]]);
  const karung = lintasan(t, [[25.15, { x: 1150, y: 560, r: 14 }], [25.6, { x: 540, y: 840, r: 0 }, 60], [30.75, { x: 540, y: 840 }], [31.2, { x: 1160, y: 840 }]]);
  const gepeng = t > 25.58 ? Math.max(0, 1 - (t - 25.58) / 0.35) : 0;
  const sudah = t >= KLIK.ready + 0.08;
  const notif = taruh(t, 28.45, 0.4);
  const pergi = maju01(t, 30.65, 0.35, cepat);
  return (
    <>
      <Benda p={karung} w={400} h={470}><Karung gepeng={gepeng} judul="40 pcs" isi={PRODUK} /></Benda>
      <Benda p={hp} w={660} h={1360} asal="0 0">
        <LayarHP jam="14.20" latarLayar={warna.kertas}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul="Detail Produksi" />
            <KartuProduk badge={sudah ? "Ready" : "Dalam Produksi"} terang info="40 pcs" />
            <TombolHP tinggi={128} style={{ margin: "40px 26px 0", fontSize: 54, ...(sudah ? { color: warna.navy, backgroundColor: warna.navyLembut } : {}) }}>{sudah ? "Sudah ready" : "Tandai Ready (40)"}</TombolHP>
          </div>
        </LayarHP>
        <div style={{ position: "absolute", left: 330, top: 690, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.ready} /></div>
      </Benda>
      {t > 28.4 ? (
        <Benda p={{ x: 90 + pergi * 1100, y: 1080, s: 0.6 + 0.4 * notif, r: -2, o: Math.min(1, notif * 3) }} w={840} h={230}>
          <div style={{ width: 840, height: 230, boxSizing: "border-box", padding: "0 44px", display: "flex", alignItems: "center", gap: 38, borderRadius: 30, backgroundColor: warna.kertas, boxShadow: "0 36px 60px -18px rgba(8,6,40,0.95)" }}>
            <span style={{ width: 128, height: 128, borderRadius: 64, backgroundColor: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Lonceng ukuran={76} warnaIsi={warna.stabilo} goyang={t < 29.9 ? Math.sin(t * 32) * 18 * Math.max(0, 1 - (t - 28.45) / 1.4) : 0} /></span>
            <span>
              <div style={{ ...gayaJudul, fontSize: 74, lineHeight: 1.1, whiteSpace: "nowrap" }}>Barang Siap!</div>
              <div style={{ ...gayaSemiPadat, fontSize: 44, color: tintaPudar(0.72), marginTop: 6, whiteSpace: "nowrap" }}>{PRODUK} sudah ready</div>
            </span>
          </div>
        </Benda>
      ) : null}
    </>
  );
};

// ───────────────────────── Hasil: pelanggan cek sendiri (adegan 7–8) ─────────────────────────

const LayarKeep: React.FC<{ t: number }> = ({ t }) => {
  const buka = t >= KLIK.keep + 0.08;
  const isi = maju01(t, KLIK.keep + 0.08, 0.3);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <KepalaToko judul="Toko Online Sari" />
      {buka ? (
        <div style={{ opacity: isi, transform: `translateY(${(1 - isi) * 40}px)` }}>
          <div style={{ display: "flex", backgroundColor: warna.kertas }}>
            {["Belum Ready", "Sudah Ready"].map((n, i) => (
              <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, textAlign: "center", fontSize: 42, padding: "26px 0 22px", color: i ? warna.navy : tintaPudar(0.6), borderBottom: `8px solid ${i ? warna.navy : warna.mailer}` }}>{n}</div>
            ))}
          </div>
          <KartuProduk badge="Sudah Ready" terang info="2 pcs" />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: 26 }}>
          {(["sage", "mocca", "dusty", "krem"] as const).map((w) => (
            <div key={w} style={{ height: 270, borderRadius: 16, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center" }}><Baju warnaKain={w} /></div>
          ))}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 716, height: 150, display: "flex", backgroundColor: warna.kertas, borderTop: `4px solid ${warna.mailerTua}` }}>
        {["Beranda", "Keep", "Tagihan"].map((n, i) => {
          const aktif = buka ? i === 1 : i === 0;
          return (
            <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 40, color: aktif ? warna.navy : tintaPudar(0.55) }}>
              <span style={{ width: 46, height: 40, borderRadius: i === 0 ? "20px 20px 6px 6px" : 8, backgroundColor: aktif ? warna.navy : warna.mailerTua }} />
              {n}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const HpKeep: React.FC<{ t: number }> = ({ t }) => {
  if (t < 30.9 || t > 36.7) return null;
  const p = lintasan(t, [[30.95, { x: 1200, y: 560, s: 0.72, r: 8 }], [31.55, { x: 470, y: 560, s: 0.72 }], [35.85, { x: 470, y: 560, s: 0.72 }], [36.4, { x: 1200, y: 560, s: 0.72, r: 8 }]]);
  return (
    <Benda p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="19.30" latarLayar={warna.kertas}><LayarKeep t={t} /></LayarHP>
      <div style={{ position: "absolute", left: 330, top: 866, transform: "scale(1.5)" }}><TitikKlik t={t} klik={KLIK.keep} /></div>
      <div style={{ position: "absolute", left: 60, top: -46, transform: "scale(1.35)", transformOrigin: "0 100%" }}><LabelOrang nama="Gamis Nia" /></div>
    </Benda>
  );
};

/** Buku catatan sudah tertutup, gamis terlipat rapi, teh hangat. */
const MejaTenang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 30.9) return null;
  const geser = maju01(t, 36.0, 0.8, halus);
  return (
    <>
      <Benda p={{ x: 60, y: 1052 + (1 - taruh(t, 31.2, 0.4)) * 900, r: -3 }} w={130} h={164}><BukuKecil judul="PO" /></Benda>
      {(["sage", "sage", "sage"] as const).map((w, i) => {
        const pada = 32.0 + i * 1.0;
        return t < pada ? null : <Benda key={i} p={lintasan(t, [[pada, { x: 130, y: 1010, r: -16, s: 0.9 }], [pada + 0.45, { x: 250 + geser * 90, y: 1090 - i * 30, r: i % 2 ? 2 : -1.5 }, 60]])} w={150} h={180}><Baju warnaKain={w} /></Benda>;
      })}
      {t > 36.1 ? <Benda p={lintasan(t, [[36.2, { x: 1300, y: 1040 }], [36.8, { x: 700, y: 1040 }]])} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
    </>
  );
};

// ───────────────────────── Sari dan panggung ─────────────────────────

const SariDiMeja: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [
    [0, { x: 345, y: 560, s: 1.35 }], [14.6, { x: 345, y: 560, s: 1.35 }], [15.1, { x: 345, y: 1150, s: 1.35 }],
    [25.6, { x: 345, y: 1150, s: 1.35 }], [31.0, { x: 90, y: 1150, s: 1.3 }], [31.6, { x: 90, y: 640, s: 1.3 }],
    [35.9, { x: 90, y: 640, s: 1.3 }], [36.6, { x: 345, y: 640, s: 1.35 }],
  ]);
  let raut: RautSari = "lelah";
  if (t < 3 || (t > 3.75 && t < 4.6) || (t > 7.95 && t < 11)) raut = "kaget";
  if (t > 30) raut = "senang";
  const baca = t > 4.6 && t < 7.9;
  return <SariPanggung t={t} p={p} raut={raut} lirik={t < 3 ? Math.sin(t * 5) : baca ? Math.sin(t * 6) * 0.6 : t > 8 && t < 10 ? Math.sin(t * 8) : t > 32 && t < 35.5 ? 0.7 : 0} lirikY={baca || (t > 12 && t < 15) ? 1.4 : t > 32 && t < 35.5 ? 0.9 : 0} />;
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const goyang = [3.75, 7.95, 8.35, 8.75, 9.15, 9.55, 11.1, 11.4, 11.7, 12.0, 12.3].reduce((s, d) => s + sentakan(t, d + 0.1, 7), 0) + sentakan(t, 25.58, 16);
  const catatan = lintasan(t, [[3.9, { x: 150, y: 2000, r: 4 }], [4.5, { x: 150, y: 1098 }], [10.6, { x: 150, y: 1098 }], [11.1, { x: 150, y: 2000, r: -5 }]]);
  const lembar = 4 * maju01(t, 5.0, 2.2, halus) + 3 * maju01(t, 8.0, 1.6, halus);
  return (
    <AbsoluteFill style={{ transform: `translateY(${goyang}px) scale(${1 - 0.18 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t > 36 ? <Benda p={lintasan(t, [[36.0, { x: 1500, y: 704 }], [36.6, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
      <SariDiMeja t={t} />
      <Meja />
      {t > 3.8 && t < 11.2 ? <Benda p={catatan} w={760} h={330}><Catatan balik={lembar} /></Benda> : null}
      <SemuaTanya t={t} daftar={TANYA_HOOK} />
      <HpAdmin t={t} />
      <SemuaTanya t={t} daftar={TANYA} />
      <Ketikan t={t} />
      <EnamHp t={t} />
      <Datang t={t} />
      <MejaTenang t={t} />
      <HpKeep t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["langkah", 0.9, 0.3],
  ["kertas", 2.95, 0.3],
  ...TANYA.map((c, i) => ["langkah", c.pada, 0.3, 0.9 + i * 0.045] as EfekSuara),
  ["kertas", 5.0, 0.28], ["kertas", 5.7, 0.28], ["kertas", 6.4, 0.28], ["kertas", 8.2, 0.22], ["kertas", 8.9, 0.22],
  ...Array.from({ length: 20 }, (_, i) => ["ketuk", 12.3 + i * 0.1, 0.1, 1.2] as EfekSuara),
  ["sedot", 14.6, 0.2],
  ["ketuk", KLIK.submit, 0.32],
  ...TANYA.map((_, i) => ["langkah", letus(i), 0.36, 1.1 + i * 0.05] as EfekSuara),
  ...[0, 1, 2].map((i) => ["langkah", 21.15 + i * 0.1, 0.24, 1.3 + i * 0.12] as EfekSuara),
  ["saklar", 23.6, 0.3],
  ["jatuh", 25.58, 0.5],
  ["ketuk", KLIK.ready, 0.32],
  ["langkah", 28.45, 0.34, 1.2],
  ["langkah", 28.6, 0.3, 1.5],
  ...[32.35, 33.35, 34.35].map((d) => ["kertas", d, 0.16, 0.9] as EfekSuara),
  ["ketuk", KLIK.keep, 0.28],
];

export const BarangkuSampaiMana: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={3.4} baris={["Ditanya “barangku", "sampai mana?” lagi?"]} stabilo="lagi?" ukuran={84} />
      <Judul t={t} dari={3.75} sampai={7.8} baris={["Satu orang tanya,", "buka catatan"]} ukuran={96} />
      <Judul t={t} dari={7.95} sampai={10.55} baris={["6 orang,", "pertanyaannya sama"]} stabilo="sama" ukuran={82} />
      <Judul t={t} dari={10.75} sampai={14.4} baris={["Jawabannya sama,", "diketik satu-satu"]} ukuran={96} />
      <Judul t={t} dari={15.4} sampai={19.6} baris={["Cukup klik", "Submit ke Produksi"]} stabilo="Produksi" ukuran={90} />
      <Judul t={t} dari={20.0} sampai={24.9} baris={["Semua pemesan", "langsung dapat kabar"]} ukuran={86} />
      <Judul t={t} dari={25.25} sampai={28.2} baris={["Barang datang?", "Tandai Ready"]} stabilo="Ready" ukuran={98} />
      <Judul t={t} dari={28.4} sampai={30.7} baris={["Pelanggan", "dapat kabar lagi"]} ukuran={96} />
      <Judul t={t} dari={31.1} sampai={35.8} baris={["Mau cek? Buka", "menu Keep sendiri"]} stabilo="Keep" ukuran={92} />
      <Judul t={t} dari={36.15} sampai={A.akhir + 1} baris={["Capek jawab", "pertanyaan yang sama?"]} stabilo="sama?" ukuran={74} />
      <BarisAjakan t={t} pada={37.95} />
      <Audio src={staticFile("suara/konten/R04-barangku-sampai-mana-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
