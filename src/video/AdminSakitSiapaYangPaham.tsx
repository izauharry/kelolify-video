/**
 * R13 · Admin sakit, siapa yang paham? — naskah: `naskah/R13-admin-sakit-siapa-yang-paham.md`. Episode 13 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: gelembung pikiran Sari yang penuh catatan harga pecah,
 * kertasnya berhamburan lalu mendarat rapi jadi satu papan harga per level.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, kain, LampuMeja, lintasan, maju01, type Pose, type RautSari, Sari, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R13-admin-sakit-siapa-yang-paham-narasi-laras.mp3` (38,43 dtk). */
const A = { masalah: 2.75, puncak: 8.85, balik: 14.2, cara: 20.4, hasil: 27.45, ajakan: 33.05, akhir: 38.8 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_ADMIN_SAKIT = durasiDenganOutro(DURASI_ISI);

const LEVEL = [
  { nama: "Normal", harga: 150_000, pelanggan: "Pembeli baru" },
  { nama: "Agen", harga: 120_000, pelanggan: "Butik Aisyah" },
  { nama: "Distributor", harga: 105_000, pelanggan: "Gamis Nia" },
] as const;
const PCS = 3;
const RANI = { kerudung: "sage", atasan: "mocca" } as const;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Kursi kerja dilihat dari depan, 360 × 460. */
const Kursi = memo(() => (
  <svg width="360" height="460" viewBox="0 0 360 460" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="24" y="0" width="312" height="330" rx="46" fill={warna.navyTerang} />
    <rect x="48" y="24" width="264" height="282" rx="32" fill="#574FCB" />
    <rect x="160" y="330" width="40" height="150" fill={bahan.logamGelap} />
    <rect x="-6" y="236" width="42" height="180" rx="20" fill="#574FCB" />
    <rect x="324" y="236" width="42" height="180" rx="20" fill="#574FCB" />
  </svg>
));
Kursi.displayName = "Kursi";

/** Kamar Sari dari jendela kecil, 440 × 330: Sari tidur berselimut, HP-nya diam di samping bantal. */
const Kamar: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "relative", width: 440, height: 330, boxSizing: "border-box", border: `14px solid ${warna.kertas}`, borderRadius: 24, overflow: "hidden", backgroundColor: "#352F9E", boxShadow: "0 28px 50px -18px rgba(8,6,40,0.9)" }}>
    <div style={{ position: "absolute", left: -10, right: -10, top: 60, height: 190, borderRadius: 26, backgroundColor: bahan.kardus }} />
    <div style={{ position: "absolute", left: 62, top: 92, width: 288, height: 150, borderRadius: 44, backgroundColor: warna.kertas }} />
    <div style={{ position: "absolute", left: 92, top: 34 + Math.sin(t * 1.6) * 3, transform: "scale(0.9)", transformOrigin: "0 0" }}><Sari raut="tidur" miring={7} /></div>
    <div style={{ position: "absolute", left: 156, top: 88 + Math.sin(t * 1.6) * 3, width: 100, height: 30, borderRadius: 8, backgroundColor: warna.kertas, transform: "rotate(7deg)", border: `3px solid ${warna.mailerTua}` }} />
    <svg width="412" height="140" viewBox="0 0 412 140" style={{ position: "absolute", left: 0, top: 196 - Math.sin(t * 1.6) * 3 }} aria-hidden>
      <path d="M0 26 Q100 -8 206 12 Q312 -8 412 26 L412 160 L0 160 Z" fill={kain.sage.utama} />
      <path d="M0 26 Q100 -8 206 12 Q312 -8 412 26 L412 52 Q312 18 206 38 Q100 18 0 52 Z" fill={kain.sage.terang} />
    </svg>
  </div>
);

/** Selembar catatan harga, 200 × 120. */
const CATATAN = ["Agen 20%?", "Distri 30%", "150 rb", "Khusus Nia", "105 rb?", "Agen 120", "Harga lama", "Bu Rina?", "Diskon 2x", "Level?", "135 rb", "Tanya Sari"];
const Catatan = memo<{ i: number }>(({ i }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 200, height: 112, boxSizing: "border-box", borderRadius: 4, backgroundColor: i % 4 === 1 ? warna.navyLembut : warna.kertas, boxShadow: "0 10px 20px -8px rgba(8,6,40,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, whiteSpace: "nowrap", color: warna.tinta }}>{CATATAN[i]}</div>
));
Catatan.displayName = "Catatan";

// ───────────────────────── Hook: kursi kosong, chat menumpuk ─────────────────────────

const CHAT_HOOK = [["Butik Aisyah", "Kak, masih ada?"], ["Gamis Nia", "Harga agen berapa?"], ["Rumah Sekar", "Kak, mau pesan"], ["Butik Aisyah", "Halo, Kak?"]] as const;
const CHAT_PADA = [-1, 0.55, 1.1, 1.65];

const KursiKosong: React.FC<{ t: number }> = ({ t }) => {
  if (t > 4.95) return null;
  const pergi = maju01(t, 2.55, 0.4, cepat);
  const ada = CHAT_PADA.filter((d) => t >= d).length;
  const naik = CHAT_PADA.reduce((n, d) => n + maju01(t, d, 0.25), 0);
  const getar = Math.max(0, ...CHAT_PADA.map((d) => 1 - Math.abs(t - d - 0.2) / 0.3)) * Math.sin(t * 95) * 5;
  return (
    <>
      <Benda p={{ x: 330, y: 660 }} w={360} h={460}><Kursi /></Benda>
      <Benda p={{ x: 400, y: 740 - 300 * pergi, r: -4, o: 1 - pergi }} w={220} h={150}><div style={{ ...gayaJudul, width: 220, height: 150, backgroundColor: warna.stabilo, boxShadow: "0 12px 22px -10px rgba(8,6,40,0.8)", fontSize: 46, lineHeight: 1.1, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>Sari<br />sakit</div></Benda>
      <Meja />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1000 * pergi}px)` }}>
        <Benda z={3} p={{ x: 70 + getar, y: 950, s: 0.38, r: getar * 0.4 }} w={660} h={1360} asal="0 0"><LayarHP pantulan={false}><div style={{ ...gayaSemiPadat, fontWeight: 700, textAlign: "center", paddingTop: 330, fontSize: 92 }}><div style={{ fontSize: 300, lineHeight: 1, ...gayaJudul, color: warna.navy }}>{23 + ada * 4}</div>chat baru</div></LayarHP></Benda>
        {CHAT_HOOK.map(([nama, pesan], i) => {
          const p = taruh(t, CHAT_PADA[i], 0.25);
          return p > 0 ? <Benda key={i} z={4 + i} p={{ x: 350, y: 1330 - (naik - i - 1) * 162, s: 0.6 + 0.4 * p }} w={600} h={150} asal="0 100%"><ChatBesar nama={nama} pesan={pesan} w={600} ukuran={50} /></Benda> : null;
        })}
      </div>
    </>
  );
};

// ───────────────────────── Masalah: Rani menggantikan ─────────────────────────

const Demam: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.9 || t > 9) return null;
  const p = taruh(t, 3.05, 0.4) * (1 - maju01(t, 8.5, 0.3, cepat));
  const k = maju01(t, 4.5, 0.45, halus);
  return p <= 0 ? null : <Benda z={5} p={{ x: 290 + 320 * k, y: 1170 - 730 * k, s: p * (1.45 - 0.83 * k) }} w={440} h={330}><Kamar t={t} /></Benda>;
};

const ChatPertama: React.FC<{ t: number }> = ({ t }) => {
  if (t < 6.2 || t > 9.1) return null;
  const pergi = maju01(t, 8.6, 0.35, cepat);
  const isi = [["Butik Aisyah", "Kak, gamisnya 3 ya.", 6.9], [undefined, "Harga agen kan?", 7.65]] as const;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1100 * pergi}px)` }}>
      {isi.map(([nama, pesan, d], i) => {
        const p = taruh(t, d, 0.32);
        return p > 0 ? <Benda key={i} z={6} p={{ x: 130, y: i ? 1390 : 1190, s: 0.5 + 0.5 * p, o: Math.min(1, p * 3) }} w={760} h={180} asal="0 100%"><ChatBesar nama={nama} pesan={pesan} w={i ? 650 : 760} ukuran={64} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Puncak dan kejutan: gelembung pikiran pecah jadi papan harga ─────────────────────────

const PECAH = 14.85;
/** Letak catatan di dalam gelembung (pojok kiri atas, putaran). */
const SESAK: Pose[] = [
  { x: 420, y: 590, r: -8 }, { x: 610, y: 570, r: 5 }, { x: 740, y: 640, r: 12 }, { x: 380, y: 690, r: 6 },
  { x: 560, y: 670, r: -10 }, { x: 720, y: 750, r: -6 }, { x: 400, y: 800, r: -12 }, { x: 580, y: 780, r: 8 },
  { x: 500, y: 890, r: 3 }, { x: 690, y: 860, r: 10 }, { x: 470, y: 740, r: 14 }, { x: 640, y: 720, r: -3 },
];
const PAPAN = { x: 80, y: 540, w: 860, baris: 214, kepala: 108 } as const;
const MENDARAT = [16.05, 16.6, 17.45];
const TEMPEL = [18.3, 18.85, 19.4];

const Gelembung: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.9 || t > PECAH) return null;
  const p = taruh(t, 9.0, 0.45);
  const sesak = maju01(t, 9.4, 4.6, lurus);
  const bengkak = 1 + 0.05 * Math.sin(t * 7) * sesak + 0.16 * maju01(t, 14.3, 0.55, cepat);
  return (
    <>
      {[[700, 1128, 46], [672, 1082, 66]].map(([x, y, d], i) => <Benda key={i} z={3} p={{ x: x - d / 2, y: y - d / 2, s: taruh(t, 8.95 + i * 0.1, 0.25) }} w={d} h={d}><div style={{ width: d, height: d, borderRadius: d, backgroundColor: warna.navyLembut }} /></Benda>)}
      <Benda z={3} p={{ x: 340, y: 530, s: p * bengkak }} w={640} h={530}>
        <svg width="640" height="530" viewBox="0 0 640 530" style={{ overflow: "visible" }} aria-hidden>
          <path d="M110 470 C20 480 -20 390 36 330 C-30 280 -6 170 80 160 C80 60 200 10 280 62 C340 -12 480 -6 520 76 C620 70 680 170 626 250 C690 320 640 440 540 440 C500 530 380 550 320 494 C250 550 140 540 110 470 Z" fill={warna.navyLembut} />
        </svg>
      </Benda>
    </>
  );
};

const KertasHarga: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9 || t > 18) return null;
  return (
    <>
      {SESAK.map((s, i) => {
        const baris = i % 3;
        const kolom = Math.floor(i / 3);
        const muncul = i < 3 ? 9.25 + i * 0.12 : 9.7 + (i - 3) * 0.42;
        const tiba = MENDARAT[baris] - 0.18 + kolom * 0.06;
        if (t > MENDARAT[baris] + 0.3) return null;
        const sudut = (i / 12) * Math.PI * 2 + 0.4;
        const goyang = { x: s.x + Math.sin(t * 6 + i) * 4, y: s.y + Math.cos(t * 5 + i * 2) * 4 };
        const sebar: Pose = { x: 410 + Math.cos(sudut) * 430, y: 1010 + Math.sin(sudut) * 440, r: (s.r ?? 0) * 4 + i * 30, s: 1.15 };
        const layang = { ...sebar, y: sebar.y + 40, r: (sebar.r ?? 0) + 50 };
        const p = t < PECAH ? { ...s, ...goyang, s: taruh(t, muncul, 0.28) } : lintasan(t, [
          [PECAH, s], [PECAH + 0.38, sebar], [tiba - 0.5, layang],
          [tiba, { x: PAPAN.x + 12 + kolom * 211, y: PAPAN.y + PAPAN.kepala + baris * PAPAN.baris + 46, r: 0, s: 1.05 }],
        ]);
        return (p.s ?? 1) <= 0 ? null : <Benda key={i} z={5} p={{ ...p, o: 1 - maju01(t, MENDARAT[baris] + 0.12, 0.16) }} w={200} h={112}><Catatan i={i} /></Benda>;
      })}
    </>
  );
};

const Papan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.2 || t > 21) return null;
  const naik = maju01(t, 20.15, 0.45, cepat);
  const p = maju01(t, 15.35, 0.45);
  return (
    <div style={{ position: "absolute", left: PAPAN.x, top: PAPAN.y - 1500 * naik + 1300 * (1 - p), width: PAPAN.w, height: PAPAN.kepala + PAPAN.baris * 3 + 14, borderRadius: 16, backgroundColor: warna.kertas, boxShadow: "0 40px 70px -26px rgba(8,6,40,0.95)", overflow: "hidden", zIndex: 4 }}>
      <div style={{ ...gayaJudul, height: PAPAN.kepala, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", backgroundColor: warna.navy, color: warna.kertas, fontSize: 50 }}><span>Gamis Nayra</span><span style={{ ...gayaSemiPadat, fontSize: 40 }}>Harga per level</span></div>
      {LEVEL.map((l, i) => {
        const isi = maju01(t, MENDARAT[i] + 0.1, 0.22);
        const tag = taruh(t, TEMPEL[i], 0.32);
        const denyut = 1 + 0.08 * Math.sin(maju01(t, MENDARAT[i] + 0.1, 0.4, lurus) * Math.PI);
        return (
          <div key={l.nama} style={{ height: PAPAN.baris, boxSizing: "border-box", borderTop: i ? `4px solid ${warna.mailer}` : undefined, padding: "0 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ position: "relative", height: 150, width: 420, opacity: isi }}>
              <div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1, transform: `translateY(${tag > 0 ? 6 : 6 + 38}px)` }}>{l.nama}</div>
              {tag > 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, top: 84, display: "inline-block", padding: "8px 20px 10px", borderRadius: 10, backgroundColor: warna.navyLembut, color: warna.navy, fontSize: 38, whiteSpace: "nowrap", transform: `scale(${tag})`, transformOrigin: "0 50%" }}>{l.pelanggan}</div> : null}
            </div>
            <div style={{ ...gayaJudul, fontSize: 70, color: warna.navy, opacity: isi, transform: `scale(${denyut})`, transformOrigin: "100% 50%", whiteSpace: "nowrap" }}>{rp(l.harga)}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Buku catatan Sari di meja, halamannya dibolak-balik Rani. */
const BukuCatatan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.8 || t > 14.9) return null;
  const masuk = taruh(t, 8.95, 0.35);
  const pergi = maju01(t, 14.3, 0.4, cepat);
  const balik = ((t * 1.7) % 1);
  return (
    <Benda z={4} p={{ x: 60, y: 1200 + 700 * pergi + 500 * (1 - masuk) }} w={420} h={260}>
      <svg width="420" height="260" viewBox="0 0 420 260" style={{ overflow: "visible" }} aria-hidden>
        <path d="M-8 14 L428 14 L440 262 L-20 262 Z" fill={bahan.kardusGelap} />
        <path d="M6 8 Q110 -10 210 12 Q310 -10 414 8 L424 246 Q314 228 210 250 Q106 228 -4 246 Z" fill={warna.kertas} />
        {[60, 100, 140, 180].map((y, i) => <path key={y} d={`M34 ${y} L${180 - i * 14} ${y + 4} M240 ${y + 4} L${380 - (i % 2) * 40} ${y}`} stroke={warna.mailerTua} strokeWidth="10" strokeLinecap="round" />)}
        <path d="M210 12 L210 250" stroke={warna.mailerTua} strokeWidth="5" />
        <path d={`M210 12 Q${210 + 100 * Math.cos(balik * Math.PI)} ${-10 - 90 * Math.sin(balik * Math.PI)} ${210 + 204 * Math.cos(balik * Math.PI)} ${8 - 60 * Math.sin(balik * Math.PI)} L${210 + 212 * Math.cos(balik * Math.PI)} ${246 - 60 * Math.sin(balik * Math.PI)} Q${210 + 100 * Math.cos(balik * Math.PI)} ${230 - 90 * Math.sin(balik * Math.PI)} 210 250 Z`} fill={warna.navyLembut} stroke={warna.mailerTua} strokeWidth="3" />
      </svg>
    </Benda>
  );
};

const SariDiKamar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.8 || t > 14.9) return null;
  const p = taruh(t, 8.85, 0.35) * (1 - maju01(t, 14.4, 0.3, cepat));
  return p <= 0 ? null : <Benda z={4} p={{ x: 520, y: 1160, s: p }} w={440} h={330}><Kamar t={t} /></Benda>;
};

// ───────────────────────── Caranya dan hasil: HP Rani ─────────────────────────

const KLIK = { pelanggan: 21.55, produk: 22.7, tambah: [23.8, 24.1, 24.4] };
const HARGA = 25.55;
const JUMLAH_HARGA = 26.3;

const Kotak: React.FC<{ judul: string; kosong: string; isi: number; t: number; klik: number; children: React.ReactNode }> = ({ judul, kosong, isi, t, klik, children }) => (
  <div style={{ position: "relative", height: 176, borderRadius: 16, boxSizing: "border-box", border: `4px solid ${isi > 0 ? warna.navy : warna.mailerTua}`, backgroundColor: warna.kertas, padding: "0 26px", marginBottom: 22, display: "flex", alignItems: "center" }}>
    {isi > 0 ? <div style={{ width: "100%", opacity: isi, transform: `translateY(${(1 - isi) * 20}px)` }}>{children}</div> : <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, color: tintaPudar(0.55) }} aria-label={judul}>{kosong}</div>}
    <div style={{ position: "absolute", left: "72%", top: "56%" }}><TitikKlik t={t} klik={klik} /></div>
  </div>
);

const LayarPesanan: React.FC<{ t: number }> = ({ t }) => {
  const pcs = KLIK.tambah.filter((d) => t > d + 0.05).length;
  const harga = maju01(t, HARGA, 0.2);
  const total = maju01(t, JUMLAH_HARGA, 0.2);
  const produk = maju01(t, KLIK.produk + 0.12, 0.22);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <KepalaToko judul="Pesanan baru" />
      <div style={{ padding: "26px 28px" }}>
        <Kotak judul="Pelanggan" kosong="Pilih Pelanggan" isi={maju01(t, KLIK.pelanggan + 0.12, 0.22)} t={t} klik={KLIK.pelanggan}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54 }}>Butik Aisyah</span><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, padding: "8px 20px 10px", borderRadius: 10, backgroundColor: warna.navyLembut, color: warna.navy }}>Agen</span></div>
        </Kotak>
        <Kotak judul="Produk" kosong="Tambah Produk" isi={produk} t={t} klik={KLIK.produk}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Gamis w={128} /><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, lineHeight: 1.15 }}>Gamis Nayra<div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42 }}>Dusty, L</div></div></div>
        </Kotak>
        <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: 0.35 + 0.65 * produk, ...gayaSemiPadat, fontWeight: 700, fontSize: 50, padding: "0 6px" }}>
          <span>Jumlah</span>
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 22 }}>
            <span style={{ ...gayaJudul, width: 90, textAlign: "center", fontSize: 76 }}>{pcs}</span>
            <span style={{ width: 104, height: 104, borderRadius: 16, backgroundColor: warna.navy, color: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76 }}>+</span>
            {KLIK.tambah.map((k) => <div key={k} style={{ position: "absolute", right: 46, top: 66 }}><TitikKlik t={t} klik={k} /></div>)}
          </div>
        </div>
        <div style={{ marginTop: 14, borderRadius: 16, padding: "20px 26px", backgroundColor: harga > 0 ? warna.stabilo : warna.kertas, height: 212, boxSizing: "border-box", transform: `scale(${1 + 0.05 * Math.sin(maju01(t, HARGA, 0.4, lurus) * Math.PI)})` }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, display: "flex", justifyContent: "space-between" }}><span>{harga > 0 ? "Harga Agen" : "Harga"}</span><span style={{ opacity: harga }}>{rp(LEVEL[1].harga)}</span></div>
          <div style={{ ...gayaJudul, fontSize: 82, lineHeight: 1.2, marginTop: 8, opacity: total, whiteSpace: "nowrap" }}>{rp(LEVEL[1].harga * PCS)}</div>
        </div>
        <TombolHP tinggi={116} style={{ marginTop: 22, fontSize: 46 }}>Tambahkan ke Pesanan</TombolHP>
      </div>
    </div>
  );
};

const KEEP = [["Butik Aisyah", "Gamis Nayra", 3, "Baru"], ["Gamis Nia", "Gamis Safira", 5, "Kemarin"], ["Rumah Sekar", "Khimar Adiba", 2, "Kemarin"], ["Hijab Dara", "Tunik Adiba", 4, "Kemarin"]] as const;
const LayarKeep: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
    <KepalaToko judul="Keep" />
    <div style={{ padding: "26px 28px" }}>
      {KEEP.map(([nama, produk, pcs, kapan], i) => {
        const p = maju01(t, 27.95 + i * 0.28, 0.3);
        const lama = kapan === "Kemarin" && t > 28.5;
        return (
          <div key={i} style={{ height: 222, boxSizing: "border-box", borderRadius: 16, marginBottom: 20, padding: "26px 28px", backgroundColor: warna.kertas, borderLeft: `14px solid ${lama ? warna.stabilo : warna.mailerTua}`, opacity: p, transform: `translateY(${(1 - p) * 60}px)` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, whiteSpace: "nowrap" }}>{nama}</span><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: warna.navy }}>{kapan}</span></div>
            <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 46, marginTop: 20, whiteSpace: "nowrap" }}>{produk} · {pcs} pcs</div>
          </div>
        );
      })}
    </div>
  </div>
);

const HpRani: React.FC<{ t: number }> = ({ t }) => {
  if (t < 20.2 || t > 33.9) return null;
  const p = lintasan(t, [[20.35, { x: 400, y: 2000, s: 0.86, r: 5 }], [20.95, { x: 384, y: 520, s: 0.86 }], [33.1, { x: 384, y: 520, s: 0.86 }], [33.7, { x: 1400, y: 620, s: 0.86, r: 8 }]]);
  return <Benda z={6} p={p} w={660} h={1360} asal="0 0"><LayarHP jam="09.20" latarLayar={warna.mailer}>{t < 27.5 ? <LayarPesanan t={t} /> : <LayarKeep t={t} />}</LayarHP></Benda>;
};

const Istirahat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 30 || t > 33.8) return null;
  const p = taruh(t, 30.3, 0.4) * (1 - maju01(t, 33.1, 0.3, cepat));
  if (p <= 0) return null;
  return (
    <>
      <Benda z={7} p={{ x: -8, y: 1170, s: p * 0.8 }} w={440} h={330}><Kamar t={t} /></Benda>
      {[0, 1, 2].map((i) => { const u = (t * 0.55 + i / 3) % 1; return <Benda key={i} z={8} p={{ x: 250 + 70 * u, y: 1230 - 130 * u, s: 0.6 + 0.6 * u, o: p * Math.sin(u * Math.PI), r: 10 }} w={60} h={70}><div style={{ ...gayaJudul, fontSize: 64, color: warna.kertas }}>z</div></Benda>; })}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const rani = lintasan(t, [
    [4.55, { x: 1250, y: 690, s: 1.3 }], [5.45, { x: 341, y: 690, s: 1.3 }], [8.7, { x: 341, y: 690, s: 1.3 }], [9.15, { x: 40, y: 790, s: 1.08 }],
    [14.4, { x: 40, y: 790, s: 1.08 }], [14.85, { x: -420, y: 790, s: 1.08 }], [20.5, { x: -420, y: 760, s: 1.2 }], [21.1, { x: 40, y: 760, s: 1.2 }],
    [33.05, { x: 40, y: 760, s: 1.2 }], [33.65, { x: 338, y: 650, s: 1.32 }],
  ]);
  const raut: RautSari = t < 7.6 ? "biasa" : t < 9.6 ? "kaget" : t < 15 ? "lelah" : t < 26 ? "biasa" : "senang";
  const getar = sentakan(t, PECAH, 18) + MENDARAT.reduce((n, d) => n + sentakan(t, d, 8), 0) + sentakan(t, HARGA, 6);
  const kursiPergi = maju01(t, 8.7, 0.4, cepat);
  const mejaTurun = 1000 * (maju01(t, 14.4, 0.4, cepat) - maju01(t, 20.35, 0.5));
  const penutup = maju01(t, 33.4, 0.5);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      <KursiKosong t={t} />
      {t > 4.5 ? (
        <>
          {t > 4.9 && t < 9.2 ? <Benda p={{ x: 330 - 900 * kursiPergi, y: 660 }} w={360} h={460}><Kursi /></Benda> : null}
          {t > 32.9 ? <Benda p={lintasan(t, [[33.2, { x: 1500, y: 704 }], [33.8, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
          <SariPanggung t={t} p={rani} raut={raut} lirik={t < 5.4 ? -1 : t < 9 ? 0 : t < 33.2 ? 1 : 0} lirikY={t > 6.8 && t < 9 ? 1 : 0} {...RANI} />
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${mejaTurun}px)` }}><Meja /></div>
        </>
      ) : null}
      <Demam t={t} />
      <ChatPertama t={t} />
      <SariDiKamar t={t} />
      <BukuCatatan t={t} />
      <Gelembung t={t} />
      <KertasHarga t={t} />
      <Papan t={t} />
      <HpRani t={t} />
      <Istirahat t={t} />
      {penutup > 0 ? (
        <>
          <Benda z={1} p={{ x: 90 - 500 * (1 - penutup), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
          <Benda z={2} p={{ x: 130, y: 1220, s: taruh(t, 34.0, 0.35) }} w={760} h={250}><div style={{ width: 760, boxSizing: "border-box", backgroundColor: warna.kertas, borderRadius: "34px 34px 34px 8px", padding: "22px 34px 28px", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34, color: warna.navy }}>Rani</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 60, marginTop: 8 }}>Siap, Kak. 3 pcs jadi</div><div style={{ ...gayaJudul, fontSize: 76, lineHeight: 1.15, color: warna.navy }}>{rp(LEVEL[1].harga * PCS)}</div></div></Benda>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...CHAT_PADA.map((d, i) => ["bip", Math.max(0.05, d), 0.24, 1 + i * 0.06] as EfekSuara),
  ["sedot", 2.6, 0.16], ["langkah", 3.05, 0.3], ["sedot", 4.55, 0.14], ["langkah", 5.35, 0.36, 0.9], ["bip", 6.9, 0.32], ["bip", 7.65, 0.32, 1.1],
  ["sedot", 8.65, 0.16], ["langkah", 9.05, 0.3, 0.85], ...Array.from({ length: 11 }, (_, i) => ["kertas", 9.3 + i * 0.42, 0.24, 0.9 + (i % 3) * 0.12] as EfekSuara),
  ["jatuh", PECAH, 0.6, 1.2], ["kertas", PECAH + 0.05, 0.5, 0.8], ...MENDARAT.map((d, i) => ["cap", d, 0.4, 0.95 + i * 0.05] as EfekSuara), ...TEMPEL.map((d) => ["ketuk", d + 0.05, 0.32] as EfekSuara),
  ["sedot", 20.2, 0.18], ["ketuk", KLIK.pelanggan, 0.45], ["ketuk", KLIK.produk, 0.45], ...KLIK.tambah.map((d, i) => ["ketuk", d, 0.42, 1 + i * 0.08] as EfekSuara), ["bip", HARGA, 0.32], ["cap", JUMLAH_HARGA, 0.34],
  ...KEEP.map((_, i) => ["kertas", 27.95 + i * 0.28, 0.24] as EfekSuara), ["langkah", 30.35, 0.28], ["sedot", 33.1, 0.16], ["bip", 34.0, 0.26],
];

export const AdminSakitSiapaYangPaham: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.55} baris={["Admin sakit,", "siapa yang paham?"]} stabilo="sakit," ukuran={94} />
      <Judul t={t} dari={2.85} sampai={8.6} baris={["Rani,", "admin pengganti"]} ukuran={100} />
      <Judul t={t} dari={A.puncak} sampai={14.3} baris={["Diskonnya cuma", "diingat Sari"]} stabilo="Sari" ukuran={104} />
      <Judul t={t} dari={15.3} sampai={20.15} baris={["Harga tiap level,", "diatur sekali"]} stabilo="sekali" ukuran={100} />
      <Judul t={t} dari={20.5} sampai={27.25} baris={["Harganya ikut", "level pelanggan"]} ukuran={100} />
      <Judul t={t} dari={A.hasil + 0.1} sampai={32.9} baris={["Pesanan kemarin", "masih ada di Keep"]} stabilo="Keep" ukuran={96} />
      <Judul t={t} dari={33.2} sampai={A.akhir + 1} baris={["Penggantinya", "langsung paham?"]} stabilo="paham?" ukuran={100} />
      <BarisAjakan t={t} pada={36.4} />
      <Audio src={staticFile("suara/konten/R13-admin-sakit-siapa-yang-paham-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
