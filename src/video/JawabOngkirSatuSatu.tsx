/**
 * R34 · Masih jawab ongkir satu-satu? — naskah: `naskah/R34-masih-jawab-ongkir-satu-satu.md`. Episode 34 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: chat ongkir menumpuk di timbangan sampai pegasnya
 * melontarkan semuanya, lalu tiap chat mendarat di HP pengirimnya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, lintasan, maju01, Orang, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R34-masih-jawab-ongkir-satu-satu-narasi-laras.mp3` selesai di 37,2 dtk. */
const A = { akhir: 37.7 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_JAWAB_ONGKIR = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const RESELLER = [
  { nama: "Rumah Sekar", kerudung: "olive", baju: "krem" },
  { nama: "Butik Aisyah", kerudung: "maroon", baju: "sage" },
  { nama: "Gamis Nia", kerudung: "navy", baju: "mocca" },
] as const;
/** Chat yang jatuh ke timbangan: pesan, pengirim, detik mendarat. */
const CHAT = [
  ["Ke Sidoarjo?", 0, 9.0],
  ["Ke Kediri?", 1, 10.0],
  ["Ke Malang?", 2, 10.75],
  ["Ke Jember?", 1, 11.6],
  ["Kalau 2 kg?", 0, 12.65],
  ["Yang termurah?", 2, 13.95],
] as const;
const TARIF = [["Hemat", "3–5 hari", 28000], ["Reguler", "2–3 hari", 34000], ["Cepat", "1 hari", 52000]] as const;

// ───────────────────────── Benda ─────────────────────────

/** Tinggi tatakan (px dari atas kotak timbangan) pada tekanan `k` (0 = kosong, 1 = mentok, negatif = terlontar). */
const tatakan = (k: number) => 44 + 74 * k;

/** Timbangan pegas 400 × 430. `jarum` 0..1. */
const Timbangan: React.FC<{ tekan: number; jarum: number; merah?: boolean }> = ({ tekan, jarum, merah }) => {
  const y = tatakan(tekan);
  const pegas = Array.from({ length: 9 }, (_, i) => `${i ? "L" : "M"}${i % 2 ? 236 : 164} ${(y + 14 + ((168 - y - 14) * i) / 8).toFixed(1)}`).join(" ");
  return (
    <svg width="400" height="430" viewBox="0 0 400 430" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx="200" cy="426" rx="196" ry="13" fill="rgba(8,6,40,0.5)" />
      <path d={pegas} fill="none" stroke={bahan.logamGelap} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M10 ${y - 14} L390 ${y - 14} L366 ${y + 14} L34 ${y + 14} Z`} fill={bahan.logam} stroke={bahan.logamGelap} strokeWidth="4" strokeLinejoin="round" />
      <path d="M96 158 L304 158 Q322 158 328 176 L372 404 Q374 424 354 424 L46 424 Q26 424 28 404 L72 176 Q78 158 96 158 Z" fill={warna.navyTerang} />
      <path d="M304 158 Q322 158 328 176 L372 404 Q374 424 354 424 L300 424 Z" fill="#574FCB" />
      <circle cx="200" cy="290" r="112" fill={warna.kertas} stroke={warna.mailerTua} strokeWidth="8" />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x="196" y="190" width="8" height={i % 5 ? 14 : 24} rx="3" fill={i > 8 ? MERAH : warna.tinta} transform={`rotate(${-130 + i * 26} 200 290)`} />)}
      <text x="200" y="368" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="40" fill={warna.tinta}>kg</text>
      <rect x="194" y="206" width="12" height="94" rx="6" fill={merah ? MERAH : warna.navy} transform={`rotate(${-130 + 260 * jarum} 200 290)`} />
      <circle cx="200" cy="290" r="15" fill={warna.tinta} />
    </svg>
  );
};

/** Dus paket 280 × 210. `lakban` 0..1 = lakbannya ditarik dari kiri ke kanan. */
const Dus: React.FC<{ lakban?: number }> = ({ lakban = 1 }) => (
  <svg width="280" height="210" viewBox="0 0 280 210" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="4" y="0" width="272" height="208" rx="6" fill={bahan.kardus} />
    <path d="M214 0 L276 0 L276 208 L196 208 Z" fill={bahan.kardusGelap} opacity="0.35" />
    <rect x="4" y="0" width="272" height="10" fill={bahan.kardusTerang} />
    <rect x="4" y="66" width={272 * lakban} height="38" fill={bahan.lakbanTerang} />
    <rect x="28" y="124" width="112" height="62" rx="4" fill={warna.kertas} />
    <path d="M42 144 L124 144 M42 164 L104 164" stroke={warna.mailerTua} strokeWidth="8" strokeLinecap="round" />
  </svg>
);

/** Chat pendek satu baris, 400 × 88. */
const L_CHAT = 400;
const H_CHAT = 88;
const Chat = memo<{ pesan: string; w?: number }>(({ pesan, w = L_CHAT }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: w, height: H_CHAT, boxSizing: "border-box", borderRadius: "28px 28px 28px 6px", display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", fontSize: 48, color: warna.tinta, backgroundColor: warna.kertas, border: `3px solid ${warna.mailerTua}`, boxShadow: "0 14px 24px -12px rgba(8,6,40,0.8)" }}>{pesan}</div>
));
Chat.displayName = "Chat";

/** HP kecil yang tulisannya tetap terbaca, 280 × 540. */
const HpMini: React.FC<{ nyala: number }> = ({ nyala }) => (
  <div style={{ width: 280, height: 540, boxSizing: "border-box", borderRadius: 40, padding: 10, backgroundColor: "#0E0D12", border: `4px solid ${bahan.logamGelap}`, boxShadow: "0 30px 50px -16px rgba(8,6,40,0.9)" }}>
    <div style={{ height: "100%", borderRadius: 26, overflow: "hidden", backgroundColor: warna.mailer }}>
      <div style={{ ...gayaJudul, height: 96, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: warna.kertas, backgroundColor: warna.navy }}>Akun Saya</div>
      {[0, 1].map((i) => <div key={i} style={{ margin: "18px 16px 0", height: 78, borderRadius: 12, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 14, padding: "0 16px" }}><div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: warna.mailerTua }} /><div style={{ width: 120 - i * 30, height: 14, borderRadius: 7, backgroundColor: warna.mailerTua }} /></div>)}
      <div style={{ ...gayaSemiPadat, fontWeight: 700, margin: "22px 14px 0", height: 104, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", fontSize: 40, color: nyala > 0 ? warna.kertas : tintaPudar(0.6), backgroundColor: nyala > 0 ? warna.navy : warna.kertas, transform: `scale(${1 + 0.12 * Math.sin(nyala * Math.PI)})` }}>Cek Ongkir</div>
    </div>
  </div>
);

// ───────────────────────── Hook, awal, masalah: satu meja, satu timbangan ─────────────────────────

const TIMB = { x: 520, y: 870 } as const;
const LONTAR = 15.02;
const LEPAS = 5.5; // dus ditaruh lagi, tepat sesudah "timbang"

const jumlahChat = (t: number) => CHAT.filter(([, , d]) => t >= d).length;
/** Tekanan tatakan: dus, lalu chat yang bertambah, lalu lontaran berpegas. */
const tekanan = (t: number) => {
  if (t >= LONTAR) { const d = t - LONTAR; return 1.3 * Math.exp(-5 * d) * Math.cos(26 * d); }
  const pantul = (pada: number, kuat: number) => (t > pada ? kuat * Math.exp(-7 * (t - pada)) * Math.sin(30 * (t - pada)) : 0);
  if (t < 5.0) return 0.42 * maju01(t, 0.2, 0.1) + pantul(0.25, 0.4);
  if (t < LEPAS) return 0.42 * (1 - maju01(t, 5.0, 0.15));
  if (t < 8.5) return 0.42 + pantul(LEPAS, 0.4);
  if (t < CHAT[0][2]) return 0.42 * (1 - maju01(t, 8.5, 0.2));
  const n = jumlahChat(t);
  return n * 0.155 + pantul(CHAT[n - 1][2], 0.22) + 0.37 * maju01(t, 14.45, 0.5, halus);
};
const jarumDari = (t: number) => {
  const n = jumlahChat(t);
  const g = t < LONTAR && n > 3 ? Math.sin(t * 46) * 0.02 : 0;
  return Math.min(0.99, Math.max(0, tekanan(t) * (n ? 1.12 : 0.62))) + g;
};
/** Letak chat ke-`i` di tumpukan, di atas tatakan. */
const diTumpukan = (i: number, t: number): Pose => {
  const n = jumlahChat(t);
  const goyang = Math.sin(t * 5.2) * 0.7 * n;
  return { x: TIMB.x + (i % 2 ? 22 : -16) + goyang * i * 0.9, y: TIMB.y + tatakan(Math.min(1.3, tekanan(t))) - 14 - (i + 1) * (H_CHAT - 12), r: (i % 2 ? 2 : -2) + goyang * 0.35 };
};

const MejaTimbang: React.FC<{ t: number }> = ({ t }) => {
  if (t > 16.1) return null;
  const turun = maju01(t, 15.28, 0.42, cepat);
  const k = tekanan(t);
  const atas = TIMB.y + tatakan(k) - 14;
  const angkat = t > 4.85 && t < LEPAS ? Math.sin(maju01(t, 4.9, LEPAS - 4.9, lurus) * Math.PI) * 64 : 0;
  const jatuh = 110 * (1 - maju01(t, -0.1, 0.32, cepat));
  const buang = maju01(t, 8.35, 0.35, cepat);
  const hp = maju01(t, 6.35, 0.35) - maju01(t, 8.6, 0.3, cepat);
  const n = jumlahChat(t);
  const berat = t > 8.6;
  const raut = t < 2.3 ? "lelah" : t < 6.3 ? "biasa" : t < 9.9 ? "lelah" : "kaget";
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1200 * turun}px)` }}>
      <SariPanggung t={t} p={{ x: 60 + (berat ? 34 * Math.min(1, n / 3) : 0), y: 800, s: 1.42 }} raut={raut} miring={berat && n > 2 ? 5 * Math.sin(t * 6) : 0} lirik={t > 6.4 && t < 8.6 ? (Math.floor(t * 2.2) % 2 ? 1 : -0.3) : 1} lirikY={t > 6.4 && t < 8.6 ? (Math.floor(t * 2.2) % 2 ? 0 : 1.6) : berat ? -1 - n * 0.1 : 0.4} />
      <MejaRendah y={1300} />
      <Benda z={3} p={TIMB} w={400} h={430}><Timbangan tekan={k} jarum={jarumDari(t)} merah={n > 4} /></Benda>
      {t < 8.75 ? (
        <Benda z={4} p={{ x: TIMB.x + 60 - 900 * buang, y: atas - 208 - angkat - jatuh + 200 * buang, r: -30 * buang }} w={280} h={210}>
          <Dus />
          {([["Ongkir berapa?", -86, -58, -7, 380], ["Ke Jember?", 58, 24, 5, 300], ["2 kg?", -50, 112, -4, 190]] as const).map(([pesan, x, y, r, w], i) => {
            const lepas = maju01(t, 2.2 + i * 0.07, 0.35, cepat);
            return lepas < 1 ? <div key={pesan} style={{ position: "absolute", left: x + 700 * lepas, top: y - 60 * lepas, transform: `rotate(${r + 25 * lepas}deg)` }}><Chat pesan={pesan} w={w} /></div> : null;
          })}
        </Benda>
      ) : null}
      {/* tangan Sari menahan tumpukan */}
      {n > 2 && t < LONTAR ? [0, 1].map((i) => <div key={i} style={{ position: "absolute", zIndex: 8, left: 486 + diTumpukan(i * 2, t).x - TIMB.x, top: diTumpukan(i * 2, t).y + 6, width: 76, height: 76, borderRadius: 34, backgroundColor: bahan.kulit, border: `3px solid ${bahan.kulitGelap}`, boxSizing: "border-box", transform: `scale(${maju01(t, 10.8, 0.25)})` }} />) : null}
      {/* HP dengan web ekspedisi yang memuat terus */}
      {hp > 0 ? (
        <Benda z={6} p={{ x: 190, y: 960 + 700 * (1 - hp), r: -5 }} w={280} h={500}>
          <div style={{ width: 280, height: 500, boxSizing: "border-box", borderRadius: 40, padding: 10, backgroundColor: "#0E0D12", border: `4px solid ${bahan.logamGelap}` }}>
            <div style={{ height: "100%", borderRadius: 26, overflow: "hidden", backgroundColor: warna.kertas, textAlign: "center", color: warna.tinta }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 88, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, whiteSpace: "nowrap", backgroundColor: warna.mailerTua }}>Web ekspedisi</div>
              <svg width="130" height="130" viewBox="0 0 130 130" style={{ marginTop: 70, transform: `rotate(${t * 300}deg)` }} aria-hidden><circle cx="65" cy="65" r="48" fill="none" stroke={warna.mailer} strokeWidth="15" /><path d="M65 17 A48 48 0 0 1 113 65" fill="none" stroke={warna.navy} strokeWidth="15" strokeLinecap="round" /></svg>
              <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38, marginTop: 22 }}>Memuat…</div>
            </div>
          </div>
        </Benda>
      ) : null}
    </div>
  );
};

/** Chat pertama yang besar, tumpukan di timbangan, lalu lontarannya ke HP masing-masing. */
const HP_X = [60, 370, 680] as const;
const HP_Y = 760;
const tibaDiHp = (i: number) => 16.12 + i * 0.12;
const ChatChat: React.FC<{ t: number }> = ({ t }) => {
  const besar = lintasan(t, [[2.55, { x: -950, y: 496, r: -4 }], [2.95, { x: 90, y: 496, r: 0 }], [8.6, { x: 90, y: 496, r: 0 }], [CHAT[0][2], { x: TIMB.x - 220, y: TIMB.y - 40, s: 0.46, r: -2 }, 60]]);
  return (
    <>
      {t > 2.5 && t < CHAT[0][2] ? <Benda z={7} p={besar} w={840} h={180}><ChatBesar nama="Rumah Sekar" pesan="Ongkir ke Sidoarjo berapa?" w={840} ukuran={60} /></Benda> : null}
      {CHAT.map(([pesan, siapa, d], i) => {
        const tiba = tibaDiHp(i);
        if (t < d - 0.32 || (i === 0 && t < d) || t > tiba + 0.12) return null;
        const tujuan: Pose = { x: HP_X[siapa] - 60, y: HP_Y + 340, s: 0.5, r: 360 };
        const p = t < d
          ? lintasan(t, [[d - 0.32, { x: 1120, y: diTumpukan(i, d).y - 230, r: 24 }], [d, diTumpukan(i, d)]])
          : t < LONTAR
            ? diTumpukan(i, t)
            : lintasan(t, [[LONTAR, diTumpukan(i, LONTAR - 0.02)], [tiba, tujuan, 30 + (i % 3) * 45]]);
        return <Benda key={pesan} z={7 + i} p={{ ...p, o: 1 - maju01(t, tiba, 0.12) }} w={L_CHAT} h={H_CHAT}><Chat pesan={pesan} /></Benda>;
      })}
    </>
  );
};

// ───────────────────────── Kejutan mendarat: tiga HP reseller ─────────────────────────

const PERBESAR = 17.5;
const TigaHp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.2 || t > 18.2) return null;
  const pergi = maju01(t, PERBESAR, 0.4, cepat);
  return (
    <>
      {RESELLER.map((r, i) => {
        const m = maju01(t, 15.6 + i * 0.07, 0.4);
        const y = 1400 * (1 - m) + 1300 * pergi;
        const terima = CHAT.map(([, s], j) => [s, tibaDiHp(j)] as const).filter(([s]) => s === i).map(([, d]) => d);
        const kena = terima.reduce((a, d) => a + (t > d ? 24 * Math.exp(-7 * (t - d)) * Math.sin(26 * (t - d)) : 0), 0);
        return (
          <div key={r.nama} style={{ position: "absolute", left: HP_X[i], top: y }}>
            <div style={{ position: "absolute", left: 14, top: 520 }}><div style={{ transform: "scale(1.15)", transformOrigin: "50% 0" }}><Orang warnaKain={r.kerudung} baju={r.baju} badan={60} /></div></div>
            <div style={{ position: "absolute", left: 0, top: HP_Y + kena }}>{i === 0 && t > PERBESAR ? null : <HpMini nyala={maju01(t, terima[0], 0.35, lurus)} />}</div>
            <div style={{ position: "absolute", left: 0, top: HP_Y + 566 }}><Plakat w={280} h={84} ukuran={42}>{r.nama}</Plakat></div>
          </div>
        );
      })}
    </>
  );
};

// ───────────────────────── Caranya: Akun Saya, Cek Ongkir ─────────────────────────

const KLIK_MENU = 19.45;
const KLIK_CEK = 23.35;
const KELUAR = [24.75, 25.02, 25.3] as const;
const KECAMATAN = "Waru, Sidoarjo";

const Isian: React.FC<{ judul: string; isi: string; petunjuk: string; aktif: boolean }> = ({ judul, isi, petunjuk, aktif }) => (
  <>
    <div style={{ ...gayaSemiPadat, fontSize: 38, lineHeight: "46px", color: tintaPudar(0.7), marginBottom: 8 }}>{judul}</div>
    <div style={{ ...gayaJudul, height: 104, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 26px", borderRadius: 14, border: `5px solid ${aktif ? warna.navy : warna.mailerTua}`, backgroundColor: warna.kertas, fontSize: isi ? 54 : 40, whiteSpace: "nowrap", color: isi ? warna.navy : tintaPudar(0.45), marginBottom: 20 }}>{isi || petunjuk}</div>
  </>
);

const HpOngkir: React.FC<{ t: number }> = ({ t }) => {
  const halaman = maju01(t, KLIK_MENU + 0.12, 0.35, halus);
  const kec = KECAMATAN.slice(0, Math.ceil(KECAMATAN.length * maju01(t, 20.85, 0.95, lurus)));
  const berat = "2000".slice(0, Math.ceil(4 * maju01(t, 22.3, 0.5, lurus)));
  const gulir = maju01(t, 24.05, 0.4, halus);
  const tag = taruh(t, 25.95, 0.35);
  const tekan = (d: number) => 1 - 0.06 * Math.sin(maju01(t, d - 0.08, 0.25) * Math.PI);
  return (
    <LayarHP jam="10.05" latarLayar={warna.mailer}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, bottom: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 1300, transform: `translateX(${-100 * halaman}%)` }}>
        <KepalaToko judul="Akun Saya" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, padding: "26px 24px 0" }}>
          {(["Produk PO", "Produk Ready", "Belum Lunas", "Sedang Dikirim"] as const).map((s) => <div key={s} style={{ ...gayaSemiPadat, fontWeight: 700, height: 128, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, whiteSpace: "nowrap", color: tintaPudar(0.75), backgroundColor: warna.kertas }}>{s}</div>)}
        </div>
        <TombolHP tinggi={150} style={{ margin: "26px 24px 0", fontSize: 60, transform: `scale(${tekan(KLIK_MENU) + 0.04 * Math.sin(maju01(t, 18.7, 0.5) * Math.PI)})` }}>Cek Ongkir</TombolHP>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 1300, transform: `translateX(${100 * (1 - halaman)}%)` }}>
        <div style={{ position: "relative", zIndex: 2 }}><KepalaToko judul="Cek Ongkir" /></div>
        <div style={{ padding: "26px 24px 0", transform: `translateY(${-502 * gulir}px)`, color: warna.tinta }}>
          <Isian judul="Kecamatan tujuan" isi={kec} petunjuk="Ketik nama kecamatan…" aktif={t < 22.1} />
          <Isian judul="Berat paket (gram)" isi={berat} petunjuk="1000" aktif={t > 22.1 && t < KLIK_CEK} />
          <TombolHP tinggi={118} style={{ fontSize: 52, transform: `scale(${tekan(KLIK_CEK)})` }}>{t > KLIK_CEK + 0.1 && t < 24.05 ? "Mengecek…" : "Cek Ongkir"}</TombolHP>
          <div style={{ ...gayaSemiPadat, fontSize: 40, margin: "28px 0 14px", color: tintaPudar(0.75), opacity: maju01(t, 24.3, 0.3) }}>Perkiraan ongkir, {KECAMATAN}</div>
          {TARIF.map(([nama, lama, n], i) => {
            const p = maju01(t, KELUAR[i], 0.35);
            const pilih = i === 0 ? tag : 0;
            return (
              <div key={nama} style={{ height: 150, marginBottom: 16, borderRadius: 16, boxSizing: "border-box", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: warna.kertas, border: `6px solid ${pilih > 0 ? warna.navy : warna.kertas}`, opacity: p, transform: `translateX(${(1 - p) * 300}px)` }}>
                <div>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.2 }}>{nama}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap" }}>
                    <span style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.7) }}>{lama}</span>
                    {pilih > 0 ? <span style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 32, padding: "4px 10px", borderRadius: 6, backgroundColor: warna.stabilo, transform: `scale(${pilih})` }}>Termurah</span> : null}
                  </div>
                </div>
                <div style={{ ...gayaJudul, fontSize: 46, color: warna.navy, whiteSpace: "nowrap" }}>{rp(n)}</div>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </LayarHP>
  );
};

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < PERBESAR || t > 30.9) return null;
  const hp = lintasan(t, [[PERBESAR, { x: HP_X[0], y: HP_Y, s: 280 / 660 }], [PERBESAR + 0.5, { x: 180, y: 510, s: 1 }], [27.7, { x: 180, y: 510, s: 1 }], [28.2, { x: 440, y: 560, s: 0.79, r: 3 }]]);
  const pergi = maju01(t, 30.05, 0.4, cepat);
  const m = maju01(t, 27.8, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {m > 0 ? <Benda z={3} p={{ x: 78 - 600 * (1 - m), y: 800 - 10 * Math.abs(Math.sin(maju01(t, 29.3, 0.6) * Math.PI * 2)) * 2, s: 1.6 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={700} /></Benda> : null}
      {m > 0 ? <Benda z={5} p={{ x: 60 - 600 * (1 - m), y: 1330 }} w={370} h={104}><Plakat w={370} h={104} ukuran={54}>Rumah Sekar</Plakat></Benda> : null}
      <Benda z={4} p={hp} w={660} h={1360} asal="0 0"><HpOngkir t={t} /></Benda>
      <Benda z={9} p={{ x: 510, y: 1115 }} w={1} h={1}><TitikKlik t={t} klik={KLIK_MENU} /></Benda>
      <Benda z={9} p={{ x: 510, y: 1138 }} w={1} h={1}><TitikKlik t={t} klik={KLIK_CEK} /></Benda>
    </div>
  );
};

// ───────────────────────── Hasil dan ajakan: timbangan kosong, paket beres ─────────────────────────

const Beres: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.9) return null;
  const m = maju01(t, 30.15, 0.45);
  const dus = lintasan(t, [[31.75, { x: 392, y: 1092 }], [31.9, { x: 215, y: 1000 }], [32.15, { x: 60, y: 672 }, 60]]);
  const lakban = maju01(t, 31.15, 0.45, halus);
  const teh = lintasan(t, [[33.45, { x: 1150, y: 820 }], [33.9, { x: 698, y: 752 }, 40]]);
  const k = t > 33.9 ? 0.2 + 0.25 * Math.exp(-6 * (t - 33.9)) * Math.sin(28 * (t - 33.9)) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 350, y: 800, s: 1.4 }} raut="senang" lirik={t < 31.75 ? 0 : t < 33.4 ? -1 : 0.9} lirikY={t < 31.75 ? 1.5 : 0} />
      <MejaRendah y={1300} />
      {[0, 1].map((i) => <Benda key={i} z={3} p={{ x: 60 + i * 8, y: 1092 - i * 210 }} w={280} h={210}><Dus /></Benda>)}
      <Benda z={4} p={dus} w={280} h={210}><Dus lakban={lakban} /></Benda>
      <Benda z={3} p={{ x: 632, y: 952, s: 0.82 }} w={400} h={430} asal="0 0"><Timbangan tekan={k} jarum={0.02 + k * 0.6} /></Benda>
      {t > 33.4 ? <Benda z={4} p={{ ...teh, y: teh.y + (t > 33.9 ? 60 * k : 0) }} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
      {/* HP Sari diam di meja */}
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 35.2, 1.6, halus);
  const getar = sentakan(t, 0.22, 14) + CHAT.reduce((a, [, , d], i) => a + sentakan(t, d, 7 + i * 2.5), 0) + sentakan(t, LONTAR, 30) + sentakan(t, 32.15, 12);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <TigaHp t={t} />
      <MejaTimbang t={t} />
      <ChatChat t={t} />
      <Caranya t={t} />
      <Beres t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["jatuh", 0.2, 0.44], ["sedot", 2.2, 0.2], ["bip", 2.75, 0.42], ["kertas", 4.95, 0.26], ["jatuh", LEPAS, 0.4], ["saklar", 6.45, 0.3], ["sedot", 8.4, 0.2],
  ...CHAT.flatMap(([, , d], i) => [["ketuk", d, 0.4, 1.15 - i * 0.06], ["bip", d - 0.22, 0.24, 1 + i * 0.05]] as EfekSuara[]), ["salah", 14.0, 0.3], ["langkah", 14.55, 0.3, 0.7],
  ["cap", LONTAR, 0.6, 0.8], ["sedot", LONTAR + 0.03, 0.6, 1.2], ...CHAT.map((_, i) => ["bip", tibaDiHp(i), 0.34, 1.1 + i * 0.06] as EfekSuara), ["sedot", PERBESAR, 0.22],
  ["saklar", KLIK_MENU, 0.46], ...Array.from({ length: 7 }, (_, i) => ["ketuk", 20.9 + i * 0.13, 0.2, 1.2 + (i % 3) * 0.06] as EfekSuara), ...Array.from({ length: 4 }, (_, i) => ["ketuk", 22.35 + i * 0.12, 0.22, 1.3 + i * 0.05] as EfekSuara), ["saklar", KLIK_CEK, 0.46, 1.1],
  ...KELUAR.map((d, i) => ["kertas", d, 0.3, 1 + i * 0.1] as EfekSuara), ["bip", 25.97, 0.46, 1.25], ["sedot", 27.75, 0.2], ["sedot", 30.05, 0.18],
  ["kertas", 31.15, 0.4, 1.2], ["jatuh", 32.12, 0.42], ["ketuk", 33.9, 0.34, 1.2],
];

export const JawabOngkirSatuSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.4} baris={["Masih jawab", "ongkir satu-satu?"]} stabilo="satu-satu?" ukuran={104} />
      <Judul t={t} dari={2.65} sampai={6.25} baris={["Ditimbang dulu"]} ukuran={104} />
      <Judul t={t} dari={6.35} sampai={8.45} baris={["Lalu buka web", "ekspedisi"]} ukuran={104} />
      <Judul t={t} dari={8.65} sampai={14.7} baris={["Belum dijawab,", "ada lagi"]} ukuran={104} />
      <Judul t={t} dari={14.95} sampai={17.4} baris={["Di Kelolify,", "cek sendiri"]} stabilo="sendiri" ukuran={108} />
      <Judul t={t} dari={17.6} sampai={20.5} baris={["Buka Akun Saya,", "klik Cek Ongkir"]} ukuran={104} />
      <Judul t={t} dari={20.75} sampai={24.4} baris={["Isi kecamatan", "dan beratnya"]} ukuran={104} />
      <Judul t={t} dari={24.65} sampai={27.7} baris={["Ongkirnya", "langsung keluar"]} ukuran={104} />
      <Judul t={t} dari={27.95} sampai={30.1} baris={["Cek dulu,", "order kemudian"]} ukuran={104} />
      <Judul t={t} dari={30.35} sampai={32.3} baris={["Sari lanjut", "kemas paket"]} ukuran={104} />
      <Judul t={t} dari={32.55} sampai={A.akhir + 1} baris={["Hari ini, jawab", "berapa kali?"]} ukuran={102} />
      <BarisAjakan t={t} pada={35.3} />
      <Audio src={staticFile("suara/konten/R34-masih-jawab-ongkir-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
