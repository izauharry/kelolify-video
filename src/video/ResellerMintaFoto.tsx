/**
 * R09 · Reseller minta foto terus — naskah: `naskah/R09-reseller-minta-foto-terus.md`. Episode 9 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: satu foto dilempar ke atas, pecah jadi banyak, lalu
 * mendarat di 12 HP reseller sekaligus.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, kain, Kalender, LampuMeja, lintasan, maju01, Orang, type RautSari, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R09-reseller-minta-foto-terus-narasi-laras.mp3` (39,42 dtk). */
const A = { masalah: 2.3, puncak: 9.85, balik: 14.7, pasang: 19.7, order: 26.1, hasil: 30.35, ajakan: 34.9, akhir: 39.8 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_RESELLER_FOTO = durasiDenganOutro(DURASI_ISI);

const PRODUK = { nama: "Gamis Safira", harga: 150_000, ukuran: ["M", "L", "XL"], kain: "dusty" as WarnaKain } as const;
/** Tiga yang pertama = tiga reseller di cerita; semuanya jadi 12 HP di adegan kejutan. */
const TOKO = ["Butik Aisyah", "Gamis Nia", "Rumah Sekar", "Griya Hana", "Toko Salma", "Dinda Store", "Hijab Rania", "Omah Batik", "Toko Mutiara", "Azka Store", "Toko Melati", "Rumah Nadia"];
const RESELLER = [
  { nama: "Butik Aisyah", jilbab: "sage" as WarnaKain, baju: "krem" as WarnaKain, tanya: ["Minta", "fotonya, Kak"], muncul: 3.6 },
  { nama: "Gamis Nia", jilbab: "mocca" as WarnaKain, baju: "dusty" as WarnaKain, tanya: ["Harganya", "berapa?"], muncul: 5.5 },
  { nama: "Rumah Sekar", jilbab: "olive" as WarnaKain, baju: "mocca" as WarnaKain, tanya: ["Ukurannya", "apa saja?"], muncul: 7.3 },
];
const KOLOM_X = [64, 364, 664]; // kolom 280 px

// ───────────────────────── Foto produk ─────────────────────────

/** Foto gamis (kotak 300 × 340): gamis panjang di gantungan, latar krem. */
const FotoGamis = memo<{ w?: number; warnaKain?: WarnaKain; bingkai?: boolean }>(({ w = 300, warnaKain = PRODUK.kain, bingkai = true }) => {
  const k = kain[warnaKain];
  return (
    <div style={{ width: w, height: (w * 340) / 300, boxSizing: "border-box", backgroundColor: warna.kertas, padding: bingkai ? w * 0.045 : 0, borderRadius: bingkai ? 6 : 0, boxShadow: bingkai ? "0 22px 38px -16px rgba(8,6,40,0.8)" : undefined }}>
      <svg width="100%" height="100%" viewBox="0 0 300 340" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }} aria-hidden>
        <rect width="300" height="340" fill="#EFE7DC" />
        <rect y="296" width="300" height="44" fill="#E0D4C4" />
        <path d="M150 44 C150 26 168 28 164 40 C161 49 150 48 150 58 L106 80 L194 80 Z" fill="none" stroke="#8A7460" strokeWidth="6" strokeLinejoin="round" />
        <path d="M112 74 Q150 96 188 74 L214 88 L244 178 L216 188 L198 142 L222 308 Q150 324 78 308 L102 142 L84 188 L56 178 L86 88 Z" fill={k.utama} />
        <path d="M150 88 L150 316 M118 168 Q112 250 100 310 M182 168 Q188 250 200 310" fill="none" stroke={k.gelap} strokeWidth="4" opacity="0.55" />
        <path d="M112 74 Q150 96 188 74 L180 92 Q150 108 120 92 Z" fill={k.terang} />
        <path d="M102 142 Q150 158 198 142" fill="none" stroke={k.gelap} strokeWidth="7" />
      </svg>
    </div>
  );
});
FotoGamis.displayName = "FotoGamis";

// ───────────────────────── HP kecil dengan katalog atas nama reseller ─────────────────────────

/** Bingkai HP kecil 280 × 470. `isi` 0..1: foto, harga, ukuran muncul bergiliran. */
const HpKatalog = memo<{ nama: string; foto?: number; harga?: number; ukuran?: number }>(({ nama, foto = 0, harga = 0, ukuran = 0 }) => (
  <div style={{ width: 280, height: 470, boxSizing: "border-box", borderRadius: 38, padding: 11, backgroundColor: "#15141C", border: "3px solid #8D8BA8", boxShadow: "0 30px 46px -20px rgba(8,6,40,0.9)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", backgroundColor: warna.kertas, position: "relative" }}>
      <div style={{ height: 82, backgroundColor: warna.navy, color: warna.kertas, ...gayaJudul, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{nama}</div>
      <div style={{ height: 216, backgroundColor: warna.mailer, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", opacity: foto > 0 ? 1 : 0 }}><FotoGamis w={254} bingkai={false} /></div>
      </div>
      <div style={{ ...gayaJudul, fontSize: 42, color: warna.navy, textAlign: "center", marginTop: 12, opacity: Math.min(1, harga * 2), transform: `scale(${0.6 + 0.4 * harga})` }}>{rp(PRODUK.harga)}</div>
      {harga > 0 ? null : <div style={{ position: "absolute", left: 40, right: 40, top: 320, height: 26, borderRadius: 13, backgroundColor: warna.mailer }} />}
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 8 }}>
        {PRODUK.ukuran.map((u, i) => {
          const m = Math.max(0, Math.min(1, ukuran * 3 - i));
          return <div key={u} style={{ ...gayaSemiPadat, fontWeight: 700, width: 66, height: 52, lineHeight: "48px", borderRadius: 10, boxSizing: "border-box", border: `2px solid ${tintaPudar(0.35)}`, textAlign: "center", fontSize: 34, opacity: m, transform: `scale(${m})` }}>{u}</div>;
        })}
      </div>
    </div>
  </div>
));
HpKatalog.displayName = "HpKatalog";

// ───────────────────────── Chat reseller ─────────────────────────

const Tanya: React.FC<{ nama: string; pesan: readonly string[]; w?: number; ukuran?: number }> = ({ nama, pesan, w = 296, ukuran = 44 }) => (
  <div style={{ width: w, boxSizing: "border-box", backgroundColor: warna.kertas, borderRadius: "30px 30px 30px 8px", padding: "14px 20px 20px", boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 30, color: warna.navy, marginBottom: 4 }}>{nama}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{pesan.map((b) => <div key={b} style={{ whiteSpace: "nowrap" }}>{b}</div>)}</div>
  </div>
);

/** Hook: tiga chat sudah menunggu di sekeliling Sari pada frame pertama. */
const ChatHook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.8) return null;
  const pergi = maju01(t, 2.2, 0.4, cepat);
  const letak = [{ x: 62, y: 580, r: -3 }, { x: 658, y: 550, r: 2 }, { x: 662, y: 790, r: -2 }];
  return (
    <>
      {RESELLER.map((r, i) => {
        const p = letak[i];
        const denyut = 1 + 0.07 * Math.max(0, Math.sin((t - i * 0.22) * 9)) * (t < 1.9 ? 1 : 0);
        return <Benda key={r.nama} z={4} p={{ x: p.x + (i ? 1 : -1) * 500 * pergi, y: p.y, r: p.r, s: denyut }} w={296} h={170}><Tanya nama={r.nama} pesan={r.tanya} /></Benda>;
      })}
    </>
  );
};

// ───────────────────────── Tiga reseller di depan meja, foto diantar satu-satu ─────────────────────────

/** Jadwal antar foto: hari pertama pelan, besoknya dua kali lebih cepat. */
const ANTAR = [
  { ke: 0, pada: 9.95, lama: 0.42 }, { ke: 1, pada: 10.35, lama: 0.42 }, { ke: 2, pada: 10.75, lama: 0.42 },
  ...Array.from({ length: 9 }, (_, i) => ({ ke: i % 3, pada: 12.85 + i * 0.17, lama: 0.24 })),
];

const TigaReseller: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.2 || t > 15.2) return null;
  const turun = maju01(t, 14.6, 0.45, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${turun * 900}px)` }}>
      {RESELLER.map((r, i) => {
        const x = KOLOM_X[i];
        const masuk = maju01(t, r.muncul - 0.35, 0.45);
        // chat pertama: menunggu sampai fotonya datang; besoknya muncul lagi, makin cepat
        const c1 = taruh(t, r.muncul + 0.05, 0.3) * (1 - maju01(t, ANTAR[i].pada + 0.4, 0.15));
        const c2 = taruh(t, 11.75 + i * 0.12, 0.25);
        const chat = Math.max(c1, c2);
        const goyang = t > 12.7 ? Math.sin(t * 24 + i * 2) * 4 : 0;
        return (
          <div key={r.nama}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden" }}><Benda p={{ x: x + 14 + (1 - masuk) * (i ? 1100 : -500), y: 1420 + goyang, s: 1.15 }} w={220} h={420} asal="0 0"><Orang warnaKain={r.jilbab} baju={r.baju} badan={260} kesal={t > 12.7} /></Benda></div>
            {chat > 0 ? <Benda z={4} p={{ x: x - 4, y: 1186 + goyang, s: 0.4 + 0.6 * chat, o: Math.min(1, chat * 3), r: i - 1 }} w={296} h={180} asal="30% 100%"><Tanya nama={r.nama} pesan={r.tanya} /></Benda> : null}
          </div>
        );
      })}
      {ANTAR.map((a, i) => {
        const u = maju01(t, a.pada, a.lama, lurus);
        if (u <= 0 || (u >= 1 && t > a.pada + a.lama + 0.25)) return null;
        const x = KOLOM_X[a.ke] + 70;
        return <Benda key={i} z={5} p={{ x: 440 + (x - 440) * u, y: 850 + (1470 - 850) * u - 260 * 4 * u * (1 - u) * 0.6, r: (a.ke - 1) * 24 * u, s: 1 - 0.1 * u, o: 1 - maju01(t, a.pada + a.lama + 0.05, 0.2) }} w={170} h={193}><FotoGamis w={170} /></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Tiga HP, lalu 12 HP (adegan 4–5) ─────────────────────────

const KISI = { x: 60, y: 690, dx: 226, dy: 372, s: 0.76 } as const;
const kisi = (i: number) => ({ x: KISI.x + (i % 4) * KISI.dx, y: KISI.y + Math.floor(i / 4) * KISI.dy });
const LEMPAR = 20.95;
const PECAH = 21.55;
const mendarat = (i: number) => PECAH + 0.3 + (i % 4) * 0.045 + Math.floor(i / 4) * 0.1;

const HpSemua: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.4 || t > 26.8) return null;
  const jadiKisi = maju01(t, 19.55, 0.6, halus);
  const bubar = maju01(t, 26.0, 0.45, cepat);
  const naik = t > LEMPAR && t < PECAH ? maju01(t, LEMPAR, PECAH - LEMPAR, (n) => 1 - (1 - n) ** 2) : 0;
  return (
    <>
      {TOKO.map((nama, i) => {
        const g = kisi(i);
        const tiga = i < 3;
        const muncul = tiga ? taruh(t, 15.75 + i * 0.28, 0.4) : taruh(t, 19.75 + i * 0.035, 0.3);
        if (muncul <= 0) return null;
        const awal = { x: KOLOM_X[i % 3], y: 660, s: 1 };
        const u = tiga ? jadiKisi : 1;
        const kena = mendarat(i);
        const angguk = t > kena && t < kena + 0.3 ? Math.sin(((t - kena) / 0.3) * Math.PI) * 16 : 0;
        // Butik Aisyah tinggal; sisanya turun
        const pergi = i === 0 ? 0 : bubar;
        if (i === 0 && t > 26.35) return null;
        const p = { x: awal.x + (g.x - awal.x) * u, y: awal.y + (g.y - awal.y) * u + angguk + pergi * 1500 + (tiga ? (1 - Math.min(1, muncul)) * 1200 : 0), s: (awal.s + (KISI.s - awal.s) * u) * (tiga ? 1 : muncul), r: pergi * (i % 2 ? 14 : -14) };
        return <Benda key={nama} z={2} p={p} w={280} h={470} asal={u < 1 || tiga ? "0 0" : "0 0"}><HpKatalog nama={nama} foto={t > kena ? 1 : 0} harga={taruh(t, 22.7 + i * 0.03, 0.3)} ukuran={maju01(t, 23.2 + i * 0.03, 0.45, lurus)} /></Benda>;
      })}
      {/* link katalog masing-masing toko */}
      {t < 20.2
        ? KOLOM_X.map((x, i) => {
            const m = taruh(t, 16.75 + i * 0.22, 0.35) * (1 - maju01(t, 19.5, 0.25));
            const sebut = Math.sin(maju01(t, 18.1 + i * 0.25, 0.4, lurus) * Math.PI);
            return m > 0 ? (
              <Benda key={x} z={3} p={{ x: x - 4, y: 1170 - 10 * sebut, s: (0.4 + 0.6 * m) * (1 + 0.06 * sebut), o: Math.min(1, m * 3) }} w={288} h={150} asal="50% 0">
                <div style={{ width: 288, height: 150, boxSizing: "border-box", borderRadius: 18, backgroundColor: sebut > 0.05 ? warna.stabilo : warna.kertas, color: warna.tinta, textAlign: "center", paddingTop: 22, boxShadow: "0 24px 38px -18px rgba(8,6,40,0.85)" }}>
                  <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34 }}>Link katalog</div>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, whiteSpace: "nowrap", marginTop: 4 }}>{TOKO[i]}</div>
                </div>
              </Benda>
            ) : null;
          })
        : null}
      {/* satu foto diangkat, dilempar, pecah */}
      {t > 20.2 && t < PECAH ? <Benda z={9} p={{ x: 360, y: 1010 + (1 - taruh(t, 20.25, 0.35)) * 900 - 440 * naik, r: naik * 360, s: 1 + 0.12 * naik }} w={300} h={340}><FotoGamis w={300} /></Benda> : null}
      {t > PECAH && t < PECAH + 0.12 ? <div style={{ position: "absolute", left: 510 - 330, top: 740 - 330, width: 660, height: 660, borderRadius: 330, backgroundColor: warna.stabilo, opacity: 1 - (t - PECAH) / 0.12, transform: `scale(${0.4 + (t - PECAH) * 6})` }} /> : null}
      {t >= PECAH && t < 22.6
        ? TOKO.map((_, i) => {
            const u = maju01(t, PECAH, mendarat(i) - PECAH, (n) => n * n);
            if (u >= 1) return null;
            const g = kisi(i);
            const ledak = Math.sin(Math.min(1, (t - PECAH) / 0.3) * Math.PI) * 250;
            const sudut = (i / 12) * Math.PI * 2;
            return <Benda key={i} z={9} p={{ x: 360 + (g.x - 36 - 360) * u + Math.cos(sudut) * ledak, y: 570 + (g.y + 0 - 570) * u + Math.sin(sudut) * ledak * 0.45, r: (1 - u) * (i % 2 ? 200 : -200), s: 1 - 0.38 * u }} w={300} h={340}><FotoGamis w={300} /></Benda>;
          })
        : null}
    </>
  );
};

// ───────────────────────── Pembeli order lewat WhatsApp (adegan 6) ─────────────────────────

const KLIK = 27.75;
const LayarOrder: React.FC<{ t: number }> = ({ t }) => {
  const chat = maju01(t, KLIK + 0.3, 0.35, halus);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.kertas, overflow: "hidden" }}>
      <div style={{ height: 104, backgroundColor: warna.navy, color: warna.kertas, ...gayaJudul, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>Butik Aisyah</div>
      <div style={{ height: 540, overflow: "hidden", display: "flex", justifyContent: "center", backgroundColor: "#EFE7DC" }}><FotoGamis w={476} bingkai={false} /></div>
      <div style={{ padding: "26px 36px" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>{PRODUK.nama}</div>
        <div style={{ ...gayaJudul, fontSize: 62, color: warna.navy, marginTop: 4 }}>{rp(PRODUK.harga)}</div>
        <div style={{ display: "flex", gap: 18, marginTop: 24 }}>
          {PRODUK.ukuran.map((u) => <div key={u} style={{ ...gayaSemiPadat, fontWeight: 700, width: 112, height: 84, lineHeight: "78px", borderRadius: 12, boxSizing: "border-box", textAlign: "center", fontSize: 44, border: `3px solid ${u === "L" ? warna.navy : tintaPudar(0.25)}`, color: u === "L" ? warna.kertas : warna.tinta, backgroundColor: u === "L" ? warna.navy : warna.kertas }}>{u}</div>)}
        </div>
        <div style={{ position: "relative", ...gayaSemiPadat, fontWeight: 700, height: 116, marginTop: 34, borderRadius: 14, backgroundColor: "#25D366", color: warna.tinta, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.05 * Math.sin(maju01(t, KLIK, 0.25, lurus) * Math.PI)})` }}>Order via WhatsApp<div style={{ position: "absolute", left: "72%", top: "66%" }}><TitikKlik t={t} klik={KLIK} /></div></div>
      </div>
      {chat > 0 ? (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#EAE4DA", transform: `translateX(${(1 - chat) * 100}%)` }}>
          <div style={{ height: 128, backgroundColor: "#1F6F54", color: warna.kertas, padding: "0 36px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50 }}>Butik Aisyah</div>
          </div>
          <div style={{ margin: "48px 30px 0 70px", padding: "30px 34px 36px", borderRadius: "30px 30px 8px 30px", backgroundColor: "#D6F5C6", boxShadow: "0 12px 20px -12px rgba(30,30,30,0.5)", transform: `scale(${0.7 + 0.3 * taruh(t, KLIK + 0.75, 0.3)})`, transformOrigin: "100% 0", opacity: maju01(t, KLIK + 0.7, 0.15) }}>
            <div style={{ ...gayaBadan, fontSize: 46, lineHeight: 1.35 }}>Halo Butik Aisyah, saya mau order:</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, marginTop: 18 }}>{PRODUK.nama}</div>
            {["Varian: Dusty, L", "Jumlah: 2", `Harga: ${rp(PRODUK.harga)}`].map((b) => <div key={b} style={{ ...gayaBadan, fontSize: 46, lineHeight: 1.4 }}>{b}</div>)}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const HpOrder: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.0 || t > 30.9) return null;
  const g = kisi(0);
  const p = lintasan(t, [[26.0, { x: g.x, y: g.y, s: 0.322 }], [26.55, { x: 238, y: 512, s: 0.8 }], [30.25, { x: 238, y: 512, s: 0.8 }], [30.8, { x: 238, y: 2000, s: 0.8, r: -5 }]]);
  return <Benda z={8} p={{ ...p, o: maju01(t, 26.0, 0.15) }} w={660} h={1360} asal="0 0"><LayarHP jam="19.20" latarLayar={warna.kertas}><LayarOrder t={t} /></LayarHP></Benda>;
};

// ───────────────────────── Hasil: reseller membagikan link sendiri ─────────────────────────

const Bagikan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 30.3) return null;
  return (
    <>
      {RESELLER.map((r, i) => {
        const m = maju01(t, 30.45 + i * 0.12, 0.5);
        const kirim = taruh(t, 31.1 + i * 0.28, 0.35);
        const lambai = Math.sin(t * 5 + i * 1.3) * 5;
        const x = KOLOM_X[i];
        return (
          <div key={r.nama}>
            <Benda p={{ x: x + 14, y: 1410 + (1 - m) * 700, s: 1.15 }} w={220} h={420} asal="0 0"><Orang warnaKain={r.jilbab} baju={r.baju} badan={260} /></Benda>
            {kirim > 0 ? (
              <Benda z={4} p={{ x: x - 4, y: 1216 + Math.sin(t * 2 + i) * 5, s: 0.4 + 0.6 * kirim, r: lambai * 0.3, o: Math.min(1, kirim * 3) }} w={292} h={170} asal="50% 100%">
                <Kertas style={{ width: 292, height: 164, boxSizing: "border-box", padding: "20px 0", textAlign: "center" }}>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, whiteSpace: "nowrap" }}>{r.nama}</div>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.kertas, backgroundColor: warna.navy, borderRadius: 10, margin: "14px 22px 0", padding: "8px 0 10px" }}>Link katalog</div>
                </Kertas>
              </Benda>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = lintasan(t, [[0, { x: 345, y: 640, s: 1.35 }], [14.75, { x: 345, y: 640, s: 1.35 }], [15.25, { x: 345, y: 1900, s: 1.35 }], [30.3, { x: 345, y: 1900, s: 1.35 }], [30.9, { x: 345, y: 640, s: 1.35 }]]);
  let raut: RautSari = "lelah";
  if (t < 2.3 || (t > 11.7 && t < 14.8)) raut = "kaget";
  if (t > 2.4 && t < 5.4) raut = "biasa";
  if (t > 15) raut = "senang";
  const lirik = t < 2.3 ? Math.sin(t * 5) : t > 9.9 && t < 14.8 ? (t > 12.8 ? Math.sin(t * 18) : [-1, 0, 1][Math.min(2, Math.floor((t - 9.95) / 0.4))] ?? 0) : 0;
  const mejaTurun = 1000 * (maju01(t, 14.75, 0.5, halus) - maju01(t, 30.35, 0.5, halus));
  const kal = lintasan(t, [[10.9, { x: -300, y: 560, s: 1.35 }], [11.3, { x: 70, y: 560, s: 1.35 }], [14.5, { x: 70, y: 560, s: 1.35 }], [14.8, { x: -400, y: 560, s: 1.35 }]]);
  const fotoSari = lintasan(t, [[0, { x: 384, y: 960, r: -4 }], [2.4, { x: 384, y: 960, r: -4 }], [2.7, { x: 384, y: 884, r: 3 }], [14.6, { x: 384, y: 884, r: 3 }], [14.95, { x: 384, y: 2000, r: 20 }]]);
  const getar = TOKO.reduce((s, _, i) => s + sentakan(t, mendarat(i), 3), 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t > 34.9 ? <Benda p={lintasan(t, [[34.9, { x: 1500, y: 704 }], [35.5, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
      {t < 15.3 || t > 30.3 ? <SariPanggung t={t} p={sari} raut={raut} lirik={lirik} lirikY={t > 3 && t < 14.8 ? 1 : 0} /> : null}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${mejaTurun}px)` }}><Meja /></div>
      {t > 10.8 && t < 14.9 ? <Benda z={3} p={kal} w={190} h={210} asal="0 0"><Kalender kepala="HARI" kini={{ hari: "Senin" }} berikut={{ hari: "Selasa" }} sobek={maju01(t, 11.45, 0.45)} /></Benda> : null}
      {t < 15 ? <Benda z={3} p={{ ...fotoSari, y: fotoSari.y - (t < 2.3 ? 60 : 0) }} w={250} h={283}><FotoGamis w={250} /></Benda> : null}
      <ChatHook t={t} />
      <TigaReseller t={t} />
      <HpSemua t={t} />
      <HpOrder t={t} />
      <Bagikan t={t} />
      {t > 31.4 ? <Benda z={1} p={lintasan(t, [[31.5, { x: -300, y: 912 }], [32.1, { x: 90, y: 912 }]])} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["langkah", 0.05, 0.36], ["langkah", 0.3, 0.32, 1.1], ["langkah", 0.55, 0.32, 1.2],
  ...RESELLER.flatMap((r) => [["sedot", r.muncul - 0.3, 0.1, 1.1], ["langkah", r.muncul + 0.05, 0.34]] as EfekSuara[]),
  ...ANTAR.map((a) => ["kertas", a.pada, 0.24, 1.1] as EfekSuara),
  ["kertas", 11.45, 0.45, 0.9], ...RESELLER.map((_, i) => ["langkah", 11.75 + i * 0.12, 0.32, 1 + i * 0.1] as EfekSuara),
  ["sedot", 14.7, 0.2], ...RESELLER.map((_, i) => ["ketuk", 16.8 + i * 0.22, 0.28, 1 + i * 0.1] as EfekSuara), ...RESELLER.map((_, i) => ["jatuh", 15.95 + i * 0.28, 0.3, 1.1] as EfekSuara),
  ...Array.from({ length: 5 }, (_, i) => ["ketuk", 19.8 + i * 0.07, 0.14, 1.2] as EfekSuara),
  ["sedot", LEMPAR, 0.24, 0.9], ["cap", PECAH, 0.4], ...TOKO.map((_, i) => ["jatuh", mendarat(i), 0.2, 1.1 + (i % 4) * 0.08] as EfekSuara),
  ["ketuk", 22.72, 0.25], ["ketuk", 22.95, 0.2], ["ketuk", 23.25, 0.25, 1.2], ["ketuk", 23.5, 0.2, 1.3],
  ["sedot", 26.05, 0.16], ["bip", KLIK, 0.25], ["langkah", KLIK + 0.75, 0.34],
  ...RESELLER.map((_, i) => ["langkah", 31.1 + i * 0.28, 0.26, 1 + i * 0.1] as EfekSuara),
];

export const ResellerMintaFoto: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.15} baris={["Reseller minta", "foto lagi?"]} stabilo="lagi?" ukuran={104} />
      <Judul t={t} dari={2.35} sampai={9.65} baris={["Ada produk baru,", "chat berdatangan"]} stabilo="berdatangan" ukuran={92} />
      <Judul t={t} dari={9.85} sampai={14.5} baris={["Kirim satu-satu,", "besok lagi"]} stabilo="satu-satu," ukuran={100} />
      <Judul t={t} dari={14.85} sampai={19.45} baris={["Tiap reseller punya", "katalog sendiri"]} stabilo="sendiri" ukuran={90} />
      <Judul t={t} dari={19.65} sampai={25.9} baris={["Pasang sekali,", "muncul di semua"]} stabilo="semua" ukuran={98} />
      <Judul t={t} dari={26.1} sampai={30.2} baris={["Order langsung", "ke resellernya"]} stabilo="langsung" ukuran={98} />
      <Judul t={t} dari={30.4} sampai={34.7} baris={["Reseller tinggal", "bagikan link"]} stabilo="link" ukuran={100} />
      <Judul t={t} dari={34.95} sampai={A.akhir + 1} baris={["Mau reseller Anda", "punya katalog?"]} stabilo="katalog?" ukuran={98} />
      <BarisAjakan t={t} pada={37.45} />
      <Audio src={staticFile("suara/konten/R09-reseller-minta-foto-terus-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
